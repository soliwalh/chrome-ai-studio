"use strict";
(function(root){
    const CAPABILITIES=new Set(["prompt","summarize","translate","detect"]);
    const KINDS=new Set(["text_proposal","unified_diff","documentation","source_fragment","diagnostic_summary"]);
    const LANGUAGES=new Set(["en","hi","kn","fr","es","de","ja"]);
    const MAX_PREIMAGE=4*1024*1024;
    const encoder=new TextEncoder();
    function boundedText(value,max,allowEmpty=false){
        if(typeof value!=="string"||value.length>max||(!allowEmpty&&!value.length))throw Error("Invalid text length.");
        for(const c of value){const n=c.codePointAt(0);if(n>=0xd800&&n<=0xdfff)throw Error("Invalid Unicode.");}
        return value;
    }
    function pathLabel(path){
        if(typeof path!=="string"||path.length>240||!path.length)throw Error("Enter a repository-relative target path label.");
        for(const part of path.split("/")){
            if(!/^[A-Za-z0-9_]/.test(part)||/[^A-Za-z0-9_.-]/.test(part)||part.endsWith(".")||
              /^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i.test(part))
                throw Error("Use a portable relative path with letters, numbers, hyphens, underscores and dots.");
        }
        return path;
    }
    async function sha256(crypto,bytes){
        if(!crypto?.subtle)throw Error("Web Crypto requires a supported secure browser.");
        return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),n=>n.toString(16).padStart(2,"0")).join("");
    }
    async function createCandidate(crypto,{mode,input,system="",source,target,text},preimage,path,kind){
        if(!CAPABILITIES.has(mode)||!KINDS.has(kind))throw Error("Unknown capability or candidate type.");
        pathLabel(path);
        boundedText(input,12000); boundedText(system,1000,true);boundedText(text,60000);
        if(!(preimage instanceof ArrayBuffer)||preimage.byteLength>MAX_PREIMAGE)throw Error("Choose a preimage file of at most 4 MiB.");
        if(mode==="translate"&&(!LANGUAGES.has(source)||!LANGUAGES.has(target)||source===target))throw Error("Invalid language pair.");
        const effectiveSystem=mode==="prompt"?system.trim():"";
        const [pre,inputHash,systemHash,candidateHash]=await Promise.all([
            sha256(crypto,preimage),sha256(crypto,encoder.encode(input)),sha256(crypto,encoder.encode(effectiveSystem)),sha256(crypto,encoder.encode(text))
        ]);
        return Object.freeze({
            schema:"m3.candidate.v1",authority:"MODEL_CANDIDATE",self_certified:false,
            provider:"chrome-builtin",capability:mode,candidate_kind:kind,target_path:path,
            source_language:mode==="translate"?source:null,target_language:mode==="translate"?target:null,
            pre_sha256:pre,input_sha256:inputHash,system_sha256:systemHash,candidate_sha256:candidateHash,candidate_text:text
        });
    }
    const api=Object.freeze({createCandidate,pathLabel,MAX_PREIMAGE});
    if(typeof module==="object"&&module.exports)module.exports=api;
    else root.M3Candidate=api;
})(globalThis);

"use strict";
(function (root) {
    const names = Object.freeze({prompt:"LanguageModel",summarize:"Summarizer",translate:"Translator",detect:"LanguageDetector"});
    const ready = new Set(["available","downloadable","downloading"]);
    const languages = new Set(["en","hi","kn","fr","es","de","ja"]);
    const MAX_INPUT = 12000, MAX_OUTPUT = 60000;
    const invalid = error => ({status:"error",message:error});
    function options(mode, source, target) {
        if (mode === "translate") {
            if (!languages.has(source) || !languages.has(target) || source === target) throw Error("Choose two different supported language codes.");
            return {sourceLanguage:source,targetLanguage:target};
        }
        if (mode === "summarize") return {type:"key-points",format:"plain-text",length:"medium"};
        return {};
    }
    function present(scope, mode) {
        const api = scope[names[mode]];
        return Boolean(api && typeof api.availability === "function" && typeof api.create === "function");
    }
    async function availability(scope, mode, source, target) {
        if (!Object.hasOwn(names,mode) || !present(scope, mode)) return "unsupported";
        try { return await scope[names[mode]].availability(options(mode, source,target)); }
        catch { return "unavailable"; }
    }
    async function run(scope, task, hooks = {}) {
        const {mode,input,source,target,system="",stream=true,signal} = task;
        if (!Object.hasOwn(names,mode) || typeof input !== "string" || !input.trim() || input.length > MAX_INPUT) return invalid("Enter a valid text of up to 12,000 characters.");
        if (typeof system !== "string" || system.length > 1000) return invalid("System instruction exceeds its limit.");
        if (!present(scope,mode)) return {status:"unsupported"};
        let session;
        try {
            if (signal?.aborted) return {status:"cancelled"};
            const opts = options(mode,source,target);
            const api = scope[names[mode]];
            const state = await api.availability(opts);
            if (signal?.aborted) return {status:"cancelled"};
            if (!ready.has(state)) return {status:"unavailable"};
            if (state !== "available" && hooks.activated?.() !== true) return {status:"activation-required"};
            const params = {...opts,signal,monitor(m) {
                m.addEventListener("downloadprogress",e=>{
                    if (Number.isFinite(e.loaded)) hooks.progress?.(Math.round(Math.min(1,Math.max(0,e.loaded))*100));
                });
            }};
            if (mode === "prompt" && system.trim()) params.initialPrompts = [{role:"system",content:system.trim()}];
            session = await api.create(params);
            if (signal?.aborted) return {status:"cancelled"};
            const start = performance.now();
            let result;
            if (mode === "prompt" && stream && typeof session.promptStreaming === "function") {
                let output = "";
                for await (const chunk of session.promptStreaming(input,{signal})) {
                    if (signal?.aborted) return {status:"cancelled"};
                    output += String(chunk);
                    if (output.length > MAX_OUTPUT) throw Error("Output limit reached.");
                    hooks.chunk?.(output);
                }
                result = output;
            } else if (mode === "prompt") result = await session.prompt(input,{signal});
            else if (mode === "summarize") result = await session.summarize(input,{signal});
            else if (mode === "translate") result = await session.translate(input,{signal});
            else {
                const detected = await session.detect(input,{signal});
                if (!Array.isArray(detected)) throw Error("Unexpected detection result.");
                result = detected.slice(0,8).map(x=>
                   String(x.detectedLanguage) + " · " + (Number(x.confidence)*100).toFixed(1) + "%").join("\n");
            }
            if (signal?.aborted) return {status:"cancelled"};
            if (typeof result !== "string" || result.length > MAX_OUTPUT) return invalid("Unexpected or oversized model output.");
            return {status:"ok",text:result,elapsedMs:Math.round(performance.now()-start),inputChars:input.length,outputChars:result.length};
        } catch {
            return signal?.aborted ? {status:"cancelled"} : invalid("The browser could not complete this local request. Check availability, storage and input size.");
        } finally {
            try { session?.destroy?.(); } catch {/* browser may already have released it */}
        }
    }
    if (typeof module === "object" && module.exports) {module.exports={names,present,availability,run};return;}
    const byId=id=>root.document.getElementById(id);
    const mode=byId("mode"), input=byId("input"), source=byId("source"), target=byId("target"), system=byId("system"), stream=byId("stream");
    const check=byId("check"), runButton=byId("run"), cancel=byId("cancel"), clear=byId("clear"), copy=byId("copy");
    const result=byId("result"), status=byId("status"), metrics=byId("metrics"), progress=byId("progress");
    let controller=null, lastResult="", busy=false;
    for (const [key,name] of Object.entries(names)) {
        const presentApi=present(root,key), card=root.document.createElement("div");
        card.className="cap";card.dataset.available=presentApi?"yes":"no";
        const strong=root.document.createElement("strong"), desc=root.document.createElement("span");
        strong.textContent=name;desc.textContent=presentApi?"API detected":"API not exposed";
        card.append(strong,desc);byId("capabilities").append(card);
    }
    function changeMode() {
        byId("languages").hidden=mode.value!=="translate";
        byId("settings").hidden=mode.value!=="prompt";
        status.textContent="Check availability for the selected task.";
    }
    function setBusy(value) {
        busy=value;runButton.disabled=value;check.disabled=value;cancel.disabled=!controller;
        mode.disabled=value;source.disabled=value;target.disabled=value;system.disabled=value;stream.disabled=value;
        clear.disabled=value; input.disabled=value;
        for(const btn of root.document.querySelectorAll("[data-example]"))btn.disabled=value;
    }
    mode.addEventListener("change",changeMode);source.addEventListener("change",changeMode);target.addEventListener("change",changeMode);
    check.addEventListener("click",async()=>{
        if(busy)return;setBusy(true);status.textContent="Checking model capability…";
        const state=await availability(root,mode.value,source.value,target.value);
        status.textContent="Availability: "+state+".";
        setBusy(false);
    });
    runButton.addEventListener("click",async()=>{
        if(busy)return;const text=input.value;
        if(!text.trim()){status.textContent="Enter text first.";return;}
        if(!root.isSecureContext){status.textContent="Use HTTPS or localhost.";return;}
        controller=new AbortController();setBusy(true);lastResult="";copy.disabled=true;result.textContent="";metrics.textContent="";
        progress.hidden=true;status.textContent="Preparing local model…";
        const task={mode:mode.value,input:text,source:source.value,target:target.value,system:system.value,stream:stream.checked,signal:controller.signal};
        const response=await run(root,task,{
            activated:()=>root.navigator.userActivation?.isActive===true,
            progress:p=>{progress.hidden=false;progress.value=p;status.textContent="Model or language pack download: "+p+"%";},
            chunk:t=>{result.textContent=t;status.textContent="Generating locally…";}
        });
        controller=null;setBusy(false);progress.hidden=true;
        if(response.status==="ok"){
            lastResult=response.text;result.textContent=response.text;copy.disabled=!lastResult;
            status.textContent="Completed on device.";
            metrics.textContent="Inference: "+response.elapsedMs+" ms · "+response.inputChars+" input characters · "+response.outputChars+" output characters";
        }else{
            result.textContent="";status.textContent=response.message||({unsupported:"This browser does not expose the selected API.",unavailable:"Model unavailable on this device.",cancelled:"Cancelled.", "activation-required":"Model download requires a fresh user click. Try Run on device again."}[response.status]||"Local request unavailable.");
        }
    });
    cancel.addEventListener("click",()=>controller?.abort());
    clear.addEventListener("click",()=>{
        input.value="";lastResult="";result.textContent="Your response will appear here.";metrics.textContent="";copy.disabled=true;status.textContent="Cleared.";
    });
    copy.addEventListener("click",async()=>{
        if(!lastResult)return;
        try{await root.navigator.clipboard.writeText(lastResult);status.textContent="Copied.";}
        catch{status.textContent="Clipboard unavailable; select and copy the response manually.";}
    });
    for(const btn of root.document.querySelectorAll("[data-example]"))btn.addEventListener("click",()=>{input.value=btn.dataset.example;input.focus();});
    changeMode();
    if("serviceWorker" in root.navigator && root.isSecureContext) root.navigator.serviceWorker.register("./sw.js").catch(()=>{});
})(globalThis);

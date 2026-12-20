"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const {webcrypto,createHash}=require("node:crypto");
const {createCandidate,pathLabel,MAX_PREIMAGE}=require("./candidate-runner.js");
const bytes=x=>new TextEncoder().encode(x).buffer;
const hash=x=>createHash("sha256").update(x).digest("hex");
const request={mode:"prompt",input:"Original question 👋",system:"  Be exact.  ",text:"Candidate\nonly."};
test("manifest preserves candidate-only authority and hashes exact data",async()=>{
    const c=await createCandidate(webcrypto,request,bytes("preimage\r\n"),"src/Example.java","source_fragment");
    assert.equal(c.authority,"MODEL_CANDIDATE");assert.equal(c.self_certified,false);
    assert.equal(c.pre_sha256,hash("preimage\r\n"));assert.equal(c.input_sha256,hash(request.input));
    assert.equal(c.system_sha256,hash("Be exact."));assert.equal(c.candidate_sha256,hash(request.text));
    assert.equal(c.candidate_text,request.text);assert.equal(c.source_language,null);
    assert.equal(Object.hasOwn(c,"input"),false);assert.equal(Object.hasOwn(c,"preimage"),false);assert.ok(Object.isFrozen(c));
});
test("reject unsafe or non-portable path labels",()=>{
    for(const path of ["../a","/a","a//b","a/../b","C:/a","a\\b",".git/config","a.","NUL.txt","a\n","a/COM1",""])
        assert.throws(()=>pathLabel(path), {message:/path/i});
    assert.equal(pathLabel("src/Example.java"),"src/Example.java");
});
test("reject invalid input, output, provider capability, and oversized preimage",async()=>{
    for(const patch of [{mode:"remote"},{text:""},{text:"x".repeat(60001)},{text:"\ud800"},{input:"\ud800"}])
        await assert.rejects(createCandidate(webcrypto,{...request,...patch},bytes(""),"a","text_proposal"));
    await assert.rejects(createCandidate(webcrypto,request,new ArrayBuffer(MAX_PREIMAGE+1),"a","text_proposal"));
    await assert.rejects(createCandidate(webcrypto,request,bytes(""),"a","execution"));
});
test("translation provenance is constrained and unused system prompt is not recorded",async()=>{
    const c=await createCandidate(webcrypto,{...request,mode:"translate",source:"en",target:"hi"},bytes(""),"a","documentation");
    assert.equal(c.source_language,"en");assert.equal(c.target_language,"hi");assert.equal(c.system_sha256,hash(""));
    await assert.rejects(createCandidate(webcrypto,{...request,mode:"translate",source:"hi",target:"hi"},bytes(""),"a","documentation"));
});

"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const {run,availability,present}=require("./studio.js");
function mock(state,methods={}) {
    const calls={create:0,destroy:0,availability:0};
    return {calls,api:{async availability(opts){calls.availability++;calls.opts=opts;return state;},async create(opts){calls.create++;calls.createOpts=opts;opts.monitor({addEventListener(_,handler){handler({loaded:0.6});}});return {destroy(){calls.destroy++;},...methods};}}};
}
test("unsupported capability never uses any external fallback",async()=>{
    assert.equal(present({},"prompt"),false);
    assert.equal(await availability({},"prompt"),"unsupported");
    assert.equal((await run({},{mode:"prompt",input:"hello"})).status,"unsupported");
});
test("model download requires activation; stream is accumulated and session destroyed",async()=>{
    const m=mock("downloadable",{async *promptStreaming(){yield "one";yield " two";}});
    const task={mode:"prompt",input:"hello",system:"Answer briefly."};
    assert.equal((await run({LanguageModel:m.api},task,{activated:()=>false})).status,"activation-required");
    assert.equal(m.calls.create,0);
    let progress,updates=[];
    const result=await run({LanguageModel:m.api},task,{activated:()=>true,progress:p=>progress=p,chunk:s=>updates.push(s)});
    assert.equal(result.text,"one two");assert.deepEqual(updates,["one","one two"]);assert.equal(progress,60);
    assert.equal(m.calls.destroy,1);assert.equal(m.calls.createOpts.initialPrompts[0].content,"Answer briefly.");
});
test("summary and translation use corresponding local APIs",async()=>{
    const summary=mock("available",{async summarize(){return "summary";}});
    assert.equal((await run({Summarizer:summary.api},{mode:"summarize",input:"long text"})).text,"summary");
    assert.equal(summary.calls.opts.type,"key-points");
    const tr=mock("available",{async translate(){return "bonjour";}});
    assert.equal((await run({Translator:tr.api},{mode:"translate",input:"hello",source:"en",target:"fr"})).text,"bonjour");
    assert.deepEqual(tr.calls.opts,{sourceLanguage:"en",targetLanguage:"fr"});assert.equal(tr.calls.destroy,1);
    assert.equal((await run({Translator:tr.api},{mode:"translate",input:"hello",source:"en",target:"en"})).status,"error");
});
test("detection has bounded text output and sessions close on failure",async()=>{
    const d=mock("available",{async detect(){return [{detectedLanguage:"en",confidence:0.98}];}});
    assert.equal((await run({LanguageDetector:d.api},{mode:"detect",input:"hello"})).text,"en · 98.0%");
    const m=mock("available",{async prompt(){throw new Error("private");}});
    const response=await run({LanguageModel:m.api},{mode:"prompt",input:"hello",stream:false});
    assert.equal(response.status,"error");assert.doesNotMatch(response.message,/private/);assert.equal(m.calls.destroy,1);
});
test("cancelled and oversized input do not create a session",async()=>{
    const m=mock("available",{async prompt(){return "ok";}});
    const c=new AbortController();c.abort();
    assert.equal((await run({LanguageModel:m.api},{mode:"prompt",input:"hello",signal:c.signal})).status,"cancelled");
    assert.equal((await run({LanguageModel:m.api},{mode:"prompt",input:"x".repeat(12001)})).status,"error");
    assert.equal(m.calls.create,0);
});
test("cancelling an active request releases its session",async()=>{
    const c=new AbortController();
    const m=mock("available",{async prompt(){c.abort();return "cancelled response";}});
    assert.equal((await run({LanguageModel:m.api},{mode:"prompt",input:"hello",stream:false,signal:c.signal})).status,"cancelled");
    assert.equal(m.calls.destroy,1);
});

import test from "node:test"; import assert from "node:assert";
import {makeServer} from "../src/servidor.ts";
test("health demo assess",async()=>{const s=makeServer();await new Promise<void>(r=>s.listen(0,"127.0.0.1",r));const p=(s.address() as any).port;
 try{const h=await (await fetch(`http://127.0.0.1:${p}/api/health`)).json();assert.deepEqual(h,{ok:true,agente:"ara2065",porta:20650});
 const d=await (await fetch(`http://127.0.0.1:${p}/api/demo`)).json();assert.equal(d.score,60.0);
 const r=await (await fetch(`http://127.0.0.1:${p}/api/assess`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({values:d.values})})).json();assert.equal(r.score,d.score);
 const home=await (await fetch(`http://127.0.0.1:${p}/`)).text();assert.ok(home.includes("Democracy and AI Notebook"));
 }finally{s.close();}});

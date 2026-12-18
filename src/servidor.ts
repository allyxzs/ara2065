import {createServer} from "node:http";
import {AGENT,PORT,assess,demo} from "./core.ts";
import {PAGE} from "./pagina.ts";
export function makeServer(){return createServer((req,res)=>{
 const send=(code:number,type:string,body:string)=>{res.writeHead(code,{"Content-Type":type});res.end(body);};
 if(req.url==="/")return send(200,"text/html; charset=utf-8",PAGE);
 if(req.url==="/api/health")return send(200,"application/json",JSON.stringify({ok:true,agente:AGENT,porta:PORT}));
 if(req.url==="/api/demo")return send(200,"application/json",JSON.stringify(demo()));
 if(req.url==="/api/assess"&&req.method==="POST"){let b="";req.on("data",c=>b+=c);req.on("end",()=>{try{const j=JSON.parse(b||"{}");send(200,"application/json",JSON.stringify(assess(j.values??j)));}catch{send(400,"application/json",JSON.stringify({error:"invalid json"}));}});return;}
 send(404,"application/json",JSON.stringify({error:"not found"}));
});}
export function serve(){makeServer().listen(PORT,"127.0.0.1",()=>console.log(`${AGENT} http://127.0.0.1:${PORT}`));}

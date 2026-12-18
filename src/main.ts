import {readFileSync} from "node:fs";
import {AGENT,assess,demoText} from "./core.ts";
import {grafico} from "./grafico.ts";
import {serve} from "./servidor.ts";
const args=process.argv.slice(2).filter((x,i,arr)=>x!=="--lang"&&arr[i-1]!=="--lang");
const cmd=args[0]||"demo";
if(cmd==="--version"||cmd==="version")console.log(AGENT+" 1.0.0");
else if(cmd==="demo")console.log(demoText());
else if(cmd==="grafico")process.stdout.write(grafico());
else if(cmd==="serve")serve();
else if(cmd==="assess"){const j=JSON.parse(readFileSync(args[1],"utf8"));console.log(JSON.stringify(assess(j.values??j),null,2));}
else{console.error("Usage: demo | assess <file.json> | grafico | serve | --version");process.exit(2);}

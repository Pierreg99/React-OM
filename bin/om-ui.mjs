#!/usr/bin/env node
import {readFile} from "node:fs/promises";
const cmd=process.argv[2]??"help";
if(cmd==="--version"){const p=JSON.parse(await readFile(new URL("../package.json",import.meta.url)));console.log(p.version);}
else if(cmd==="help"||cmd==="--help")console.log("OM UI CLI (experimental)\n  --version\n  help");
else {console.error("Unsupported command: "+cmd);process.exitCode=2;}

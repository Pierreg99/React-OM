import {test} from "node:test";
import {h,signal,resolve} from "../src/core.mjs";
import {buildDOM,createRoot} from "../src/dom.mjs";
import {nativePlan} from "../src/native-plan.mjs";
function checks(){
  const assert=(ok,msg)=>{if(!ok)throw new Error(msg);};
  const rejects=(fn)=>{try{fn();return false;}catch{return true;}};
  const cases=[
    ["component and text",()=>assert(resolve(h(({name})=>h("p",null,name),{name:"Omega"})).children[0]==="Omega","component")],
    ["nested children",()=>assert(h("div",null,["a",[null,false,2]]).children.length===2,"flatten")],
    ["signal subscription",()=>{const s=signal(0);let n=0;const stop=s.subscribe(()=>n++);s.set(0);s.set(1);stop();s.set(2);assert(n===1&&s.get()===2,"signal");}],
    ["native protocol",()=>assert(nativePlan(h("View",null,h("Button",{eventId:"inc",label:"+"}))).root.children[0].props.eventId==="inc","native")],
    ["native rejects functions",()=>assert(rejects(()=>nativePlan(h("Button",{eventId:()=>{}}))),"reject function")],
    ["native rejects unknown nodes",()=>assert(rejects(()=>nativePlan(h("script",null))),"reject unknown")],
    ["depth limit",()=>{let n=h("p",null);for(let i=0;i<105;i++)n=h("div",null,n);assert(rejects(()=>resolve(n)),"depth");}],
    ["DOM rejects script",()=>assert(rejects(()=>buildDOM({},resolve(h("script",null)))),"script")],
    ["DOM event and text",()=>{let clicked=0;const doc={createTextNode:text=>({text}),createElement:type=>({type,children:[],append(x){this.children.push(x);},addEventListener(k,v){this[k]=v;}})};const node=buildDOM(doc,resolve(h("button",{onClick:()=>clicked++},"<script>")));node.click();assert(clicked===1&&node.children[0].text==="<script>","event/text");}],
    ["DOM rejects unsafe URL",()=>assert(rejects(()=>buildDOM({createElement:()=>({})},resolve(h("a",{href:"javascript:alert(1)"})))),"URL")]
  ];
  for(const [name,fn] of cases){fn();} return cases.map(([name])=>name);
}
test("10 runtime contract checks",()=>checks());
test("root coalesces updates and disposes",async()=>{const s=signal(0);let paints=0;const host={ownerDocument:{createTextNode:text=>text},replaceChildren(){paints++;}};const root=createRoot(host,()=>String(s.get()),[s]);s.set(1);s.set(2);await Promise.resolve();if(paints!==2)throw Error("coalescing failed");root.dispose();s.set(3);await Promise.resolve();if(paints!==3)throw Error("dispose failed");});

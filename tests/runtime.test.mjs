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
import assert from "node:assert/strict";
import {host} from "./host-fixture.mjs";
const tick=()=>Promise.resolve();
test("root coalesces updates and disposes",async()=>{const s=signal(0);let paints=0;const container=host();const root=createRoot(container,()=>{paints++;return String(s.get());},[s]);const text=container.childNodes[0];s.set(1);s.set(2);await tick();assert.equal(paints,2);assert.equal(text.data,"2");assert.equal(container.childNodes[0],text);root.dispose();s.set(3);await tick();assert.equal(paints,2);assert.equal(container.childNodes.length,0);});
test("keyed reorder preserves node identity",()=>{const c=host();let keys=["a","b","c"];const r=createRoot(c,()=>h("ul",null,keys.map(key=>h("li",{key},key))));const ul=c.childNodes[0], [a,b,d]=ul.childNodes;keys=["c","a","b"];r.render();assert.deepEqual(ul.childNodes,[d,a,b]);keys=["a","d"];r.render();assert.equal(ul.childNodes[0],a);assert.equal(ul.childNodes.length,2);assert.equal(b.parentNode,null);});
test("component keys survive resolution",()=>{const c=host();const Item=({name})=>h("li",null,name);let keys=["a","b"];const r=createRoot(c,()=>h("ul",null,keys.map(name=>h(Item,{key:name,name}))));const ul=c.childNodes[0],a=ul.childNodes[0];keys.reverse();r.render();assert.equal(ul.childNodes[1],a);});
test("listeners replaced and removed",()=>{const c=host();let n=0,p={onClick:()=>n++,title:"a"};const r=createRoot(c,()=>h("button",p,"x"));const b=c.childNodes[0];b.fire("click");p={onClick:()=>n+=10};r.render();b.fire("click");assert.equal(n,11);assert.equal(b.attributes.title,undefined);p={};r.render();b.fire("click");assert.equal(n,11);});
test("validation rejects duplicate keys without DOM mutation",()=>{const c=host();let bad=false;const r=createRoot(c,()=>h("ul",null,h("li",{key:"a"},"a"),h("li",{key:bad?"a":"b"},"b")));const old=c.childNodes[0];bad=true;assert.throws(()=>r.render(),/Duplicate/);assert.equal(c.childNodes[0],old);assert.equal(old.childNodes.length,2);});
test("unsafe URLs and unsupported tags rejected before patch",()=>{const c=host();let n=h("a",{href:"https://example.com"},"ok");const r=createRoot(c,()=>n);const old=c.childNodes[0];for(const href of ["javascript:alert(1)","/\\evil.com","/\t/evil.com"]){n=h("a",{href},"bad");assert.throws(()=>r.render());assert.equal(old.attributes.href,"https://example.com");}n=h("script",null);assert.throws(()=>r.render());assert.equal(c.childNodes[0],old);});
test("unchanged input value preserves edited host value",()=>{const c=host();let n=0;const r=createRoot(c,()=>h("div",null,h("input",{value:"initial"}),h("p",null,n)));const input=c.childNodes[0].childNodes[0];input.value="typing";n++;r.render();assert.equal(c.childNodes[0].childNodes[0],input);assert.equal(input.value,"typing");});
test("tag changes replace only affected branch",()=>{const c=host();let tag="p";const r=createRoot(c,()=>h("div",null,h(tag,null,"x"),h("span",null,"y")));const root=c.childNodes[0],s=root.childNodes[1];tag="h1";r.render();assert.equal(root.childNodes[0].type,"h1");assert.equal(root.childNodes[1],s);});
import {jsx} from "../src/jsx-runtime.mjs";
test("automatic JSX runtime maps children and key",()=>{const node=jsx("p",{children:["a",2]},0);assert.equal(node.props.key,0);assert.deepEqual(node.children,["a",2]);});

import {resolve} from "./core.mjs";

const tags=new Set("div span main section h1 h2 p button label input ul li strong a".split(" "));
const attrs=new Set("id title placeholder role aria-label aria-live".split(" "));
const events=new Set(["onClick","onInput","onChange"]);
const keyOf=n=>typeof n==="string"?undefined:n.props.key;
const kind=n=>typeof n==="string"?"#text":n.type;
function validate(node){
  if(typeof node==="string")return;
  if(!tags.has(node.type))throw new TypeError("Unsupported tag: "+node.type);
  for(const [k,v] of Object.entries(node.props)){
    if(k==="key"&&(typeof v==="string"||typeof v==="number"&&Number.isFinite(v)))continue;
    if(events.has(k)&&typeof v==="function")continue;
    if(k==="className"||attrs.has(k)) {if(typeof v==="string"||typeof v==="number")continue;}
    if(k==="disabled"&&typeof v==="boolean")continue;
    if(k==="value"&&node.type==="input"&&(typeof v==="string"||typeof v==="number"))continue;
    if(k==="href"&&node.type==="a"&&typeof v==="string"&&(/^https?:\/\//i.test(v)||/^\/(?![\/\\])/.test(v))&&!/[\x00-\x20\x7f\\]/.test(v))continue;
    throw new TypeError("Unsupported DOM prop: "+k);
  }
  const keys=new Set();
  for(const c of node.children){const k=keyOf(c);if(k!==undefined){if(keys.has(k))throw new TypeError("Duplicate sibling key");keys.add(k);}validate(c);}
}
function apply(el,k,old,next){
  if(k==="key")return;
  if(events.has(k)){
    const event=k.slice(2).toLowerCase();
    if(old!==undefined)el.removeEventListener(event,old);
    if(next!==undefined)el.addEventListener(event,next);
  }else if(k==="className")el.className=next===undefined?"":String(next);
  else if(k==="disabled")el.disabled=next===true;
  else if(k==="value"){const value=next===undefined?"":String(next);if(el.value!==value)el.value=value;}
  else if(next===undefined)el.removeAttribute(k);
  else el.setAttribute(k,String(next));
}
function props(el,old,next){
  for(const k of Object.keys(old))if(!Object.hasOwn(next,k))apply(el,k,old[k],undefined);
  for(const k of Object.keys(next))if(!Object.hasOwn(old,k)||!Object.is(old[k],next[k]))apply(el,k,old[k],next[k]);
}
function mount(doc,node){
  if(typeof node==="string")return {node,el:doc.createTextNode(node),children:[]};
  const el=doc.createElement(node.type);props(el,{},node.props);
  const children=node.children.map(c=>mount(doc,c));for(const c of children)el.append(c.el);
  return {node,el,children};
}
function patch(doc,record,node){
  if(!record||kind(record.node)!==kind(node)||keyOf(record.node)!==keyOf(node))return mount(doc,node);
  if(typeof node==="string"){if(record.node!==node)record.el.data=node;return {...record,node};}
  props(record.el,record.node.props,node.props);
  const keyed=new Map(),unkeyed=[];
  for(const c of record.children){const k=keyOf(c.node);if(k===undefined)unkeyed.push(c);else keyed.set(k,c);}
  let i=0;
  const children=node.children.map(n=>patch(doc,keyOf(n)===undefined?unkeyed[i++]:keyed.get(keyOf(n)),n));
  const retained=new Set(children.map(c=>c.el));
  for(const c of record.children)if(!retained.has(c.el))record.el.removeChild(c.el);
  for(let j=0;j<children.length;j++){const el=children[j].el;const at=record.el.childNodes[j]??null;if(at!==el)record.el.insertBefore(el,at);}
  return {node,el:record.el,children};
}
export function createRoot(container,view,sources=[]){
  let disposed=false,scheduled=false,record;
  function paint(){
    if(disposed)return;
    const node=resolve(view());validate(node);
    const next=patch(container.ownerDocument,record,node);
    if(!record||record.el!==next.el)container.replaceChildren(next.el);
    record=next;
  }
  function schedule(){if(disposed||scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;paint();});}
  paint();const stops=sources.map(s=>s.subscribe(schedule));
  return {render:paint,dispose(){if(disposed)return;disposed=true;stops.forEach(stop=>stop());container.replaceChildren();record=undefined;}};
}

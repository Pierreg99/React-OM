import {resolve} from "./core.mjs";

export function buildDOM(doc,node) {
  if(typeof node==="string")return doc.createTextNode(node);
  if(!["div","span","main","section","h1","h2","p","button","label","input","ul","li","strong","a"].includes(node.type))throw new TypeError("Unsupported tag: "+node.type);
  const el=doc.createElement(node.type);
  for(const [key,value] of Object.entries(node.props)){
    if(key==="key"&&(typeof value==="string"||typeof value==="number"&&Number.isFinite(value)))continue;
    if(["onClick","onInput","onChange"].includes(key)&&typeof value==="function")el.addEventListener(key.slice(2).toLowerCase(),value);
    else if(key==="className")el.className=String(value);
    else if(key==="disabled"&&typeof value==="boolean")el.disabled=value;
    else if(key==="value"&&node.type==="input")el.value=String(value);
    else if(["id","title","placeholder","role","aria-label","aria-live"].includes(key))el.setAttribute(key,String(value));
    else if(key==="href"&&node.type==="a"&&typeof value==="string"&&(/^https?:\/\//i.test(value)||/^\/(?![\/\\])/.test(value))){if(/[\x00-\x20\x7f\\]/.test(value))throw new TypeError("Unsafe href");el.setAttribute(key,value);}
    else throw new TypeError("Unsupported DOM prop: "+key);
  }
  for(const child of node.children)el.append(buildDOM(doc,child));
  return el;
}

export {createRoot} from "./reconcile.mjs";

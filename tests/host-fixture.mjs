export function host(){
  class N{
    constructor(type,data=""){this.type=type;this.data=data;this.childNodes=[];this.parentNode=null;this.attributes={};this.handlers=new Map();this.value="";}
    append(n){this.insertBefore(n,null);}
    insertBefore(n,b){if(n===b)return;if(n.parentNode)n.parentNode.removeChild(n);const i=b===null?this.childNodes.length:this.childNodes.indexOf(b);if(i<0)throw Error("missing sibling");this.childNodes.splice(i,0,n);n.parentNode=this;}
    removeChild(n){const i=this.childNodes.indexOf(n);if(i<0)throw Error("missing node");this.childNodes.splice(i,1);n.parentNode=null;}
    replaceChildren(...nodes){for(const n of [...this.childNodes])this.removeChild(n);for(const n of nodes)this.append(n);}
    setAttribute(k,v){this.attributes[k]=v;}
    removeAttribute(k){delete this.attributes[k];}
    addEventListener(k,v){if(!this.handlers.has(k))this.handlers.set(k,new Set());this.handlers.get(k).add(v);}
    removeEventListener(k,v){this.handlers.get(k)?.delete(v);}
    fire(k){for(const f of this.handlers.get(k)??[])f();}
  }
  const root=new N("root");root.ownerDocument={createElement:t=>new N(t),createTextNode:t=>new N("#text",t)};return root;
}

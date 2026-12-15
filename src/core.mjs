export function h(type, props, ...children) {
  if(typeof type!=="string" && typeof type!=="function") throw new TypeError("Invalid component");
  return Object.freeze({type,props:Object.freeze({...props}),children:Object.freeze(children.flat(Infinity).filter(x=>x!=null&&typeof x!=="boolean"))});
}

export function signal(initial) {
  let value=initial; const listeners=new Set();
  return Object.freeze({get:()=>value,set(next){if(Object.is(value,next))return;value=next;for(const listener of [...listeners])listener();},subscribe(fn){listeners.add(fn);return ()=>listeners.delete(fn);}});
}

export function resolve(node, depth=0) {
  if(depth>100)throw new RangeError("Tree too deep");
  if(typeof node==="string"||typeof node==="number")return String(node);
  if(!node||typeof node!=="object"||!Array.isArray(node.children))throw new TypeError("Invalid tree");
  if(typeof node.type==="function"){
    const child=resolve(node.type({...node.props,children:node.children}),depth+1);
    if(Object.hasOwn(node.props,"key")&&typeof child!=="string")return {...child,props:{...child.props,key:node.props.key}};
    return child;
  }
  if(typeof node.type!=="string")throw new TypeError("Invalid host element");
  return {type:node.type,props:node.props,children:node.children.map(x=>resolve(x,depth+1))};
}

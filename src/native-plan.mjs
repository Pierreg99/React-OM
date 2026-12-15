import {resolve} from "./core.mjs";

export function nativePlan(node) {
  const resolved=resolve(node);
  function visit(n){
    if(typeof n==="string")return {type:"Text",props:{text:n},children:[]};
    if(!["View","Text","Button","TextInput","ScrollView"].includes(n.type))throw new TypeError("Unsupported native type: "+n.type);
    const props={};
    for(const [k,v] of Object.entries(n.props)){
      if(!["id","text","label","value","eventId","accessibilityLabel"].includes(k)||typeof v!=="string")throw new TypeError("Unsupported native prop: "+k);
      props[k]=v;
    }
    return {type:n.type,props,children:n.children.map(visit)};
  }
  return {protocol:1,root:visit(resolved)};
}

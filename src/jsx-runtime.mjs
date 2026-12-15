import {h} from "./core.mjs";
export function jsx(type,props,key){
  const {children,...rest}=props??{};
  if(key!==undefined)rest.key=key;
  return h(type,rest,children);
}
export const jsxs=jsx;

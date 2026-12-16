export type Key=string|number;
export type Child=VNode|string|number|boolean|null|undefined|readonly Child[];
export type Component<P=Record<string,unknown>>=(props:P & {children:readonly Child[]})=>Child;
export interface VNode {readonly type:string|Component<any>;readonly props:Readonly<Record<string,unknown>>;readonly children:readonly Child[]}
export declare function h(type:string|Component<any>,props:Record<string,unknown>|null,...children:Child[]):VNode;
export interface Signal<T>{get():T;set(value:T):void;subscribe(listener:()=>void):()=>void}
export declare function signal<T>(value:T):Signal<T>;
export declare function resolve(node:Child,depth?:number):unknown;

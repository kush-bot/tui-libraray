import type { ParentLayoutInfo } from "./layout-result.js";

export interface Constrainsts{
    minWidth:number,
    maxWidth:number,
    minHeight:number,
    maxHeight:number,
    parentLayoutInfo:ParentLayoutInfo
}
import type { Widget } from "../../components/widget.js";
import type { Size } from "./size.js";



export interface ParentLayoutInfo{
    size:Size
}

export interface LayoutResult{
    widget:Widget,
    x:number,
    y:number,
    parentLayoutInfo:ParentLayoutInfo;
    size:Size
    children:LayoutResult[]
}
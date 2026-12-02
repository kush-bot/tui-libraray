import type { Widget } from "../../components/widget.js";
import type { Size } from "./size.js";

export interface LayoutResult{
    widget:Widget,
    x:number,
    y:number,
    size:Size
    children:LayoutResult[]
}
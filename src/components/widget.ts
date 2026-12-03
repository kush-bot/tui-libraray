import type { Constrainsts } from "../engine/layout/constraints.js";
import type { LayoutResult, ParentLayoutInfo } from "../engine/layout/layout-result.js";
import type ScreenBuffer from "../screen/screenBuffer.js";
import type Terminal from "../terminal/terminal.js";

export abstract class Widget{
    abstract draw(buffer:ScreenBuffer,x:number,y:number):any;
    abstract layout(constrainsts:Constrainsts,x:number,y:number,):LayoutResult;
    abstract paint(screen:ScreenBuffer,x:number,y:number,parentLayoutInfo:ParentLayoutInfo):void;
}
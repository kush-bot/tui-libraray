import type { Widget } from "../../components/widget.js";
import type { Constrainsts } from "./constraints.js";

export class LayoutEngine{


    constructor(){

    }

    calculate(
        rootWidget:Widget,
        totalWidth:number,
        totalHeight:number
    ){
        const constrains:Constrainsts={
            minWidth:0,
            maxWidth:totalWidth,
            minHeight:0,
            maxHeight:totalHeight
        }


        return rootWidget.layout(constrains,0,0);
    }

}
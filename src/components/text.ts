import type { Constrainsts } from "../engine/layout/constraints.js";
import type { LayoutResult } from "../engine/layout/layout-result.js";
import type ScreenBuffer from "../screen/screenBuffer.js";
import { Widget } from "./widget.js";

interface ITextConfig{
    size?:Number,
    content:String,
    word_spacing?:Number | undefined
}

export class Text extends Widget implements ITextConfig{
    size:Number;
    content: String;
    word_spacing: Number | undefined ;

    constructor(config:ITextConfig){
        super()
        this.content = config.content;
        this.size = config.size ?? 10;
        this.word_spacing = config.word_spacing ?? 1;
    }


    layout(constrainsts: Constrainsts, x: number, y: number): LayoutResult {
        return {}
    }
 

    draw(buffer: ScreenBuffer, x: number, y: number) {
        
    }
}
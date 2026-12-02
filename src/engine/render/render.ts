import ScreenBuffer from "../../screen/screenBuffer.js";
import Terminal from "../../terminal/terminal.js";
import type { LayoutResult } from "../layout/layout-result.js"; 
import type { Cell } from "../../types.js";


export default class Render{
    private terminal?:Terminal;
    private screen?:ScreenBuffer;


    constructor(){
        let tryterminal  = Terminal.Instance();
        if(!tryterminal.ok){
            return;
        }

        this.terminal = tryterminal.unpack();
        this.screen = ScreenBuffer.getInstance();
    }


    render(root:LayoutResult | void){
        if(root === undefined || root === null){
            return;
        }
        root.widget.paint(this.screen!,root.x,root.y);
        this.terminal?.printScreen()

        for(let child of root.children){
            this.render(child.widget.paint(this.screen!,root.x,root.y));
        }
        
    }


    traverse(widget:LayoutResult){

        if(widget === undefined ||  widget.children === undefined){
            return
        }
        console.log("widget : ",widget.widget, " x: ",widget.x," y ",widget.y);

        for(const child of widget.children){
            this.traverse(child);
        }
        
    }

}
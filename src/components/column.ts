import type { Constrainsts } from "../engine/layout/constraints.js";
import type { LayoutResult, ParentLayoutInfo } from "../engine/layout/layout-result.js";
import { Position } from "./properties/layout.js";
import { Widget } from "./widget.js";
import type { Size } from "../engine/layout/size.js";
import type Terminal from "../terminal/terminal.js";
import ScreenBuffer from "../screen/screenBuffer.js";
import { Colors } from "./properties/colors.js";
import { CrossAlognment, MainAlignment, type BackGroundcolorType, type Cell } from "../types.js";

interface IColumnConfig {
    padding?: number;
    children: Array<Widget>,
    width?: number,
    height?: number,
    bgcolor?: BackGroundcolorType,
    mainAxisAlignment: MainAlignment,
    crossAxisAligment: CrossAlognment

}


export class Column extends Widget implements IColumnConfig {

    public children: Array<Widget> = []
    public padding: number;
    public width?: number;
    public height?: number;
    public bgcolor: BackGroundcolorType;
    public mainAxisAlignment: MainAlignment;
    public crossAxisAligment: CrossAlognment;


    constructor(config: IColumnConfig) {
        super()
        this.padding = config.padding ?? 10;
        this.children = config.children
        this.width = config.width ?? 10;
        this.height = config.height ?? 20;
        this.bgcolor = config.bgcolor ?? Colors.background.Default
        this.mainAxisAlignment = config.mainAxisAlignment ?? MainAlignment.Start,
            this.crossAxisAligment = config.crossAxisAligment ?? CrossAlognment.Start;
    }


    layout(constrainsts: Constrainsts, x: number, y: number): LayoutResult {
        const padding = this.padding;


        let currentX = x + padding * 2;
        let currentY = y + padding * 2;
        let currentSize: Size = {
            width: this.width!,
            height: this.height!
        };

        let totalWidth = constrainsts.maxWidth;
        let totalHeight = constrainsts.minHeight;
        let childLayoutResult = []


        for (const child of this.children) {
            let availableWidth = totalWidth - (currentSize.width - padding * 2);
            let availableHeight = totalHeight - (currentSize.height - padding * 2);


            let childConstraints: Constrainsts = {
                minWidth: 0,
                maxWidth: availableWidth,
                minHeight: 0,
                maxHeight: availableHeight,
                parentLayoutInfo: {
                    size: currentSize
                }
            };


            childLayoutResult.push(child.layout(childConstraints, currentX, currentY));

        }

        return {
            widget: this,
            x,
            y,
            size: currentSize,
            children: childLayoutResult,
            parentLayoutInfo: constrainsts.parentLayoutInfo

        }
    }



    draw(buffer: ScreenBuffer, x: number, y: number) {

    }



    paint(screen: ScreenBuffer, x: number, y: number): void {
        for (let i = 0; i < this.width!; i++) {
            for (let j = 0; j < this.height!; j++) {
                screen.setCell({
                    character: " ",
                    backgroundColor: this.bgcolor,
                    foregroundColor: Colors.foreground.Default,
                }, x + i, y + j);
            }
        }
    }




}
import ScreenBuffer from "../../screen/screenBuffer.js";
import Terminal from "../../terminal/terminal.js";
import type { LayoutResult } from "../layout/layout-result.js";
import type { Cell } from "../../types.js";


export default class Render {
    private terminal?: Terminal;
    private screen?: ScreenBuffer;


    constructor() {
        let tryterminal = Terminal.Instance();
        if (!tryterminal.ok) {
            return;
        }

        this.terminal = tryterminal.unpack();
        this.screen = ScreenBuffer.getInstance();
    }

    render(root: LayoutResult) {
        if (!root || !this.screen) return;
        this.paintTree(root);
        this.terminal?.clearScreen();
        this.terminal?.printScreen();
    }

    private paintTree(node: LayoutResult) {
        node.widget.paint(this.screen!, node.x, node.y, node.parentLayoutInfo);
        for (const child of node.children) {
            this.paintTree(child);
        }
    }


    traverse(widget: LayoutResult) {

        if (widget === undefined || widget.children === undefined) {
            return
        }
        console.log("widget : ", widget.widget, " x: ", widget.x, " y ", widget.y);

        for (const child of widget.children) {
            this.traverse(child);
        }

    }

}
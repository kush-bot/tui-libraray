import { Colors } from "../components/properties/colors.js";
import Terminal from "../terminal/terminal.js";
import type { Cell } from "../types.js";

export default class ScreenBuffer {
    public static screen = new ScreenBuffer();

    cells: Cell[][];
    private constructor() {
        const [width, height] = Terminal.getWindowSize();

        this.cells = Array.from(
            { length: height },
            () => Array.from(
                { length: width },
                () => ({
                    character: " ",
                    foregroundColor: Colors.background.Black,
                    backgroundColor: Colors.foreground.Black,
                    bold: false,
                    underline: false

                })
            )
        )

    }



    static getInstance() {

        return ScreenBuffer.screen;
    }


    setCell(cell: Cell, x: number, y: number) {
        if (y >= 0 && y < this.cells.length && x >= 0 && x < this.cells[y]!.length) {
            this.cells[y]![x] = cell;
        }
    }


    getScreen() {
        return this.cells;
    }


    printScreen() {
        for (const cell of this.cells) {
            console.log(cell)
        }
    }
}



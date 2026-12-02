import { TerminalError } from "./erros/terminal-error.js";
import type { Cell, Result } from "../types.js";
import { Ok, Err } from '../types.js';
import ScreenBuffer from "../screen/screenBuffer.js";
import type { ReadStream, WriteStream } from "node:tty";
import { profile } from "node:console";
import { Colors } from "../components/properties/colors.js";


interface TerminalSize {
    width: number,
    height: number
}

export default class Terminal {
    static stdin: ReadStream = process.stdin;
    static stdout: WriteStream = process.stdout;

    private screen: ScreenBuffer;
    private size: TerminalSize;

    private constructor() {

        this.size = {
            width: Terminal.stdout.columns,
            height: Terminal.stdout.rows
        };

        this.screen = ScreenBuffer.getInstance();
    }

    static Instance(): Result<Terminal, TerminalError> {
        if (!this.stdin.isTTY) {
            return Err(
                new TerminalError(111, "Terminal is not in tty context")
            );
        }

        return Ok(new Terminal())

    }


    static getWindowSize(): [number, number] {
        return Terminal.stdout.getWindowSize();
    }


    clearScreen() {
        Terminal.stdout.cursorTo(0, 0);
        Terminal.stdout.clearScreenDown();
    }

    moveTo(x: number, y: number) {
        Terminal.stdout.cursorTo(x, y);
    }

    colorize(text: string, fg: number, bg: number) {
        return `\x1b[${fg};${bg}m${text}\x1b[0m`;
    }

    writeColor(dats: string) {
        process.stdout.write(dats)
    }

    printCell(cell:Cell){
        Terminal.stdout.write(this.colorize(cell!.character,cell!.foregroundColor,cell!.backgroundColor));
    }


    printScreen() {
        for(let i=0; i<this.size.height-1; i++){
            for(let j=0; j<this.size.width-1; j++){

                this.moveTo(j,i);
    
                const cell = this.screen.cells[i]![j];


                if(cell ==undefined){
                    return;
                }                 
                
                this.printCell(cell);

            }
        }


        setTimeout(() => {
            
        }, 10000);
    }




}
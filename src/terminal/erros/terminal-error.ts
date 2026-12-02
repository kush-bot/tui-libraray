interface ITerminalError{
    code:number,
    message:string
}

export class TerminalError extends Error implements ITerminalError {
    code!: number;
    constructor(code:number,message:string){
        super(message);
        this.name = "Terminal Error"
    }
}





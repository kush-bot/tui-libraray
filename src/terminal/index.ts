
class TerminalError extends Error{
    constructor(message:string){
        super(message)
    }
}


const error = new TerminalError("stdin is not a tty");


console.log(error)
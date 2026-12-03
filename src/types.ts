import type { Colors } from "./components/properties/colors.js";

export type Result<T, E> =
    {
        ok: true,
        unpack: () => T;

    } | {
        ok: false,
        unpack: () => E
    };


export function Ok<T>(value:T):Result<T,never>{
    return {ok:true,unpack() {
        return value;
    },}
};

export function Err<E>(value:E):Result<never,E>{
    return {ok:false,unpack(){
        return value
    }}
}

export interface Cell{
    character:string,
    foregroundColor?:any,
    backgroundColor?:any
    bold?:boolean,
    underline?:boolean
}

export type BackGroundcolorType =  typeof Colors.background[keyof typeof Colors.background ] |  typeof Colors.foreground[keyof typeof Colors.foreground ]


export enum MainAlignment  {
    Start,
    Center,
    End
}


export enum CrossAlognment{
    Start=0,
    Center,
    End
}
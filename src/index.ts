import { channel } from "node:diagnostics_channel";
import { Column } from "./components/column.js"
import { Colors } from "./components/properties/colors.js";
import { Text } from "./components/text.js"
import { LayoutEngine } from "./engine/layout/layout.js"
import Render from "./engine/render/render.js";
import ScreenBuffer from "./screen/screenBuffer.js";
import Terminal from "./terminal/terminal.js";

const app = new Column({
    width:30,
    height:30,
    bgcolor:Colors.background.Yellow,
    children:[
        new Column({
            width:10,
            height:10,
            bgcolor:Colors.background.Green,
            children:[]
            
        })
    ]
})

const engine = new LayoutEngine();
const layout = engine.calculate(app,Terminal.getWindowSize()[0],Terminal.getWindowSize()[1]);
console.dir(layout,{depth:null});
const render = new Render();
render.render(layout);



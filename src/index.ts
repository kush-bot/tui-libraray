import { Column } from "./components/column.js"
import { Colors } from "./components/properties/colors.js";
import { LayoutEngine } from "./engine/layout/layout.js"
import Render from "./engine/render/render.js";
import Terminal from "./terminal/terminal.js";
import { CrossAlognment, MainAlignment } from "./types.js";

const app = new Column({
    width:286,
    height:86,
    bgcolor:Colors.background.Yellow,
    mainAxisAlignment:MainAlignment.End,
    crossAxisAligment:CrossAlognment.End,
    children:[
        new Column({
            width:146,
            height:43,
            bgcolor:Colors.background.Green,
            mainAxisAlignment:MainAlignment.Start,
            crossAxisAligment:CrossAlognment.Start,
            children:[
                     
            ]
            
        }),
    ]
}) 

const engine = new LayoutEngine();
const layout = engine.calculate(app,Terminal.getWindowSize()[0],Terminal.getWindowSize()[1]);
// console.log("the Widget ",layout.widget);
// console.log("X position ",layout.x);
// console.log("the y position ",layout.y);
// console.log("the size " ,layout.size);
// console.dir(`the children info ${layout.children}`, {depth:null})
const render = new Render();
render.render(layout);



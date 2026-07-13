// repl.js actually refers to repl.ts
//import { startREPL } from "./repl.js";


//function main() {
  //startREPL();
//}

//main();
import { initState } from "./state.js";
import { startREPL } from "./repl.js";

const state = initState();

startREPL(state);

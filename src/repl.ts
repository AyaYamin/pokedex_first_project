//import readline from "readline";
//import { getCommands } from "./commands.js";
//import type { CLICommand } from "./command.js";
import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .trim()
    .toLowerCase()
    .split(" ")
    .filter(word => word !== "");
}


//export function startREPL() {
export function startREPL(state: State) {
/*
  const commands: Record<string, CLICommand> = getCommands();

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });
*/

  state.rl.prompt();


  state.rl.on("line",async  (input: string) => {

    const words = cleanInput(input);

    if(words.length === 0){
      state.rl.prompt();
      return;
    }


    const command = state.commands[words[0]];


    if(command){
      try {
       //   await  command.callback(state);
       await command.callback(state, ...words.slice(1));
      }
      catch(err){
        console.log(err);
      }
    }
    else{
      console.log("Unknown command");
    }


//    state.rl.prompt();
if (!state.rl.close) {
  state.rl.prompt();
}

  });
}

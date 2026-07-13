//import type { CLICommand } from "./command.js";
import type { State } from "./state.js";

export async  function commandHelp(state: State): Promise<void> {
  // ...


//export function commandHelp(commands: Record<string, CLICommand>) {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:\n");

  for (const command of Object.values(state.commands)) {
    console.log(`${command.name}: ${command.description}`);
  }
}

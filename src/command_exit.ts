import type { State } from "./state.js";

export async   function commandExit(state: State): Promise<void> {

//export function commandExit() {
  console.log("Closing the Pokedex... Goodbye!");

 // process.exit(0);
state.rl.close();
}

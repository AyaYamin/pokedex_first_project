import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
import type { Pokemon } from "./pokeapi.js";
//import { Cache } from "./pokecache.js";
import { Cache as PokeCache } from "./pokecache.js";
//import { CommandRegistry } from "./commands.js";

export type CLICommand = {
  name: string;
  description: string;
  //callback: (state: State) => Promise<void>;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokedex: Record<string, Pokemon>;
  api: PokeAPI;
//commands: CommandRegistry;
  nextLocationsURL?: string;
  prevLocationsURL?: string;
//  cache:Cache;
cache: PokeCache;
};


export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });
  //const cache = new Cache(5 * 60 * 1000);
const cache = new PokeCache(5 * 60 * 1000);
  const commands = getCommands();
  const api = new PokeAPI(cache);
const pokedex: Record<string, Pokemon> = {};
  return {
    rl,
    commands,
  pokedex: {},
       api,
    nextLocationsURL: undefined,
    prevLocationsURL: undefined,
    cache,

  };
}

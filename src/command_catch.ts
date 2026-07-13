import { State } from "./state.js";

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a Pokémon name.");
    return;
  }

  const name = args[0];

  console.log(`Throwing a Pokeball at ${name}...`);

  const pokemon = await state.api.fetchPokemon(name);

  // Higher base_experience = harder to catch
  const catchChance = Math.max(0.1, 1 - pokemon.base_experience / 400);

  if (Math.random() < catchChance) {
    console.log(`${pokemon.name} was caught!`);
    state.pokedex[pokemon.name] = pokemon;
   console.log("You may now inspect it with the inspect command.");
  } else {
    console.log(`${pokemon.name} escaped!`);
  }
}

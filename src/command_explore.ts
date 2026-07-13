//import { State } from "../state";
import { State } from "./state.js";


export async function commandExplore(
  state: State,
  ...args: string[]
): Promise<void> {

  if (args.length === 0) {
    console.log("Please provide a location area");
    return;
  }

  const area = args[0];

  console.log(`Exploring ${area}...`);

  const url = `https://pokeapi.co/api/v2/location-area/${area}`;

  let data;

  const cached = state.cache.get(url);

  if (cached) {
    data = cached;
  } else {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch location area: ${response.status}`);
    }

    data = await response.json();

    state.cache.add(url, data);
  }


  console.log("Found Pokemon:");

  for (const encounter of data.pokemon_encounters) {
    console.log(` - ${encounter.pokemon.name}`);
  }
}

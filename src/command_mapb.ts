import type { State } from "./state.js";


export async function commandMapB(state: State): Promise<void> {

  if (!state.prevLocationsURL) {
    console.log("you're on the first page");
    return;
  }


  const locations = await state.api.fetchLocations(
    state.prevLocationsURL
  );


  for (const location of locations.results) {
    console.log(location.name);
  }


  state.nextLocationsURL = locations.next ?? undefined;
  state.prevLocationsURL = locations.previous ?? undefined;
}

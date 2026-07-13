import { State } from "./state.js";

export type CLICommand = {
  name: string;
  description: string;
  //callback: (commands: Record<string, CLICommand>) => void;
   callback: (state: State, ...args: string[]) => Promise<void>;
};

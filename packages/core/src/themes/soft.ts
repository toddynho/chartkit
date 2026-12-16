import { auto, registerPreset } from "../theme";

export { softLight, softDark } from "./soft-colors";

/** Same tokens as auto. The default entry already aliases this name. */
export const soft = registerPreset("soft", auto);

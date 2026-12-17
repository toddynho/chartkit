import { softDark, softLight } from "./soft-colors";

/** Small series labels need 4.5:1 on both the card and surface. */
export const softLabelLight = ["#0066cc", "#ca2444", "#07795e", "#7050be", "#af4b00", "#236797", softLight[6], softLight[7]] as const;
export const softLabelDark = [...softDark.slice(0, 7), "#9f8aff"];

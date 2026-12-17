/** Soft uses the same series order for strokes and fills in both color schemes. */
const blue = "#2386fe";
const sky = "#58a9ff";
export const softAccent = `light-dark(${blue}, ${sky})`;
export const softLight = [blue, "#fa4c62", "#229b80", "#8568de", "#dd6e18", "#3280b2", "#c7237f", "#584fb9"] as const;
export const softDark = [sky, "#fa6e72", "#45dbb7", "#ba8de2", "#fca540", "#98d0ef", "#f376c0", "#8c6def"] as const;

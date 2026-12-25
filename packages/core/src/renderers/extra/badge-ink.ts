/** Choose black or white for each hex accent, including both sides of light-dark(). */
export function badgeInk(accent: string): string {
  const ink = accent.replace(/#([\da-f]{6})\b/gi, (_, hex) => {
    const bits = parseInt(hex, 16);
    const channel = (shift: number) => ((((bits >> shift) & 255) / 255 + 0.055) / 1.055) ** 2.4;
    return channel(16) * 0.2126 + channel(8) * 0.7152 + channel(0) * 0.0722 > 0.18 ? "#000" : "#fff";
  });
  return ink === accent ? "#fff" : ink;
}

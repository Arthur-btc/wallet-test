export function isLightColor(color: string): boolean {
  let r: number, g: number, b: number;
  color = color.trim();

  if (color.startsWith("#")) {
    let hex = color.slice(1);
    if (hex.length === 3) {
      hex = hex.split("").map((c) => c + c).join("");
    }
    if (hex.length !== 6) return false;
    r = parseInt(hex.slice(0, 2), 16);
    g = parseInt(hex.slice(2, 4), 16);
    b = parseInt(hex.slice(4, 6), 16);
  } else if (color.startsWith("rgb")) {
    const parts = color
      .replace(/rgba?\(/, "")
      .replace(")", "")
      .split(",")
      .map((v) => parseFloat(v.trim()));
    [r, g, b] = parts;
  } else {
    return false;
  }

  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 128;
}
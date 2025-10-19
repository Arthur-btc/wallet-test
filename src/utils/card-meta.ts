export type CardBrand =
  | "visa"
  | "mastercard"
  | "amex"
  | "elo"
  | "diners"
  | "maestro"
  | "unknown";

export type CardType = "credit" | "debit" | "prepaid" | "unknown";

function onlyDigits(s: string) {
  return s.replace(/\D/g, "");
}

function inRange(prefix: number, min: number, max: number) {
  return prefix >= min && prefix <= max;
}

export function detectCardBrand(cardNumber: string): CardBrand {
  const digits = onlyDigits(cardNumber);
  if (!digits) return "unknown";

  const d1 = Number(digits.slice(0, 1));
  const d2 = Number(digits.slice(0, 2));
  const d3 = Number(digits.slice(0, 3));
  const d4 = Number(digits.slice(0, 4));
  const d6 = Number(digits.slice(0, 6));

  if (d1 === 4) return "visa";
  if (d2 === 34 || d2 === 37) return "amex";
  if (inRange(d2, 51, 55)) return "mastercard";
  if (inRange(d4, 2221, 2720)) return "mastercard";
  if (inRange(d3, 300, 305) || d2 === 36 || d2 === 38 || d2 === 39) return "diners";
  if ([5018, 5020, 5038, 6304, 6759, 6761, 6762, 6763].includes(d4)) return "maestro";

  const eloPrefixes = [
    401178, 401179, 431274, 438935, 451416,
    457393, 457631, 504175, 504176, 504191,
    506699, 506778, 627780, 636297, 636368,
  ];
  if (eloPrefixes.includes(d6)) return "elo";

  return "unknown";
}

export type CardMetadata =  {
      brand: CardBrand
      displayName?: string | null
      colors: readonly string[]
      cardType: CardType
      logo: CardBrand
    }


export function getCardMeta(cardNumberOrBrand: string | CardBrand): CardMetadata {
  let brand: CardBrand;

  if (typeof cardNumberOrBrand === "string" && cardNumberOrBrand.match(/^\d/)) {
    brand = detectCardBrand(cardNumberOrBrand);
  } else if (
    typeof cardNumberOrBrand === "string" &&
    !["visa", "mastercard", "amex", "elo", "diners", "maestro"].includes(cardNumberOrBrand)
  ) {
    brand = "unknown";
  } else {
    brand = cardNumberOrBrand as CardBrand;
  }

  const metaMap = {
    visa: { displayName: "Visa", colors: ["#1a4fb4"], cardTypeGuess: "credit", logo: "visa" },
    mastercard: { displayName: "Mastercard", colors: ["#ff5f00", "#eb001b"], cardTypeGuess: "credit", logo: "mastercard" },
    amex: { displayName: "American Express", colors: ["#2e9fbd"], cardTypeGuess: "credit", logo: "amex" },
    elo: { displayName: "Elo", colors: ["#6b2b9a", "#ff8a00"], cardTypeGuess: "credit", logo: "elo" },
    diners: { displayName: "Diners Club", colors: ["#6b6b6b"], cardTypeGuess: "credit", logo: "diners" },
    maestro: { displayName: "Maestro", colors: ["#003087", "#cc0000"], cardTypeGuess: "debit", logo: "maestro" },
    unknown: { displayName: null, colors: ["#4b5563"], cardTypeGuess: "unknown", logo: "unknown" },
  } as const;

  const meta = metaMap[brand] ?? metaMap.unknown;

  return {
    brand: meta === metaMap.unknown ? "unknown" : brand,
    displayName: meta.displayName,
    colors: meta.colors,
    cardType: meta.cardTypeGuess,
    logo: meta.logo,
  };
}
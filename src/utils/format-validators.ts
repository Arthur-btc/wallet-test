export function isValidCardNumber(cardNumber: string): boolean {
  const sanitized = cardNumber.replace(/\D/g, "");
  if (sanitized.length < 13 || sanitized.length > 19) return false;

  let sum = 0;
  let shouldDouble = false;

  // Luhn
  for (let i = sanitized.length - 1; i >= 0; i--) {
    let digit = parseInt(sanitized.charAt(i), 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

export function formatCardNumber(cardNumber: string): string {
  return cardNumber
    .replace(/\D/g, "")
    .replace(/(\d{4})/g, "$1 ")
    .trim();
}

export function maskCardNumber(
  input: string,
  showLast = 4,
  maskChar = "•",
  preserveFormatting = true,
  groupSize = 4
): string {
  const digitsOnly = input.replace(/\D/g, "");
  if (digitsOnly.length <= showLast) return digitsOnly;

  const toMask = digitsOnly.length - showLast;

  if (preserveFormatting) {
    let maskedCount = 0;
    let out = "";
    for (const ch of input) {
      if (/\d/.test(ch)) {
        if (maskedCount < toMask) {
          out += maskChar;
          maskedCount++;
        } else {
          out += ch;
        }
      } else {
        out += ch;
      }
    }
    // caso input não tenha nenhum separador, garantimos que os últimos dígitos aparecem
    if (maskedCount < toMask) {
      const remainingMaskNeeded = toMask - maskedCount;
      return maskChar.repeat(remainingMaskNeeded) + digitsOnly.slice(-showLast);
    }
    return out;
  } else {
    const masked = maskChar.repeat(toMask) + digitsOnly.slice(-showLast);
    return masked.replace(new RegExp(`(.{${groupSize}})`, "g"), "$1 ").trim();
  }
}

export function isValidExpirationDate(expiration: string): boolean {
  const match = expiration.match(/^(\d{2})\/(\d{2})$/);
  if (!match) return false;

  const [_, monthStr, yearStr] = match;
  const month = parseInt(monthStr, 10);
  const year = parseInt(`20${yearStr}`, 10);

  if (month < 1 || month > 12) return false;

  const now = new Date();
  const expirationDate = new Date(year, month - 1, 1);
  expirationDate.setMonth(expirationDate.getMonth() + 1);

  return expirationDate > now;
}

export function formatExpirationDate(input: string): string {
  const cleaned = input.replace(/\D/g, "");
  if (cleaned.length <= 2) return cleaned;
  return cleaned.slice(0, 2) + "/" + cleaned.slice(2, 4);
}

export function isValidCVV(cvv: string, cardBrand?: string) {
  if (cardBrand === "amex") {
    return cvv?.length === 4;
  }

  return cvv?.length === 3;
}

export function expectedCVVSize(cardBrand?: string) {
  if (cardBrand === "amex") return 4
  return 3;
}

export function formatCVV(cvv: string, cardBrand?: string) {
    const cleanedCVV = cvv.replace(/\D/g, "")
    const expectedSize = expectedCVVSize(cardBrand) 
    return cleanedCVV.slice(0, expectedSize)
}
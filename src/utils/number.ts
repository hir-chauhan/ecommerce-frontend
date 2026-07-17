import React from "react";

/**
 * Prevents keypress of negative sign '-' and scientific notation 'e'/'E'
 */
export const preventNegativeKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === "-" || e.key === "e" || e.key === "E") {
    e.preventDefault();
  }
};

/**
 * Blocks pasting of negative numbers
 */
export const preventNegativePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
  const pasteData = e.clipboardData.getData("text");
  if (parseFloat(pasteData) < 0 || pasteData.includes("-")) {
    e.preventDefault();
  }
};

/**
 * Sanitizes numeric input onChange value to prevent negative values
 */
export const sanitizePositiveNumber = (value: string): string => {
  if (!value) return "";
  // Strip any minus signs just in case
  const cleanValue = value.replace(/-/g, "");
  const num = parseFloat(cleanValue);
  if (isNaN(num) || num < 0) {
    return "";
  }
  return cleanValue;
};

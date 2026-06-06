export function cropText(input, max = 12) {
  if (input === null || input === undefined) return '';
  const s = String(input);
  const chars = Array.from(s);
  if (chars.length <= max) return s;
  return chars.slice(0, max).join('') + '…';
}

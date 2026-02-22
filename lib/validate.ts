export const PREFIX_REGEX = /^[A-F0-9]{5}$/;

export function validatePrefix(prefix: string): boolean {
  return PREFIX_REGEX.test(prefix);
}

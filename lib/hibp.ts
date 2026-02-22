import { validatePrefix } from './validate';

export interface BreachResult {
  breached: boolean;
  count: number;
}

export async function checkHIBP(prefix: string, suffix: string): Promise<BreachResult> {
  if (!validatePrefix(prefix)) {
    throw new Error('Invalid prefix: must be exactly 5 uppercase hexadecimal characters');
  }

  const url = `https://api.pwnedpasswords.com/range/${prefix}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: { 'Add-Padding': 'true' },
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`HIBP API returned status ${response.status}`);
  }

  const text = await response.text();
  const normalizedSuffix = suffix.toUpperCase();

  for (const line of text.split('\n')) {
    const [responseSuffix, count] = line.split(':');
    if (responseSuffix && count) {
      if (responseSuffix.trim().toUpperCase() === normalizedSuffix) {
        return {
          breached: true,
          count: parseInt(count.trim(), 10),
        };
      }
    }
  }

  return { breached: false, count: 0 };
}
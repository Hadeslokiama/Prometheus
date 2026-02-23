export interface PasswordConfig {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

export interface PassphraseConfig {
  wordCount: number;
  separator: string;
}

const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?';

const WORD_LIST: string[] = [
  'abandon', 'ability', 'able', 'about', 'above', 'absent', 'absorb', 'abstract',
  'absurd', 'abuse', 'access', 'accident', 'account', 'accuse', 'achieve', 'acid',
  'across', 'action', 'actor', 'address', 'adjust', 'admit', 'adult', 'advance',
  'advice', 'afford', 'again', 'agent', 'agree', 'ahead', 'alarm', 'album',
  'alert', 'alien', 'allow', 'almost', 'alone', 'alpha', 'already', 'alter',
  'always', 'amount', 'anchor', 'ancient', 'angel', 'anger', 'angle', 'animal',
  'ankle', 'annual', 'answer', 'antenna', 'apple', 'april', 'arctic', 'arena',
  'armor', 'army', 'arrow', 'artist', 'asset', 'assist', 'atom', 'attack',
  'attend', 'autumn', 'avocado', 'awake', 'badge', 'balance', 'bamboo', 'banana',
  'banner', 'barrel', 'basket', 'battle', 'beach', 'beauty', 'become', 'before',
  'begin', 'behind', 'believe', 'below', 'bench', 'benefit', 'beyond', 'bicycle',
  'blanket', 'blossom', 'board', 'bonus', 'border', 'bottle', 'bounce', 'brave',
  'breeze', 'bridge', 'bright', 'broken', 'bronze', 'bubble', 'budget', 'buffalo',
  'bundle', 'butter', 'cabin', 'cactus', 'camera', 'campus', 'candle', 'canyon',
  'captain', 'carbon', 'carpet', 'castle', 'catalog', 'caught', 'ceiling', 'celery',
  'cement', 'census', 'cereal', 'certain', 'chair', 'change', 'chapter', 'cherry',
  'chicken', 'chimney', 'choice', 'circle', 'citizen', 'civil', 'claim', 'clap',
  'clarify', 'clever', 'climate', 'clinic', 'clock', 'closet', 'cloud', 'cluster',
  'coach', 'coconut', 'coffee', 'collect', 'color', 'column', 'combine', 'comfort',
  'common', 'company', 'concert', 'conduct', 'confirm', 'connect', 'consider', 'control',
  'convert', 'cookie', 'copper', 'coral', 'corner', 'correct', 'cotton', 'country',
  'couple', 'course', 'cousin', 'cover', 'cradle', 'craft', 'crane', 'crater',
  'credit', 'cricket', 'crisis', 'crisp', 'cross', 'crowd', 'cruise', 'crystal',
  'culture', 'curtain', 'custom', 'cycle', 'damage', 'dance', 'danger', 'daring',
  'dawn', 'debate', 'decade', 'december', 'decide', 'decline', 'decorate', 'defense',
];

export function generatePassword(config: PasswordConfig): string {
  const { length, uppercase, lowercase, numbers, symbols } = config;

  if (length === 0) return '';

  if (length < 0 || length > 64) {
    throw new Error('Password length must be between 0 and 64 characters');
  }

  let charset = '';
  if (uppercase) charset += UPPERCASE;
  if (lowercase) charset += LOWERCASE;
  if (numbers) charset += NUMBERS;
  if (symbols) charset += SYMBOLS;

  if (charset.length === 0) {
    throw new Error('At least one character type must be enabled');
  }

  const limit = Math.floor(0x100000000 / charset.length) * charset.length;
  let result = '';

  while (result.length < length) {
    const batch = new Uint32Array(length * 2);
    crypto.getRandomValues(batch);
    for (let i = 0; i < batch.length && result.length < length; i++) {
      if (batch[i] < limit) {
        result += charset[batch[i] % charset.length];
      }
    }
  }

  return result;
}

export function generatePassphrase(config: PassphraseConfig): string {
  const { wordCount, separator } = config;

  if (wordCount < 0 || wordCount > 20) {
    throw new Error('Word count must be between 0 and 20');
  }

  if (wordCount === 0) {
    return '';
  }

  const listLength = WORD_LIST.length;
  const limit = Math.floor(0x100000000 / listLength) * listLength;
  const words: string[] = [];

  while (words.length < wordCount) {
    const batch = new Uint32Array(wordCount * 2);
    crypto.getRandomValues(batch);
    for (let i = 0; i < batch.length && words.length < wordCount; i++) {
      if (batch[i] < limit) {
        words.push(WORD_LIST[batch[i] % listLength]);
      }
    }
  }

  return words.join(separator);
}

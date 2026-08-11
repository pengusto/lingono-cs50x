import { describe, expect, it } from 'vitest';
import { isCorrectAnswer, normalizeAnswer } from './answer-checking';
import { nextLevel } from './srs';

describe('answer checking', () => {
  it('normalizes case, spaces, and final punctuation', () => {
    expect(normalizeAnswer('  THANK   YOU! ')).toBe('thank you');
  });

  it('matches accepted answers exactly after normalization', () => {
    expect(isCorrectAnswer(' Thanks? ', ['thank you', 'thanks'])).toBe(true);
    expect(isCorrectAnswer('thank', ['thank you', 'thanks'])).toBe(false);
  });
});

describe('srs levels', () => {
  it('moves up and down within 1-10', () => {
    expect(nextLevel(1, false)).toBe(1);
    expect(nextLevel(1, true)).toBe(2);
    expect(nextLevel(10, true)).toBe(10);
    expect(nextLevel(5, false)).toBe(4);
  });
});

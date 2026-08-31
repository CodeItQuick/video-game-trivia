import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { playerName, rememberPlayerName, forgetPlayerName } from '../src/player-identity';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('playerName — QUIZ-131', () => {
  it('answers null on a first visit', () => {
    expect(playerName()).toBeNull();
  });

  it('answers the name that was remembered', () => {
    rememberPlayerName('Alice');
    expect(playerName()).toBe('Alice');
  });

  it('answers null after the name is forgotten', () => {
    rememberPlayerName('Alice');
    forgetPlayerName();
    expect(playerName()).toBeNull();
  });

  it('does not remember a blank name, so the question comes back', () => {
    rememberPlayerName('   ');
    expect(playerName()).toBeNull();
  });

  it('reads a blank stored name as no name', () => {
    localStorage.setItem('quiz.playerName', '  ');
    expect(playerName()).toBeNull();
  });

  it('answers null when storage throws, which is a private window', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('denied');
    });
    expect(playerName()).toBeNull();
  });

  it('does not throw when storage refuses to write', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('denied');
    });
    expect(() => rememberPlayerName('Alice')).not.toThrow();
  });

  it('does not throw when storage refuses to remove', () => {
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new Error('denied');
    });
    expect(() => forgetPlayerName()).not.toThrow();
  });

  it('leaves the player id alone when the name is forgotten', () => {
    localStorage.setItem('quiz.playerId', 'guid-1');
    rememberPlayerName('Alice');
    forgetPlayerName();
    expect(localStorage.getItem('quiz.playerId')).toBe('guid-1');
  });
});

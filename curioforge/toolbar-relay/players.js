'use strict';

// Embeds that restrict browser storage can still keep players for the current session.
const relayStorage = (() => {
  const prefix = 'curioforge.relay.';
  const temporary = new Map();
  return {
    get(key, fallback) {
      if (temporary.has(key)) return temporary.get(key);
      try {
        const value = localStorage.getItem(prefix + key);
        return value === null ? fallback : JSON.parse(value);
      } catch { return fallback; }
    },
    set(key, value) {
      try {
        localStorage.setItem(prefix + key, JSON.stringify(value));
        temporary.delete(key);
        return true;
      } catch {
        temporary.set(key, value);
        return false;
      }
    },
    keys(start) {
      const found = new Set([...temporary.keys()].filter(key => key.startsWith(start)));
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key?.startsWith(prefix + start)) found.add(key.slice(prefix.length));
        }
      } catch { /* The in-memory keys are available here as well. */ }
      return found;
    },
    get sessionOnly() { return temporary.size > 0; },
    changedRankings(key) {
      return key === null || key.startsWith(prefix + 'player.name.') || key.startsWith(prefix + 'scores.');
    }
  };
})();

const relayPlayers = (() => {
  const names = 'player.name.';
  const newId = () => globalThis.crypto?.randomUUID?.() ||
    Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  const cleanName = value => typeof value === 'string'
    ? value.normalize('NFC').trim().replace(/\s+/g, ' ').slice(0, 20).trimEnd() : '';
  const compareNames = (a, b) => a.name.localeCompare(b.name, undefined, {sensitivity:'base'}) || a.id.localeCompare(b.id);
  function compareScores(a,b) {
    if (a.total || b.total) {
      if (!a.total || !b.total) return a.total ? -1 : 1;
      return b.n*a.total - a.n*b.total || a.seconds-b.seconds;
    }
    return b.n-a.n || a.seconds-b.seconds;
  }
  const writerId = newId();
  let activeId = relayStorage.get('player.active', null);
  if (typeof activeId !== 'string' || !/^[a-zA-Z0-9-]+$/.test(activeId)) {
    activeId = newId();
    relayStorage.set('player.active', activeId);
  }
  const nameOf = id => cleanName(relayStorage.get(names + id, ''));
  const scorePrefix = (program, mode) => 'scores.' + program + '.' + mode + '.';

  function list() {
    return [...relayStorage.keys(names)].map(key => {
      const id = key.slice(names.length);
      return {id, name:nameOf(id)};
    }).filter(player => player.name).sort(compareNames);
  }
  function duplicate(name, exceptId) {
    return !!name && list().some(player => player.id !== exceptId && player.name.toLowerCase() === name.toLowerCase());
  }
  function rename(value) {
    const name = cleanName(value);
    if (!name && nameOf(activeId)) return 'Choose New or returning player to start as Guest.';
    if (duplicate(name, activeId)) return 'That nickname belongs to another player. Choose another name or switch players.';
    if (name && name !== nameOf(activeId)) relayStorage.set(names + activeId, name);
    return '';
  }
  function changePlayer(existingId, value) {
    const name = cleanName(value);
    if (existingId && !nameOf(existingId)) return 'Select an available player.';
    if (!existingId && duplicate(name, null)) return 'That nickname already exists. Select the returning player or enter a different nickname.';
    activeId = existingId || newId();
    if (!existingId && name) relayStorage.set(names + activeId, name);
    relayStorage.set('player.active', activeId);
    return '';
  }
  function bests(program, mode, onlyId) {
    const prefix = scorePrefix(program, mode);
    const keys = relayStorage.keys(onlyId ? prefix + onlyId + '.' : prefix);
    const byPlayer = new Map();
    for (const key of keys) {
      const id = key.slice(prefix.length).split('.')[0];
      const score = relayStorage.get(key, null);
      if (!score || !Number.isSafeInteger(score.n) || score.n < 0 || (!score.total && !score.n) ||
          (score.total !== undefined && (!Number.isSafeInteger(score.total) || score.total<=0 || score.n>score.total)) ||
          !Number.isSafeInteger(score.seconds) || score.seconds < 0) continue;
      const previous = byPlayer.get(id);
      if (!previous || compareScores(score, previous) < 0) byPlayer.set(id, score);
    }
    return byPlayer;
  }
  function rankings(program, mode) {
    const scores = bests(program, mode);
    return list().map(player => ({...player, ...(scores.get(player.id) || {n:0, seconds:0})}))
      .sort((a, b) => compareScores(a, b) || compareNames(a, b));
  }
  function record(program, mode, n, seconds, total) {
    if (!nameOf(activeId) || (!n && !total)) return false;
    const score = total ? {n, seconds, total} : {n, seconds};
    const previous = bests(program, mode, activeId).get(activeId);
    if (previous && compareScores(score, previous) >= 0) return false;
    // Each tab writes its own candidate so simultaneous rounds cannot overwrite a better score.
    relayStorage.set(scorePrefix(program, mode) + activeId + '.' + writerId, score);
    return true;
  }
  return {
    get id() { return activeId; },
    get name() { return nameOf(activeId); },
    get scope() { return relayStorage.sessionOnly ? 'This session' : 'This browser'; },
    list, rename, changePlayer, rankings, record
  };
})();

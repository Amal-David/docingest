import assert from 'node:assert/strict';
import { isRemovedDomain } from './removed-domains';

for (const blocked of [
  'counterstrike.fandom.com',
  'CounterStrike.Fandom.com',
  'https://CounterStrike.fandom.com/wiki/Counter-Strike_2',
]) {
  assert.equal(isRemovedDomain(blocked), true, blocked);
}

for (const allowed of ['pokemmo.fandom.com', 'https://docs.example.test/counterstrike.fandom.com']) {
  assert.equal(isRemovedDomain(allowed), false, allowed);
}

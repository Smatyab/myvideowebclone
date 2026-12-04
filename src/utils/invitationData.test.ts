import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EVENT_CATEGORIES,
  INVITATION_TEMPLATES,
  filterInvitations,
  formatDuration,
  getCategoryMeta,
} from './invitationData';

test('filterInvitations returns all 6 wedding templates by default for wedding category', () => {
  const results = filterInvitations(INVITATION_TEMPLATES, {
    category: 'wedding',
    searchQuery: '',
  });
  assert.equal(results.length, 6);
  assert.ok(results.every((item) => item.category === 'wedding'));
});

test('filterInvitations filters accurately by search query keywords', () => {
  const results = filterInvitations(INVITATION_TEMPLATES, {
    category: 'wedding',
    searchQuery: 'gujarati kankotri',
  });
  assert.equal(results.length, 2);
  assert.equal(results[0].id, 'wed-gujarati-kankotri');
});

test('filterInvitations switches across categories when search query explicitly names another event category', () => {
  const results = filterInvitations(INVITATION_TEMPLATES, {
    category: 'wedding',
    searchQuery: 'baby shower',
  });
  assert.equal(results.length, 1);
  assert.equal(results[0].category, 'baby-shower');
});

test('filterInvitations filters by styleTag and favorites', () => {
  const royalOnly = filterInvitations(INVITATION_TEMPLATES, {
    category: 'wedding',
    searchQuery: '',
    styleTag: 'Royal Traditional',
  });
  assert.equal(royalOnly.length, 2);

  const favOnly = filterInvitations(INVITATION_TEMPLATES, {
    category: 'all',
    searchQuery: '',
    onlyFavorites: true,
    favoriteIds: ['wed-lion-peacock', 'pooja-vastu-kalash'],
  });
  assert.equal(favOnly.length, 2);
});

test('getCategoryMeta and formatDuration return expected formatted output', () => {
  assert.equal(EVENT_CATEGORIES.length, 11);
  const weddingMeta = getCategoryMeta('wedding');
  assert.equal(weddingMeta.sectionTitle, 'Wedding Invitation Video');
  assert.equal(formatDuration(45), '0:45');
  assert.equal(formatDuration(65), '1:05');
});

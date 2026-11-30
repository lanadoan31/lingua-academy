// Shared helpers for content packages. Each package exports one day object.
const L = (en, vi) => ({ en, vi });
const mcq = (id, competency, topic, prompt, options, answer, explanation, extra = {}) =>
  ({ id, kind: 'ex', ex: { type: 'mcq', competency, topic, prompt, options, answer, explanation, ...extra } });
const text = (id, competency, topic, prompt, accepted, explanation, extra = {}) =>
  ({ id, kind: 'ex', ex: { type: 'text', competency, topic, prompt, accepted, explanation, ...extra } });
const order = (id, competency, topic, prompt, answer, explanation, shuffle) =>
  ({ id, kind: 'ex', ex: { type: 'order', competency, topic, prompt, tokens: shuffle || [...answer].reverse(), answer, explanation } });
const match = (id, competency, topic, prompt, pairs, explanation) =>
  ({ id, kind: 'ex', ex: { type: 'match', competency, topic, prompt, pairs, explanation } });
const info = (id, heading, blocks) => ({ id, kind: 'info', heading, blocks });
const dictation = (id, sentence, explanation, more = []) =>
  text(id, 'listening', 'dictation', L('Dictation: listen and write what you hear.', 'Chính tả: nghe và viết lại những gì bạn nghe.'),
    [sentence, ...more], explanation, { audio: sentence, dictation: true });

// Provenance for AI-authored days. reviewStatus moves to 'published-ai-reviewed' after the
// documented AI expert pass (docs/REVIEW_LOG.md). Only a qualified human may set humanReview.
const meta = (week, day, level, title, extra = {}) => ({
  id: `fr-a1-w${String(week).padStart(2, '0')}-d${String(day).padStart(2, '0')}`, language: 'fr', level, week, day, version: '0.1.0',
  reviewStatus: 'published-unreviewed-ai',
  provenance: { author: 'AI-authored (Claude, Anthropic)', created: '2026-11-29', aiReview: null, humanReview: null, license: 'Original content for this project' },
  title, ...extra,
});

module.exports = { L, mcq, text, order, match, info, dictation, meta };

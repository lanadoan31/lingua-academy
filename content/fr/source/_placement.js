// Placement test (TASKS.md §3). Curated, not generated: eight self-contained multiple-choice grammar items per
// level, taken from the day-1 grammar activities of that level's weeks (no audio, no reading text, no characters
// needed to answer). Step IDs are the lessons' own, so the answer keys are the ones already QA-checked and
// AI-reviewed. The build copies these steps into the page bundle (src/content.bundle.js → placement), so the
// test needs no week files.
//
// A level is passed with `passMark` correct answers out of eight. The test stops at the first level not passed.
// Passing a level means the learner can start after it (engine LEVEL_START_WEEK: a1 → Week 13, a2 → 25,
// b1 → 41, b2 → 49). Chosen and checked on 2026-12-02 (AI review; not reviewed by a qualified teacher).
module.exports = {
  passMark: 6,
  bands: [
    { level: 'a1', items: ['w02d01-g-e7', 'w03d01-g-e1', 'w04d01-g-e7', 'w05d01-g-e6', 'w07d01-g-e4', 'w08d01-g-e1', 'w09d01-g-e4', 'w11d01-g-e1'] },
    { level: 'a2', items: ['w13d01-g-e3', 'w14d01-g-e3', 'w15d01-g-e1', 'w16d01-g-e5', 'w17d01-g-e5', 'w18d01-g-e4', 'w21d01-g-e5', 'w23d01-g-e2'] },
    { level: 'b1', items: ['w26d01-g-e1', 'w27d01-g-e3', 'w28d01-g-e1', 'w29d01-g-e5', 'w30d01-g-e4', 'w31d01-g-e3', 'w33d01-g-e2', 'w37d01-g-e1'] },
    { level: 'b2', items: ['w41d01-g-e3', 'w42d01-g-e1', 'w42d01-g-e4', 'w43d01-g-e1', 'w43d01-g-e5', 'w44d01-g-e1', 'w44d01-g-e4', 'w45d01-g-e2'] },
  ],
};

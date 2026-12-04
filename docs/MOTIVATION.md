# Motivation without pressure — research basis and design (2026-12-04)

The owner asked for gamification that brings learners back every day, and chose « motivation, no pressure »: keep the product rules (no mascots, virtual currency, hearts or lives, streak pressure or leaderboards) and add a weekly goal, daily steps, stamps and celebrations.

## What the research says

| Finding | Source (well established) | What we did |
|---|---|---|
| Lasting motivation comes from **competence**, **autonomy** and relatedness; rewards that feel controlling can crowd out the wish to learn (overjustification). | Deci & Ryan, self-determination theory; Deci, Koestner & Ryan 1999 meta-analysis | Stamps only acknowledge real work; no points to spend; the learner chooses the weekly goal. |
| Habits form through small, repeated actions with an immediate sense of completion; **a missed day barely affects habit formation**. | Lally et al. 2010 (habit formation in everyday life); Fogg, *Tiny Habits* | Three small daily steps built from the plan; missed days show nothing and cost nothing. |
| Effort increases as a visible goal gets closer (**goal gradient**), and a started collection pulls people on (**endowed progress**). | Hull 1932; Kivetz, Urminsky & Zheng 2006; Nunes & Drèze 2006 | The weekly ring, « n more to reach your goal », stamps grouped by theme with the next ones visible. |
| Streaks motivate but create **loss aversion and anxiety**; weekly framing and forgiveness reduce that. | Kahneman & Tversky (loss aversion); public accounts of streak freezes and weekly goals in language apps | Weekly goal instead of a daily streak; weeks at goal are counted, never chained. |
| Celebrations work when they are **specific, earned and brief**; frequent, unearned rewards lose meaning. | Feedback research (Hattie & Timperley 2007) | One banner at a time, each shown once; stamps name exactly what was done. |

## Design

See `docs/BUSINESS_RULES.md` §8 (rules) and `docs/ARCHITECTURE.md` (`rewards` state). Honesty: stamps are lesson-completion and habit markers, not competency, self-assessment or certification, and the stamps page says so.

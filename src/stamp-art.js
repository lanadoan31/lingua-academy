// « Le Carnet de France » stamp artwork (owner's design handoff 2026-12-04, docs/design/carnet-de-france/).
// Only each motif's inner symbol markup; the frame (rings, rotation, ring lettering) is drawn by stampFrame() in app.js,
// so every stamp shares one frame and every instance gets its own textPath id. Trusted, checked-in markup:
// tests/engine.test.js rejects scripts, event handlers, links, images, filters and gradients.
// Ink is currentColor. sw = stroke width of the symbol. {{LABEL}} in course = allowlisted level label.
window.LINGUA_STAMP_ART = {
 "master": {
  "sw": 1.75,
  "sym": "<path d=\"M50 26v6M48 32h4M48 32c-1 12-4 23-13 39m17-39c1 12 4 23 13 39M44 48h12M41 57h18M35 71h8m14 0h8M43 71a7 12 0 0 1 14 0M48 34l5 14m-6 0 6-14M44 50l12 7m-12 0 12-7M41 59l7 5m11-5-7 5\"/>"
 },
 "first-steps": {
  "sw": 1.75,
  "sym": "<path d=\"M36 70h13m-10-3h7M42.5 67V44m-6-15h12l-2 13h-8zM35 29l7.5-5 7.5 5M42.5 24v-2M35 43h15M42.5 30v11M35 70h15\"/><g fill=\"currentColor\" stroke=\"none\"><ellipse cx=\"58\" cy=\"63\" rx=\"3\" ry=\"5\" transform=\"rotate(22 58 63)\"/><ellipse cx=\"65\" cy=\"53\" rx=\"3\" ry=\"5\" transform=\"rotate(22 65 53)\"/><circle cx=\"60\" cy=\"56\" r=\"1.5\"/><circle cx=\"67\" cy=\"46\" r=\"1.5\"/></g>"
 },
 "sessions": {
  "sw": 1.75,
  "sym": "<path d=\"M33 36h34l4 8-4 8H33l-4-8zM38 52v15m24-15v7M33 67h10\"/><text x=\"50\" y=\"47\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"7.6\" font-weight=\"700\">MÉTRO</text><path d=\"M47 67h6l5-4h6\" stroke-dasharray=\"1 4\" stroke-width=\"2.5\"/>"
 },
 "course": {
  "sw": 1.75,
  "sym": "<path d=\"M32 34h36v6H32zM35 40v22m30-22v22M31 62h12V51a7 7 0 0 1 14 0v11h12M39 43v13m22-13v13M37 31h26m-18 9h10M30 64l5 5-5 5h40l-5-5 5-5z\"/><text x=\"50\" y=\"71.1\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"7\" font-weight=\"700\">{{LABEL}}</text>"
 },
 "words": {
  "sw": 1.75,
  "sym": "<path d=\"M50 38c-6-6-13-7-21-4v29c8-3 15-2 21 4 6-6 13-7 21-4V34c-8-3-15-2-21 4v29M34 42c4-1 8 0 11 2m-11 5c4-1 8 0 11 2m-11 5c4-1 8 0 11 2M55 54h11m-11 5h11M61 39c-3 3-3 6 0 9 3-3 3-6 0-9Zm-1 8c-7-8-10 1-3 2m5-2c7-8 10 1 3 2m-4-2v4m-3 0h6\"/>"
 },
 "corrections": {
  "sw": 1.75,
  "sym": "<path d=\"M31 56c-4-8 0-20 10-25 8-4 18-1 23 6 2 4 3 8 2 12M31 56c4 6 13 7 22 4M35 56c0-10 4-18 9-23m-3 26c2-11 6-20 12-26m-5 26c3-9 7-16 12-22\"/><circle cx=\"64\" cy=\"64\" r=\"11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><path d=\"M59 64l3.5 3.5 6.5-8\" stroke-width=\"2.7\"/>"
 },
 "tests": {
  "sw": 1.75,
  "sym": "<path d=\"M25 53 46 30l22 23H25Zm21-23v23M36 41h20M30 47h32M35 53l11-23 11 23M25 58h24\"/><path d=\"M61 48c4 3 7 4 12 5v9c0 6-5 10-12 14-7-4-12-8-12-14v-9c5-1 8-2 12-5z\"/><path d=\"m55 61 4 4 8-9\" stroke-width=\"2.6\"/>"
 },
 "writing": {
  "sw": 1.75,
  "sym": "<path d=\"M29 47h28v22H29zM34 53h11m-11 5h11m-11 5h8M49 51h4v5h-4z\"/><g transform=\"rotate(32 63 43)\"><path d=\"M59 29h8v24l-4 9-4-9zM59 34h8M59 51h8M63 53v5\"/></g>"
 },
 "speaking": {
  "sw": 1.75,
  "sym": "<path d=\"M39 50h23v9c0 7-5 11-11.5 11S39 66 39 59zM62 53h4a5 5 0 0 1 0 10h-5M34 72h32M35 30h28q5 0 5 5v7q0 5-5 5H47l-9 5v-5h-3q-5 0-5-5v-7q0-5 5-5z\"/><path d=\"M40 38h.1m9.9 0h.1m9.9 0h.1\" stroke-width=\"3.3\"/>"
 },
 "regular-study": {
  "sw": 1.75,
  "sym": "<path d=\"M32 32h36v25H32zM32 40h36M40 28v8m20-8v8M39 46h.1m10.9 0h.1m10.9 0h.1M39 51h.1m10.9 0h.1m10.9 0h.1\"/><path d=\"M32 72c1-9 8-14 17-14 10 0 17 5 19 14l-9-3c-5-5-13-5-18 0zM39 67l3-8m8 6v-7m10 9-3-8\"/>"
 },
 "locked": {
  "sw": 1.75,
  "sym": "<path d=\"M50 28v4M48 32h4m-4 0c-1 12-4 23-13 39m17-39c1 12 4 23 13 39M44 48h12M41 57h18M35 71h8m14 0h8M43 71a7 12 0 0 1 14 0\" stroke-dasharray=\"2 3\"/>"
 },
 "notre-dame": {
  "sw": 1.75,
  "sym": "<path d=\"M30 69V34h13v8h14v-8h13v35H30zM33 34v-5m7 5v-5m20 5v-5m7 5v-5M30 42h13m14 0h13M35 37v4m5-4v4m20-4v4m5-4v4M42 69V60a8 8 0 0 1 16 0v9M34 68V59q3-6 6 0v9m20 0V59q3-6 6 0v9M43 52h14M50 43v8m-4-4h8\"/>"
 },
 "sacre-coeur": {
  "sw": 1.75,
  "sym": "<path d=\"M29 69h42M33 65h34v-19H33zM40 46v-8q10-16 20 0v8M50 28v-4m-3 2h6M35 46v-8q-5-8-9 0v8m48 0v-8q-4-8-9 0v8M46 65V55q4-7 8 0v10M38 52v7m24-7v7M37 69v-4m26 4v-4\"/>"
 },
 "seine-bridge": {
  "sw": 1.75,
  "sym": "<path d=\"M27 46h46M28 50h44M30 50v12m40-12v12M31 62q6-17 13 0m1 0q5-17 11 0m1 0q6-17 12 0M36 46V31m-4 3 4-5 4 5-4 5zM64 46V31m-4 3 4-5 4 5-4 5zM29 66q5-3 10 0t10 0t10 0t10 0M34 71q5-3 10 0t10 0t10 0\"/>"
 },
 "montmartre": {
  "sw": 1.75,
  "sym": "<path d=\"M28 65V43l15-9v31M43 45h14v20M57 65V35l14 7v23M32 48h7v8h-7zM61 45h6v8h-6zM46 51h8v14M28 58h15m14 0h14M31 70l16-5m22 5-16-5M49 45V32m-4 3 4-5 4 5-4 5zM29 43l14-9m14 1 14 7\"/>"
 },
 "metropolitain": {
  "sw": 1.75,
  "sym": "<path d=\"M30 70V41q0-8 8-10m32 39V41q0-8-8-10M30 48q20-17 40 0M32 70h36M38 70V54h24v16M41 59h18m-18 5h18M33 37q17-15 34 0l-3 7q-14-11-28 0zM40 36v-5m0 0 3 4 3-4v5m5-3h8\"/>"
 },
 "croissant": {
  "sw": 1.75,
  "sym": "<path d=\"M27 51q4-18 23-18t23 18q-4 15-17 20l3-14q-9-7-18 0l3 14q-13-5-17-20zM34 40q2 13 7 17m25-17q-2 13-7 17M43 34l3 18m11-18-3 18M28 51l10 4m34-4-10 4\"/>"
 },
 "macaron": {
  "sw": 1.75,
  "sym": "<path d=\"M29 46q0-13 21-13t21 13v4H29zM29 50q-4 4 0 8h42q4-4 0-8M29 58v3q0 10 21 10t21-10v-3M34 47h32m-32 14h32M37 53l4 2 4-2 5 2 5-2 4 2 4-2\"/>"
 },
 "baguette": {
  "sw": 1.75,
  "sym": "<path d=\"M31 68q-7-7 1-17l24-22q8-6 13 0t-2 14L43 69q-7 6-12-1zM39 47l9 3m-2-12 9 3m-1-10 8 3M32 57l9 5\"/>"
 },
 "camembert": {
  "sw": 1.75,
  "sym": "<path d=\"M27 52q0-17 23-17 12 0 20 8L50 52l20 9q-8 9-20 9-23 0-23-13zM27 52q0 15 23 15m0-15v15M50 52l20-9v7l-12 6M58 53l14 6v8l-14-6z\"/>"
 },
 "cafe-table": {
  "sw": 1.75,
  "sym": "<path d=\"M29 47h42M32 47q18 10 36 0M50 52v15m-9 4 9-4 9 4M40 37h15v8H40zM55 38h5q5 0 0 5h-5M43 33q-3-4 1-7m6 7q-3-4 1-7M29 57v13m0-8h9v8m33-13v13m0-8h-9v8\"/>"
 },
 "bistro": {
  "sw": 1.75,
  "sym": "<path d=\"M29 69V44h42v25zM26 44l6-13h36l6 13zM36 31l-4 13m13-13-2 13m12-13 2 13m7-13 4 13M27 44q5 7 11 0 6 7 12 0 6 7 12 0 6 7 11 0M35 54h14v10H35zM55 69V53h10v16\"/>"
 },
 "fountain-pen": {
  "sw": 1.75,
  "sym": "<path d=\"M32 68l10-26 18-15 11 11-15 18zM32 68l18-18m-8-8 14 14M60 27l11 11M44 64l-3 7m12-22a3 3 0 1 0-6 0 3 3 0 0 0 6 0M29 72h28\"/>"
 },
 "postcard": {
  "sw": 1.75,
  "sym": "<path d=\"M28 35h44v30H28zM50 35v30M57 39h10v9H57zM55 53h12m-12 5h12M31 59l6-8 4 4 4-6 3 10zM34 43a3 3 0 1 0 6 0 3 3 0 0 0-6 0\"/>"
 },
 "open-book": {
  "sw": 1.75,
  "sym": "<path d=\"M28 36q12-5 22 3 10-8 22-3v27q-12-4-22 3-10-7-22-3zM50 39v27M33 42q7-2 12 2m-12 5q7-2 12 2m-12 5q7-2 12 2m10-14q5-4 12-2m-12 9q5-4 12-2m-12 9q5-4 12-2\"/>"
 },
 "letter": {
  "sw": 1.75,
  "sym": "<path d=\"M28 37h44v29H28zM28 37l22 20 22-20M28 66l16-15m28 15L56 51M50 53a5 5 0 1 0 0 10 5 5 0 0 0 0-10z\"/>"
 },
 "dialogue": {
  "sw": 1.75,
  "sym": "<path d=\"M30 33h30q5 0 5 5v13q0 5-5 5H43l-9 8v-8h-4q-4 0-4-5V38q0-5 4-5zM65 44h5q4 0 4 4v13q0 4-4 4h-3v7l-9-7H47q-4 0-4-4M35 43h20m-20 6h14\"/>"
 },
 "theatre": {
  "sw": 1.75,
  "sym": "<path d=\"M32 33q8 4 18 0v16q0 12-9 15-9-3-9-15zM50 40q10 5 19 0v16q0 12-9 15-8-3-10-12M35 45l4-2m4 0 4 2m-11 7q5 7 10 0m8-1 4-2m4 0 4 2m-12 11q5-6 10 0\"/>"
 },
 "accordion": {
  "sw": 1.75,
  "sym": "<path d=\"M29 37h10v27H29zM61 37h10v27H61zM39 39l22-2v27l-22-2zM43 40v21m5-21v21m5-22v23m4-23v23M32 42h4m-4 5h4m-4 5h4m-4 5h4M65 43h2m-2 6h2m-2 6h2\"/>"
 },
 "mont-saint-michel": {
  "sw": 1.75,
  "sym": "<path d=\"M27 68q23-7 46 0M30 65l7-9h7V43h5V30l3-6 3 6v12h5v11h7l5 12M38 57v-8h6m16 4v-8h4v8M48 43h12M50 49v8m5-8v8M39 61h3m20 0h3M29 72q5-2 10 0t10 0t10 0t10 0\"/>"
 },
 "lavender": {
  "sw": 1.75,
  "sym": "<path d=\"M49 72l-6-36m6 36 2-45m-2 45 13-34M43 40q-10-1-8-9 8-1 8 9m1 7q-10 0-9-7 8-1 9 7M51 35q-7-5 0-10 7 5 0 10m0 9q-9-4-7-10 7 0 7 10m0 0q9-4 7-10-7 0-7 10M62 41q-3-8 5-10 4 7-5 10m-2 8q8-1 9-8-7-2-9 8M44 62l13 3m-12-3-5 6m14-4 5 7\"/>"
 },
 "versailles": {
  "sw": 1.75,
  "sym": "<path d=\"M27 67h46V48H27zM36 48V39h28v9M35 39l15-9 15 9zM27 53h46M32 57v6m7-6v6m7-6v6m8-6v6m7-6v6m7-6v6M45 67V57h10v10M41 43v4m9-4v4m9-4v4M29 70h42\"/>"
 },
 "riviera": {
  "sw": 1.75,
  "sym": "<path d=\"M28 47q6-17 22-17t22 17q-7-5-15 0-7-5-14 0-8-5-15 0zM50 30q-7 7-7 17m7-17q7 7 7 17M50 47v21m-8 0h16M28 58q5-3 10 0t10 0m8 0q5-3 10 0t7 0M29 73q5-3 10 0t10 0t10 0t10 0\"/>"
 },
 "bicycle": {
  "sw": 1.75,
  "sym": "<path d=\"M35 49a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM65 49a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM35 59l12-17 10 17H35l9-12h15l6 12-6-23h-8m-10 6h10M61 38h11l-2 9h-7M65 38l-2-9m5 9 3-10\"/>"
 },
 "balloon": {
  "sw": 1.75,
  "sym": "<path d=\"M50 27q-20 0-20 17 0 12 15 20h10q15-8 15-20 0-17-20-17zM50 27q-17 17-5 37m5-37q17 17 5 37M31 43h38M43 62l3 7m11-7-3 7M44 69h12v6H44z\"/>"
 },
 "village-window": {
  "sw": 1.75,
  "sym": "<path d=\"M40 31h20v32H40zM40 47h20M50 31v32M29 33h11v30H29zM60 33h11v30H60zM32 39h5m-5 6h5m-5 6h5m-5 6h5m26-18h5m-5 6h5m-5 6h5m-5 6h5M37 64h26l-3 7H40zM43 64v-5m7 5v-7m7 7v-5\"/>"
 }
};

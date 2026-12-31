# Story finder for sales
Open index.html in any browser. No install, no keys, nothing is sent anywhere.
- stories.js: all 32 public case study pages. Copy one line to add a story.
- personas.js: eight buyers, with what is seen in the stories kept apart from our own reading.
- engine.js: how a story is chosen and what is said. No AI, so the same input always gives the same answer.
- test.js: `node test.js` runs the three test deals and 5,880 combinations.
How a story is chosen: the buyer's main worry first, then company type and industry, then contact, region, size and strength of evidence.
Where it fails: unusual objections are caught by word matching, so it can miss one. It then says so and sends the rep to a colleague.

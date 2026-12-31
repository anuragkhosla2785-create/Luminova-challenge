# Luminovo product marketing challenge

Work by Anurag Khosla. This is a candidate project, not an official Luminovo product.

## What is here
| Folder | What it is | State on 31 December 2026 |
|---|---|---|
| `radar/` | Rules and original logs of the daily market radar | Runs 1, 2 and 3 of 5 |
| `sales-tool/` | Finds the right customer story and writes the call notes and emails | Version 2, all 32 public case study pages |
| `bold-move/one-last-quote/` | The bold move: a game, a film and a launch plan. The old quoting spreadsheet is a cake that will not retire | Version 1, going to two testers |
| `bold-move/version-1.html` | "Safe to send?", the first idea, now part of One Last Quote | Kept as history |

Still to come: Anurag's overrules of the radar, messaging check, battlecard, version 2 of the bold move with both testers' reactions, impact model, DECISIONS.md.

## Run it
**Sales tool and game:** download this folder and open `sales-tool/index.html` or `bold-move/one-last-quote/index.html` in a browser. Nothing to install and no keys needed.

**Try the sales tool with new input:** change the industry and the contact, and type any objection. If the tool does not recognise it, it says so.

**Test the sales tool:** run `node sales-tool/test.js`. It checks the three test deals and 5,880 combinations.

**Add a customer story:** copy one block in `sales-tool/stories.js`, change the facts, and fill in what the source proves and does not prove.

**Radar:** it runs as a daily scheduled task in Claude, using `radar/RULES.md`. To run it yourself, give Claude that file and ask for today's run.

## Good to know
- Each radar log was written on the day in its name. Runs 2 and 3 were copied here on the evening of 31 December, so their commit time is later than the run. `radar/note-on-run-1.md` was added afterwards and is not a run.
- Public information only. No keys and no personal data.
- The three test deals are fictional. Part prices in the game are made up. The price changes come from reports linked in the game.
- 15 of the 32 customer stories have not been read again on the live page yet. The tool says so when it uses one.
- Built with Claude.

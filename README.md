# Luminovo product marketing challenge

Work by Anurag Khosla. This is a candidate project, not an official Luminovo product.

**The idea in one line:** the radar spots a problem in the market, the game brings in people who have that problem, the sales tool helps the rep answer them, and the impact model shows what it could be worth.

## What is here
| Folder | What it is | State on 29 December 2026 |
|---|---|---|
| `radar/` | Rules and original logs of the daily market radar | Run 1 of 5 |
| `sales-tool/` | Finds the right customer story and writes the call notes and emails | Version 1, six stories |
| `bold-move/` | "Safe to send?", a one-minute game for people who price electronics jobs | Version 1 |

Still to come: messaging check, battlecard, launch plan, impact model, DECISIONS.md.

## Run it
**Sales tool and game:** download this folder and open `sales-tool/index.html` or `bold-move/version-1.html` in a browser. Nothing to install and no keys needed.

**Try the sales tool with new input:** change the four choices and type any objection. If the tool does not recognise it, it says so.

**Add a customer story:** copy one block in `sales-tool/stories.js`, change the facts, and fill in what the source proves and does not prove.

**Radar:** it runs as a daily scheduled task in Claude, using `radar/RULES.md`. To run it yourself, give Claude that file and ask for today's run.

## Good to know
- Public information only. No keys and no personal data.
- The three test deals are fictional. Part prices in the game are made up. The price changes come from reports linked in the game.
- Built with Claude. The judgement calls are listed in DECISIONS.md.

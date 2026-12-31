# One Last Quote
The quoting spreadsheet is a retirement cake, and it won't leave.
- **Play it:** open `index.html` in a browser. Nothing to install. `film.mp4` is the 44-second film.
- **Plan, budget, assumptions and stress test:** `PLAN.md`.
- **Test the game:** `python3 test_game.py` (needs Python and Playwright). It plays all 128 ways.
- **Test the numbers:** `python3 campaign_numbers.py`. Change the figures at the top to try your own.
- **Change a price:** edit the list called PARTS in `source/game.src.html`, then run `python3 source/build.py`.
- **Remake the film:** in `source`, run `npm pack @fontsource/schibsted-grotesk` and unpack it there. Then in `source/film`, run `python3 sound.py` and `python3 render.py 0,1,2,3,4,5,6,7,8,9,10`, and join the scenes with ffmpeg.

The job, the prices and the companies are invented. The price changes link to their sources. This is a concept, not an official Luminovo campaign. Nothing typed into the game is saved or sent.

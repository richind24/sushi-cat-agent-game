# sushi-cat-agent-game

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/richind24/sushi-cat-agent-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/richind24/sushi-cat-agent-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

Sushi Cat — a tiny browser game built by an AI agent from one prompt: a cat chef catches falling sushi and dodges wasabi bombs. 60 seconds, score + combo, 3 lives.

## Run it

```sh
open game.html
```

Or serve it:

```sh
python3 -m http.server
```

Then open http://localhost:8000/game.html — move with mouse, touch, or arrow keys. Add `?demo=1&autoplay=1` to watch it play itself.

## The video

The entry is the post on X: a short video showing the prompt, the agent building the game, and the finished game running, ending with make.fun's referral end card. `main.ts` (Node 22, standard library only) copies `POST.json` to `/output/POST.json` for the gate.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=svmqsz46&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>

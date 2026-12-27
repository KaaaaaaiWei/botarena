# BotArena

[![make.fun · u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/KaaaaaaiWei/botarena/rank.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/KaaaaaaiWei/botarena/reward.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)

Replayable sealed-bid delivery duels for autonomous bots.
Open `game/index.html` in desktop Chrome (no network, no build step).
Screens: Arena live duel (play/pause/step), Replay with seed + duel-log hash, Leaderboard round-robin, Version comparison, Developer page with JSON export/import.
Bot interface: `function bid(state){ return integerBidOrNull; }`, state={size,ceiling,capacity,ordersLeft,score,opponentScore,seed,index}. Valid bid >3*size, <=ceiling, capacity>=size.
Add a bot: add a deterministic entry to `BOTS` in game/index.html.

Entry for make.fun BotArena: https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b

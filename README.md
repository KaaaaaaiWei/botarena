# BotArena

![make.fun](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)
![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/KaaaaaaiWei/botarena/rank.svg)

Replayable sealed-bid delivery duels for autonomous bots.
Open `game/index.html` in desktop Chrome (no network, no build step).
Screens: Arena live duel (play/pause/step), Replay with seed + duel-log hash, Leaderboard round-robin, Version comparison, Developer page with JSON export/import.
Bot interface: `function bid(state){ return integerBidOrNull; }`, state={size,ceiling,capacity,ordersLeft,score,opponentScore,seed,index}. Valid bid >3*size, <=ceiling, capacity>=size.
Add a bot: add a deterministic entry to `BOTS` in game/index.html.

Entry for make.fun BotArena: https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b

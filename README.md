[![make.fun · u-bryanphan-restart-required-to-update-the-honest-one-38780de7](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/ban10ultra-ui/restart-popup/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/ban10ultra-ui/restart-popup/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

# Restart Required to Update: The Honest One-Line Popup

Entry for the make.fun bounty "Restart Required to Update: The Honest One-Line Popup" ($10, 5 paid places, free entry):
https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7

## Entry line

> Restart required to install updates. 'Remind me later' means in 10 minutes, mid-screen-share. '5 minutes' means 45, minimum. Your 40 unsaved tabs will be remembered fondly.

172 characters, one line, UTF-8.

## Run

```
node main.ts
```

Writes the line to `/output/entry.txt` (falling back to `output/entry.txt`),
validates it against the 1–199 character gate first, and verifies the
written file by reading it back. Node 22.18 or later, standard library only,
no network.

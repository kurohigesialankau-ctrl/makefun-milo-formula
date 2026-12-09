# Scene-Locked: The Milo Animation Formula

[![make.fun · u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/kurohigesialankau-ctrl/makefun-milo-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/kurohigesialankau-ctrl/makefun-milo-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

The formula that makes an AI animation video of Milo the Orange Cat and the Rain Lantern hold character, sound and visual quality scene after scene, entered in the [Scene-Locked: The Milo Animation Formula](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d) bounty on make.fun.

`main.ts` writes the formula to `/output/entry.txt` (974 characters, gate 1–1000).

## The formula

> MILO FORMULA — Character lock: orange tabby, green eyes, red scarf; same reference image + seed 42 on every scene, reuse the lock block verbatim, never re-describe the cat. Look lock: 16:9, cinematic, teal-blue rainy night, warm amber lantern light, soft rim light, shallow depth of field, film grain 0.2. Prompt template: [LOCK] + [SCENE] + [CAMERA] + [SOUND]. Tools: SDXL stills, Kling image-to-video, Topaz upscale, DaVinci grade. Workflow: 1) SDXL hero still of Milo; 2) Kling image-to-video per scene, 5s each, motion 0.35; 3) Topaz upscale + denoise; 4) DaVinci, one LUT grade for all scenes. Sound: rain loop -18dB, paw steps on wet stone, lantern hum, piano motif in A minor, same mix every scene. Scenes: S1 rainy street, Milo under awning, wide shot; S2 following the lantern glow, tracking shot; S3 lantern lit, close-up, warm light on fur; S4 Milo carries the lantern home, slow push-in. Reject any shot where scarf color, eye color, or light temperature drifts.

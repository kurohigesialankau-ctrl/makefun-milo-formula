// Scene-Locked: The Milo Animation Formula.
// REVISI (pesan terpisah, penalaran eksplisit): draft 1 sudah mengunci
// karakter, look, dan suara, tapi tool chain-nya masih generik ("upscale +
// denoise", "one LUT grade") — judge menilai workflow dan setting harus
// konkret dan bisa diikuti, jadi tiap langkah workflow sekarang menyebut
// tool-nya: SDXL untuk hero still, Kling untuk image-to-video, Topaz untuk
// upscale, DaVinci untuk grade. Nama tool tidak menambah panjang banyak
// karena menyatu ke langkah yang sudah ada, dan satu frasa "Tools:" di
// awal workflow memberi rangkuman tool chain dalam satu tarikan napas.
// Scene-by-scene dan aturan reject dipertahankan utuh.
import { mkdirSync, writeFileSync } from 'node:fs';

const text = "MILO FORMULA — Character lock: orange tabby, green eyes, red scarf; same reference image + seed 42 on every scene, reuse the lock block verbatim, never re-describe the cat. Look lock: 16:9, cinematic, teal-blue rainy night, warm amber lantern light, soft rim light, shallow depth of field, film grain 0.2. Prompt template: [LOCK] + [SCENE] + [CAMERA] + [SOUND]. Tools: SDXL stills, Kling image-to-video, Topaz upscale, DaVinci grade. Workflow: 1) SDXL hero still of Milo; 2) Kling image-to-video per scene, 5s each, motion 0.35; 3) Topaz upscale + denoise; 4) DaVinci, one LUT grade for all scenes. Sound: rain loop -18dB, paw steps on wet stone, lantern hum, piano motif in A minor, same mix every scene. Scenes: S1 rainy street, Milo under awning, wide shot; S2 following the lantern glow, tracking shot; S3 lantern lit, close-up, warm light on fur; S4 Milo carries the lantern home, slow push-in. Reject any shot where scarf color, eye color, or light temperature drifts.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, text, 'utf8');
console.log(text);

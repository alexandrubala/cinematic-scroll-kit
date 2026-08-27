# Cinematic Scroll Kit

Pachet de producție pentru site-uri **cinematic-on-scroll**: încarci 2–3 video-uri, completezi un config, agentul (Cursor / Claude Code) generează un landing premium. Verticala principală: restaurante, wine bar-uri, hoteluri.

Nu e un site Iron Man. E motorul + skill-ul, fără brand de demo.

## Ce e în repo

```
cinematic-scroll-kit/
├── skill/cinematic-scroll/   ← skill-ul (instalează-l o dată)
├── scripts/                  ← ffmpeg: video → cadre JPG
├── template/                 ← engine React + site.config exemplu
├── inbox/                    ← pui MP4-urile aici (gitignored)
└── README.md
```

## Instalare skill (o dată pe mașină)

```bash
chmod +x scripts/*.sh
./scripts/install-skill.sh
```

Copiază skill-ul în `~/.cursor/skills/cinematic-scroll` și `~/.claude/skills/cinematic-scroll`. Deschide un chat nou și întreabă: *what skills do you have available?*

Poți și copia manual folderul `skill/cinematic-scroll` în skill-urile Cursor.

## Flux pe un proiect nou

1. Creezi un Next.js 16 gol (versiuni în skill).
2. Copiezi `template/engine/` în `src/components/cinematic/`.
3. Copiezi `template/site.config.ts` și `template/engine/types.ts` — ajustezi brandul.
4. Pui clipurile în `inbox/` (în proiect sau aici) și rulezi:

```bash
./scripts/extract-frames.sh inbox/hero.mp4 ./public/frames/hero
./scripts/extract-frames.sh inbox/kitchen.mp4 ./public/frames/kitchen
```

Sau tot inbox-ul: `./scripts/extract-inbox.sh`

5. Copiezi `count` din fiecare `manifest.json` în `sequences[].frameCount`.
6. În Cursor: *„Folosește skill-ul cinematic-scroll. Generează site-ul din site.config.ts.”*

Ai nevoie de **ffmpeg** (`brew install ffmpeg`).

## Ce trebuie să dai tu la fiecare client

- 1–3 video-uri (~4–8 secunde, mișcare continuă)
- `site.config.ts`: nume, culori, copy, meniu scurt, program, rezervare
- (Opțional) `inbox/map.txt` ca să map-uiești `hero.mp4 → hero`

Agentul nu trebuie să ghicească numele restaurantului.

## Limitări

- Maxim **3** animații canvas pe pagină (greutate pe mobil).
- Cadrele sunt JPG-uri, nu video în player.
- Config-ul exemplu (Casa Lumen) e fictiv — înlocuiește-l tot.

## GitHub

Repo-ul e gata de `git remote add` + `git push`. Video-urile și cadrele sunt în `.gitignore` ca să nu umfli istoricul.

```bash
cd /Users/alexandrubala/Proiecte/cinematic-scroll-kit
git add .
git commit -m "Initial cinematic scroll kit"
gh repo create cinematic-scroll-kit --private --source=. --push
```

import fs from 'node:fs';
const registry=JSON.parse(fs.readFileSync('data/games.json','utf8'));
const games=registry.games.filter(g=>g.completed);
const planned=registry.planned||[];
const lines=[
 '# PixelDeck Arcade',
 '',
 `A collection of ${games.length} browser games. No downloads or build step required — open the site and play.`,
 '',
 '## Game library',
 '',
 ...games.map((g,i)=>`${i+1}. [X] ${g.name}`),
 '',
 '## Planned games',
 '',
 ...planned.map(g=>`- [ ] ${g}`),
 '',
 '## Play',
 '',
 'Visit the GitHub Pages site: https://niklas-h1y.github.io/pixeldeck-arcade/',
 '',
 '## Adding a game',
 '',
 '1. Add the game metadata to `data/games.json` (set `completed: true` when it is playable).',
 '2. Add its game page or Arcade route and a matching workflow under `.github/workflows/`.',
 '3. The game workflow validates the page and regenerates this README automatically.',
 ''
];
fs.writeFileSync('README.md',lines.join('\n'));

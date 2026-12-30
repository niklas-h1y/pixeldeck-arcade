import fs from 'node:fs';
const registry=JSON.parse(fs.readFileSync('data/games.json','utf8'));
const games=registry.games.filter(g=>g.completed);
const planned=registry.planned||[];
const ids=new Set();
for(const game of games){
  if(!game.id||ids.has(game.id)) throw new Error('Missing or duplicate game id: '+game.id);
  ids.add(game.id);
  const target=game.href.split('?')[0];
  if(!fs.existsSync(target)) throw new Error('Game route does not exist: '+game.name+' -> '+target);
}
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
 '1. Add its metadata to `data/games.json` (include its name, category, description, art style, and route).',
 '2. Add the game page or Arcade route, then add a small workflow under `.github/workflows/` that calls `_game-pipeline.yml`.',
 '3. The workflow validates the page and regenerates this README; the homepage reads the registry automatically.',
 ''
];
fs.writeFileSync('README.md',lines.join('\n'));

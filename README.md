# PixelDeck Arcade

A collection of 34 browser games. No downloads or build step required — open the site and play.

## Game library

1. [X] Flappy Bird
2. [X] 2048
3. [X] Minesweeper
4. [X] Ultimate Tic Tac Toe
5. [X] Tic Tac Toe
6. [X] Captcha Game
7. [X] Brick Breaker
8. [X] Snake
9. [X] Pong
10. [X] Chrome Dino Runner
11. [X] Tetris
12. [X] Space Invaders
13. [X] Asteroids
14. [X] Connect Four
15. [X] Memory Card Match
16. [X] Simon Says
17. [X] Hangman
18. [X] Wordle
19. [X] Sudoku
20. [X] Sliding 15-Puzzle
21. [X] Battleship
22. [X] Rock Paper Scissors
23. [X] Whac-A-Mole
24. [X] Reaction Time Test
25. [X] Typing Speed Test
26. [X] Aim Trainer
27. [X] Higher or Lower
28. [X] Cookie Clicker (Idle Game)
29. [X] Password Game
30. [X] Pac-Man
31. [X] Chess
32. [X] Checkers
33. [X] Reversi
34. [X] Lights Out

## Planned games

- [ ] Frogger
- [ ] Breakout / Arkanoid
- [ ] Missile Command
- [ ] Galaga
- [ ] Doodle Jump
- [ ] Crossy Road
- [ ] Fruit Ninja
- [ ] Tower Stack (Block Stacking)
- [ ] Helicopter Game
- [ ] Solitaire (Klondike)
- [ ] Blackjack
- [ ] Yatzy / Yahtzee
- [ ] Mastermind (Codebreaker)
- [ ] Nonogram (Picross)
- [ ] Maze Generator & Escape
- [ ] Stroop Color Test
- [ ] Number Memory Test (Chimp Test)
- [ ] Dodge the Falling Blocks
- [ ] Rhythm Tapper
- [ ] Geometry Dash (Mini Rhythm Jumper)
- [ ] Jetpack Joyride (Endless Cave Flyer)
- [ ] Subway Surfers (3-Lane Endless Runner)
- [ ] Temple Run (Endless Path Dodger)
- [ ] Duck Hunt
- [ ] Bomberman
- [ ] Dig Dug
- [ ] Centipede
- [ ] Donkey Kong (Classic Barrel Climber)
- [ ] Lunar Lander
- [ ] Tank Wars (Artillery Duel)
- [ ] Air Hockey
- [ ] Mini Golf
- [ ] Bowling
- [ ] Penalty Kick Shootout
- [ ] Basketball Free Throw
- [ ] Uno (Card Game)
- [ ] Crazy Eights
- [ ] War (Card Game)
- [ ] Mahjong Solitaire
- [ ] Peg Solitaire
- [ ] Tower of Hanoi
- [ ] Pipe Mania (Water Flow Puzzle)
- [ ] Boggle (Word Grid Finder)
- [ ] Trivia Quiz

## Play

Visit the GitHub Pages site: https://niklas-h1y.github.io/pixeldeck-arcade/

## Adding a game

1. Add its metadata to `data/games.json` (include its name, category, description, art style, and route).
2. Add the game page or Arcade route, then add a small workflow under `.github/workflows/` that calls `_game-pipeline.yml`.
3. The workflow validates the page and regenerates this README; the homepage reads the registry automatically.

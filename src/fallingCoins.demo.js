const { FallingCoinSystem } = require('./fallingCoins');

const system = new FallingCoinSystem({ worldWidth: 320, worldHeight: 180, spawnIntervalMs: 200 });
const player = { x: 140, y: 150, width: 40, height: 20 };

for (let i = 0; i < 20; i += 1) {
  system.update(100, player);
}

console.log(system.getHudScoreText());
console.log('Active coins:', system.coins.length);

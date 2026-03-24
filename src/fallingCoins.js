/**
 * Phase p2: Add falling coins and scoring.
 * Scope: coin spawning, catching, score tracking, HUD score text.
 */
class FallingCoinSystem {
  constructor({
    worldWidth,
    worldHeight,
    coinFallSpeed = 120,
    spawnIntervalMs = 800,
    coinRadius = 8,
    pointsPerCoin = 1,
    rng = Math.random,
  }) {
    this.worldWidth = worldWidth;
    this.worldHeight = worldHeight;
    this.coinFallSpeed = coinFallSpeed;
    this.spawnIntervalMs = spawnIntervalMs;
    this.coinRadius = coinRadius;
    this.pointsPerCoin = pointsPerCoin;
    this.rng = rng;

    this._elapsedSinceSpawnMs = 0;
    this.coins = [];
    this.score = 0;
  }

  update(deltaMs, playerBounds) {
    this._elapsedSinceSpawnMs += deltaMs;

    while (this._elapsedSinceSpawnMs >= this.spawnIntervalMs) {
      this._elapsedSinceSpawnMs -= this.spawnIntervalMs;
      this.spawnCoin();
    }

    const fallDistance = (this.coinFallSpeed * deltaMs) / 1000;

    for (const coin of this.coins) {
      coin.y += fallDistance;
    }

    this.coins = this.coins.filter((coin) => {
      if (this._isCaught(coin, playerBounds)) {
        this.score += this.pointsPerCoin;
        return false;
      }
      return coin.y - this.coinRadius <= this.worldHeight;
    });
  }

  spawnCoin() {
    const x = this.coinRadius + this.rng() * (this.worldWidth - this.coinRadius * 2);
    this.coins.push({ x, y: -this.coinRadius });
  }

  getHudScoreText() {
    return `Score: ${this.score}`;
  }

  _isCaught(coin, playerBounds) {
    return (
      coin.x >= playerBounds.x &&
      coin.x <= playerBounds.x + playerBounds.width &&
      coin.y >= playerBounds.y &&
      coin.y <= playerBounds.y + playerBounds.height
    );
  }
}

module.exports = { FallingCoinSystem };

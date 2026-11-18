import GameScene from './scenes/GameScene.js';
import UIScene from './scenes/UIScene.js';

export const CONFIG = {
  WIDTH: 800,
  HEIGHT: 600,
  TILE: 16,
  SCALE: 3,
};

new Phaser.Game({
  type: Phaser.AUTO,
  width: CONFIG.WIDTH,
  height: CONFIG.HEIGHT,
  pixelArt: true,
  backgroundColor: '#2d2d2d',
  physics: { default: 'arcade', arcade: { debug: true } },
  scene: [GameScene, UIScene],
});
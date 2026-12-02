import GameScene from './scenes/GameScene.js';
import UIScene from './scenes/UIScene.js';
import MainMenuScene from './scenes/MainMenuScene.js';
import { CONFIG } from './config.js';

new Phaser.Game({
  type: Phaser.AUTO,
  width: CONFIG.WIDTH,
  height: CONFIG.HEIGHT,
  pixelArt: true,
  backgroundColor: '#2d2d2d',
  physics: { default: 'arcade', arcade: { debug: false } },
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [MainMenuScene,GameScene, UIScene],
});
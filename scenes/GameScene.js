import { CONFIG } from '../main.js';

export default class GameScene extends Phaser.Scene {
  constructor() { super('GameScene'); }

  preload() {
    this.load.spritesheet('tiles', 'assets/tiny-city/Tilemap/tilemap_packed.png',
      { frameWidth: CONFIG.TILE, frameHeight: CONFIG.TILE });
  }

  create() {
    this.physics.world.setBounds(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);
    this.add.text(20, 20, 'GameScene جاهز', { color: '#fff' });
    this.scene.launch('UIScene');
  }

  update() {}
}
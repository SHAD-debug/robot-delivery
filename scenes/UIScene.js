export default class UIScene extends Phaser.Scene {
  constructor() { super('UIScene'); }

  create() {
    this.add.text(20, 560, 'UIScene جاهز', { color: '#0f0' });
  }
}
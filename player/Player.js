import { CONFIG } from '../config.js';
import { SHEET_KEY, FRAMES } from '../levels/tiles.js';

export default class Player extends Phaser.Physics.Arcade.Sprite {

constructor(scene, x, y) {
    super(scene, x, y, SHEET_KEY, FRAMES.robot);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setScale(CONFIG.SCALE);
    this.setDepth(4);

    this.body.setSize(
        CONFIG.TILE * 0.7,
        CONFIG.TILE * 0.7,
        true
    );

    this.setCollideWorldBounds(true);

    this.cursors = scene.input.keyboard.createCursorKeys();

    this.speed = 150;
}

// السرعة مربوطة بالبطارية:
// بطارية 100% = السرعة كاملة، وكل ما نقصت تنقص السرعة لين 40% منها
// وإذا خلصت البطارية (0) يوقف اللاعب
getCurrentSpeed() {
    const battery = this.scene.registry.get('battery') ?? 100;
    if (battery <= 0) return 0;
    return this.speed * (0.4 + 0.6 * (battery / 100));
}

update() {
    const speed = this.getCurrentSpeed();

    this.setVelocity(0, 0);

    if (this.cursors.left.isDown) {
        this.setVelocityX(-speed);
    }
    else if (this.cursors.right.isDown) {
        this.setVelocityX(speed);
    }

    if (this.cursors.up.isDown) {
        this.setVelocityY(-speed);
    }
    else if (this.cursors.down.isDown) {
        this.setVelocityY(speed);
    }

    this.body.velocity.normalize().scale(speed);
}

addWallCollision(walls) {
    this.scene.physics.add.collider(this, walls);
}

addObstacleCollision(obstacles) {
    this.scene.physics.add.collider(this, obstacles);
}
}
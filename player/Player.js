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

update() {
    this.setVelocity(0, 0);

    if (this.cursors.left.isDown) {
        this.setVelocityX(-this.speed);
    }
    else if (this.cursors.right.isDown) {
        this.setVelocityX(this.speed);
    }

    if (this.cursors.up.isDown) {
        this.setVelocityY(-this.speed);
    }
    else if (this.cursors.down.isDown) {
        this.setVelocityY(this.speed);
    }

    this.body.velocity.normalize().scale(this.speed);
}

addWallCollision(walls) {
    this.scene.physics.add.collider(this, walls);
}

addObstacleCollision(obstacles) {
    this.scene.physics.add.collider(this, obstacles);
}
}
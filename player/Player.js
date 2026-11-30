export default class Player extends Phaser.Physics.Arcade.Sprite {

static preload(scene) {
    scene.load.spritesheet(
        'player_robot',
        'assets/player/player.png',
        {
            frameWidth: 16,
            frameHeight: 16
        }
    );
}

constructor(scene, x, y) {
    super(scene, x, y, 'player_robot', 0);

    scene.add.existing(this);
    scene.physics.add.existing(this);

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
}
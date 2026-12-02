export default class DangerEffects {

    constructor(scene) {

        this.scene = scene;

        this.overlay = scene.add.rectangle(
            0, 0,
            scene.cameras.main.width,
            scene.cameras.main.height,
            0xff0000
        )
        .setOrigin(0, 0)
        .setScrollFactor(0)
        .setDepth(90)
        .setAlpha(0);
    }

    update() {

        const scene = this.scene;

        const distance = Phaser.Math.Distance.Between(
            scene.player.x, scene.player.y,
            scene.thief.x, scene.thief.y
        );

        if (scene.physics.world.isPaused) {

            this.overlay.setAlpha(0);

        } else if (distance <= 100) {

            this.overlay.setFillStyle(0xff0000);

            this.overlay.setAlpha(
                0.15 + Math.abs(
                    Math.sin(scene.time.now / 150)
                ) * 0.20
            );

        } else if (distance <= 250) {

            this.overlay.setFillStyle(0xff8800);
            this.overlay.setAlpha(0.18);

        } else {

            this.overlay.setAlpha(0);
        }
    }
}
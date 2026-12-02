export default class ThiefInteraction {

    constructor(scene) {
        this.scene = scene;
        this.canHit = true;
    }

    update() {

        const scene = this.scene;
        const timer = scene.timerBattery;

        if (!this.canHit || timer.gameOver ||
            scene.physics.world.isPaused) return;

        const distance = Phaser.Math.Distance.Between(
            scene.player.x, scene.player.y,
            scene.thief.x, scene.thief.y
        );
        
        if (distance <= 35) {
            console.log('Thief caught player', distance);

            this.canHit = false;
            scene.soundEffects.hit();

          console.log('Before:', timer.timeLeft);

timer.timeLeft = Math.max(0, timer.timeLeft - 10);

console.log('After:', timer.timeLeft);

            scene.registry.set('time', timer.timeLeft);

            timer.checkGameOver();

            scene.player.setTint(0xff3333);

            scene.time.delayedCall(3000, () => {
                scene.player.clearTint();
                this.canHit = true;
            
            });
        }
    }
}
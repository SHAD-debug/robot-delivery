
export default class TimerBattery {

    constructor(scene) {
        this.scene = scene;

        this.timeLeft = scene.rules.time;
        this.battery = scene.rules.battery;
        this.drainRate = 1 / 30;
        this.puddleCost = scene.rules.puddleBatteryCost || 0;

        this.gameOver = false;

        this.scene.registry.set('time', this.timeLeft);
        this.scene.registry.set('battery', this.battery);
    }

    // Start countdown
    start() {
        this.timer = this.scene.time.addEvent({
            delay: 1000,
            callback: this.updateValues,
            callbackScope: this,
            loop: true
        });
    }

    // Update time and battery
    updateValues() {
        if (this.gameOver) return;

        this.battery = this.scene.registry.get('battery');

        this.timeLeft = Math.max(0, this.timeLeft - 1);
        this.battery = Math.max(0, this.battery - this.drainRate);

        this.scene.registry.set('time', this.timeLeft);
        this.scene.registry.set('battery', this.battery);

        this.checkGameOver();
    }

    // Collect battery
    recharge() {
        if (this.gameOver) return;

        this.battery = this.scene.registry.get('battery');
        this.battery = Math.min(100, this.battery + 25);

        this.scene.registry.set('battery', this.battery);
    }

    // Puddle damage
    hitPuddle() {
        if (this.gameOver) return;

        this.battery = this.scene.registry.get('battery');
        this.battery = Math.max(0, this.battery - this.puddleCost);

        this.scene.registry.set('battery', this.battery);

        this.checkGameOver();
    }

    // Damage from cones, barriers and the thief
    damage(amount) {
        if (this.gameOver) return;

        this.battery = this.scene.registry.get('battery');
        this.battery = Math.max(0, this.battery - amount);

        this.scene.registry.set('battery', this.battery);

        this.checkGameOver();
    }

    // Reset timer and battery
    reset() {
        this.timeLeft = this.scene.rules.time;
        this.battery = this.scene.rules.battery;

        this.gameOver = false;

        this.scene.registry.set('time', this.timeLeft);
        this.scene.registry.set('battery', this.battery);

        this.timer.paused = false;
    }

    // Check losing conditions
    checkGameOver() {
        if (this.gameOver) return;

        if (this.timeLeft <= 0 || this.battery <= 0) {

            this.gameOver = true;
            this.timer.paused = true;

            this.scene.events.emit('lose');

            console.log('Game Over');
        }
    }
}


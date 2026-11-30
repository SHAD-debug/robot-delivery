
export default class TimerBattery {

    constructor(scene) {
        this.scene = scene;

        // Get level rules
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

    // Update every second
    updateValues() {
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

    // Create Timer and Battery HUD
    createHUD() {

        const x = this.scene.scale.width - 445;
        const y = -5;

        this.hud = this.scene.add.container(x, y);
        this.hud.setScrollFactor(0);
        this.hud.setDepth(1000);

        this.graphics = this.scene.add.graphics();

        this.timeText = this.scene.add.text(151, 36, '', {
            fontFamily: 'monospace',
            fontSize: '24px',
            fontStyle: 'normal',
            color: '#fff1cf',
            resolution: 2
        }).setOrigin(1, 0);

        this.batteryText = this.scene.add.text(311, 15, '', {
            fontFamily: 'monospace',
            fontSize: '13px',
            fontStyle: 'normal',
            color: '#ffffff',
            resolution: 2
        }).setOrigin(1, 0);

        const timeLabel = this.scene.add.text(72, 17, 'TIME LEFT', {
            font: '11px monospace',
            fill: '#d6c4a6'
        });

        const batteryLabel = this.scene.add.text(181, 15, 'BATTERY', {
            font: '11px monospace',
            fill: '#d6c4a6'
        });

        // Improve text clarity
        const texts = [
            this.timeText,
            this.batteryText,
            timeLabel,
            batteryLabel
        ];

        texts.forEach(text => {
            text.setResolution(3);
            text.texture.setFilter(
                Phaser.Textures.FilterMode.LINEAR
            );
        });

        this.hud.add([
            this.graphics,
            this.timeText,
            this.batteryText,
            timeLabel,
            batteryLabel
        ]);

        this.drawHUD();

        this.scene.time.addEvent({
            delay: 100,
            callback: this.drawHUD,
            callbackScope: this,
            loop: true
        });
    }

    // Update HUD appearance
    drawHUD() {

        const g = this.graphics;

        g.clear();

        // Main panel
        g.fillStyle(0x302932);
        g.fillRect(5, 5, 330, 80);

        g.fillStyle(0x45434c);
        g.fillRect(9, 9, 322, 72);

        g.lineStyle(3, 0xb29a7e);
        g.strokeRect(9, 9, 322, 72);

        // Divider
        g.fillStyle(0x82776c);
        g.fillRect(163, 20, 2, 50);

        // Pixel clock icon
        g.fillStyle(0xe8c782);
        g.fillRect(29, 25, 26, 4);
        g.fillRect(25, 29, 4, 26);
        g.fillRect(55, 29, 4, 26);
        g.fillRect(29, 55, 26, 4);
        g.fillRect(38, 18, 8, 7);
        g.fillRect(40, 32, 4, 13);
        g.fillRect(44, 41, 9, 4);

        // Battery outline
        g.fillStyle(0x22252a);
        g.fillRect(181, 36, 126, 30);

        g.lineStyle(3, 0xd8c9b1);
        g.strokeRect(181, 36, 126, 30);

        g.fillStyle(0xd8c9b1);
        g.fillRect(307, 44, 7, 14);

        // Battery color
        let color = 0x72d64c;

        if (this.battery <= 20) {
            color = 0xef5350;
        } else if (this.battery <= 40) {
            color = 0xe8c34f;
        }

        // Battery segments
        for (let i = 0; i < 10; i++) {

            g.fillStyle(0x44474a);
            g.fillRect(186 + i * 12, 41, 9, 20);

            const amount = Math.max(
                0, Math.min(1, (this.battery - i * 10) / 10)
            );

            g.fillStyle(color);
            g.fillRect(186 + i * 12, 41, 9 * amount, 20);
        }

        // Format minutes and seconds
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;

        this.timeText.setText(
            String(minutes).padStart(2, '0') + ':' +
            String(seconds).padStart(2, '0')
        );

        this.batteryText.setText(
            Math.ceil(this.battery) + '%'
        );
    }

    // Reset timer and battery
    reset() {
        this.timeLeft = this.scene.rules.time;
        this.battery = this.scene.rules.battery;

        this.gameOver = false;

        this.scene.registry.set('time', this.timeLeft);
        this.scene.registry.set('battery', this.battery);

        this.timer.paused = false;

        this.drawHUD();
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

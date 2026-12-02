
export default class UIScene extends Phaser.Scene {

    constructor() {
        super('UIScene');
    }

    create() {

        const game = this.scene.get('GameScene');

        this.createHUD();
        this.createDialogs();

        this.updateUI();

        this.registry.events.on('changedata', this.updateUI, this);

        game.events.on('win', this.showWin, this);
        game.events.on('lose', this.showLose, this);

        this.events.once('shutdown', () => {

            this.registry.events.off('changedata', this.updateUI, this);

            game.events.off('win', this.showWin, this);
            game.events.off('lose', this.showLose, this);

        });
    }

    // ==============================
    // Top HUD
    // ==============================

    createHUD() {

        const width = this.scale.width;

        this.add.rectangle(
            width / 2, 40, width, 80, 0x1e2445
        ).setStrokeStyle(3, 0x8791bd);

        // Level
        this.createHUDBox(135, 240);
        this.drawLevelIcon(42, 40);

        this.createLabel(160, 22, 'المستوى');
        this.levelText = this.createLabel(160, 53, '', 25, '#f5d47c');

        // Packages
        this.createHUDBox(395, 250);
        this.drawPackageIcon(300, 40, 0.65);

        this.createLabel(420, 22, 'الطرود');
        this.packagesText = this.createLabel(420, 53, '', 25);

        // Timer
        this.createHUDBox(width - 430, 240);
        this.drawClockIcon(width - 515, 40);

        this.createLabel(width - 405, 22, 'الوقت المتبقي');
        this.timeText = this.createLabel(
            width - 405, 53, '', 25, '#f5d47c'
        );

        // Battery
        this.createHUDBox(width - 150, 290);

        this.createLabel(width - 205, 22, 'البطارية');

        this.batteryText = this.createLabel(
            width - 65, 22, '', 20
        );

        this.batteryGraphics = this.add.graphics();
    }

    createHUDBox(x, width) {

        this.add.rectangle(
            x, 40, width, 62, 0x2c3356
        ).setStrokeStyle(2, 0x8791bd);
    }

    createLabel(x, y, label, size = 20, color = '#ffffff') {

        return this.add.text(x, y, label, {

            fontFamily: 'Arial',
            fontSize: size + 'px',
            fontStyle: 'bold',
            color: color,
            align: 'center'

        }).setOrigin(0.5);
    }

    // ==============================
    // HUD Icons
    // ==============================

    drawLevelIcon(x, y) {

        const g = this.add.graphics();

        g.fillStyle(0xf5d47c);
        g.fillRect(x - 17, y - 17, 34, 34);

        g.fillStyle(0x30365e);
        g.fillRect(x - 11, y - 11, 22, 22);

        g.fillStyle(0xf5d47c);
        g.fillRect(x - 4, y - 7, 8, 14);
        g.fillRect(x - 8, y + 3, 16, 5);
    }

    drawClockIcon(x, y) {

        const g = this.add.graphics();

        g.lineStyle(4, 0xf5d47c);

        g.strokeRect(x - 17, y - 15, 34, 34);

        g.lineBetween(x, y - 9, x, y + 2);
        g.lineBetween(x, y + 2, x + 10, y + 2);

        g.fillStyle(0xf5d47c);
        g.fillRect(x - 6, y - 22, 12, 7);

        return g;
    }

    drawPackageIcon(x, y, scale = 1) {

        const g = this.add.graphics();

        g.fillStyle(0xdca34b);
        g.fillRect(-30, -25, 60, 50);

        g.fillStyle(0xf7d17f);
        g.fillRect(-30, -25, 60, 13);

        g.lineStyle(3, 0x744a29);
        g.strokeRect(-30, -25, 60, 50);

        g.fillStyle(0xffe1a0);
        g.fillRect(-6, -25, 12, 50);

        g.setPosition(x, y);
        g.setScale(scale);

        return g;
    }

    // ==============================
    // Update HUD
    // ==============================

    updateUI() {

        const game = this.scene.get('GameScene');

        const delivered = this.registry.get('delivered') || 0;
        const total = this.registry.get('total') ?? game.totalPackages;

        const time = this.registry.get('time') ?? game.rules.time;

        const battery = this.registry.get('battery') ?? game.rules.battery;

        this.levelText.setText(
            String(game.levelIndex + 1)
        );

        this.packagesText.setText(
            delivered + ' / ' + total
        );

        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);

        this.timeText.setText(
            String(minutes).padStart(2, '0') + ':' +
            String(seconds).padStart(2, '0')
        );

        this.batteryText.setText(
            Math.ceil(battery) + '%'
        );

        this.drawBattery(battery);
    }

    drawBattery(battery) {

        const g = this.batteryGraphics;

        const x = this.scale.width - 265;
        const y = 43;

        g.clear();

        g.fillStyle(0x101626);
        g.fillRect(x, y, 220, 23);

        g.lineStyle(2, 0xc0c4d3);
        g.strokeRect(x, y, 220, 23);

        g.fillStyle(0xc0c4d3);
        g.fillRect(x + 220, y + 6, 6, 11);

        let color = 0x85d44b;

        if (battery <= 20) {
            color = 0xef5350;
        } else if (battery <= 40) {
            color = 0xe8c34f;
        }

        for (let i = 0; i < 10; i++) {

            g.fillStyle(0x44474a);
            g.fillRect(x + 4 + i * 21, y + 4, 18, 15);

            const amount = Math.max(
                0, Math.min(1, (battery - i * 10) / 10)
            );

            g.fillStyle(color);
            g.fillRect(
                x + 4 + i * 21, y + 4, 18 * amount, 15
            );
        }
    }

    // ==============================
    // Dialogs
    // ==============================

    createDialogs() {

        const x = this.scale.width / 2;
        const y = this.scale.height / 2;

        this.overlay = this.add.rectangle(
            x, y,
            this.scale.width,
            this.scale.height,
            0x080d22, 0.68
        ).setDepth(100).setVisible(false);

        // Win dialog
        this.winPanel = this.createPanel('أحسنت!');

        const winIcon = this.drawPackageIcon(0, -45, 1.4);

        this.winPanel.add(winIcon);

        const check = this.add.graphics();

        check.lineStyle(9, 0x39964a);
        check.lineBetween(28, -30, 45, -12);
        check.lineBetween(45, -12, 77, -55);

        this.winPanel.add(check);

        this.winMessage = this.createLabel(
            0, 48,
            'تم تسليم جميع الطرود بنجاح',
            26, '#382e28'
        );

        this.winPanel.add(this.winMessage);

        this.nextButton = this.makeDialogButton(
            this.winPanel,
            0, 125, 290, 58,
            'المرحلة التالية',
            0x39964a,
            () => {

                const game = this.scene.get('GameScene');

                if (game.hasNextLevel()) {
                    game.nextLevel();
                } else {
                    game.goToLevel(0);
                }
            }
        );

        // Lose dialog
        this.losePanel = this.createPanel('انتهت المحاولة');
this.loseClock = this.drawClockIcon(0, 0).setPosition(0, -45).setScale(2.5);
this.loseBattery = this.add.image(0, -45, 'w-battery').setScale(5);
this.losePanel.add([this.loseClock, this.loseBattery]);
        this.loseReasonText = this.createLabel(
            0, 48, '', 24, '#382e28'
        );

        this.losePanel.add(this.loseReasonText);

        this.makeDialogButton(
            this.losePanel,
            -150, 125, 150, 58,
            'إلغاء',
            0xc94b4b,
            () => this.hideDialogs()
        );

        this.makeDialogButton(
            this.losePanel,
            90, 125, 280, 58,
            'إعادة المحاولة',
            0x39964a,
            () => this.retryLevel()
        );
    }

    createPanel(title) {

        const panel = this.add.container(
            this.scale.width / 2,
            this.scale.height / 2
        ).setDepth(101).setVisible(false);

        const background = this.add.rectangle(
            0, 0, 580, 370, 0xfff0d7
        ).setStrokeStyle(7, 0x1e2445);

        const titleBar = this.add.rectangle(
            0, -140, 530, 60, 0x30365e
        ).setStrokeStyle(3, 0x1e2445);

        const titleText = this.createLabel(
            0, -140, title, 32
        );

        panel.add([
            background,
            titleBar,
            titleText
        ]);

        return panel;
    }

    makeDialogButton(panel, x, y, width, height, label, color, onClick) {

        const button = this.add.rectangle(
            x, y, width, height, color
        ).setStrokeStyle(3, 0x1e2445);

        const text = this.createLabel(x, y, label, 24);

        button.setInteractive({ useHandCursor: true });

        button.on('pointerover', () => {
            button.setAlpha(0.85);
        });

        button.on('pointerout', () => {
            button.setAlpha(1);
        });

        button.on('pointerdown', onClick);

        panel.add([button, text]);

        return text;
    }

    // ==============================
    // Win and Lose
    // ==============================

    showWin() {

        const game = this.scene.get('GameScene');

        this.losePanel.setVisible(false);

        if (game.hasNextLevel()) {

            this.winMessage.setText(
                'تم تسليم جميع الطرود بنجاح'
            );

            this.nextButton.setText('المرحلة التالية');

        } else {

            this.winMessage.setText(
                'تم إكمال جميع مراحل اللعبة بنجاح'
            );

            this.nextButton.setText('اللعب من جديد');
        }

        this.overlay.setVisible(true);
        this.winPanel.setVisible(true);
    }

    showLose() {

        const time = this.registry.get('time');
        const battery = this.registry.get('battery');

        this.winPanel.setVisible(false);

        if (battery <= 0) {

            this.loseReasonText.setText(
                'نفدت البطارية قبل إكمال التوصيل'
            );

            this.loseClock.setVisible(false);
            this.loseBattery.setVisible(true);

        } else {

            this.loseReasonText.setText(
                'انتهى الوقت قبل تسليم جميع الطرود'
            );

            this.loseClock.setVisible(true);
            this.loseBattery.setVisible(false);
        }

        this.overlay.setVisible(true);
        this.losePanel.setVisible(true);
    }

    hideDialogs() {

        this.overlay.setVisible(false);
        this.winPanel.setVisible(false);
        this.losePanel.setVisible(false);
    }

    retryLevel() {

        const game = this.scene.get('GameScene');

        this.registry.set('delivered', 0);
        this.registry.set('total', game.totalPackages);
        this.registry.set('time', game.rules.time);
        this.registry.set('battery', game.rules.battery);

        this.hideDialogs();

        game.scene.restart({
            level: game.levelIndex
        });
    }
}


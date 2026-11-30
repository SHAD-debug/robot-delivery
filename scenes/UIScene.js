export default class UIScene extends Phaser.Scene {
  constructor() {
    super('UIScene');
  }

  create() {
    const game = this.scene.get('GameScene');

    // شريط علوي كحلي يتماشى مع ألوان اللعبة.
    this.add.rectangle(400, 28, 780, 48, 0x111a3e)
      .setScrollFactor(0)
      .setDepth(100)
      .setStrokeStyle(2, 0x68739f, 1);

    // خلفيات المستوى والطرود بنفس إطار واجهة اللعبة.
    const badges = this.add.graphics().setScrollFactor(0).setDepth(101);
    badges.fillStyle(0x202a55, 1);
    badges.lineStyle(2, 0x8791bd, 1);
    badges.fillRoundedRect(12, 8, 164, 40, 10);
    badges.strokeRoundedRect(12, 8, 164, 40, 10);
    badges.fillRoundedRect(184, 8, 196, 40, 10);
    badges.strokeRoundedRect(184, 8, 196, 40, 10);

    this.levelText = this.add.text(25, 15, '', {
      fontSize: '16px',
      fontStyle: 'bold',
      color: '#ffffff'
    }).setScrollFactor(0).setDepth(102);

    this.packagesText = this.add.text(197, 15, '', {
      fontSize: '16px',
      fontStyle: 'bold',
      color: '#ffffff'
    }).setScrollFactor(0).setDepth(102);

    // لم يتم تغيير موضع أو تنسيق الوقت والبطارية.
    this.timeText = this.add.text(400, 15, '', {
      fontSize: '16px',
      color: '#ffffff'
    }).setScrollFactor(0).setDepth(101);

    this.batteryText = this.add.text(570, 15, '', {
      fontSize: '16px',
      color: '#ffffff'
    }).setScrollFactor(0).setDepth(101);

    this.messageText = this.add.text(400, 300, '', {
      fontSize: '30px',
      color: '#ffffff',
      backgroundColor: '#263238',
      padding: { x: 16, y: 10 },
      align: 'center'
    })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(110)
      .setVisible(false);

    this.createLoseDialog();

    // إنشاء القيم الابتدائية إن لم تكن موجودة.
    if (this.registry.get('delivered') === undefined) {
      this.registry.set('delivered', 0);
    }
    if (this.registry.get('total') === undefined) {
      this.registry.set('total', game.totalPackages || 0);
    }
    if (this.registry.get('time') === undefined) {
      this.registry.set('time', game.rules.time);
    }
    if (this.registry.get('battery') === undefined) {
      this.registry.set('battery', game.rules.battery);
    }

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

  createLoseDialog() {
    const centerX = this.scale.width / 2;
    const centerY = this.scale.height / 2;

    this.loseOverlay = this.add.rectangle(
      centerX, centerY, this.scale.width, this.scale.height, 0x080d22, 0.68
    )
      .setScrollFactor(0)
      .setDepth(120)
      .setVisible(false);

    this.losePanel = this.add.container(centerX, centerY)
      .setScrollFactor(0)
      .setDepth(121)
      .setVisible(false);

    const panel = this.add.rectangle(0, 0, 500, 330, 0xffefd5)
      .setStrokeStyle(7, 0x19234f, 1);
    this.losePanel.add(panel);

    const titlePlate = this.add.rectangle(0, -126, 370, 58, 0x20295d)
      .setStrokeStyle(4, 0x111a3e, 1);
    this.losePanel.add(titlePlate);

    const title = this.add.text(0, -127, 'انتهت المحاولة', {
      fontSize: '30px',
      fontStyle: 'bold',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);
    this.losePanel.add(title);

    // ساعة وصندوق مرسومان لتناسب أي خط ولا يعتمدان على رموز خارجية.
    const icons = this.add.graphics();
    icons.fillStyle(0xffffff, 1);
    icons.fillCircle(-66, -48, 26);
    icons.lineStyle(5, 0xd84c5b, 1);
    icons.strokeCircle(-66, -48, 26);
    icons.lineStyle(3, 0x1b2454, 1);
    icons.lineBetween(-66, -48, -66, -63);
    icons.lineBetween(-66, -48, -54, -42);

    icons.fillStyle(0xd49542, 1);
    icons.fillRect(38, -65, 54, 38);
    icons.fillStyle(0xf0bb67, 1);
    icons.fillTriangle(38, -65, 65, -82, 92, -65);
    icons.lineStyle(3, 0x7b5128, 1);
    icons.strokeRect(38, -65, 54, 38);
    icons.lineBetween(65, -65, 65, -27);
    this.losePanel.add(icons);

    this.loseReasonText = this.add.text(0, 28, '', {
      fontSize: '20px',
      color: '#473d40',
      backgroundColor: '#f5dfbd',
      padding: { x: 16, y: 10 },
      align: 'center',
      wordWrap: { width: 420 }
    }).setOrigin(0.5);
    this.losePanel.add(this.loseReasonText);

    this.makeDialogButton(-105, 111, 142, 54, 'إلغاء', 0xe64b57, () => {
      this.hideLoseDialog();
    });
    this.makeDialogButton(88, 111, 208, 54, '⟳  إعادة المحاولة', 0x27a95e, () => {
      this.retryLevel();
    });
  }

  makeDialogButton(x, y, width, height, label, color, onClick) {
    const button = this.add.rectangle(x, y, width, height, color)
      .setStrokeStyle(4, 0x17214e, 1)
      .setInteractive({ useHandCursor: true });
    const text = this.add.text(x, y, label, {
      fontSize: '21px',
      fontStyle: 'bold',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);

    button.on('pointerover', () => button.setAlpha(0.86));
    button.on('pointerout', () => button.setAlpha(1));
    button.on('pointerdown', onClick);
    this.losePanel.add([button, text]);
  }

  hideLoseDialog() {
    this.loseOverlay.setVisible(false);
    this.losePanel.setVisible(false);
  }

  retryLevel() {
    const game = this.scene.get('GameScene');
    const levelIndex = game.levelIndex ?? 0;

    this.registry.set('delivered', 0);
    this.registry.set('total', game.totalPackages || 0);
    this.registry.set('time', game.rules?.time ?? 0);
    this.registry.set('battery', game.rules?.battery ?? 100);
    this.hideLoseDialog();
    game.scene.restart({ level: levelIndex });
  }

  update() {
    const game = this.scene.get('GameScene');
    if (game.level) {
      this.levelText.setText(`المستوى: ${game.levelIndex + 1}`);
    }
  }

  updateUI() {
    const game = this.scene.get('GameScene');

    const delivered = this.registry.get('delivered') || 0;
    const total = this.registry.get('total') || game.totalPackages || 0;
    const time = this.registry.get('time') ?? game.rules?.time ?? 0;
    const battery = this.registry.get('battery') ?? game.rules?.battery ?? 0;

    this.levelText.setText(`المستوى: ${(game.levelIndex ?? 0) + 1}`);
    this.packagesText.setText(`الطرود: ${delivered} / ${total}`);
    this.timeText.setText(`الوقت: ${time}`);
    this.batteryText.setText(`البطارية: ${battery}%`);
  }

  showWin() {
    this.messageText
      .setText('أحسنتم! اضغطوا N للمرحلة التالية')
      .setVisible(true);
  }

  showLose(reason) {
    const reasonText = typeof reason === 'string' ? reason : reason?.message;
    const time = this.registry.get('time') ?? 0;
    const battery = this.registry.get('battery') ?? 100;

    this.loseReasonText.setText(reasonText || (time <= 0
      ? 'انتهى الوقت قبل تسليم جميع الطرود.'
      : battery <= 0
        ? 'نفدت البطارية قبل إكمال التوصيل.'
        : 'لم يتم إكمال التوصيل.'));
    this.messageText.setVisible(false);
    this.loseOverlay.setVisible(true);
    this.losePanel.setVisible(true);
  }
}

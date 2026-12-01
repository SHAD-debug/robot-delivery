export default class UIScene extends Phaser.Scene {
  constructor() {
    super('UIScene');
  }

  create() {
    const game = this.scene.get('GameScene');

    // الشريط العلوي
    this.add.rectangle(400, 36, 780, 58, 0x111a3e)
      .setScrollFactor(0)
      .setDepth(100)
      .setStrokeStyle(2, 0x68739f, 1);

    const badges = this.add.graphics()
      .setScrollFactor(0)
      .setDepth(101);

    badges.fillStyle(0x202a55, 1);
    badges.lineStyle(2, 0x8791bd, 1);

    // المستوى والطرود على اليسار
    badges.fillRoundedRect(12, 9, 178, 46, 10);
    badges.strokeRoundedRect(12, 9, 178, 46, 10);

    badges.fillRoundedRect(196, 9, 204, 46, 10);
    badges.strokeRoundedRect(196, 9, 204, 46, 10);

    // الوقت والبطارية على اليمين
    badges.fillRoundedRect(430, 9, 178, 46, 10);
    badges.strokeRoundedRect(430, 9, 178, 46, 10);

    badges.fillRoundedRect(614, 9, 174, 46, 10);
    badges.strokeRoundedRect(614, 9, 174, 46, 10);

    const textStyle = {
      fontSize: '15px',
      fontStyle: 'bold',
      color: '#ffffff'
    };

    // المستوى
    this.add.text(21, 18, '🤖', { fontSize: '20px' })
      .setScrollFactor(0)
      .setDepth(102);

    this.levelText = this.add.text(53, 20, '', textStyle)
      .setScrollFactor(0)
      .setDepth(102);

    // الطرود
    this.add.text(205, 18, '📦', { fontSize: '20px' })
      .setScrollFactor(0)
      .setDepth(102);

    this.packagesText = this.add.text(238, 20, '', textStyle)
      .setScrollFactor(0)
      .setDepth(102);

    // الوقت
    this.add.text(439, 17, '⏱', { fontSize: '21px' })
      .setScrollFactor(0)
      .setDepth(102);

    this.add.text(470, 11, 'الوقت المتبقي', {
      fontSize: '11px',
      color: '#ffffff'
    })
      .setScrollFactor(0)
      .setDepth(102);

    this.timeText = this.add.text(489, 29, '', {
      fontSize: '18px',
      fontStyle: 'bold',
      color: '#ffd447'
    })
      .setScrollFactor(0)
      .setDepth(102);

    // البطارية
    this.add.text(622, 13, 'البطارية', {
      fontSize: '12px',
      color: '#ffffff'
    })
      .setScrollFactor(0)
      .setDepth(102);

    this.batteryText = this.add.text(744, 12, '', {
      fontSize: '14px',
      fontStyle: 'bold',
      color: '#ffffff'
    })
      .setScrollFactor(0)
      .setDepth(102);

    // خلفية شريط البطارية
    this.add.rectangle(700, 41, 154, 13, 0x101522)
      .setStrokeStyle(1, 0x8791bd, 1)
      .setScrollFactor(0)
      .setDepth(102);

    // شرائح البطارية الخضراء
    this.batteryBar = this.add.graphics()
      .setScrollFactor(0)
      .setDepth(103);

    // رسالة الفوز أو الحالة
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

    // إنشاء القيم الابتدائية إن لم تكن موجودة
    if (this.registry.get('delivered') === undefined) {
      this.registry.set('delivered', 0);
    }

    if (this.registry.get('total') === undefined) {
      this.registry.set('total', game.totalPackages || 0);
    }

    if (this.registry.get('time') === undefined) {
      this.registry.set('time', game.rules?.time ?? 0);
    }

    if (this.registry.get('battery') === undefined) {
      this.registry.set('battery', game.rules?.battery ?? 100);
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
      centerX,
      centerY,
      this.scale.width,
      this.scale.height,
      0x080d22,
      0.68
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

    // رسم أيقونة الساعة والصندوق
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
      this.levelText.setText(`المستوى: ${(game.levelIndex ?? 0) + 1}`);
    }
  }

  updateUI() {
    const game = this.scene.get('GameScene');

    const delivered = Number(this.registry.get('delivered') || 0);
    const total = Number(
      this.registry.get('total') || game.totalPackages || 0
    );

    const time = Math.max(
      0,
      Math.floor(Number(this.registry.get('time') ?? game.rules?.time ?? 0))
    );

    const batteryValue = Number(
      this.registry.get('battery') ?? game.rules?.battery ?? 0
    );

    const battery = Phaser.Math.Clamp(Math.round(batteryValue), 0, 100);

    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    const formattedTime =
      `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    this.levelText.setText(`المستوى: ${(game.levelIndex ?? 0) + 1}`);
    this.packagesText.setText(`${delivered} / ${total}`);
    this.timeText.setText(formattedTime);
    this.batteryText.setText(`${battery}%`);

    // تحديث شرائح البطارية
    this.batteryBar.clear();

    const filledSegments = Math.ceil(battery / 10);

    for (let i = 0; i < 10; i++) {
      const color = i < filledSegments ? 0x52e05b : 0x354052;

      this.batteryBar.fillStyle(color, 1);
      this.batteryBar.fillRoundedRect(
        629 + i * 14,
        36,
        11,
        9,
        2
      );
    }
  }

  showWin() {
    this.messageText
      .setText('أحسنتم! اضغطوا N للمرحلة التالية')
      .setVisible(true);
  }

  showLose(reason) {
    const reasonText = typeof reason === 'string'
      ? reason
      : reason?.message;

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
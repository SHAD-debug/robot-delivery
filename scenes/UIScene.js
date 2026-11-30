export default class UIScene extends Phaser.Scene {
  constructor() {
    super('UIScene');
  }

  create() {
    // شريط معلومات ثابت أعلى الشاشة
    this.add.rectangle(400, 28, 780, 48, 0x263238)
      .setScrollFactor(0)
      .setDepth(100);

    this.levelText = this.add.text(18, 15, '', {
      fontSize: '16px',
      color: '#ffffff'
    }).setScrollFactor(0).setDepth(101);

    this.packagesText = this.add.text(210, 15, '', {
      fontSize: '16px',
      color: '#ffffff'
    }).setScrollFactor(0).setDepth(101);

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

    // إنشاء القيم الابتدائية إن لم تكن موجودة
    const game = this.scene.get('GameScene');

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

    // تحديث الواجهة عند تغير قيم Registry
    this.registry.events.on('changedata', this.updateUI, this);

    // استقبال أحداث الفوز والخسارة من GameScene
    game.events.on('win', this.showWin, this);
    game.events.on('lose', this.showLose, this);
  }

  update() {
    // إبقاء اسم المرحلة مواكبًا للمرحلة الحالية
    const game = this.scene.get('GameScene');

    if (game.level) {
      this.levelText.setText(game.level.name);
    }
  }

  updateUI() {
    const game = this.scene.get('GameScene');

    const delivered = this.registry.get('delivered') || 0;
    const total = this.registry.get('total') || game.totalPackages || 0;
    const time = this.registry.get('time') ?? game.rules?.time ?? 0;
    const battery = this.registry.get('battery') ?? game.rules?.battery ?? 0;

    this.levelText.setText(game.level?.name || 'المرحلة');
    this.packagesText.setText(`الطرود: ${delivered} / ${total}`);
    this.timeText.setText(`الوقت: ${time}`);
    this.batteryText.setText(`البطارية: ${battery}%`);
  }

  showWin() {
    this.messageText
      .setText('أحسنتم! اضغطوا N للمرحلة التالية')
      .setVisible(true);
  }

  showLose() {
    this.messageText
      .setText('انتهت المحاولة')
      .setVisible(true);
  }
}
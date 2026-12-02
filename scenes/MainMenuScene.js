export default class MainMenuScene extends Phaser.Scene {
  constructor() {
    super('MainMenuScene');
  }

  preload() {
    // صورة الحرامي للمنيو (نفس الصورة اللي في اللعبة)
    this.load.image('menuThief', 'assets/thief/thief.png');
  }

  create() {
    const width = this.scale.width;
    const height = this.scale.height;

    this.drawCityBackground(width, height);
    this.drawRobot(112, height - 155);
    this.drawDeliveryVan(width - 112, height - 155);
    this.drawThief(250, height - 182);

    this.add.text(width / 2, 95, 'DASHBOT', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '90px',
      fontStyle: 'bold',
      color: '#ffc84a',
      stroke: '#17234d',
      strokeThickness: 14,
      shadow: {
        color: '#10182f',
        blur: 0,
        offsetX: 6,
        offsetY: 7,
        fill: true
      }
    }).setOrigin(0.5).setDepth(5);

    // ملاحظة: لا نستخدم letterSpacing مع العربي لأنه يفصل الحروف
    this.add.text(width / 2, 172, 'مغامرة التوصيل في المدينة', {
      fontFamily: 'Tahoma, Arial, sans-serif',
      fontSize: '24px',
      fontStyle: 'bold',
      color: '#ffffff',
      stroke: '#28588a',
      strokeThickness: 4
    }).setOrigin(0.5).setDepth(5);

    this.makeButton(
      width / 2, 265, 270, 56,
      '▶  ابدأ اللعب', 0xffc84a, '#17234d',
      () => this.scene.start('GameScene')
    );

    this.makeButton(
      width / 2, 340, 270, 56,
      '▣  طريقة اللعب', 0x7868c8, '#ffffff',
      () => this.showHowToPlay()
    );

    this.makeButton(
      width / 2, 415, 270, 56,
      '⚙  الإعدادات', 0x6558b5, '#ffffff',
      () => this.showSettings()
    );

    this.add.text(
      width / 2,
      height - 18,
      'اجمع الطرود • تجنّب السيارات • اسبق الوقت',
      {
        fontFamily: 'Tahoma, Arial, sans-serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#ffffff',
        stroke: '#17234d',
        strokeThickness: 4
      }
    ).setOrigin(0.5).setDepth(5);

    this.input.keyboard?.on('keydown-ENTER', () => {
      if (!this.modal) this.scene.start('GameScene');
    });

    this.input.keyboard?.on('keydown-ESC', () => {
      this.closeModal();
    });
  }

  drawCityBackground(width, height) {
    const g = this.add.graphics().setDepth(0);

    g.fillGradientStyle(
      0x69c8ff,
      0x69c8ff,
      0xb9ecff,
      0xb9ecff,
      1
    );
    g.fillRect(0, 0, width, height);

    // Clouds
    g.fillStyle(0xffffff, 0.9);

    [[65, 52], [width - 75, 72], [width / 2 + 15, 38]]
      .forEach(([x, y]) => {
        g.fillRoundedRect(x - 32, y, 70, 16, 8);
        g.fillCircle(x - 12, y, 14);
        g.fillCircle(x + 7, y - 5, 18);
        g.fillCircle(x + 26, y + 1, 12);
      });

    // Distant skyline
    g.fillStyle(0x4a9bd0, 0.75);

    const buildings = [
      [0, 228, 76, 180],
      [82, 195, 68, 213],
      [156, 250, 58, 158],
      [width - 218, 216, 60, 192],
      [width - 150, 185, 72, 223],
      [width - 70, 235, 70, 173]
    ];

    buildings.forEach(([x, y, w, h]) => {
      g.fillRect(x, y, w, h);

      g.fillStyle(0xa9e3ff, 0.55);

      for (let wx = x + 12; wx < x + w - 8; wx += 20) {
        for (let wy = y + 18; wy < y + h - 12; wy += 27) {
          g.fillRect(wx, wy, 8, 11);
        }
      }

      g.fillStyle(0x4a9bd0, 0.75);
    });

    // Grass and road
    g.fillStyle(0x70c84b, 1);
    g.fillRect(0, height - 180, width, 36);

    g.fillStyle(0x566170, 1);
    g.fillRect(0, height - 144, width, 144);

    g.fillStyle(0x303b4d, 1);
    g.fillRect(0, height - 138, width, 8);

    g.fillStyle(0xf4e9b2, 1);

    for (let x = 22; x < width; x += 74) {
      g.fillRect(x, height - 76, 38, 5);
    }

    g.fillStyle(0x9fb3c7, 1);
    g.fillRect(0, height - 8, width, 8);
  }

  drawRobot(x, y) {
    const g = this.add.graphics().setDepth(3);

    // Parcel
    g.fillStyle(0xc98a45, 1);
    g.fillRect(x - 53, y - 50, 40, 34);

    g.lineStyle(3, 0x744927, 1);
    g.strokeRect(x - 53, y - 50, 40, 34);
    g.lineBetween(x - 33, y - 50, x - 33, y - 16);
    g.lineBetween(x - 53, y - 34, x - 13, y - 34);

    // Delivery worker
    g.fillStyle(0x21365e, 1);
    g.fillRect(x - 16, y - 78, 32, 12);

    g.fillStyle(0xffd0a2, 1);
    g.fillRect(x - 12, y - 108, 24, 28);
    g.fillStyle(0x2677d0, 1);
    g.fillRect(x - 16, y - 116, 32, 11);
    g.fillRect(x - 11, y - 78, 22, 30);

    g.fillStyle(0x182443, 1);
    g.fillRect(x - 13, y - 50, 10, 20);
    g.fillRect(x + 3, y - 50, 10, 20);

    g.fillStyle(0xffffff, 1);
    g.fillRect(x - 7, y - 105, 4, 4);
    g.fillRect(x + 4, y - 105, 4, 4);
  }

  drawDeliveryVan(x, y) {
    const g = this.add.graphics().setDepth(3);

    g.fillStyle(0xf5f8ff, 1);
    g.fillRoundedRect(x - 58, y - 73, 93, 48, 7);

    g.fillStyle(0x3478c5, 1);
    g.fillRoundedRect(x + 35, y - 61, 37, 36, 6);

    g.fillStyle(0xa9e8ff, 1);
    g.fillRect(x + 42, y - 56, 21, 14);

    g.fillStyle(0x17234d, 1);
    g.fillCircle(x - 35, y - 22, 12);
    g.fillCircle(x + 48, y - 22, 12);

    g.fillStyle(0xbfeaff, 1);
    g.fillCircle(x - 35, y - 22, 5);
    g.fillCircle(x + 48, y - 22, 5);

    g.fillStyle(0xffc84a, 1);
    g.fillRect(x - 28, y - 60, 32, 25);

    g.lineStyle(2, 0x9a6728, 1);
    g.strokeRect(x - 28, y - 60, 32, 25);
    g.lineBetween(x - 12, y - 60, x - 12, y - 35);
  }

  drawThief(x, groundY) {
    // الحرامي واقف على العشب وراء الروبوت، ويتحرك شوي فوق وتحت
    const thief = this.add.image(x, groundY, 'menuThief')
      .setOrigin(0.5, 1)
      .setDepth(3);

    // نكبّره لين يصير طوله تقريباً 90 بكسل مهما كان حجم الصورة
    thief.setScale(90 / thief.height);

    this.tweens.add({
      targets: thief,
      y: groundY - 6,
      duration: 500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });
  }

  makeButton(x, y, width, height, label, fillColor, textColor, onClick) {
    const button = this.add.rectangle(x, y, width, height, fillColor)
      .setStrokeStyle(4, 0x17234d, 1)
      .setDepth(6)
      .setInteractive({ useHandCursor: true });

    const text = this.add.text(x, y, label, {
      fontFamily: 'Tahoma, Arial, sans-serif',
      fontSize: '22px',
      fontStyle: 'bold',
      color: textColor
    }).setOrigin(0.5).setDepth(7);

    button.on('pointerover', () => {
      button.setScale(1.04);
      text.setScale(1.04);
    });

    button.on('pointerout', () => {
      button.setScale(1);
      text.setScale(1);
    });

    button.on('pointerdown', onClick);

    return { button, text };
  }

  showHowToPlay() {
    this.showModal(
      'طريقة اللعب',
      'استخدم الأسهم لتحريك الروبوت، والتقط الطرد وأوصله لوجهته.\n' +
      'انتبه: الوجهة مرة تكون حسب الرقم ومرة حسب اللون، ومن المرحلة الثالثة لازم لون الطرد يطابق لون الوجهة.\n' +
      'احذر الحرامي! يلحقك، وإذا لمسك تنقص البطارية.\n' +
      'تجنّب الأقماع والبرك، وخذ البطاريات الخضراء لتشحن، وأنهِ المهمة قبل أن ينتهي الوقت أو البطارية.',
      'رجوع'
    );
  }

  showSettings() {
    const soundText = this.sound.mute ? 'الصوت: متوقف' : 'الصوت: يعمل';

    this.showModal(
      'الإعدادات',
      `${soundText}\nاضغط الزر بالأسفل لتشغيل الصوت أو إيقافه.`,
      this.sound.mute ? 'تشغيل الصوت' : 'إيقاف الصوت',
      () => {
        this.sound.mute = !this.sound.mute;
        this.showSettings();
      },
      // زر الرجوع الجديد
      'رجوع',
      () => this.closeModal()
    );
  }

  // backLabel و backAction اختياريين: إذا انرسلوا يطلع زر ثاني جنب الزر الأول
  showModal(title, body, buttonLabel, action = () => this.closeModal(), backLabel = null, backAction = null) {
    this.closeModal();

    this.modal = this.add.container(0, 0).setDepth(20);

    const width = this.scale.width;
    const height = this.scale.height;

    const shade = this.add.rectangle(
      width / 2,
      height / 2,
      width,
      height,
      0x10182f,
      0.72
    ).setInteractive(); // يمنع الضغط على أزرار المنيو اللي ورا النافذة

    const panel = this.add.rectangle(
      width / 2,
      height / 2,
      620,
      400,
      0xffefd5
    ).setStrokeStyle(6, 0x17234d, 1);

    const heading = this.add.text(
      width / 2,
      height / 2 - 160,
      title,
      {
        fontFamily: 'Tahoma, Arial, sans-serif',
        fontSize: '30px',
        fontStyle: 'bold',
        color: '#17234d'
      }
    ).setOrigin(0.5);

    const message = this.add.text(
      width / 2,
      height / 2 - 10,
      body,
      {
        fontFamily: 'Tahoma, Arial, sans-serif',
        fontSize: '18px',
        color: '#263452',
        align: 'center',
        rtl: true,
        wordWrap: { width: 560 },
        lineSpacing: 8
      }
    ).setOrigin(0.5);

    this.modal.add([shade, panel, heading, message]);

    // زر واحد في النص، أو زرين جنب بعض إذا فيه زر رجوع
    const hasBack = backLabel !== null;
    const mainX = hasBack ? width / 2 + 120 : width / 2;

    this.addModalButton(mainX, height / 2 + 150, hasBack ? 220 : 230, buttonLabel, 0x7868c8, action);

    if (hasBack) {
      this.addModalButton(width / 2 - 120, height / 2 + 150, 220, backLabel, 0x8a93a8, backAction || (() => this.closeModal()));
    }
  }

  addModalButton(x, y, w, label, color, onClick) {
    const btn = this.add.rectangle(x, y, w, 52, color)
      .setStrokeStyle(3, 0x17234d, 1)
      .setInteractive({ useHandCursor: true });

    const txt = this.add.text(x, y, label, {
      fontFamily: 'Tahoma, Arial, sans-serif',
      fontSize: '19px',
      fontStyle: 'bold',
      color: '#ffffff'
    }).setOrigin(0.5);

    btn.on('pointerover', () => { btn.setScale(1.04); txt.setScale(1.04); });
    btn.on('pointerout', () => { btn.setScale(1); txt.setScale(1); });
    btn.on('pointerdown', onClick);

    this.modal.add([btn, txt]);
  }

  closeModal() {
    if (this.modal) {
      this.modal.destroy();
      this.modal = null;
    }
  }
}

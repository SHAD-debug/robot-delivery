export default class MainMenuScene extends Phaser.Scene {
  constructor() {
    super('MainMenuScene');
  }

  create() {
    const width = this.scale.width;
    const height = this.scale.height;

    this.drawCityBackground(width, height);
    this.drawRobot(112, height - 155);
    this.drawDeliveryVan(width - 112, height - 155);

    this.add.text(width / 2, 72, 'DASHBOT', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '58px',
      fontStyle: 'bold',
      color: '#ffc84a',
      stroke: '#17234d',
      strokeThickness: 10,
      shadow: {
        color: '#10182f',
        blur: 0,
        offsetX: 4,
        offsetY: 5,
        fill: true
      }
    }).setOrigin(0.5).setDepth(5);

    this.add.text(width / 2, 126, 'CITY DELIVERY ADVENTURE', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '16px',
      fontStyle: 'bold',
      color: '#ffffff',
      stroke: '#28588a',
      strokeThickness: 4,
      letterSpacing: 2
    }).setOrigin(0.5).setDepth(5);

    this.makeButton(
      width / 2, 205, 270, 56,
      '▶  PLAY', 0xffc84a, '#17234d',
      () => this.scene.start('GameScene')
    );

    this.makeButton(
      width / 2, 276, 270, 56,
      '▣  HOW TO PLAY', 0x7868c8, '#ffffff',
      () => this.showHowToPlay()
    );

    this.makeButton(
      width / 2, 347, 270, 56,
      '⚙  SETTINGS', 0x6558b5, '#ffffff',
      () => this.showSettings()
    );

    this.add.text(
      width / 2,
      height - 18,
      'PICK UP PACKAGES • AVOID CARS • BEAT THE TIMER',
      {
        fontFamily: 'Arial, sans-serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#ffffff',
        stroke: '#17234d',
        strokeThickness: 4,
        letterSpacing: 1
      }
    ).setOrigin(0.5).setDepth(5);

    this.input.keyboard?.on('keydown-ENTER', () => {
      this.scene.start('GameScene');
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

  makeButton(x, y, width, height, label, fillColor, textColor, onClick) {
    const button = this.add.rectangle(x, y, width, height, fillColor)
      .setStrokeStyle(4, 0x17234d, 1)
      .setDepth(6)
      .setInteractive({ useHandCursor: true });

    const text = this.add.text(x, y, label, {
      fontFamily: 'Arial, sans-serif',
      fontSize: '21px',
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
      'HOW TO PLAY',
      'Use the arrow keys to guide the robot. Pick up each package, then deliver it to the matching destination. Avoid cars and finish before time or battery runs out.',
      'BACK'
    );
  }

  showSettings() {
    const soundText = this.sound.mute ? 'SOUND: OFF' : 'SOUND: ON';

    this.showModal(
      'SETTINGS',
      `${soundText}\nClick the button below to toggle game sound.`,
      this.sound.mute ? 'TURN SOUND ON' : 'TURN SOUND OFF',
      () => {
        this.sound.mute = !this.sound.mute;
        this.closeModal();
        this.showSettings();
      }
    );
  }

  showModal(title, body, buttonLabel, action = () => this.closeModal()) {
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
    );

    const panel = this.add.rectangle(
      width / 2,
      height / 2,
      560,
      300,
      0xffefd5
    ).setStrokeStyle(6, 0x17234d, 1);

    const heading = this.add.text(
      width / 2,
      height / 2 - 100,
      title,
      {
        fontFamily: 'Arial, sans-serif',
        fontSize: '28px',
        fontStyle: 'bold',
        color: '#17234d'
      }
    ).setOrigin(0.5);

    const message = this.add.text(
      width / 2,
      height / 2 - 15,
      body,
      {
        fontFamily: 'Arial, sans-serif',
        fontSize: '18px',
        color: '#263452',
        align: 'center',
        wordWrap: { width: 470 },
        lineSpacing: 8
      }
    ).setOrigin(0.5);

    const actionButton = this.add.rectangle(
      width / 2,
      height / 2 + 100,
      230,
      52,
      0x7868c8
    )
      .setStrokeStyle(3, 0x17234d, 1)
      .setInteractive({ useHandCursor: true });

    const actionText = this.add.text(
      width / 2,
      height / 2 + 100,
      buttonLabel,
      {
        fontFamily: 'Arial, sans-serif',
        fontSize: '17px',
        fontStyle: 'bold',
        color: '#ffffff'
      }
    ).setOrigin(0.5);

    actionButton.on('pointerdown', action);

    this.modal.add([
      shade,
      panel,
      heading,
      message,
      actionButton,
      actionText
    ]);
  }

  closeModal() {
    if (this.modal) {
      this.modal.destroy();
      this.modal = null;
    }
  }
}
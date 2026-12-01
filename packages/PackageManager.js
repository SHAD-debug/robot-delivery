export default class PackageManager {

  static preload(scene) {
    scene.load.image(
      'delivery-package',
      'assets/packages/package.png'
    );
  }

  constructor(scene, robot) {
    this.scene = scene;
    this.robot = robot;

    this.packages = scene.physics.add.group();

    this.robot.hasPackage = false;
    this.currentPackage = null;

    this.destinations = scene.destinations.getChildren();

    this.totalPackages = this.destinations.length;
    this.deliveredPackages = 0;

    scene.registry.set('delivered', 0);
    scene.registry.set('total', this.totalPackages);

    const depot = scene.depot.getChildren()[0];

    if (!depot) {
      console.error('لم يتم العثور على المستودع');
      return;
    }

    this.depotX = depot.x;
    this.depotY = depot.y;

    this.spawnNextPackage();

    scene.physics.add.overlap(
      this.robot,
      this.packages,
      this.pickupPackage,
      null,
      this
    );

    scene.physics.add.overlap(
      this.robot,
      scene.destinations,
      this.deliverPackage,
      null,
      this
    );
  }

  spawnNextPackage() {
    if (this.deliveredPackages >= this.totalPackages) {
      return;
    }

    const destination = this.destinations.find(
      (item) => !item.getData('delivered')
    );

    if (!destination) return;

    const packageItem = this.packages.create(
      this.depotX,
      this.depotY,
      'delivery-package'
    );

    packageItem.setScale(0.1);
    packageItem.setDepth(6);
    packageItem.setImmovable(true);
    packageItem.body.allowGravity = false;
    packageItem.body.setSize(12, 12, true);

    packageItem.setData({
      id: destination.getData('id'),
      color: destination.getData('color'),
      type: destination.getData('type')
    });

    const colors = {
      red: 0xff5a5a,
      blue: 0x4aa3ff,
      green: 0x5fdc6a,
      yellow: 0xffd23f,
      purple: 0xb07cff,
      orange: 0xff9a3c,
      cyan: 0x3fe0e0,
      pink: 0xff7ac8
    };

    packageItem.setTint(
      colors[destination.getData('color')] || 0xffffff
    );

    this.nextPackage = packageItem;
  }

  pickupPackage(robot, packageItem) {
    if (robot.hasPackage || !packageItem.active) return;

    this.currentPackage = {
      id: packageItem.getData('id'),
      color: packageItem.getData('color'),
      type: packageItem.getData('type')
    };

    robot.hasPackage = true;

    packageItem.disableBody(true, true);
  }

  deliverPackage(robot, destination) {
    if (!robot.hasPackage || !this.currentPackage) return;

    if (destination.getData('delivered')) return;

    const sameId =
      String(destination.getData('id')) ===
      String(this.currentPackage.id);

    const sameColor =
      destination.getData('color') ===
      this.currentPackage.color;

    const correctColor =
      !this.scene.rules.matchByColor || sameColor;

    if (!sameId || !correctColor) return;

    destination.setData('delivered', true);

    this.deliveredPackages++;

    this.scene.registry.set(
      'delivered',
      this.deliveredPackages
    );

    robot.hasPackage = false;
    this.currentPackage = null;

    destination.setAlpha(0.5);

    this.spawnNextPackage();

    if (this.deliveredPackages === this.totalPackages) {
      this.scene.events.emit('allPackagesDelivered');
    }
  }

  destroy() {
    this.packages.clear(true, true);
    this.currentPackage = null;
  }
}
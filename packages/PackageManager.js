export default class PackageManager {
  // تحميل صورة الطرد
  static preload(scene) {
    scene.load.image(
      'delivery-package',
      'assets/packages/package.png'
    );
  }

  constructor(scene, robot) {
    this.scene = scene;
    this.robot = robot;

    // مجموعة الطرود
    this.packages = scene.physics.add.group();

    // حالة حمل الروبوت
    this.robot.hasPackage = false;
    this.currentPackage = null;

    // الحصول على الوجهات
    this.destinations = scene.destinations.getChildren();

    // عدد الطرود يساوي عدد الوجهات
    this.totalPackages = this.destinations.length;
    this.deliveredPackages = 0;

    // حفظ العدد في المشهد والواجهة
    scene.totalPackages = this.totalPackages;
    scene.registry.set('delivered', 0);
    scene.registry.set('total', this.totalPackages);

    // الحصول على المستودع
    const depot = scene.depot.getChildren()[0];

    if (!depot) {
      console.error('لم يتم العثور على المستودع');
      return;
    }

    this.depotX = depot.x;
    this.depotY = depot.y;

    // إنشاء أول طرد
    this.spawnNextPackage();

    // التقاط الطرد عند ملامسته
    scene.physics.add.overlap(
      this.robot,
      this.packages,
      this.pickupPackage,
      null,
      this
    );

    // تسليم الطرد عند الوصول للوجهة
    scene.physics.add.overlap(
      this.robot,
      scene.destinations,
      this.deliverPackage,
      null,
      this
    );
  }

  // إنشاء طرد جديد في المستودع
  spawnNextPackage() {
    if (this.deliveredPackages >= this.totalPackages) {
      return;
    }

    // اختيار أول وجهة لم يتم التوصيل لها
    const destination = this.destinations.find(
      (item) => !item.getData('delivered')
    );

    if (!destination) {
      return;
    }

    // إنشاء الطرد باستخدام صورة شهد
    const packageItem = this.packages.create(
      this.depotX,
      this.depotY,
      'delivery-package'
    );

    packageItem.setScale(2);
    packageItem.setDepth(6);
    packageItem.setImmovable(true);
    packageItem.body.allowGravity = false;
    packageItem.body.setSize(12, 12, true);

    // ربط الطرد بالوجهة المطلوبة
    packageItem.setData({
      id: destination.getData('id'),
      color: destination.getData('color'),
      type: destination.getData('type')
    });

    // تلوين الطرد حسب لون وجهته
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

  // التقاط الطرد
  pickupPackage(robot, packageItem) {
    if (robot.hasPackage || !packageItem.active) {
      return;
    }

    // حفظ بيانات الطرد
    this.currentPackage = {
      id: packageItem.getData('id'),
      color: packageItem.getData('color'),
      type: packageItem.getData('type')
    };

    // تسجيل حمل الروبوت للطرد
    robot.hasPackage = true;

    // إخفاء الطرد من المستودع
    packageItem.disableBody(true, true);
  }

  // التحقق من التسليم
  deliverPackage(robot, destination) {
    if (!robot.hasPackage || !this.currentPackage) {
      return;
    }

    // منع تكرار التسليم
    if (destination.getData('delivered')) {
      return;
    }

    // مطابقة رقم الوجهة
    const sameId =
      String(destination.getData('id')) ===
      String(this.currentPackage.id);

    // مطابقة اللون
    const sameColor =
      destination.getData('color') ===
      this.currentPackage.color;

    // بعض المراحل تتطلب مطابقة اللون
    const correctColor =
      !this.scene.rules.matchByColor || sameColor;

    // التحقق من صحة التسليم
    if (!sameId || !correctColor) {
      return;
    }

    // تسجيل نجاح التوصيل
    destination.setData('delivered', true);

    this.deliveredPackages++;

    // تحديث عداد الواجهة
    this.scene.registry.set(
      'delivered',
      this.deliveredPackages
    );

    // إنهاء حمل الروبوت
    robot.hasPackage = false;
    this.currentPackage = null;

    // إظهار أن الوجهة استلمت الطرد
    destination.setAlpha(0.5);

    // إنشاء الطرد التالي
    this.spawnNextPackage();

    // إرسال حدث عند اكتمال جميع التوصيلات
    if (this.deliveredPackages === this.totalPackages) {
      this.scene.events.emit('allPackagesDelivered');
    }
  }

  // تنظيف الطرود عند إيقاف المشهد
  destroy() {
    this.packages.clear(true, true);
    this.currentPackage = null;
  }
}
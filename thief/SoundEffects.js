export default class SoundEffects {

    constructor(scene) {
        this.scene = scene;
        this.lastSound = 0;
        this.audio = new AudioContext();
    }

    play(frequency, duration) {

        if (this.audio.state !== 'running') return;

        const sound = this.audio.createOscillator();
        const volume = this.audio.createGain();

        sound.type = 'triangle';
        sound.frequency.value = frequency;
        volume.gain.value = 0.08;

        sound.connect(volume);
        volume.connect(this.audio.destination);

        sound.start();
        sound.stop(this.audio.currentTime + duration);
    }

    update() {

        const scene = this.scene;

        if (scene.physics.world.isPaused) return;

        const distance = Phaser.Math.Distance.Between(
            scene.player.x, scene.player.y,
            scene.thief.x, scene.thief.y
        );

        const delay = distance <= 100 ? 250 : 800;

        if (distance <= 250 &&
            scene.time.now - this.lastSound >= delay) {

            this.play(600, 0.08);
            this.lastSound = scene.time.now;
        }
    }

    hit() {
        this.play(150, 0.3);
    }
}
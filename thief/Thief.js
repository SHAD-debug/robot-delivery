import { CONFIG } from '../config.js';
import { SHEET_KEY, FRAMES, BLOCKING } from '../levels/tiles.js';

const T = CONFIG.TILE * CONFIG.SCALE;

export default class Thief extends Phaser.Physics.Arcade.Sprite {

    constructor(scene, x, y) {

        super(scene, x, y, 'thief');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setDisplaySize(55, 55);
        this.setDepth(4);
        
        this.setCollideWorldBounds(true);

       this.body.setSize(
    28 / this.scaleX,
    28 / this.scaleY,
    true
);

        this.speed = 120;
        this.target = null;

        scene.physics.add.collider(this, scene.walls);
        scene.physics.add.collider(this, scene.obstacles);
    }

    findPath(player) {

        const start = [
            Math.floor(this.x / T),
            Math.floor(this.y / T)
        ];

        const end = [
            Math.floor(player.x / T),
            Math.floor(player.y / T)
        ];

        const queue = [[start]];
        const visited = new Set([start.join(',')]);

        while (queue.length) {

            const path = queue.shift();
            const [c, r] = path[path.length - 1];

            if (c === end[0] && r === end[1])
                return path[1];

            for (const [dx, dy] of
                [[1,0], [-1,0], [0,1], [0,-1]]) {

                const nc = c + dx;
                const nr = r + dy;
                const tile = this.scene.rows[nr]?.[nc];
                const key = `${nc},${nr}`;

                if (!tile || BLOCKING.includes(tile)
                    || visited.has(key)) continue;

                visited.add(key);
                queue.push([...path, [nc, nr]]);
            }
        }
    }

    update(player) {

        if (this.scene.physics.world.isPaused) return;

        if (this.target) {

            const distance = Phaser.Math.Distance.Between(
                this.x, this.y,
                this.target.x, this.target.y
            );

            if (distance > 3) {
                this.scene.physics.moveToObject(
                    this, this.target, this.speed
                );
                return;
            }

            this.target = null;
        }

        const next = this.findPath(player);

        if (next) {
            this.target = this.scene.pos(next[0], next[1]);
        } else if (
            Math.floor(this.x / T) === Math.floor(player.x / T)
            && Math.floor(this.y / T) === Math.floor(player.y / T)
        ) {
            this.scene.physics.moveToObject(
                this, player, this.speed
            );
            return;
        }

        this.setVelocity(0, 0);
    }
}
import { EventBus } from '../EventBus.js';
import { Scene } from 'phaser';
import { createBackground } from "../ui/background.js";
import { createGameUI } from "../ui/ui.js";
import { Hero } from "../objects/hero.js";
import { Princess } from "../objects/princess.js";
import { Throne } from "../objects/throne.js";
import { Enemy } from "../objects/enemy.js";

// 💥 Define the Game scene
export class Game extends Scene {
    constructor() {
        super('Game');
    }
    create() {
        this.cameras.main.setBackgroundColor(0x34abeb);
        const { width, height } = this.cameras.main;

        this.score = 0;
        this.health = 3;

        this.background = createBackground(this, width, height);

        this.gameUI = createGameUI(this, width, height, this.score, this.health);

        this.hero = new Hero(this, width * .25, height * .25);

        this.princess = new Princess(this, width * .25, height * .75);

        this.throne = new Throne(this, width / 2, height / 2);

        this.enemy = new Enemy(this, width * .75, height * .25);

        this.physics.add.collider(this.hero.sprite, this.princess.sprite, this.handleHeroPrincessCollision, null, this);

        // this.physics.add.collider(this.hero.sprite, this.enemy.sprite, this.handleHeroEnemyCollision, null, this);

        this.physics.add.collider(this.enemy.sprite, this.princess.sprite, this.handleEnemyPrincessCollision, null, this);

        this.physics.add.collider(this.throne.sprite, this.princess.sprite, this.handleThronePrincessCollision, null, this);

        EventBus.emit('current-scene-ready', this);
    }

    changeScene() {
        this.scene.start('GameOver', { 'score': this.score });
    }

    // 🔄 Update game logic every frame
    update(time, delta) {
        this.hero.update();
        this.princess.update();
        this.throne.update();
        this.enemy?.update();
    }

    handleHeroPrincessCollision(hero, princess) {
        // 🧭 Calculate the angle between the hero and the princess to know the direction
        const angle = Phaser.Math.Angle.Between(hero.x, hero.y, princess.x, princess.y);

        const bounceSpeed = 300;
        princess.body.velocity.x = Math.cos(angle) * bounceSpeed;
        princess.body.velocity.y = Math.sin(angle) * bounceSpeed;
    }


    handleHeroEnemyCollision(hero, enemySprite) {
        // 🧭 Calculate the bounce angle between the hero and the enemy
        const angle = Phaser.Math.Angle.Between(hero.x, hero.y, enemySprite.x, enemySprite.y);
        const bounceSpeed = 500;
        enemySprite.body.velocity.x = Math.cos(angle) * bounceSpeed;
        enemySprite.body.velocity.y = Math.sin(angle) * bounceSpeed;

        // 🧠 If the enemy has logic, apply a stun effect
        this.enemy.stun(2000)
    }


    handleThronePrincessCollision(throne, princess) {
        this.princess.setSpawn();

        this.enemy.setSpawn();

        this.score += 1;
        this.scoreDisplay.setText(`${this.score}`);
    }


    handleEnemyPrincessCollision(enemy, princess) {
        this.princess.setSpawn();

        this.health -= 1;

        if (this.health <= 0) {
            this.changeScene();
        }

        this.enemy.setSpawn();

        this.healthDisplay.setText(`${this.health}`);
    }
}

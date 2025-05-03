import { GameCharacter } from "./gameCharacter.js";

export class Hero extends GameCharacter {
  constructor(scene, x, y) {
    super(scene, x, y, 'hero', 0x0a1151, 1.1, 100, 2);
    this.speed = 400;
    this.worldWidth = this.scene.cameras.main.width;
    this.worldHeight = this.scene.cameras.main.height;

    this.sprite.setCollideWorldBounds(false);


    this.keys = this.scene.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S
    });
  }

  update() {

    super.update();

    const body = this.sprite.body;

    // Reset velocity
    body.setVelocity(0);

    // Horizontal movement
    if (this.keys.left.isDown) {
      body.setVelocityX(-this.speed);
      this.sprite.setFlipX(true);
      this.sprite.setAngle(-2);
    } else if (this.keys.right.isDown) {
      body.setVelocityX(this.speed);
      this.sprite.setFlipX(false);
      this.sprite.setAngle(2);
    } else {
      this.sprite.setAngle(0);
    }

    // Vertical movement
    if (this.keys.up.isDown) {
      body.setVelocityY(-this.speed);
    } else if (this.keys.down.isDown) {
      body.setVelocityY(this.speed);
    }

    // normalize diagonal speed
    body.velocity.normalize().scale(this.speed);

    // Wrap around the screen horizontally
    if (this.sprite.x < -64) {
      this.sprite.x = this.worldWidth + 32;
    } else if (this.sprite.x > this.worldWidth + 64) {
      this.sprite.x = -32;
    }
    if (this.sprite.y < -64) {
      this.sprite.y = this.worldHeight + 32;
    } else if (this.sprite.y > this.worldHeight + 64) {
      this.sprite.y = -32;
    }
  }
}
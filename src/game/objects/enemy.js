import { GameCharacter } from "./gameCharacter.js";

export class Enemy extends GameCharacter {
  constructor(scene, x, y) {
    super(scene, x, y, 'enemy', 0x4f0700, 1.25, 65);

    this.speed = 100;
    this.isStunned = false;
    this.stunTimer = null;
  }

  update() {
    super.update();

    if (this.isStunned) {
      // If stunned, do not chase
      return;
    }

    this.chasePrincess()
  }

  chasePrincess() {
    const princess = this.scene.princess.sprite;
    const angle = Phaser.Math.Angle.Between(this.sprite.x, this.sprite.y, princess.x, princess.y);

    this.scene.physics.velocityFromRotation(angle, this.speed, this.sprite.body.velocity);
  }

  setSpawn() {
    this.sprite.body.setVelocity(0, 0); // Stop movement

    const width = this.scene.cameras.main.width;
    const height = this.scene.cameras.main.height;

    const princessX = this.scene.princess.sprite.x;
    const princessY = this.scene.princess.sprite.y;

    // Mirror position across center
    const newX = width - princessX;
    const newY = height - princessY;

    this.sprite.setPosition(newX, newY);
  }

  stun(duration = 2000) {
    this.isStunned = true;

    if (this.stunTimer) {
      this.stunTimer.remove(false);
    }

    this.stunTimer = this.scene.time.delayedCall(duration, () => {
      this.isStunned = false;
    });
  }
}
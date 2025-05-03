import { setUpOutline, updateOutline } from "./outlineEffect.js";

export class GameCharacter {
  constructor(scene, x, y, spriteKey, tint, outlineScale, spriteDepth, radiusDivisor = 4) {
    this.scene = scene;
    this.spriteDepth = spriteDepth;

    // Create physics-enabled sprite
    this.sprite = this.scene.physics.add.sprite(x, y, spriteKey)
      .setDepth(spriteDepth);

    this.sprite.setCollideWorldBounds(true);
    this.sprite.setBounce(1);
    this.sprite.body.setDamping(true);
    this.sprite.body.setDrag(.5);
    this.sprite.body.setMaxVelocity(400);
    this.sprite.body.setAllowGravity(false);

    const radius = this.sprite.width / radiusDivisor;
    this.sprite.body.setCircle(radius);
    this.sprite.body.setOffset(
      this.sprite.width / 2 - radius,
      this.sprite.height / 2 - radius
    );

    this.outline = setUpOutline(scene, x, y, spriteKey, tint, outlineScale, spriteDepth - 1);
  }

  update() {
    updateOutline(this.outline, this.sprite);
  }

}
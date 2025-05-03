import { GameCharacter } from "./gameCharacter.js";

export class Princess extends GameCharacter {

  constructor(scene, x, y) {
    super(scene, x, y, 'princess', 0x690443, 1.1, 75);
  }

  update() {
    super.update();
  }

  setSpawn() {
    this.sprite.body.setVelocity(0, 0);

    const width = this.scene.cameras.main.width;
    const height = this.scene.cameras.main.height;

    let x, y;
    const centerZoneSize = 200;

    do {
      x = Phaser.Math.Between(0, width);
      y = Phaser.Math.Between(0, height);
    } while (
      Math.abs(x - width / 2) < centerZoneSize &&
      Math.abs(y - height / 2) < centerZoneSize
    );

    this.sprite.setPosition(x, y);
  }

}
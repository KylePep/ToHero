import { GameCharacter } from "./gameCharacter.js";

export class Throne extends GameCharacter {

  constructor(scene, x, y) {
    super(scene, x, y, 'throne', 0x690443, 1.1, 50, 3);

    this.sprite.setBounce(0);
  }

  update() {
    super.update();
  }
}
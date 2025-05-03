export function createBackground(scene, width, height) {
  // Set Background Image
  scene.add.image(0, 0, 'arena-bg')
    .setOrigin(0, 0)
    .setDisplaySize(width, height)
    .setDepth(-200);

  //Set Border
  scene.add.image(-1, -1, 'border')
    .setOrigin(0, 0)
    .setDisplaySize(width + 1, height + 1)
    .setDepth(1000);
}
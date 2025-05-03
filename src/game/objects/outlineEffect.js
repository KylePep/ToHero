export function setUpOutline(scene, x, y, sprite, color, scale, depth) {
  return scene.add.sprite(x, y, sprite).setTint(color)
    .setScale(scale)
    .setDepth(depth);
}

export function updateOutline(outline, sprite) {
  outline.x = sprite.x;
  outline.y = sprite.y;
  outline.angle = sprite.angle;
  outline.flipX = sprite.flipX;
}
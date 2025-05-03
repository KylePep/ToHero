export function createMainMenuUI(scene, width, height) {

  scene.add.text(width / 2, height / 4, 'TO HERO!', {
    fontFamily: 'Arial Black', fontSize: 100, color: '#ffffff',
    stroke: '#000000', strokeThickness: 8,
    align: 'center'
  })
    .setOrigin(0.5);

  scene.add.text(width / 2, height / 2, 'Start Game', {
    fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
    stroke: '#000000', strokeThickness: 8,
    align: 'center'
  })
    .setOrigin(0.5)
    .setInteractive().on('pointerdown', () => scene.changeScene());

  //❗5. Quit to Home Button
  scene.add.text(width / 2, height, 'Quit to Home', {
    fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
    stroke: '#000000', strokeThickness: 8,
    align: 'center'
  })
    .setOrigin(0.5, 1)
    .setInteractive()
    .on('pointerdown', () => {
      if (scene.router) {
        scene.router.push({ name: 'Home' });
      }
    });
}
export function createGameUI(scene, width, height, score, health) {
  scene.add.text(width / 2, height * .9, 'Quit', {
    fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
    stroke: '#000000', strokeThickness: 8,
    align: 'center'
  })
    .setOrigin(0.5)
    .setDepth(200)
    .setInteractive().on('pointerdown', () => scene.changeScene());

  // Score Stat
  const heroIcon = scene.add.sprite(32, 8, 'heroIcon')
    .setOrigin(0, 0)
    .setDepth(200);
  const heroIconOutline = scene.add.sprite(32, 8, 'heroIcon')
    .setTint(0x000000)
    .setScale(1.1)
    .setOrigin(0, 0)
    .setDepth(199);

  scene.scoreDisplay = scene.add.text(heroIcon.x + heroIcon.width + 10, 32, `${score}`, {
    fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
    stroke: '#000000', strokeThickness: 8,
    align: 'left'
  })
    .setOrigin(0, 0)
    .setDepth(200);

  // Health Stat
  const princessIcon = scene.add.sprite(width - 32, 24, 'princessIcon')
    .setOrigin(1, 0)
    .setDepth(200);
  const princessIconOutline = scene.add.sprite(width - 32, 24, 'princessIcon')
    .setTint(0x000000)
    .setScale(1.1)
    .setOrigin(1, 0)
    .setDepth(199);

  scene.healthDisplay = scene.add.text(princessIcon.x - princessIcon.width - 10, 32, `${health}`, {
    fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
    stroke: '#000000', strokeThickness: 8,
    align: 'right'
  })
    .setOrigin(1, 0)
    .setDepth(200);
}

export function createGameOverUI(scene, width, height, score, highScores) {
  scene.add.text(width / 2, height / 4, 'Game Over', {
    fontFamily: 'Arial Black', fontSize: 64, color: '#ffffff',
    stroke: '#000000', strokeThickness: 8,
    align: 'center'
  })
    .setOrigin(0.5)
    .setDepth(100);

  scene.add.text(width / 2, height / 2, 'Restart', {
    fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
    stroke: '#000000', strokeThickness: 8,
    align: 'center'
  })
    .setOrigin(0.5)
    .setDepth(200)
    .setInteractive().on('pointerdown', () => scene.changeScene());

  scene.add.text(width * .25, height * .5, `Score: ${score}`, {
    fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
    stroke: '#000000', strokeThickness: 8,
    align: 'center'
  })
    .setOrigin(0.5)
    .setDepth(200)

  scene.add.text(width * .75, height * .5, `High Scores`, {
    fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
    stroke: '#000000', strokeThickness: 8,
    align: 'center'
  })
    .setOrigin(0.5)
    .setDepth(200)

  // Display the high scores as a list 
  const startY = height * 0.65;
  const scoreTextStyle = {
    fontFamily: 'Arial Black', fontSize: 24, color: '#ffffff',
    stroke: '#000000', strokeThickness: 8,
    align: 'center'
  };

  // Add the high scores to the screen one by one
  highScores.forEach((score, index) => {
    scene.add.text(width * .75, startY + (index * 40), `${index + 1}. ________________ ${score}`, scoreTextStyle)
      .setOrigin(0.5)
      .setDepth(200);
  });

  // Quit to Home Button
  scene.add.text(width / 2, height, 'Quit to Home', {
    fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
    stroke: '#000000', strokeThickness: 8,
    align: 'center'
  })
    .setOrigin(0.5, 1)
    .setInteractive()
    .on('pointerdown', () => {
      if (scene.router) {
        scene.router.push({ name: 'Home' });
      }
    });
}
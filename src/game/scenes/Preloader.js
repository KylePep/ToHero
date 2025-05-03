// Import Phaser's Scene class, which we'll extend to create our own game scenes
import { Scene } from 'phaser';

// 👇 Define and export the Preloader scene
export class Preloader extends Scene {
    constructor() {
        // 🔧 Assign a unique key to this scene so it can be referenced and transitioned to
        super('Preloader');
    }

    // 🔄 Called before preload(), ideal for setting up loading visuals
    init() {
        // 🎯 Get the center coordinates of the game camera to position UI elements
        const cameraCenterX = this.cameras.main.centerX;
        const cameraCenterY = this.cameras.main.centerY;

        // 📦 Create the outline of a loading bar — this doesn't change size
        this.add.rectangle(cameraCenterX, cameraCenterY, 468, 32).setStrokeStyle(1, 0xffffff);

        // 📊 Create the actual loading bar that grows with loading progress
        const bar = this.add.rectangle(cameraCenterX - 230, cameraCenterY, 4, 28, 0xffffff);

        // ⏳ Listen for progress events from the loader to animate the bar
        this.load.on('progress', (progress) => {
            // 💡 The full bar is 464px wide; this scales the width based on progress (0.0 to 1.0)
            bar.width = 4 + (460 * progress);
        });
    }

    // 🗂️ Load all assets needed for the game
    preload() {
        // 📁 Set the base path for asset loading
        this.load.setPath('assets');

        // 🌄 Load game background and UI elements
        this.load.image('arena-bg', 'demo/arena-bg.png');
        this.load.image('border', 'demo/border.png');

        // 👾 Load character and object sprites
        this.load.image('enemy', 'demo/enemy.png');
        this.load.image('hero', 'demo/hero.png');
        this.load.image('heroIcon', 'demo/heroIcon.png');
        this.load.image('princess', 'demo/princess.png');
        this.load.image('princessIcon', 'demo/princessIcon.png');
        this.load.image('throne', 'demo/throne.png');
    }

    // 🚀 Called once all assets are loaded
    create() {
        // 🛠️ This is a good place to define global animations or setup reusable systems

        // 🎬 Transition to the Main Menu scene when preloading is complete
        this.scene.start('MainMenu');
    }
}

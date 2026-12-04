/**
 * Before Winter
 * Tyler Myrans
 *
 * You're a bear with one autumn to get fat enough to make it through
 * the winter. The forest is way bigger than the screen, so the camera
 * follows you around.
 *
 * Walk into a bush to eat its berries. The more you eat, the fatter
 * (and bigger) you get. Some bushes have blue berries, which you
 * refuse to eat (Picky Bear). And every so often a golden berry grows
 * (Lucky Catch, 1 in 30).
 *
 * Every berry plays the next note of the pentatonic scale from Bear
 * Choir, so eating sounds like a little song.
 *
 * Controls: WASD or the arrow keys to move.
 */

"use strict";

// The world is much bigger than the canvas
const worldWidth = 2400;
const worldHeight = 1800;

// Where the camera is looking (the top left corner of the screen in the world)
let cameraX = 0;
let cameraY = 0;

// The river runs down the right side of the map, top to bottom
const river = {
    x: 1880,
    width: 200
};

// The mountain runs along the top of the map, with the cave in the middle
const mountainHeight = 240;
const cave = {
    x: 1200,
    y: 200
};

// The player
const bear = {
    x: 1200,
    y: 1500,
    // 1 is facing right, -1 is facing left
    facing: 1,
    // Goes up while walking, used to swing the legs
    walk: 0,
    moving: false,
    fur: "#6b4630",
    // 0 to 100. The fatter you are, the bigger you get
    fat: 20
};

// Lighter and darker patches on the ground, so you can tell you're moving
let patches = [];

// The things in the forest
let trees = [];
let bushes = [];

// How many berries you've eaten so far
let berriesEaten = 0;

// Words that float up and fade away ("ew", "GOLDEN BERRY!" and so on)
let floatingTexts = [];

// SOUND (same oscillator idea as Bear Choir)
// The pentatonic scale from Bear Choir: no clashing notes, so it always sounds nice
const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];
// Which note the next berry will play
let noteIndex = 0;
// The voice that sings the berry notes
let berryVoice = undefined;
// A low voice for grumbling
let grumbleVoice = undefined;
// Notes waiting to be played one after the other (for the golden berry jingle)
let noteQueue = [];
// Counts down while a note is playing, then the note fades out
let berryNoteTimer = 0;
let grumbleTimer = 0;

/**
 * Creates the canvas and scatters the ground patches around the world
 */
function setup() {
    createCanvas(800, 500);

    for (let i = 0; i < 200; i++) {
        const patch = {
            x: random(0, worldWidth),
            y: random(mountainHeight, worldHeight),
            size: random(80, 220),
            colour: random(["#8d7c3b", "#a3914a"])
        };
        patches.push(patch);
    }

    setUpForest();
    setUpSound();
}

/**
 * Makes the oscillators. They start silent (amp 0) and only get loud
 * when a note plays. The browser won't actually play sound until you
 * press a key or click, so userStartAudio() gets called in keyPressed().
 */
function setUpSound() {
    berryVoice = new p5.Oscillator("triangle");
    berryVoice.amp(0);
    berryVoice.start();

    grumbleVoice = new p5.Oscillator("sine");
    grumbleVoice.freq(110);
    grumbleVoice.amp(0);
    grumbleVoice.start();
}

/**
 * Puts the trees and the berry bushes in the forest
 */
function setUpForest() {
    // Same forest every time you play
    randomSeed(11);

    // Keep trying random spots until we have enough trees
    while (trees.length < 90) {
        const x = random(50, worldWidth - 50);
        const y = random(mountainHeight + 90, worldHeight - 30);
        if (spaceIsFree(x, y)) {
            trees.push(createTree(x, y));
        }
    }

    while (bushes.length < 18) {
        const x = random(80, worldWidth - 80);
        const y = random(mountainHeight + 140, worldHeight - 40);
        if (spaceIsFree(x, y)) {
            bushes.push(createBush(x, y));
        }
    }
    // Two red bushes right where you wake up, so you learn how eating works
    const firstBush = createBush(1080, 1480);
    firstBush.blue = false;
    bushes.push(firstBush);
    const secondBush = createBush(1330, 1560);
    secondBush.blue = false;
    bushes.push(secondBush);
}

/**
 * Returns true if there's room for a tree or bush at this spot
 * (not in the river, not in front of the cave, not on top of anything else)
 */
function spaceIsFree(x, y) {
    if (x > river.x - 80 && x < river.x + river.width + 80) {
        return false;
    }
    if (dist(x, y, cave.x, cave.y + 120) < 300) {
        return false;
    }
    if (dist(x, y, bear.x, bear.y) < 150) {
        return false;
    }
    for (let i = 0; i < trees.length; i++) {
        if (dist(x, y, trees[i].x, trees[i].y) < 90) {
            return false;
        }
    }
    for (let i = 0; i < bushes.length; i++) {
        if (dist(x, y, bushes[i].x, bushes[i].y) < 90) {
            return false;
        }
    }
    return true;
}

/**
 * Returns a new tree with its own autumn colour
 */
function createTree(x, y) {
    const tree = {
        x: x,
        y: y,
        size: random(0.85, 1.3),
        leaves: random(["#d9822b", "#c4452c", "#e2b23a", "#b5552d"])
    };
    return tree;
}

/**
 * Returns a new bush full of berries (same idea as Berry Season).
 * About one bush in five is a blue berry bush.
 */
function createBush(x, y) {
    const bush = {
        x: x,
        y: y,
        berries: [],
        growTimer: 0,
        blue: random() < 0.2,
        // So he only complains about blue berries once in a while
        complainTimer: 0
    };
    for (let i = 0; i < 6; i++) {
        bush.berries.push(createBerry());
    }
    return bush;
}

/**
 * Returns a berry at a random spot on a bush.
 * Lucky Catch: 1 in 30 berries is golden.
 */
function createBerry() {
    const berry = {
        offsetX: random(-22, 22),
        offsetY: random(-28, -6),
        golden: random() < 1 / 30
    };
    return berry;
}

/**
 * Moves the bear and the camera, then draws the world from the camera's point of view
 */
function draw() {
    moveBear();
    moveCamera();
    eatBerries();
    for (let i = 0; i < bushes.length; i++) {
        growBerries(bushes[i]);
    }
    updateFloatingTexts();
    updateSound();

    background("#97853f");

    // Everything in here is drawn in world positions, and translate()
    // slides the whole world so the camera's spot is at the top left
    push();
    translate(-cameraX, -cameraY);
    drawGround();
    drawRiver();
    drawMountain();
    drawForest();
    drawFloatingTexts();
    pop();

    drawHud();
}

/**
 * Moves the bear with WASD or the arrow keys
 * (p5 2 wants letters like "a" in keyIsDown, not numbers like 65)
 */
function moveBear() {
    // Fatter bears are a little slower
    let speed = 3.8 - bear.fat * 0.01;
    // Water slows you down
    if (inRiver(bear.x)) {
        speed = speed * 0.6;
    }

    bear.moving = false;
    if (keyIsDown("a") || keyIsDown(LEFT_ARROW)) {
        bear.x -= speed;
        bear.facing = -1;
        bear.moving = true;
    }
    if (keyIsDown("d") || keyIsDown(RIGHT_ARROW)) {
        bear.x += speed;
        bear.facing = 1;
        bear.moving = true;
    }
    if (keyIsDown("w") || keyIsDown(UP_ARROW)) {
        bear.y -= speed;
        bear.moving = true;
    }
    if (keyIsDown("s") || keyIsDown(DOWN_ARROW)) {
        bear.y += speed;
        bear.moving = true;
    }
    if (bear.moving) {
        bear.walk += 0.22;
    }

    // Bump into tree trunks instead of walking through them
    for (let i = 0; i < trees.length; i++) {
        pushAway(bear, trees[i].x, trees[i].y, 30);
    }

    // Stay inside the world, and out of the mountain
    bear.x = constrain(bear.x, 30, worldWidth - 30);
    bear.y = constrain(bear.y, mountainHeight + 50, worldHeight - 20);
}

/**
 * Keeps the bear in the middle of the screen, but stops at the
 * edges of the world so you never see past them
 */
function moveCamera() {
    cameraX = constrain(bear.x - width / 2, 0, worldWidth - width);
    cameraY = constrain(bear.y - height / 2, 0, worldHeight - height);
}

/**
 * Pushes the thing passed in out of a circle, so it can't walk through stuff.
 * It finds the direction from the middle of the circle to the thing,
 * and puts the thing on the edge of the circle in that direction.
 */
function pushAway(thing, x, y, radius) {
    const d = dist(thing.x, thing.y, x, y);
    if (d < radius && d > 0) {
        thing.x = x + (thing.x - x) / d * radius;
        thing.y = y + (thing.y - y) / d * radius;
    }
}

/**
 * Eats a berry every few frames when the bear is standing at a bush.
 * Blue berries: no thanks.
 */
function eatBerries() {
    for (let i = 0; i < bushes.length; i++) {
        const bush = bushes[i];
        bush.complainTimer = max(bush.complainTimer - 1, 0);
        const close = dist(bear.x, bear.y, bush.x, bush.y) < 60;

        if (close && bush.blue) {
            if (bush.complainTimer === 0) {
                grumble();
                addText(random(["ew. not those.", "blue? no.", "I'm not THAT hungry."]), bear.x, bear.y - 100, "#cfd8ff");
                bush.complainTimer = 180;
            }
        }
        else if (close && bush.berries.length > 0 && frameCount % 8 === 0) {
            const berry = bush.berries.pop();
            berriesEaten += 1;
            if (berry.golden) {
                feed(15);
                addText("GOLDEN BERRY!", bear.x, bear.y - 110, "#ffd23f");
                // A happy jingle going up the scale
                noteQueue = [523.25, 587.33, 659.25, 783.99, 1046.5];
            }
            else {
                feed(2);
                playBerryNote(notes[noteIndex]);
                // Next berry plays the next note, and wraps back to the start
                noteIndex = (noteIndex + 1) % notes.length;
            }
        }
    }
}

/**
 * Plays a note on the berry voice: quickly turn it up, then
 * updateSound() turns it back down when the timer runs out
 */
function playBerryNote(frequency) {
    berryVoice.freq(frequency);
    berryVoice.amp(0.25, 0.02);
    berryNoteTimer = 6;
}

/**
 * A low "hmph" for when he doesn't like something
 */
function grumble() {
    grumbleVoice.amp(0.35, 0.05);
    grumbleTimer = 14;
}

/**
 * Fades notes out when their timers run out, and plays the next
 * note in the queue if there is one
 */
function updateSound() {
    if (berryNoteTimer > 0) {
        berryNoteTimer -= 1;
        if (berryNoteTimer === 0) {
            berryVoice.amp(0, 0.15);
        }
    }
    // Next note in the jingle (only once the last one is done)
    else if (noteQueue.length > 0) {
        playBerryNote(noteQueue.shift());
    }

    if (grumbleTimer > 0) {
        grumbleTimer -= 1;
        if (grumbleTimer === 0) {
            grumbleVoice.amp(0, 0.2);
        }
    }
}

/**
 * Browsers only allow sound after you've pressed something,
 * so the first key press turns the sound on
 */
function keyPressed() {
    userStartAudio();
}

/**
 * So does clicking
 */
function mousePressed() {
    userStartAudio();
}

/**
 * Grows berries back slowly (same as Berry Season)
 */
function growBerries(bush) {
    if (bush.berries.length < 6) {
        bush.growTimer += 1;
        if (bush.growTimer > 600) {
            bush.berries.push(createBerry());
            bush.growTimer = 0;
        }
    }
}

/**
 * Makes the bear fatter, up to 100
 */
function feed(amount) {
    bear.fat = min(bear.fat + amount, 100);
}

/**
 * Adds a word that floats up from a spot and fades out
 */
function addText(words, x, y, colour) {
    const floatingText = {
        words: words,
        x: x,
        y: y,
        colour: colour,
        timer: 80
    };
    floatingTexts.push(floatingText);
}

/**
 * Floats the texts up and removes them when they run out of time.
 * Goes through the array backwards so removing one doesn't skip the next.
 */
function updateFloatingTexts() {
    for (let i = floatingTexts.length - 1; i >= 0; i--) {
        floatingTexts[i].y -= 0.7;
        floatingTexts[i].timer -= 1;
        if (floatingTexts[i].timer <= 0) {
            floatingTexts.splice(i, 1);
        }
    }
}

/**
 * Returns true if the x position passed in is in the river
 */
function inRiver(x) {
    return x > river.x && x < river.x + river.width;
}

/**
 * Draws the patches on the ground
 */
function drawGround() {
    push();
    noStroke();
    for (let i = 0; i < patches.length; i++) {
        fill(patches[i].colour);
        ellipse(patches[i].x, patches[i].y, patches[i].size, patches[i].size * 0.55);
    }
    pop();
}

/**
 * Draws the river with lines flowing down it
 */
function drawRiver() {
    push();
    noStroke();
    // Sandy banks
    fill("#b49c6c");
    rect(river.x - 12, 0, river.width + 24, worldHeight);
    // Water
    fill("#3e7c99");
    rect(river.x, 0, river.width, worldHeight);

    // Flowing lines. Only the ones near the camera get drawn, the
    // rest would be off screen anyway
    stroke(255, 255, 255, 80);
    strokeWeight(3);
    for (let y = floor(cameraY / 70) * 70 - 70; y < cameraY + height + 70; y += 70) {
        for (let lane = 0; lane < 3; lane++) {
            const x = river.x + 40 + lane * 60;
            const flowY = y + (frameCount * 1.5 + lane * 25) % 70;
            line(x, flowY, x, flowY + 16);
        }
    }
    pop();
}

/**
 * Draws the mountain along the top of the map with the cave in it
 */
function drawMountain() {
    push();
    noStroke();
    fill("#57504a");
    rect(0, 0, worldWidth, mountainHeight);
    // A bumpy bottom edge made of circles
    for (let x = 0; x <= worldWidth; x += 60) {
        circle(x, mountainHeight, 70 + (x % 7) * 6);
    }
    // The cave: a dark arch with a rocky rim
    fill("#3d3732");
    arc(cave.x, cave.y + 70, 300, 320, PI, TWO_PI);
    fill("#120e0b");
    arc(cave.x, cave.y + 70, 230, 260, PI, TWO_PI);
    pop();
}

/**
 * Draws the trees, bushes and the bear from the top of the world down,
 * so nearer things overlap further things (same trick as Berry Season).
 */
function drawForest() {
    let things = [];
    for (let i = 0; i < trees.length; i++) {
        things.push({ y: trees[i].y, type: "tree", thing: trees[i] });
    }
    for (let i = 0; i < bushes.length; i++) {
        things.push({ y: bushes[i].y, type: "bush", thing: bushes[i] });
    }
    things.push({ y: bear.y, type: "bear", thing: bear });

    things.sort(function (a, b) {
        return a.y - b.y;
    });

    for (let i = 0; i < things.length; i++) {
        const item = things[i];
        // Only bother drawing things that are on screen
        if (onScreen(item.thing.x, item.thing.y)) {
            if (item.type === "tree") {
                drawTree(item.thing);
            }
            else if (item.type === "bush") {
                drawBush(item.thing);
            }
            else if (item.type === "bear") {
                const size = 1 + bear.fat / 100 * 0.4;
                drawBear(bear.x, bear.y, size, bear.facing, bear.walk, bear.fur, { breathing: !bear.moving });
            }
        }
    }
}

/**
 * Returns true if a spot in the world is on screen (with some extra room
 * so tall trees don't pop in and out at the edges)
 */
function onScreen(x, y) {
    return x > cameraX - 150 && x < cameraX + width + 150 && y > cameraY - 50 && y < cameraY + height + 200;
}

/**
 * Draws a tree: shadow, trunk with a lighter edge, and three layers of leaves
 */
function drawTree(tree) {
    const s = tree.size;
    push();
    noStroke();
    // Shadow
    fill(0, 0, 0, 45);
    ellipse(tree.x + 12 * s, tree.y, 76 * s, 20 * s);
    // Trunk
    fill("#4a3424");
    rect(tree.x - 7 * s, tree.y - 56 * s, 14 * s, 58 * s, 4);
    fill("#5e4430");
    rect(tree.x - 7 * s, tree.y - 56 * s, 5 * s, 58 * s, 4);
    // Leaves: a dark layer, the main layer, and a highlight
    const leaves = color(tree.leaves);
    fill(lerpColor(leaves, color(0), 0.25));
    ellipse(tree.x - 18 * s, tree.y - 66 * s, 58 * s, 52 * s);
    ellipse(tree.x + 18 * s, tree.y - 64 * s, 56 * s, 50 * s);
    fill(leaves);
    ellipse(tree.x, tree.y - 90 * s, 68 * s, 60 * s);
    fill(lerpColor(leaves, color(255, 240, 200), 0.25));
    ellipse(tree.x - 10 * s, tree.y - 100 * s, 30 * s, 20 * s);
    pop();
}

/**
 * Draws a bush and its berries (red, blue or golden)
 */
function drawBush(bush) {
    push();
    noStroke();
    fill(0, 0, 0, 45);
    ellipse(bush.x + 5, bush.y, 76, 18);
    fill("#355a2a");
    ellipse(bush.x - 17, bush.y - 15, 42, 34);
    ellipse(bush.x + 17, bush.y - 15, 42, 34);
    fill("#3f6b31");
    ellipse(bush.x, bush.y - 25, 52, 42);
    for (let i = 0; i < bush.berries.length; i++) {
        const berry = bush.berries[i];
        if (berry.golden) {
            // Golden berries are bigger and glow
            fill(255, 220, 80, 90);
            circle(bush.x + berry.offsetX, bush.y + berry.offsetY, 20);
            fill("#ffd23f");
            circle(bush.x + berry.offsetX, bush.y + berry.offsetY, 12);
        }
        else if (bush.blue) {
            fill("#4b5fc9");
            circle(bush.x + berry.offsetX, bush.y + berry.offsetY, 9);
        }
        else {
            fill("#c0283b");
            circle(bush.x + berry.offsetX, bush.y + berry.offsetY, 9);
        }
        // A tiny shine on every berry
        fill(255, 255, 255, 150);
        circle(bush.x + berry.offsetX - 2, bush.y + berry.offsetY - 2, 3);
    }
    pop();
}

/**
 * Draws the floating words with a little shadow behind them
 */
function drawFloatingTexts() {
    push();
    textAlign(CENTER, CENTER);
    textSize(20);
    textStyle(BOLD);
    for (let i = 0; i < floatingTexts.length; i++) {
        const words = floatingTexts[i];
        // Fades out in the last 25 frames
        const fade = min(words.timer / 25, 1) * 255;
        fill(0, 0, 0, fade * 0.5);
        text(words.words, words.x + 2, words.y + 2);
        const c = color(words.colour);
        c.setAlpha(fade);
        fill(c);
        text(words.words, words.x, words.y);
    }
    pop();
}

/**
 * Draws the fat bar and the berry count in the corner of the screen
 * (not in the world, so it stays put when the camera moves)
 */
function drawHud() {
    push();
    noStroke();
    fill(22, 16, 11, 200);
    rect(14, height - 66, 240, 52, 12);
    fill(243, 230, 211);
    textSize(13);
    textAlign(LEFT, BOTTOM);
    text("Fat", 28, height - 40);
    textAlign(RIGHT, BOTTOM);
    text(berriesEaten + " berries", 240, height - 40);
    // The bar
    fill(0, 0, 0, 150);
    rect(28, height - 36, 212, 13, 7);
    fill("#f0b43c");
    rect(28, height - 36, 212 * bear.fat / 100, 13, 7);
    pop();
}

/**
 * Draws any bear. Every bear in the game will use this, just with
 * different sizes, colours and options.
 * options can have: breathing, sitting, sleeping
 */
function drawBear(x, y, size, facing, walk, fur, options) {
    const furColour = color(fur);
    const dark = lerpColor(furColour, color(0), 0.3);
    const light = lerpColor(furColour, color(255, 235, 200), 0.22);

    // Legs swing back and forth while walking
    let legSwing = sin(walk) * 7;
    if (options.sitting) {
        legSwing = 0;
    }
    // Breathing Bear: when he stands still his body slowly grows and shrinks
    let breath = 0;
    if (options.breathing) {
        breath = sin(frameCount * 0.05) * 2;
    }

    push();
    translate(x, y);
    noStroke();
    // Shadow
    fill(0, 0, 0, 55);
    ellipse(0, 2, 80 * size, 20 * size);
    // Flip the bear to face the right way
    scale(facing * size, size);

    if (!options.sitting) {
        // Back legs
        fill(dark);
        rect(-26 - legSwing, -14, 13, 16, 5);
        rect(14 + legSwing, -14, 13, 16, 5);
    }
    // Body with a lighter edge on top, so it looks lit from above
    fill(furColour);
    ellipse(0, -26, 70 + breath, 44 + breath);
    fill(light);
    ellipse(-6, -40 - breath / 2, 46, 12);
    if (!options.sitting) {
        // Front legs
        fill(furColour);
        rect(-30 + legSwing, -16, 14, 18, 6);
        rect(12 - legSwing, -16, 14, 18, 6);
    }

    // Ears
    fill(furColour);
    circle(16, -54, 13);
    circle(32, -55, 13);
    fill(dark);
    circle(16, -54, 6);
    circle(32, -55, 6);
    // Head
    fill(furColour);
    ellipse(26, -40, 36, 32);
    // Snout and nose
    fill("#c9a27a");
    ellipse(41, -35, 18, 13);
    fill(20, 14, 10);
    ellipse(48, -38, 7, 5);
    // Eye: a line if sleeping, a dot with a shine if awake
    if (options.sleeping) {
        stroke(20, 14, 10);
        strokeWeight(2);
        line(29, -44, 35, -44);
    }
    else {
        fill(20, 14, 10);
        circle(32, -45, 5);
        fill(255);
        circle(33, -46, 1.6);
    }
    pop();
}
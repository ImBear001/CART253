/**
 * Before Winter
 * Tyler Myrans
 *
 * You're a bear with one autumn to get fat enough to make it through
 * the winter. The forest is way bigger than the screen, so the camera
 * follows you around.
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
    fur: "#6b4630"
};

// Lighter and darker patches on the ground, so you can tell you're moving
let patches = [];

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
}

/**
 * Moves the bear and the camera, then draws the world from the camera's point of view
 */
function draw() {
    moveBear();
    moveCamera();

    background("#97853f");

    // Everything in here is drawn in world positions, and translate()
    // slides the whole world so the camera's spot is at the top left
    push();
    translate(-cameraX, -cameraY);
    drawGround();
    drawRiver();
    drawMountain();
    drawBear(bear.x, bear.y, 1, bear.facing, bear.walk, bear.fur, { breathing: !bear.moving });
    pop();
}

/**
 * Moves the bear with WASD or the arrow keys
 * (p5 2 wants letters like "a" in keyIsDown, not numbers like 65)
 */
function moveBear() {
    let speed = 3.6;
    // Water slows you down
    if (inRiver(bear.x)) {
        speed = 2.2;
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
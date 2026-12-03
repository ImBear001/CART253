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

// The player
const bear = {
    x: 400,
    y: 300,
    // 1 is facing right, -1 is facing left
    facing: 1,
    // Goes up while walking, used to swing the legs
    walk: 0,
    moving: false,
    fur: "#6b4630"
};

/**
 * Creates the canvas
 */
function setup() {
    createCanvas(800, 500);
}

/**
 * Moves the bear, then draws the ground and the bear
 */
function draw() {
    moveBear();

    background("#97853f");
    drawBear(bear.x, bear.y, 1, bear.facing, bear.walk, bear.fur, { breathing: !bear.moving });
}

/**
 * Moves the bear with WASD or the arrow keys
 * (p5 2 wants letters like "a" in keyIsDown, not numbers like 65)
 */
function moveBear() {
    const speed = 3.6;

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
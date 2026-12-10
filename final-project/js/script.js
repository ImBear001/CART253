/**
 * Before Winter
 * Tyler Myrans
 *
 * You're a bear with one autumn to get fat enough to make it through
 * the winter. The forest is way bigger than the screen, so the camera
 * follows you around.
 *
 * Eat berries to get fatter (and bigger). Swipe beehives for honey,
 * then run for the river before the bees get you. Catch salmon out of
 * the air, fight the rival bears, and find your three lost cubs, who
 * follow you in a line once you find them. Up at the cave, a huge old
 * bear is asleep, and he's not moving out.
 *
 * You have three things to do before winter: eat berries, find your
 * cubs and beat the rival bears. Every one you finish, the forest gets
 * deeper into autumn. Finish all three and the snow comes, and the
 * cave is yours to take... except the Old Bear wakes up. He walks at
 * you, aims (a red line shows where), and charges. After a charge he's
 * tired, and that's your chance. At half health he gets angry and fast.
 *
 * When he's down to his last few hits, he can't get up, and it's your
 * choice what happens next. Swipe, and you get the cave to yourself.
 * Sit down next to him instead, and everyone you met this semester
 * comes home for the winter. The list of bears is loaded from
 * assets/data/cast.json.
 *
 * Almost everything in here comes from my prototypes this semester:
 * Berry Season (bushes), Cubs Parade (cubs following), Bear Choir
 * (the pentatonic berry notes), Picky Bear (no blue berries),
 * Lucky Catch (1 in 30 golden berries), Breathing Bear (breathing
 * when you stand still), Something's Out There (eyes in the dark),
 * Don't Leave Me (switching tabs) and Don't Wake Him (the Old Bear).
 *
 * Controls:
 * - WASD or the arrow keys to move
 * - SPACE to swipe
 * - R to roar
 *
 * Uses:
 * p5.js
 * https://p5js.org
 *
 * p5.sound
 * https://p5js.org/reference/p5.sound/
 *
 * The CART 253 project template by Pippin Barr
 */

"use strict";

// The world is much bigger than the canvas
const worldWidth = 2400;
const worldHeight = 1800;

// Where the camera is looking (the top left corner of the screen in the world)
let cameraX = 0;
let cameraY = 0;

// What part of the game we're in: "title", "play", "dead",
// "choice" (the Old Bear can't get up), "alone" (you swiped)
// or "friends" (you sat down)
let state = "title";

// The bears from my semester, loaded from assets/data/cast.json
let castData = undefined;

// Where each bear sits in the cave in the friends ending (x, y)
const caveSpots = [[110, 360], [190, 350], [520, 350], [600, 356], [680, 350], [90, 450], [180, 455], [540, 452], [640, 458], [730, 446], [260, 362], [750, 380]];

// The Big Dipper (the Great Bear), in the cave opening
const greatBearStars = [[575, 110], [605, 98], [640, 112], [668, 132], [680, 175], [725, 172], [720, 128]];

// Counts frames during the choice and the ending, to time things
let sceneTimer = 0;

// For noticing when you switch tabs: when you left, and how many times
let leftAt = 0;
let timesLeft = 0;

// The screen shakes when something big happens, then calms down
let shakeAmount = 0;

// When a hit lands the whole game freezes for a few frames so it feels heavy
let freezeFrames = 0;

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
    fat: 20,
    // Health goes up as you get fatter
    health: 100,
    maxHealth: 100,
    // Counts down while a swipe is happening
    swipeTimer: 0,
    // Counts down after getting hurt, so you can't get hit twice in a row
    hurtTimer: 0,
    // Counts down until you can roar again
    roarTimer: 0
};

// Lighter and darker patches on the ground, so you can tell you're moving
let patches = [];

// The things in the forest
let trees = [];
let bushes = [];
let rivals = [];

// The Old Bear, asleep in front of the cave
const oldBear = {
    x: 1200,
    y: 300,
    // Becomes true the first time you walk up to him
    met: false,
    // How many times you've poked him in a row
    pokes: 0,
    // Counts down while he wriggles from being poked
    stir: 0,
    // The boss fight
    health: 300,
    maxHealth: 300,
    // "sleep", "wake", "walk", "windup", "charge", "tired", "roar" or "beaten"
    state: "sleep",
    // Counts down, used differently in each state
    timer: 0,
    // Where he's going to charge to (locked in at the end of the windup)
    targetX: 0,
    targetY: 0,
    // Becomes true at half health: he gets faster
    angry: false,
    facing: 1,
    walk: 0,
    hurtTimer: 0,
    // Goes from 1 to 0 if you finish him
    fade: 1
};

// Eyes watching from dark bushes at the edges of the forest
let watchers = [];

// Your three lost cubs
let cubs = [];
let cubsFound = 0;

// Salmon jumping out of the river
let salmon = [];

// The bees, when they're chasing you
const bees = {
    x: 0,
    y: 0,
    active: false,
    // Counts up while they chase, used to time the stings
    timer: 0,
    walk: 0,
    facing: 1
};

// How many berries you've eaten so far
let berriesEaten = 0;

// What you need to do before winter
const berriesNeeded = 10;
let rivalsBeaten = 0;
// Which tasks have been ticked off already (so each one only celebrates once)
let berriesDone = false;
let cubsDone = false;
let rivalsDone = false;

// The cave opens (and winter comes) once all three tasks are done
let caveOpen = false;

// The forest changes colour as you finish tasks. The number of tasks
// done picks the colour, and the last one is winter.
const groundColours = ["#97853f", "#a07c3c", "#a8703a", "#dfe3e6"];
const patchColours = ["#8d7c3b", "#93723a", "#9a6837", "#cfd6db"];

// Falling snow, once winter comes
let snowflakes = [];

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
// A deep thump for hits
let hitVoice = undefined;
let hitTimer = 0;
// A buzzing sound while the bees are after you
let buzzVoice = undefined;
// The Old Bear's snoring
let snoreVoice = undefined;
// Your roar
let roarVoice = undefined;
let roarSoundTimer = 0;

/**
 * Creates the canvas and scatters the ground patches around the world
 */
async function setup() {
    createCanvas(800, 500);

    for (let i = 0; i < 200; i++) {
        const patch = {
            x: random(0, worldWidth),
            y: random(mountainHeight, worldHeight),
            size: random(80, 220),
            // Some patches are a bit lighter than the ground, some darker
            light: random() < 0.5
        };
        patches.push(patch);
    }

    // Wait for the list of bears to load before starting
    castData = await loadJSON("assets/data/cast.json");

    setUpForest();
    setUpSound();

    // Switching tabs isn't a p5 thing, it's a normal browser event
    document.addEventListener("visibilitychange", tabChanged);

    // Start the camera on the bear so the title screen shows the forest
    moveCamera();
}

/**
 * Runs when you switch away from the tab or come back to it.
 * When you come back, the bear tells you how long you were gone,
 * and gets more dramatic every time.
 */
function tabChanged() {
    if (document.hidden) {
        leftAt = millis();
        return;
    }
    const seconds = round((millis() - leftAt) / 1000);
    if (state !== "play" || seconds < 1) {
        return;
    }
    timesLeft += 1;
    let message = "You left me for " + seconds + " seconds.";
    if (timesLeft === 2) {
        message = "Again? " + seconds + " seconds.";
    }
    else if (timesLeft >= 3) {
        message = seconds + " seconds. I counted. That's " + timesLeft + " times now.";
    }
    addText(message, bear.x, bear.y - 120, "#ffffff");
    grumble();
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

    hitVoice = new p5.Oscillator("sine");
    hitVoice.amp(0);
    hitVoice.start();

    buzzVoice = new p5.Oscillator("sawtooth");
    buzzVoice.freq(220);
    buzzVoice.amp(0);
    buzzVoice.start();

    snoreVoice = new p5.Oscillator("sine");
    snoreVoice.freq(70);
    snoreVoice.amp(0);
    snoreVoice.start();

    roarVoice = new p5.Oscillator("sawtooth");
    roarVoice.amp(0);
    roarVoice.start();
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

    // A few trees have beehives in them
    for (let i = 0; i < 5; i++) {
        trees[i * 15].hive = true;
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

    // The three cubs. One is up by the top of the river, one is stuck up
    // a tree (swipe the tree to get it down), and one wandered right
    // into a rival bear's patch
    cubs.push(createCub(river.x - 50, mountainHeight + 90));
    const cubTree = closestTree(380, 620);
    cubTree.hive = false;
    const treeCub = createCub(cubTree.x, cubTree.y);
    treeCub.tree = cubTree;
    cubs.push(treeCub);
    cubs.push(createCub(560, 980));

    // Dark bushes with eyes in them, out at the edges of the map
    const watcherSpots = [[70, 820], [2330, 1620], [90, 1700], [1650, 1750], [2330, 420]];
    for (let i = 0; i < watcherSpots.length; i++) {
        const watcher = {
            x: watcherSpots[i][0],
            y: watcherSpots[i][1],
            // 0 is watching, 1 is completely hidden
            hidden: 0
        };
        watchers.push(watcher);
    }

    // Rival bears, each guarding their own patch
    rivals.push(createRival(900, 1250));
    rivals.push(createRival(1600, 700));
    rivals.push(createRival(450, 900));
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
        hive: false,
        // Wobbles when you swipe it
        shake: 0,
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
 * Returns a new lost cub
 */
function createCub(x, y) {
    const cub = {
        x: x,
        y: y,
        found: false,
        // The tree it's stuck in (undefined if it's on the ground)
        tree: undefined,
        // Counts down while it's falling out of a tree
        falling: 0,
        facing: 1,
        walk: 0
    };
    return cub;
}

/**
 * Returns the tree closest to the spot passed in
 */
function closestTree(x, y) {
    let closest = trees[0];
    for (let i = 1; i < trees.length; i++) {
        if (dist(x, y, trees[i].x, trees[i].y) < dist(x, y, closest.x, closest.y)) {
            closest = trees[i];
        }
    }
    return closest;
}

/**
 * Returns a new rival bear guarding the spot passed in
 */
function createRival(x, y) {
    const rival = {
        x: x,
        y: y,
        // Where his patch is, he wanders around it
        homeX: x,
        homeY: y,
        health: 60,
        // "wander", "chase", "windup", "lunge", "rest" or "beaten"
        state: "wander",
        // Counts down, used differently in each state
        timer: 0,
        // Where he's walking to (or lunging at)
        targetX: x,
        targetY: y,
        facing: 1,
        walk: 0,
        hurtTimer: 0,
        // Goes from 1 to 0 when he runs off
        fade: 1
    };
    return rival;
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
    // If a hit just landed, skip updating for a few frames (but keep drawing)
    if (freezeFrames > 0) {
        freezeFrames -= 1;
    }
    else if (state === "play") {
        updateGame();
    }
    else if (state === "choice" || state === "alone" || state === "friends") {
        sceneTimer += 1;
        // Holding space speeds up the friends ending
        if (state === "friends" && sceneTimer > 200 && keyIsDown(" ")) {
            sceneTimer += 2;
        }
    }
    updateSound();
    // Shakes calm down over time
    shakeAmount *= 0.88;

    // The ending takes over the whole screen
    if (state === "alone") {
        drawAloneEnding();
        return;
    }
    if (state === "friends") {
        drawFriendsEnding();
        return;
    }

    drawWorld();
    if (state === "title") {
        drawTitle();
    }
    else if (state === "choice") {
        drawChoice();
    }
    else {
        drawHud();
    }
    if (state === "dead") {
        drawDead();
    }
}

/**
 * Updates everything in the forest for one frame
 */
function updateGame() {
    moveBear();
    moveCamera();
    eatBerries();
    for (let i = 0; i < bushes.length; i++) {
        growBerries(bushes[i]);
    }
    for (let i = 0; i < rivals.length; i++) {
        updateRival(rivals[i]);
    }
    for (let i = 0; i < trees.length; i++) {
        trees[i].shake = max(trees[i].shake - 1, 0);
    }
    updateCubs();
    updateOldBear();
    updateWatchers();
    updateBees();
    updateSalmon();
    updateFloatingTexts();
    checkTasks();
    if (caveOpen) {
        updateSnow();
    }
}

/**
 * Ticks off tasks when they're done, and brings winter once all three are
 */
function checkTasks() {
    if (!berriesDone && berriesEaten >= berriesNeeded) {
        berriesDone = true;
        taskDone("Fattened up.");
    }
    if (!cubsDone && cubsFound === 3) {
        cubsDone = true;
        taskDone("All your cubs are home.");
    }
    if (!rivalsDone && rivalsBeaten === rivals.length) {
        rivalsDone = true;
        taskDone("No more rivals.");
    }

    if (!caveOpen && tasksDone() === 3) {
        caveOpen = true;
        shakeAmount = 10;
        addText("Snow's coming. Go home to the cave.", bear.x, bear.y - 150, "#ffffff");
        // Fill the screen with snowflakes
        for (let i = 0; i < 90; i++) {
            const snowflake = {
                x: random(0, width),
                y: random(0, height),
                speed: random(0.6, 1.6),
                size: random(2, 5)
            };
            snowflakes.push(snowflake);
        }
    }
}

/**
 * Celebrates a finished task: a message and a little jingle
 */
function taskDone(message) {
    addText(message, bear.x, bear.y - 130, "#f0b43c");
    noteQueue = [392.0, 523.25, 659.25];
}

/**
 * Returns how many of the three tasks are done (0 to 3)
 */
function tasksDone() {
    let done = 0;
    if (berriesDone) {
        done += 1;
    }
    if (cubsDone) {
        done += 1;
    }
    if (rivalsDone) {
        done += 1;
    }
    return done;
}

/**
 * Snow falls down the screen, drifts side to side, and wraps back to the top
 */
function updateSnow() {
    for (let i = 0; i < snowflakes.length; i++) {
        const snowflake = snowflakes[i];
        snowflake.y += snowflake.speed;
        snowflake.x += sin(frameCount * 0.02 + i) * 0.5;
        if (snowflake.y > height) {
            snowflake.y = 0;
            snowflake.x = random(0, width);
        }
    }
}

/**
 * Draws the whole forest from the camera's point of view
 */
function drawWorld() {
    background(groundColours[tasksDone()]);

    // Everything in here is drawn in world positions, and translate()
    // slides the whole world so the camera's spot is at the top left.
    // The random bit is the screen shake.
    push();
    translate(-cameraX + random(-shakeAmount, shakeAmount), -cameraY + random(-shakeAmount, shakeAmount));
    drawGround();
    drawRiver();
    drawMountain();
    drawChargeLine();
    drawForest();
    drawSalmon();
    drawBees();
    drawSwipe();
    drawFloatingTexts();
    pop();

    drawSnow();
}

/**
 * Draws the snow on the screen (not in the world, so it falls past the camera)
 */
function drawSnow() {
    push();
    noStroke();
    fill(255, 255, 255, 220);
    for (let i = 0; i < snowflakes.length; i++) {
        circle(snowflakes[i].x, snowflakes[i].y, snowflakes[i].size);
    }
    pop();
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
    // So does swiping
    if (bear.swipeTimer > 0) {
        speed = speed * 0.4;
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

    bear.swipeTimer = max(bear.swipeTimer - 1, 0);
    bear.roarTimer = max(bear.roarTimer - 1, 0);
    bear.hurtTimer = max(bear.hurtTimer - 1, 0);
    // Slowly heal over time
    bear.health = min(bear.health + 0.02, bear.maxHealth);

    // Bump into tree trunks instead of walking through them
    for (let i = 0; i < trees.length; i++) {
        pushAway(bear, trees[i].x, trees[i].y, 30);
    }
    // And the Old Bear (he's big, and he's not moving)
    // (except while he's charging, then he runs right into you)
    if (oldBear.state !== "charge") {
        pushAway(bear, oldBear.x, oldBear.y, 85);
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
 * Swipes in front of the bear and hurts any rival that's close enough
 */
function swipe() {
    // Can't swipe again until the last swipe is done
    if (bear.swipeTimer > 0) {
        return;
    }
    bear.swipeTimer = 18;

    // Fatter bears hit harder and reach further
    const damage = 10 + bear.fat * 0.15;
    const reach = 90 + bear.fat * 0.3;

    for (let i = 0; i < rivals.length; i++) {
        const rival = rivals[i];
        if (rival.state !== "beaten" && inSwipe(rival, reach)) {
            rival.health -= damage;
            rival.hurtTimer = 10;
            // Getting hit interrupts whatever he was doing
            rival.state = "rest";
            rival.timer = 25;
            knockBack(rival, bear.x, bear.y, 40);
            landHit(rival.x, rival.y, damage);
        }
    }

    // Asleep, poking the Old Bear doesn't hurt him, it just annoys him.
    // Awake, it's a fight.
    const oldBearAwake = oldBear.state !== "sleep" && oldBear.state !== "beaten";
    if (oldBear.state === "sleep" && dist(bear.x, bear.y, oldBear.x, oldBear.y) < 170) {
        pokeOldBear();
    }
    else if (oldBearAwake && inSwipe(oldBear, reach + 40)) {
        oldBear.health -= damage;
        oldBear.hurtTimer = 10;
        landHit(oldBear.x, oldBear.y - 60, damage);
    }

    // Swiping a tree shakes it. If it has a hive: honey, and bees
    for (let i = 0; i < trees.length; i++) {
        const tree = trees[i];
        if (inSwipe(tree, reach)) {
            tree.shake = 16;
            shakeCubOut(tree);
            if (tree.hive) {
                tree.hive = false;
                feed(8);
                bear.health = min(bear.health + 40, bear.maxHealth);
                addText("HONEY!", tree.x, tree.y - 150, "#ffd23f");
                addText("...BEES?!", bear.x, bear.y - 110, "#ffffff");
                bees.active = true;
                bees.x = tree.x + 30;
                bees.y = tree.y - 70;
                bees.timer = 0;
            }
        }
    }

    // Swipe a salmon while it's in the air to catch it
    for (let i = salmon.length - 1; i >= 0; i--) {
        const fish = salmon[i];
        if (fish.height > 15 && dist(bear.x, bear.y - 30, fish.x, fish.y - fish.height) < reach) {
            salmon.splice(i, 1);
            feed(6);
            addText("+ salmon", fish.x, fish.y - 100, "#ffc2b0");
            playBerryNote(notes[6]);
        }
    }
}

/**
 * The Old Bear mumbles in his sleep when you're close. The first
 * time you find him, you get a hint about what he is.
 */
function updateOldBear() {
    oldBear.stir = max(oldBear.stir - 1, 0);
    oldBear.hurtTimer = max(oldBear.hurtTimer - 1, 0);
    oldBear.timer -= 1;
    const d = dist(bear.x, bear.y, oldBear.x, oldBear.y);

    if (oldBear.state === "sleep") {
        updateSleepingOldBear(d);
        return;
    }
    if (oldBear.state === "beaten") {
        return;
    }

    // He's faster at everything once he's angry
    let speedUp = 1;
    if (oldBear.angry) {
        speedUp = 1.5;
    }

    if (oldBear.state === "wake") {
        // He gets up and walks out of the cave into the open snow,
        // which gives you a second to back off
        walkTowards(oldBear, cave.x, 620, 2.5);
        if (oldBear.timer <= 0) {
            oldBear.state = "walk";
            oldBear.timer = 90;
        }
    }
    else if (oldBear.state === "walk") {
        walkTowards(oldBear, bear.x, bear.y, 1.2 * speedUp);
        if (oldBear.timer <= 0) {
            oldBear.state = "windup";
            oldBear.timer = 50 / speedUp;
            growl(90);
        }
    }
    else if (oldBear.state === "windup") {
        // Keeps aiming at you until just before he goes, so you have to
        // move at the last second. He aims 450 pixels past where you are.
        if (oldBear.timer > 15) {
            const dx = bear.x - oldBear.x;
            const dy = bear.y - oldBear.y;
            const length = dist(0, 0, dx, dy);
            oldBear.targetX = oldBear.x + dx / length * 450;
            oldBear.targetY = oldBear.y + dy / length * 450;
            if (dx > 0) {
                oldBear.facing = 1;
            }
            else {
                oldBear.facing = -1;
            }
        }
        if (oldBear.timer <= 0) {
            oldBear.state = "charge";
            oldBear.timer = 40;
            shakeAmount = 6;
        }
    }
    else if (oldBear.state === "charge") {
        walkTowards(oldBear, oldBear.targetX, oldBear.targetY, 11 * speedUp);
        if (d < 100) {
            hurtBear(20, oldBear.x, oldBear.y);
        }
        const arrived = dist(oldBear.x, oldBear.y, oldBear.targetX, oldBear.targetY) < 15;
        if (oldBear.timer <= 0 || arrived) {
            oldBear.state = "tired";
            oldBear.timer = 80 / speedUp;
            addText("huff... huff...", oldBear.x, oldBear.y - 180, "#e8dccb");
        }
    }
    else if (oldBear.state === "tired") {
        // He just stands there catching his breath. This is your chance.
        if (oldBear.timer <= 0) {
            oldBear.state = "walk";
            oldBear.timer = random(60, 120);
        }
    }
    else if (oldBear.state === "roar") {
        if (oldBear.timer <= 0) {
            oldBear.state = "walk";
            oldBear.timer = 40;
        }
    }

    // Once he's out, he fights in the open and doesn't go back up to the
    // cave (that would put him off the top of the screen)
    if (oldBear.state !== "wake") {
        oldBear.x = constrain(oldBear.x, 80, worldWidth - 80);
        oldBear.y = constrain(oldBear.y, 450, worldHeight - 40);
    }

    // Half health: he gets angry, and faster
    if (!oldBear.angry && oldBear.health < oldBear.maxHealth / 2) {
        oldBear.angry = true;
        oldBear.state = "roar";
        oldBear.timer = 70;
        shakeAmount = 25;
        growl(70);
        knockBack(bear, oldBear.x, oldBear.y, 80);
        addText("RRRAAAWR", oldBear.x, oldBear.y - 180, "#ff9b6a");
    }

    // A few hits left: he can't get up anymore
    if (oldBear.health < oldBear.maxHealth * 0.1) {
        oldBear.state = "beaten";
        bees.active = false;
        shakeAmount = 12;
        // Everything stops: now you have to decide
        state = "choice";
        sceneTimer = 0;
        // Clear any leftover words (like his roar) so the moment is quiet
        floatingTexts = [];
    }
}

/**
 * While he's asleep he mumbles when you're close, and the first time
 * you find him you get a hint about what he is. Once winter comes,
 * walking up to him wakes him up.
 */
function updateSleepingOldBear(d) {
    if (d < 260 && !oldBear.met) {
        oldBear.met = true;
        addText("Something big is sleeping in there.", bear.x, bear.y - 130, "#ffffff");
    }
    if (d < 260 && frameCount % 200 === 0 && !caveOpen) {
        addText(random(["zzz...", "zzz... come back when it snows", "mmf... my cave..."]), oldBear.x, oldBear.y - 170, "#e8dccb");
    }
    // If you stop poking him for a while, he forgets about it
    if (oldBear.stir === 0 && frameCount % 120 === 0) {
        oldBear.pokes = 0;
    }

    if (caveOpen && d < 380) {
        oldBear.state = "wake";
        oldBear.timer = 120;
        shakeAmount = 20;
        growl(80);
        addText("...you again.", oldBear.x, oldBear.y - 190, "#ffffff");
    }
}

/**
 * Swiping the Old Bear: he wriggles, and if you keep doing it
 * he gets grumpy (but he still won't wake up)
 */
function pokeOldBear() {
    oldBear.pokes += 1;
    oldBear.stir = 20;
    grumble();
    if (oldBear.pokes === 5) {
        addText("...five more minutes.", oldBear.x, oldBear.y - 190, "#ffffff");
        shakeAmount = 6;
    }
    else if (oldBear.pokes === 12) {
        addText("I SAID FIVE MORE MINUTES.", oldBear.x, oldBear.y - 190, "#ff9b6a");
        shakeAmount = 16;
        knockBack(bear, oldBear.x, oldBear.y, 80);
        oldBear.pokes = 0;
    }
}

/**
 * The eyes sink back into the dark when you get close,
 * and slowly come back out when you leave
 */
function updateWatchers() {
    for (let i = 0; i < watchers.length; i++) {
        const watcher = watchers[i];
        if (dist(bear.x, bear.y, watcher.x, watcher.y) < 280) {
            watcher.hidden = min(watcher.hidden + 0.05, 1);
        }
        else {
            watcher.hidden = max(watcher.hidden - 0.005, 0);
        }
    }
}

/**
 * If there's a cub stuck in the tree passed in, it falls out
 */
function shakeCubOut(tree) {
    for (let i = 0; i < cubs.length; i++) {
        const cub = cubs[i];
        if (cub.tree === tree) {
            cub.tree = undefined;
            cub.x = tree.x + 30;
            cub.y = tree.y + 15;
            cub.falling = 30;
            addText("something fell out!", tree.x, tree.y - 150, "#ffffff");
        }
    }
}

/**
 * Lost cubs call out when you're close. Found cubs follow you in a
 * line, each one following the one in front (same as Cubs Parade).
 */
function updateCubs() {
    let leader = bear;
    for (let i = 0; i < cubs.length; i++) {
        const cub = cubs[i];
        cub.falling = max(cub.falling - 1, 0);
        const d = dist(bear.x, bear.y, cub.x, cub.y);

        if (!cub.found) {
            // Calls out every few seconds when you're kind of close
            if (d < 350 && frameCount % 150 === i * 40) {
                addText("mew?", cub.x, cub.y - 140, "#ffffff");
                playBerryNote(1046.5);
            }
            // Walk up to it (once it's on the ground) to find it
            if (d < 70 && cub.tree === undefined && cub.falling === 0) {
                cub.found = true;
                cubsFound += 1;
                addText("found a cub!", cub.x, cub.y - 70, "#ffffff");
                noteQueue = [783.99, 1046.5];
            }
            continue;
        }

        // Follow the leader, but keep a little gap
        if (dist(cub.x, cub.y, leader.x, leader.y) > 45) {
            cub.x += (leader.x - cub.x) * 0.1;
            cub.y += (leader.y - cub.y) * 0.1;
            cub.walk += 0.3;
        }
        if (leader.x > cub.x) {
            cub.facing = 1;
        }
        else {
            cub.facing = -1;
        }
        // The next found cub follows this one
        leader = cub;
    }
}

/**
 * The bees chase you and sting you until you jump in the river
 */
function updateBees() {
    if (!bees.active) {
        return;
    }
    // A little faster than you walk when you're fat, so you can't just outrun them
    walkTowards(bees, bear.x, bear.y - 40, 2.8);
    bees.timer += 1;

    // Sting every 40 frames while they're on you
    if (dist(bees.x, bees.y, bear.x, bear.y - 40) < 45 && bees.timer % 40 === 0) {
        bear.health -= 4;
        addText("-4", bear.x, bear.y - 100, "#ffd23f");
        if (bear.health <= 0) {
            bear.health = 0;
            state = "dead";
        }
    }

    if (inRiver(bear.x)) {
        bees.active = false;
        addText("the bees give up", bear.x, bear.y - 120, "#cfeefc");
    }
}

/**
 * Salmon jump up out of the river near the camera, fly in an arc
 * and splash back down
 */
function updateSalmon() {
    // Every so often, if the river's on screen, a new one jumps
    const riverOnScreen = river.x < cameraX + width && river.x + river.width > cameraX;
    if (riverOnScreen && frameCount % 50 === 0 && salmon.length < 4) {
        const fish = {
            x: random(river.x + 40, river.x + river.width - 40),
            y: random(cameraY + 100, cameraY + height - 50),
            height: 0,
            timer: 0,
            direction: random([-1, 1])
        };
        salmon.push(fish);
    }
    for (let i = salmon.length - 1; i >= 0; i--) {
        const fish = salmon[i];
        fish.timer += 1;
        // sin goes up then back down over 60 frames: a nice jump arc
        fish.height = sin(fish.timer / 60 * PI) * 80;
        fish.x += fish.direction * 0.6;
        // Swimming upstream
        fish.y -= 1;
        if (fish.timer >= 60) {
            salmon.splice(i, 1);
        }
    }
}

/**
 * Roaring shoves nearby rivals back and scares the bees off.
 * You have to wait a few seconds before you can do it again.
 */
function roar() {
    if (bear.roarTimer > 0) {
        return;
    }
    bear.roarTimer = 240;
    shakeAmount = 15;
    addText("ROAR", bear.x, bear.y - 110, "#fff3c4");

    // A low growl that slides down
    roarVoice.freq(120);
    roarVoice.freq(55, 0.6);
    roarVoice.amp(0.25, 0.05);
    roarSoundTimer = 40;

    for (let i = 0; i < rivals.length; i++) {
        const rival = rivals[i];
        if (rival.state !== "beaten" && dist(bear.x, bear.y, rival.x, rival.y) < 250) {
            knockBack(rival, bear.x, bear.y, 80);
            rival.state = "rest";
            rival.timer = 60;
        }
    }
    if (bees.active && dist(bear.x, bear.y, bees.x, bees.y) < 250) {
        bees.active = false;
        addText("bzz...!", bees.x, bees.y - 30, "#ffd23f");
    }
}

/**
 * Returns true if the thing passed in is close enough to the bear
 * and on the side he's facing
 */
function inSwipe(thing, reach) {
    const d = dist(bear.x, bear.y, thing.x, thing.y);
    // (thing.x - bear.x) is positive if it's to the right. Times facing,
    // it's positive if it's in front of him, whichever way he faces
    const inFront = (thing.x - bear.x) * bear.facing > -20;
    return d < reach && inFront;
}

/**
 * Freezes the game for a moment, shakes the screen, thumps,
 * and shows the damage number
 */
function landHit(x, y, damage) {
    freezeFrames = 4;
    shakeAmount = max(shakeAmount, 7);
    playHit(90);
    addText(round(damage), x, y - 80, "#fff1c9");
}

/**
 * Pushes the thing passed in away from a point
 */
function knockBack(thing, fromX, fromY, amount) {
    const d = dist(thing.x, thing.y, fromX, fromY);
    if (d > 0) {
        thing.x += (thing.x - fromX) / d * amount;
        thing.y += (thing.y - fromY) / d * amount;
    }
}

/**
 * Hurts the player, unless they were just hurt
 */
function hurtBear(damage, fromX, fromY) {
    if (bear.hurtTimer > 0) {
        return;
    }
    bear.health -= damage;
    bear.hurtTimer = 45;
    knockBack(bear, fromX, fromY, 50);
    freezeFrames = 6;
    shakeAmount = 12;
    playHit(60);
    addText("-" + damage, bear.x, bear.y - 100, "#ff7a66");

    if (bear.health <= 0) {
        bear.health = 0;
        state = "dead";
    }
}

/**
 * Runs one frame of a rival bear. Rivals wander around their patch,
 * chase you if you get close, wind up (they flash red) and then lunge.
 */
function updateRival(rival) {
    rival.hurtTimer = max(rival.hurtTimer - 1, 0);
    rival.timer -= 1;
    const d = dist(rival.x, rival.y, bear.x, bear.y);

    if (rival.state === "beaten") {
        // Runs away and fades out
        rival.x += rival.facing * 2;
        rival.walk += 0.3;
        rival.fade = max(rival.fade - 0.01, 0);
        return;
    }

    if (rival.state === "wander") {
        // Every so often, pick a new spot near home to walk to
        if (rival.timer <= 0) {
            rival.targetX = rival.homeX + random(-200, 200);
            rival.targetY = rival.homeY + random(-150, 150);
            rival.timer = random(90, 180);
        }
        walkTowards(rival, rival.targetX, rival.targetY, 0.8);
        if (d < 280) {
            rival.state = "chase";
            addText("!", rival.x, rival.y - 90, "#ffd166");
        }
    }
    else if (rival.state === "chase") {
        walkTowards(rival, bear.x, bear.y, 2.2);
        if (d < 100) {
            // Close enough: wind up, and remember where you were
            rival.state = "windup";
            rival.timer = 35;
            rival.targetX = bear.x;
            rival.targetY = bear.y;
        }
        // Gives up if you run far enough
        if (d > 600) {
            rival.state = "wander";
        }
    }
    else if (rival.state === "windup") {
        if (rival.timer <= 0) {
            rival.state = "lunge";
            rival.timer = 12;
        }
    }
    else if (rival.state === "lunge") {
        // Lunges at where you WERE, so you can dodge by moving
        walkTowards(rival, rival.targetX, rival.targetY, 7);
        if (d < 75) {
            hurtBear(12, rival.x, rival.y);
        }
        if (rival.timer <= 0) {
            rival.state = "rest";
            rival.timer = 50;
        }
    }
    else if (rival.state === "rest") {
        if (rival.timer <= 0) {
            rival.state = "chase";
        }
    }

    for (let i = 0; i < trees.length; i++) {
        pushAway(rival, trees[i].x, trees[i].y, 30);
    }

    if (rival.health <= 0) {
        rival.state = "beaten";
        // Run away from the bear
        if (rival.x > bear.x) {
            rival.facing = 1;
        }
        else {
            rival.facing = -1;
        }
        feed(6);
        rivalsBeaten += 1;
        shakeAmount = 10;
        addText("it backs off", rival.x, rival.y - 100, "#ffffff");
    }
}

/**
 * Moves the thing passed in towards a point at the speed passed in.
 * Dividing by the distance makes the step the same size in every
 * direction, then multiplying by speed sets how big it is.
 */
function walkTowards(thing, x, y, speed) {
    const dx = x - thing.x;
    const dy = y - thing.y;
    const d = dist(0, 0, dx, dy);
    if (d > speed) {
        thing.x += dx / d * speed;
        thing.y += dy / d * speed;
        thing.walk += speed * 0.08;
        if (dx > 0) {
            thing.facing = 1;
        }
        else {
            thing.facing = -1;
        }
    }
}

/**
 * After dying you get back up where you started, full health
 */
function getBackUp() {
    bear.health = bear.maxHealth;
    bear.hurtTimer = 90;
    bees.active = false;
    state = "play";

    if (caveOpen) {
        // Try the fight again: back a bit from the cave, and he's asleep
        // again with full health
        bear.x = cave.x;
        bear.y = 900;
        oldBear.x = cave.x;
        oldBear.y = 300;
        oldBear.health = oldBear.maxHealth;
        oldBear.angry = false;
        oldBear.state = "sleep";
    }
    else {
        bear.x = 1200;
        bear.y = 1500;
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
 * The Old Bear's growl: the same voice as your roar, but starting lower
 */
function growl(frequency) {
    roarVoice.freq(frequency);
    roarVoice.freq(frequency * 0.6, 0.8);
    roarVoice.amp(0.3, 0.05);
    roarSoundTimer = 50;
}

/**
 * A short deep thump, for hits. Lower numbers are deeper.
 */
function playHit(frequency) {
    hitVoice.freq(frequency);
    hitVoice.amp(0.6, 0.01);
    hitTimer = 5;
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

    // Snoring gets louder the closer you are, and goes in and out like breathing
    const snoreDistance = dist(bear.x, bear.y, oldBear.x, oldBear.y);
    const loudness = map(snoreDistance, 100, 500, 0.3, 0, true);
    const breathing = (sin(frameCount * 0.04) + 1) / 2;
    snoreVoice.freq(60 + breathing * 20);
    snoreVoice.amp(loudness * breathing, 0.1);

    // The buzz wobbles up and down while the bees are chasing you
    if (bees.active) {
        buzzVoice.freq(220 + sin(frameCount * 0.8) * 30);
        buzzVoice.amp(0.06, 0.1);
    }
    else {
        buzzVoice.amp(0, 0.3);
    }

    if (roarSoundTimer > 0) {
        roarSoundTimer -= 1;
        if (roarSoundTimer === 0) {
            roarVoice.amp(0, 0.3);
        }
    }

    if (hitTimer > 0) {
        hitTimer -= 1;
        if (hitTimer === 0) {
            hitVoice.amp(0, 0.1);
        }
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

    if (state === "title") {
        state = "play";
    }
    else if (state === "play" && key === " ") {
        swipe();
    }
    else if (state === "play" && (key === "r" || key === "R")) {
        roar();
    }
    else if (state === "dead" && (key === "r" || key === "R")) {
        getBackUp();
    }
    // Wait 2 seconds before taking an answer, so you don't swipe him
    // by accident because you were still mashing space from the fight
    else if (state === "choice" && sceneTimer > 120 && key === " ") {
        finishHim();
    }
    else if (state === "choice" && sceneTimer > 120 && (key === "e" || key === "E")) {
        // Sit down next to him
        state = "friends";
        sceneTimer = 0;
    }
    else if ((state === "alone" || state === "friends") && sceneTimer > 500 && (key === "r" || key === "R")) {
        // Start the whole game over
        window.location.reload();
    }

    // Stops space and the arrow keys from scrolling the page
    return false;
}

/**
 * You chose to swipe. One last heavy hit, and he's gone.
 */
function finishHim() {
    state = "alone";
    sceneTimer = 0;
    freezeFrames = 12;
    shakeAmount = 30;
    playHit(45);
    growl(60);
}

/**
 * So does clicking
 */
function mousePressed() {
    userStartAudio();
    if (state === "title") {
        state = "play";
    }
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
 * Makes the bear fatter, up to 100. More fat means more max health,
 * and eating heals you a bit too.
 */
function feed(amount) {
    bear.fat = min(bear.fat + amount, 100);
    bear.maxHealth = 80 + bear.fat;
    bear.health = min(bear.health + amount * 2, bear.maxHealth);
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
    // Patches change colour with the seasons, like the ground
    const patchColour = color(patchColours[tasksDone()]);
    const lightPatchColour = lerpColor(patchColour, color(255, 245, 210), 0.15);
    for (let i = 0; i < patches.length; i++) {
        if (patches[i].light) {
            fill(lightPatchColour);
        }
        else {
            fill(patchColour);
        }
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
    // Water (icy once winter comes)
    if (caveOpen) {
        fill("#a9c7d4");
    }
    else {
        fill("#3e7c99");
    }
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
    // Snow on the top of the mountain in winter
    if (caveOpen) {
        fill("#f2f4f6");
        rect(0, 0, worldWidth, 90);
        for (let x = 0; x <= worldWidth; x += 50) {
            circle(x, 90, 50);
        }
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
    for (let i = 0; i < rivals.length; i++) {
        things.push({ y: rivals[i].y, type: "rival", thing: rivals[i] });
    }
    things.push({ y: oldBear.y, type: "oldBear", thing: oldBear });
    for (let i = 0; i < watchers.length; i++) {
        things.push({ y: watchers[i].y, type: "watcher", thing: watchers[i] });
    }
    for (let i = 0; i < cubs.length; i++) {
        // A cub in a tree gets drawn just after its tree, so it's on top of it
        let cubY = cubs[i].y;
        if (cubs[i].tree !== undefined) {
            cubY = cubs[i].tree.y + 1;
        }
        things.push({ y: cubY, type: "cub", thing: cubs[i] });
    }
    // No bear on the title screen, just the forest
    if (state !== "title") {
        things.push({ y: bear.y, type: "bear", thing: bear });
    }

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
            else if (item.type === "rival") {
                drawRival(item.thing);
            }
            else if (item.type === "cub") {
                drawCub(item.thing);
            }
            else if (item.type === "oldBear") {
                drawOldBear();
            }
            else if (item.type === "watcher") {
                drawWatcher(item.thing);
            }
            else if (item.type === "bear") {
                drawPlayer();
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
 * Draws a beehive hanging off the side of a tree (if it has one),
 * with a few bees buzzing around it
 */
function drawHive(tree, wobble) {
    if (!tree.hive) {
        return;
    }
    const s = tree.size;
    push();
    noStroke();
    const hiveX = tree.x + 28 * s + wobble;
    const hiveY = tree.y - 50 * s;
    fill("#c98a2a");
    ellipse(hiveX, hiveY, 24, 30);
    fill("#e3a93c");
    ellipse(hiveX, hiveY - 6, 20, 7);
    ellipse(hiveX, hiveY + 4, 22, 7);
    fill("#3a2810");
    circle(hiveX, hiveY + 9, 5);
    fill("#ffd23f");
    for (let i = 0; i < 3; i++) {
        circle(hiveX + sin(frameCount * 0.2 + i * 2) * 16, hiveY + cos(frameCount * 0.17 + i) * 12, 3);
    }
    pop();
}

/**
 * Draws a tree: shadow, trunk with a lighter edge, and three layers of leaves
 */
function drawTree(tree) {
    const s = tree.size;
    // Shakes side to side when swiped, less and less as shake runs out
    const wobble = sin(tree.shake) * tree.shake * 0.6;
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
    // Winter: no leaves, just bare branches with snow on them
    if (caveOpen) {
        stroke("#4a3424");
        strokeWeight(3 * s);
        line(tree.x, tree.y - 50 * s, tree.x - 22 * s + wobble, tree.y - 88 * s);
        line(tree.x, tree.y - 56 * s, tree.x + 20 * s + wobble, tree.y - 92 * s);
        line(tree.x, tree.y - 56 * s, tree.x + wobble, tree.y - 108 * s);
        noStroke();
        fill("#f6f8fa");
        ellipse(tree.x + wobble, tree.y - 108 * s, 22 * s, 8 * s);
        ellipse(tree.x - 22 * s + wobble, tree.y - 88 * s, 16 * s, 6 * s);
        drawHive(tree, wobble);
        pop();
        return;
    }

    // Leaves: a dark layer, the main layer, and a highlight.
    // The more tasks you've done, the browner and deeper into autumn they get.
    const leaves = lerpColor(color(tree.leaves), color("#7a4a2a"), tasksDone() * 0.2);
    fill(lerpColor(leaves, color(0), 0.25));
    ellipse(tree.x - 18 * s + wobble, tree.y - 66 * s, 58 * s, 52 * s);
    ellipse(tree.x + 18 * s + wobble, tree.y - 64 * s, 56 * s, 50 * s);
    fill(leaves);
    ellipse(tree.x + wobble, tree.y - 90 * s, 68 * s, 60 * s);
    fill(lerpColor(leaves, color(255, 240, 200), 0.25));
    ellipse(tree.x - 10 * s + wobble, tree.y - 100 * s, 30 * s, 20 * s);

    drawHive(tree, wobble);
    pop();
}

/**
 * Draws the bees as a little buzzing cloud. Each bee moves in its own
 * circle-ish path using sin and cos with different numbers.
 */
function drawBees() {
    if (!bees.active) {
        return;
    }
    push();
    noStroke();
    for (let i = 0; i < 10; i++) {
        const beeX = bees.x + sin(frameCount * 0.3 + i * 1.7) * 22;
        const beeY = bees.y + cos(frameCount * 0.27 + i * 2.3) * 16;
        fill("#ffd23f");
        ellipse(beeX, beeY, 7, 5);
        fill(30, 20, 0);
        rect(beeX - 1, beeY - 2.5, 2, 5);
        fill(255, 255, 255, 150);
        ellipse(beeX - 1, beeY - 4, 4, 3);
    }
    pop();
}

/**
 * Draws the salmon in the air, with a shadow on the water below them
 */
function drawSalmon() {
    push();
    noStroke();
    for (let i = 0; i < salmon.length; i++) {
        const fish = salmon[i];
        // Shadow on the water
        fill(0, 0, 0, 40);
        ellipse(fish.x, fish.y, 30, 7);
        // The fish, tilting up on the way up and down on the way down
        push();
        translate(fish.x, fish.y - fish.height);
        if (fish.timer < 30) {
            rotate(-0.5 * fish.direction);
        }
        else {
            rotate(0.5 * fish.direction);
        }
        scale(fish.direction, 1);
        fill("#d9786a");
        ellipse(0, 0, 40, 15);
        fill("#f0a593");
        ellipse(2, 3, 30, 6);
        fill("#b75a50");
        triangle(-18, 0, -30, -9, -30, 9);
        fill(20);
        circle(12, -2, 3);
        pop();
    }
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
    // A little snow on top in winter
    if (caveOpen) {
        fill("#f6f8fa");
        ellipse(bush.x, bush.y - 44, 40, 10);
    }
    pop();
}

/**
 * Draws the player. He flickers for a bit after getting hurt.
 */
function drawPlayer() {
    if (bear.hurtTimer > 0 && frameCount % 8 < 4) {
        return;
    }
    const size = 1 + bear.fat / 100 * 0.4;
    drawBear(bear.x, bear.y, size, bear.facing, bear.walk, bear.fur, { breathing: !bear.moving });
}

/**
 * Draws a rival: flashes white when hit, red while winding up,
 * and shows a health bar once he's hurt
 */
function drawRival(rival) {
    let flash = undefined;
    if (rival.hurtTimer > 0) {
        flash = color(255, 255, 255, 170);
    }
    else if (rival.state === "windup") {
        flash = color(255, 60, 40, 100 + sin(frameCount * 0.8) * 70);
    }
    drawBear(rival.x, rival.y, 1.15, rival.facing, rival.walk, "#5b4d43", { flash: flash, fade: rival.fade });

    if (rival.state !== "beaten" && rival.health < 60) {
        push();
        noStroke();
        fill(0, 0, 0, 140);
        rect(rival.x - 30, rival.y - 100, 60, 7, 3);
        fill("#e0533d");
        rect(rival.x - 30, rival.y - 100, 60 * rival.health / 60, 7, 3);
        pop();
    }
}

/**
 * Draws the Old Bear: huge, dark and grey around the nose, sitting
 * asleep in front of the cave with z's floating up. He wriggles
 * when you poke him.
 */
function drawOldBear() {
    // Flash white when hit, red while aiming a charge
    let flash = undefined;
    if (oldBear.hurtTimer > 0) {
        flash = color(255, 255, 255, 160);
    }
    else if (oldBear.state === "windup") {
        flash = color(255, 60, 40, 90 + sin(frameCount * 0.7) * 60);
    }
    const asleep = oldBear.state === "sleep";
    const down = asleep || oldBear.state === "beaten";
    const wriggle = sin(oldBear.stir * 1.5) * oldBear.stir * 0.3;
    drawBear(oldBear.x + wriggle, oldBear.y, 2.2, oldBear.facing, oldBear.walk, "#4b3d33", { sleeping: down, sitting: down, flash: flash, fade: oldBear.fade });

    if (asleep) {
        push();
        fill(245, 240, 230, 200);
        textAlign(CENTER, CENTER);
        for (let i = 0; i < 3; i++) {
            // Each z floats up and gets bigger, then starts again
            const rise = (frameCount * 0.6 + i * 40) % 120;
            textSize(14 + rise * 0.12);
            text("z", oldBear.x + 60 + rise * 0.4, oldBear.y - 130 - rise * 0.5);
        }
        pop();
    }
}

/**
 * Draws the red line on the ground showing where the Old Bear is about
 * to charge. It pulses so you can't miss it.
 */
function drawChargeLine() {
    if (oldBear.state !== "windup") {
        return;
    }
    push();
    stroke(220, 40, 30, 110 + sin(frameCount * 0.5) * 60);
    strokeWeight(60);
    line(oldBear.x, oldBear.y, oldBear.targetX, oldBear.targetY);
    pop();
}

/**
 * Draws a dark bush with two glowing eyes in it. The eyes shrink
 * and fade as they hide.
 */
function drawWatcher(watcher) {
    push();
    noStroke();
    fill(0, 0, 0, 50);
    ellipse(watcher.x + 6, watcher.y, 110, 24);
    fill("#1f2a1a");
    ellipse(watcher.x - 24, watcher.y - 22, 64, 50);
    ellipse(watcher.x + 24, watcher.y - 22, 64, 50);
    fill("#26331f");
    ellipse(watcher.x, watcher.y - 38, 76, 62);

    // Eyes: blink every so often, and get smaller as they hide
    const blinking = frameCount % 220 < 8;
    if (watcher.hidden < 1 && !blinking) {
        const eyeSize = 9 * (1 - watcher.hidden);
        fill(255, 230, 120, 255 * (1 - watcher.hidden));
        ellipse(watcher.x - 11, watcher.y - 38, eyeSize, eyeSize * 0.7);
        ellipse(watcher.x + 11, watcher.y - 38, eyeSize, eyeSize * 0.7);
    }
    pop();
}

/**
 * Draws a cub. A cub in a tree sits on a branch (and wobbles with it).
 * A cub falling out of a tree drops from up high.
 */
function drawCub(cub) {
    if (cub.tree !== undefined) {
        const tree = cub.tree;
        const wobble = sin(tree.shake) * tree.shake * 0.6;
        drawBear(tree.x - 26 * tree.size + wobble, tree.y - 70 * tree.size, 0.38, 1, 0, "#8a6447", { sitting: true });
        return;
    }
    // falling goes from 30 to 0, so the cub starts high and lands
    const drop = (cub.falling / 30) * (cub.falling / 30) * 70;
    drawBear(cub.x, cub.y - drop, 0.45, cub.facing, cub.walk, "#8a6447", {});
}

/**
 * Draws the swipe as a white arc in front of the bear, fading out
 */
function drawSwipe() {
    if (bear.swipeTimer < 8) {
        return;
    }
    const size = 1 + bear.fat / 100 * 0.4;
    push();
    noFill();
    stroke(255, 248, 225, map(bear.swipeTimer, 8, 18, 0, 255));
    strokeWeight(8);
    if (bear.facing === 1) {
        arc(bear.x + 30 * size, bear.y - 30 * size, 90 * size, 90 * size, -HALF_PI, HALF_PI);
    }
    else {
        arc(bear.x - 30 * size, bear.y - 30 * size, 90 * size, 90 * size, HALF_PI, PI + HALF_PI);
    }
    pop();
}

/**
 * The title screen, over the forest
 */
function drawTitle() {
    push();
    noStroke();
    fill(15, 10, 5, 140);
    rect(0, 0, width, height);
    textAlign(CENTER, CENTER);
    fill(240, 180, 60);
    textSize(17);
    text("a bear's last autumn", width / 2, height / 2 - 80);
    fill(243, 230, 211);
    textStyle(BOLD);
    textSize(66);
    text("Before Winter", width / 2, height / 2 - 30);
    textStyle(NORMAL);
    fill(205, 190, 168);
    textSize(18);
    text("Get fat. Find your cubs. Don't poke the bees.", width / 2, height / 2 + 25);
    // Pulses in and out
    fill(243, 230, 211, 150 + sin(frameCount * 0.08) * 100);
    text("click, then press any key", width / 2, height / 2 + 85);
    pop();
}

/**
 * The Old Bear can't get up. The screen goes dark, and after a moment
 * you get to choose what to do.
 */
function drawChoice() {
    push();
    noStroke();
    fill(10, 8, 6, min(sceneTimer * 2, 120));
    rect(0, 0, width, height);
    textAlign(CENTER, CENTER);
    fill(243, 230, 211);
    textStyle(BOLD);
    textSize(30);
    text("He can't get up.", width / 2, 120);
    textStyle(NORMAL);
    if (sceneTimer > 120) {
        fill(22, 16, 11, 210);
        rect(width / 2 - 230, height - 130, 210, 58, 12);
        rect(width / 2 + 20, height - 130, 210, 58, 12);
        textSize(21);
        fill(255, 140, 110);
        text("SPACE  swipe", width / 2 - 125, height - 101);
        fill(240, 200, 120);
        text("E  sit down", width / 2 + 125, height - 101);
    }
    pop();
}

/**
 * The ending if you swiped: he fades away in the snow, then it's just
 * you, in a cold, empty cave
 */
function drawAloneEnding() {
    // First 150 frames: the forest, with him fading away
    if (sceneTimer < 150) {
        oldBear.fade = max(1 - sceneTimer / 100, 0);
        drawWorld();
        // Fade to black at the end
        push();
        noStroke();
        fill(0, map(sceneTimer, 90, 150, 0, 255, true));
        rect(0, 0, width, height);
        pop();
        return;
    }

    // Then the cave: cold blue walls, the opening with snow falling
    // outside, and you sitting alone
    const time = sceneTimer - 150;
    background("#0c1017");
    drawCaveOpening("#1b222b");
    push();
    noStroke();
    fill("#141a22");
    rect(0, 300, width, height - 300);
    pop();
    const size = 1.1 + bear.fat / 100 * 0.4;
    drawBear(400, 410, size, 1, 0, bear.fur, { sitting: true, sleeping: time > 220 });

    drawEndingText("You made it through winter.", 30, 290, 80, time - 60);
    drawEndingText("Alone.", 24, 290, 122, time - 180);
    drawEndingText("press R to play again", 15, width / 2, height - 24, time - 280);

    // Fade in from black
    push();
    noStroke();
    fill(0, map(time, 0, 60, 255, 0, true));
    rect(0, 0, width, height);
    pop();
}

/**
 * The ending if you sat down. He talks, then it's the cave again, but
 * warm this time, and every bear from the semester walks in one at a
 * time with a name card. The cubs come in as a parade, and The Great
 * Bear lights up in the sky outside.
 */
function drawFriendsEnding() {
    // First 180 frames: the forest, and he talks to you
    if (sceneTimer < 180) {
        drawWorld();
        let words = "";
        if (sceneTimer > 90) {
            words = "Sit. There's room.";
        }
        else if (sceneTimer > 20) {
            words = "...you're the one who kept poking me.";
        }
        push();
        noStroke();
        if (words !== "") {
            fill(22, 16, 11, 210);
            rect(width / 2 - 270, height - 110, 540, 64, 12);
            fill(243, 230, 211);
            textAlign(CENTER, CENTER);
            textSize(21);
            text(words, width / 2, height - 78);
        }
        // Fade to black
        fill(0, map(sceneTimer, 120, 180, 0, 255, true));
        rect(0, 0, width, height);
        pop();
        return;
    }

    const time = sceneTimer - 180;
    const bears = castData.bears;

    // The warm cave
    background("#1c1410");
    drawCaveOpening("#3a2a1f");
    drawGreatBear(time, bears);
    push();
    noStroke();
    fill("#2a1f17");
    rect(0, 300, width, height - 300);
    // A warm glow, made of see-through ellipses stacked on top of each other
    for (let i = 0; i < 8; i++) {
        fill(255, 170, 80, 10);
        ellipse(380, 400, 200 + i * 80, 100 + i * 40);
    }
    pop();

    // The Old Bear and you, sitting side by side. Everyone falls asleep
    // once the Old Bear has said his piece.
    const end = 100 + bears.length * 110;
    const allAsleep = time > end + 260;
    const size = 1.1 + bear.fat / 100 * 0.4;
    drawBear(320, 400, 1.9, 1, 0, "#4b3d33", { sitting: true, sleeping: allAsleep });
    drawBear(450, 410, size, -1, 0, bear.fur, { sitting: true, sleeping: allAsleep });

    // Everyone walks in from the right, one every 110 frames
    let spot = 0;
    for (let i = 0; i < bears.length; i++) {
        const arrival = time - 100 - i * 110;
        if (bears[i].stars) {
            // The Great Bear is up in the sky instead (drawGreatBear)
            continue;
        }
        if (bears[i].cubs) {
            drawCubParade(arrival);
            continue;
        }
        const target = caveSpots[spot];
        spot += 1;
        if (arrival > 0) {
            drawArrivingBear(bears[i], target, arrival, allAsleep);
        }
    }

    drawNameCard(time, bears);

    // Once everyone's in, the Old Bear says one last thing before he sleeps
    if (time > end + 20 && time < end + 260) {
        drawOldBearWords("Fat gets you through the winter.", "Friends get you to spring.");
    }
    drawEndingText("maybe it was the friends", 30, 270, 95, time - end - 280);
    drawEndingText("we made along the way.", 30, 270, 135, time - end - 340);
    drawEndingText("thanks for the semester  ·  press R to play again", 15, width / 2, height - 24, time - end - 450);
    if (time < end) {
        push();
        fill(205, 190, 168, 120);
        textSize(12);
        textAlign(LEFT, TOP);
        text("hold SPACE to speed up", 14, 12);
        pop();
    }

    // Fade in from black
    push();
    noStroke();
    fill(0, map(time, 0, 60, 255, 0, true));
    rect(0, 0, width, height);
    pop();
}

/**
 * The Old Bear's last words, in a speech box with his name on it
 */
function drawOldBearWords(firstLine, secondLine) {
    push();
    noStroke();
    fill(22, 16, 11, 220);
    rect(width / 2 - 250, height - 120, 500, 92, 12);
    textAlign(CENTER, CENTER);
    fill(240, 180, 60);
    textSize(13);
    text("The Old Bear", width / 2, height - 104);
    fill(243, 230, 211);
    textSize(21);
    text(firstLine, width / 2, height - 78);
    text(secondLine, width / 2, height - 50);
    pop();
}

/**
 * Draws one bear walking in from the right to its spot, then sitting
 * down. They all fall asleep at the end.
 */
function drawArrivingBear(castBear, target, arrival, allAsleep) {
    // walked goes from 0 to 1 over 90 frames
    const walked = constrain(arrival / 90, 0, 1);
    const x = lerp(width + 60, target[0], walked);
    // Face the middle of the cave
    let facing = 1;
    if (x > 400) {
        facing = -1;
    }
    drawBear(x, target[1], 0.8, facing, arrival * 0.25, castBear.fur, { sitting: walked === 1, sleeping: allAsleep });
}

/**
 * Your three cubs come in last, in a little line (like Cubs Parade)
 */
function drawCubParade(arrival) {
    for (let i = 0; i < 3; i++) {
        // Each cub starts 15 frames after the one in front
        const cubArrival = arrival - i * 15;
        if (cubArrival > 0) {
            const walked = constrain(cubArrival / 100, 0, 1);
            const x = lerp(width + 40, 230 + i * 40, walked);
            drawBear(x, 475, 0.45, -1, cubArrival * 0.3, "#8a6447", { sitting: walked === 1 });
        }
    }
}

/**
 * When it's The Great Bear's turn, the Big Dipper lights up in the
 * sky outside the cave, star by star, joined with lines
 */
function drawGreatBear(time, bears) {
    // Find which turn is The Great Bear's in the list
    let turn = 0;
    for (let i = 0; i < bears.length; i++) {
        if (bears[i].stars) {
            turn = i;
        }
    }
    const glowTime = time - 100 - turn * 110;
    if (glowTime < 0) {
        return;
    }
    const glow = min(glowTime / 80, 1) * 255;
    push();
    stroke(255, 236, 180, glow);
    strokeWeight(2);
    for (let i = 0; i < greatBearStars.length - 1; i++) {
        line(greatBearStars[i][0], greatBearStars[i][1], greatBearStars[i + 1][0], greatBearStars[i + 1][1]);
    }
    // The last star joins back to the fourth one to close the dipper's bowl
    line(greatBearStars[6][0], greatBearStars[6][1], greatBearStars[3][0], greatBearStars[3][1]);
    noStroke();
    fill(255, 244, 210, glow);
    for (let i = 0; i < greatBearStars.length; i++) {
        circle(greatBearStars[i][0], greatBearStars[i][1], 6);
    }
    pop();
}

/**
 * Shows the name of whoever's walking in right now, and which
 * prototype they're from. Fades in and out.
 */
function drawNameCard(time, bears) {
    const current = floor((time - 100) / 110);
    if (current < 0 || current >= bears.length) {
        return;
    }
    const cardTime = time - 100 - current * 110;
    const fade = min(cardTime / 15, (110 - cardTime) / 15, 1) * 255;
    push();
    noStroke();
    fill(15, 10, 6, fade * 0.7);
    rect(width / 2 - 200, height - 84, 400, 62, 12);
    textAlign(CENTER, CENTER);
    fill(243, 230, 211, fade);
    textStyle(BOLD);
    textSize(24);
    text(bears[current].name, width / 2, height - 62);
    textStyle(NORMAL);
    fill(240, 180, 60, fade);
    textSize(13);
    text(bears[current].topic + " prototype", width / 2, height - 36);
    pop();
}

/**
 * Draws the cave opening at the back of the cave: a circle of night
 * sky with snow falling past, and a rocky rim in the colour passed in
 */
function drawCaveOpening(rimColour) {
    push();
    noStroke();
    // The night sky
    fill("#0d1a30");
    circle(650, 160, 260);
    // Stars that twinkle (sin with different numbers so they don't
    // move around, they just get brighter and dimmer)
    for (let i = 0; i < 40; i++) {
        const starX = 650 + sin(i * 12.9) * 100;
        const starY = 140 + cos(i * 7.3) * 80;
        fill(255, 255, 255, 140 + sin(frameCount * 0.05 + i) * 90);
        circle(starX, starY, 2);
    }
    // Snow falling outside
    fill(255, 255, 255, 200);
    for (let i = 0; i < 30; i++) {
        const snowX = 545 + (i * 37) % 210;
        const snowY = 50 + (i * 53 + frameCount * (0.6 + (i % 3) * 0.3)) % 200;
        circle(snowX, snowY, 3);
    }
    // Snowy ground outside: the bottom slice of the circle
    // (CHORD closes the arc with a straight line across)
    fill("#e6e1d8");
    arc(650, 160, 260, 260, 0.6, PI - 0.6, CHORD);
    // The rocky rim around the opening
    noFill();
    stroke(rimColour);
    strokeWeight(40);
    circle(650, 160, 300);
    pop();
}

/**
 * Draws words centred on x, y that fade in once time goes past 0
 */
function drawEndingText(words, size, x, y, time) {
    if (time < 0) {
        return;
    }
    push();
    textAlign(CENTER, CENTER);
    textSize(size);
    fill(255, 240, 215, min(time * 4, 255));
    text(words, x, y);
    pop();
}

/**
 * The screen you see when you run out of health
 */
function drawDead() {
    push();
    noStroke();
    fill(10, 6, 4, 170);
    rect(0, 0, width, height);
    textAlign(CENTER, CENTER);
    fill(243, 230, 211);
    textStyle(BOLD);
    textSize(38);
    text("Too thin for this forest.", width / 2, height / 2 - 20);
    textStyle(NORMAL);
    fill(205, 190, 168);
    textSize(18);
    text("Press R to get back up", width / 2, height / 2 + 28);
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
 * Draws the health and fat bars and the checklist on the screen
 * (not in the world, so they stay put when the camera moves)
 */
function drawHud() {
    push();
    noStroke();
    fill(22, 16, 11, 200);
    rect(14, height - 82, 240, 68, 12);
    drawBar("Health", bear.health / bear.maxHealth, round(bear.health) + "/" + bear.maxHealth, "#e0533d", height - 58);
    drawBar("Fat", bear.fat / 100, berriesEaten + " berries", "#f0b43c", height - 28);

    // During the fight the top of the screen is the Old Bear's,
    // so the checklist (all done by then anyway) and the controls hide
    const fighting = oldBear.state !== "sleep" && oldBear.state !== "beaten";
    if (fighting) {
        drawOldBearHealth();
        pop();
        return;
    }

    // The checklist of things to do before winter
    fill(22, 16, 11, 200);
    rect(14, 14, 236, 118, 12);
    fill(240, 180, 60);
    textSize(13);
    textAlign(LEFT, TOP);
    text("Before winter", 28, 24);
    drawTask("Eat berries", min(berriesEaten, berriesNeeded), berriesNeeded, berriesDone, 46);
    drawTask("Find your cubs", cubsFound, 3, cubsDone, 68);
    drawTask("Beat the rivals", rivalsBeaten, rivals.length, rivalsDone, 90);
    textSize(13);
    textAlign(LEFT, TOP);
    if (caveOpen) {
        fill(240, 180, 60);
        text("The cave is open.", 28, 112);
    }
    else {
        fill(185, 166, 140);
        text("Then the cave opens.", 28, 112);
    }

    // Controls in the top corner
    fill(243, 230, 211, 150);
    textSize(13);
    textAlign(RIGHT, TOP);
    text("WASD move  ·  SPACE swipe  ·  R roar", width - 14, 14);
    pop();
}

/**
 * Draws the Old Bear's health bar across the top of the screen.
 * It turns orange when he gets angry.
 */
function drawOldBearHealth() {
    fill(22, 16, 11, 200);
    rect(width / 2 - 210, 14, 420, 50, 12);
    fill(243, 230, 211);
    textSize(15);
    textAlign(CENTER, TOP);
    text("The Old Bear", width / 2, 21);
    fill(0, 0, 0, 150);
    rect(width / 2 - 195, 44, 390, 11, 6);
    if (oldBear.angry) {
        fill("#ff7a45");
    }
    else {
        fill("#c9442f");
    }
    rect(width / 2 - 195, 44, 390 * oldBear.health / oldBear.maxHealth, 11, 6);
}

/**
 * Draws one line of the checklist: a box (ticked if done), the task and the count
 */
function drawTask(name, count, needed, done, y) {
    push();
    noFill();
    stroke(240, 180, 60);
    strokeWeight(2);
    rect(28, y + 2, 13, 13, 3);
    if (done) {
        // The tick
        strokeWeight(3);
        line(31, y + 8, 34, y + 12);
        line(34, y + 12, 39, y + 4);
    }
    noStroke();
    // Done tasks go grey
    if (done) {
        fill(160, 148, 130);
    }
    else {
        fill(243, 230, 211);
    }
    textSize(15);
    textAlign(LEFT, TOP);
    text(name + "  " + count + "/" + needed, 50, y);
    pop();
}

/**
 * Draws one bar with a label on the left and a number on the right
 */
function drawBar(label, amount, valueText, colour, y) {
    fill(0, 0, 0, 150);
    rect(28, y, 212, 13, 7);
    fill(colour);
    rect(28, y, 212 * constrain(amount, 0, 1), 13, 7);
    fill(243, 230, 211);
    textSize(12);
    textAlign(LEFT, BOTTOM);
    text(label, 28, y - 2);
    textAlign(RIGHT, BOTTOM);
    text(valueText, 240, y - 2);
}

/**
 * Draws any bear. Every bear in the game will use this, just with
 * different sizes, colours and options.
 * options can have: breathing, sitting, sleeping,
 * flash (a colour to flash over him), fade (1 is solid, 0 is invisible)
 */
function drawBear(x, y, size, facing, walk, fur, options) {
    // How see-through he is (255 is solid)
    let alpha = 255;
    if (options.fade !== undefined) {
        alpha = options.fade * 255;
    }

    const furColour = color(fur);
    const dark = lerpColor(furColour, color(0), 0.3);
    const light = lerpColor(furColour, color(255, 235, 200), 0.22);
    furColour.setAlpha(alpha);
    dark.setAlpha(alpha);
    light.setAlpha(alpha);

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
    fill(0, 0, 0, alpha * 0.22);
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
    fill(201, 162, 122, alpha);
    ellipse(41, -35, 18, 13);
    fill(20, 14, 10, alpha);
    ellipse(48, -38, 7, 5);
    // Eye: a line if sleeping, a dot with a shine if awake
    if (options.sleeping) {
        stroke(20, 14, 10, alpha);
        strokeWeight(2);
        line(29, -44, 35, -44);
    }
    else {
        fill(20, 14, 10, alpha);
        circle(32, -45, 5);
        fill(255, alpha);
        circle(33, -46, 1.6);
    }

    // Flash a colour over his body and head
    if (options.flash !== undefined) {
        noStroke();
        fill(options.flash);
        ellipse(0, -26, 70, 44);
        ellipse(26, -40, 36, 32);
    }
    pop();
}
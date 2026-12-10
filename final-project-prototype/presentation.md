# Before Winter
### Final project presentation · Tyler Myrans

**[▶ Play the prototype](https://imbear001.github.io/CART253/final-project-prototype/)** · [Code](https://github.com/ImBear001/CART253/blob/main/final-project-prototype/js/script.js) · [Commit history](https://github.com/ImBear001/CART253/commits/main/final-project-prototype) · [Journal](https://github.com/ImBear001/CART253/blob/main/journal.md)

You're a bear with one autumn to get fat enough to survive the winter. Eat, fight, find your cubs, and figure out who's sleeping in your cave.

![Before Winter](final-project-prototype-screenshot.png)

---

## 1. Genesis

**It started with one line in my journal.** At the end of my Arrays entry I wrote:

> "If I kept going with one, it'd be Berry Season. I'd add winter, so the bears have to eat enough before they hibernate or they don't wake up in the spring. Dark, but it makes the berries matter."

That's the whole game. Fat is the score, winter is the clock, and the berries finally matter.

**Every prototype this semester was a bear.** My course site is literally called The Bear Cave (my parents call me Bear). So instead of starting fresh, I wanted the final to be the place where all of those bears end up:

| Old prototype | Where it lives in Before Winter |
|---|---|
| [Berry Season](https://imbear001.github.io/CART253/prototypes-arrays/berry-season/) | Berry bushes that get picked bare and grow back |
| [Cubs Parade](https://imbear001.github.io/CART253/prototypes-arrays/cubs-parade/) | Your lost cubs follow you in a line once you find them |
| [Bear Choir](https://imbear001.github.io/CART253/prototypes-arrays/bear-choir/) | Every berry plays the next note of the same pentatonic scale |
| [Don't Wake Him](https://imbear001.github.io/CART253/prototypes-conditionals/dont-wake-him/) | The huge bear asleep in the cave. Poke him and he gets grumpy |
| Don't Leave Me | Switch tabs and he tells you how long you were gone, and keeps count |
| Something's Out There | Eyes in dark bushes that sink away when you get close |
| Lucky Catch | 1 in 30 berries is golden |
| Picky Bear | He refuses blue berries |
| Breathing Bear | He breathes when you stand still |
| Dear Bear | The "bee" bug turned into a real mechanic: beehives |

**What I didn't want:** three minigames stitched together. I wanted one open forest where things bump into each other: bees chase you into the river, rivals guard the cubs, the fatter you get the stronger and slower you are.

---

## 2. Practice

**One step, one commit.** I built it in small pieces and committed every one, so the [history](https://github.com/ImBear001/CART253/commits/main/final-project-prototype) reads like the game growing:

1. Draw the bear → 2. Walk and breathe → 3. Big world with a camera → 4. Trees, berries, getting fatter → 5. Sound → 6. Swiping and rivals → 7. Beehives, bees, salmon → 8. Lost cubs → 9. The Old Bear and the watchers → 10. Title, roar, tab reaction

**The part I'm proudest of: the camera.** I thought a world bigger than the screen would need some huge system. It's two lines:

```js
function moveCamera() {
    cameraX = constrain(bear.x - width / 2, 0, worldWidth - width);
    cameraY = constrain(bear.y - height / 2, 0, worldHeight - height);
}
```

```js
push();
translate(-cameraX, -cameraY);
// ...draw the whole world in normal world positions
pop();
```

`translate()` slides the world the opposite way the bear moves, and `constrain()` stops the camera at the edges. Everything else gets drawn exactly like it always has.

**Other things I learned building it:**
- **Rival bears run on a state:** `"wander"`, `"chase"`, `"windup"`, `"lunge"`, `"rest"`. It's just if/else on a string, but it makes them look like they're thinking.
- **One `drawBear()` for every bear.** The player, the cubs, the rivals and the Old Bear are all the same function with a different size, colour and options (sitting, sleeping, flashing).
- **`sin()` is everywhere:** the salmon jump arc, trees wobbling when you swipe them, bees buzzing, the Old Bear snoring louder and quieter.
- **Drawing in depth order:** everything goes in one array sorted by `y` (the same trick as Berry Season), so the bear walks behind trees properly.

**Things that fought back:**
- p5 2 wants `keyIsDown("a")`, not `keyIsDown(65)` like the older examples.
- The new p5.sound doesn't do envelopes like Bear Choir, so every note has a little timer that turns it back down.
- Removing things from an array while looping forwards skips the next one, so the floating text loop goes backwards.

---

## 3. Analysis: designing the experience

**Goal: the forest should feel alive and a little dangerous, and you should figure it out yourself.**

- **No arrows, no markers.** You hear the cubs ("mew?") before you see them. One is stuck up a tree and you only get it down by swiping the tree. I want people poking at things to see what happens.
- **Make hits feel heavy.** When a swipe lands, the whole game freezes for 4 frames, the screen shakes and there's a deep thump. It's a tiny trick, but without it, fighting felt like nothing.
- **Warn the player, then punish them.** Rivals flash red before they lunge, and they lunge where you *were*, so moving at the right time feels good.
- **Choices with a cost.** Honey is the best food in the game, but swiping a hive means a swarm chasing you until you find the river.
- **Getting fat is visible.** Your bear actually grows as the fat bar fills. He gets more health and hits harder, but he's slower. You can see your progress on him, not just on a bar.
- **Sound as information.** The Old Bear's snoring gets louder as you get closer, so you can find the cave by ear.

---

## 4. What's next (finished version)

- Winter actually comes, and the forest changes colour as it does
- The cave opens... and the Old Bear wakes up
- A real ending

**[▶ Go play it](https://imbear001.github.io/CART253/final-project-prototype/)**: click the game first, WASD to move, SPACE to swipe, R to roar. And don't poke the bees.
# Reflective Journal

## September 17, 2026

I'm still getting used to building a website with just Markdown and GitHub , no drag-and-drop, no visual editor, just plain text files and a folder structure that has to be exactly right or nothing shows up where it should. What surprised me most is how much of "web development" at this level is really just file management and syntax: a few characters like `#` or `![]()` completely change how a page looks once GitHub renders it.

The part I find genuinely cool is seeing a plain text file turn into a formatted, styled page the moment it's pushed , there's something satisfying about writing `# The Bear Cave` and watching it become a real heading on a live URL anyone can visit. The hardest part so far has been keeping track of *where* I am in the folder structure , VS Code, GitHub Desktop, and the actual live site all show slightly different views of the same project, and it's easy to lose track of whether I'm editing the right file in the right place.

I hope future visitors to this site get a sense of my process, not just finished work , the messiness of learning something new alongside the polish of what I eventually build. My aspiration for this course is to get comfortable enough with this workflow that it stops feeling like a chore and starts feeling like a sketchbook: a place I actually want to keep adding to.

Screenshot of the site so far:

![Screenshot of The Bear Cave homepage](./images/screenshot.png)


## September 24, 2026

### Prototyping: Instructions

![Bear Cave](prototypes/instructions/bear-cave/thebearcavescreenshot.png)

![Additive Light](prototypes/instructions/additive-light/additive-light.png)

![Upside Down Catch](prototypes/instructions/upside-down-catch/upside-down-catchsc.png)

This week I made three prototypes: Bear Cave (a bear peeking out of a cave at night), Additive Light (red, green and blue circles that mix like real light), and Upside Down Catch (a giant salmon diving out of the sky to eat my bear, who's now a bear-fish). I wanted them to feel connected, so the same bear shows up in two of them.

What surprised me most is how much you can fake. There's no moon function, so I made a crescent by covering a circle with another circle the same colour as the sky. The coolest moment was blendMode(ADD), when three coloured circles turned white in the middle. I didn't expect that at all.

Honestly, a lot of it was annoying. Finding coordinates is just guessing, saving, and guessing again. Pippin's comment in the cat example about the ears being "truly hellish" is so real. PI and TWO_PI for arcs didn't make sense until I just tried numbers, and I still don't fully get how bezier() control points pull the curve. I also forgot that draw order matters, so the bear's ears ended up on top of his head at first. On top of that, my template folder ended up nested one level too deep and OneDrive locked a folder so I couldn't rename it, which ate a lot of time for no reason.

My first idea for the weird one was a messed-up face, but it was too close to the cat example, so I changed it. I hope people see a little story instead of three random drawings. Upside Down Catch looks like a frame from a game, and I'd like to make the salmon actually fall when you click and have you steer the bear-fish out of the way.

## Prototyping Variables
![Breathing Bear](prototypes-variables/breathing-bear/screenshot.png)
![Night in the Cave](prototypes-variables/night-in-the-cave/screenshot.png)
![Something's Out There](prototypes-variables/somethings-out-there/screenshot.png)

Making these three prototypes was interesting because I didn’t know how different they would feel until I actually started building them. What surprised me most was how much a small change could shift the whole mood of a scene. In Breathing Bear, turning the bear’s mouth into a shocked face with teeth made him feel completely different. He became more expressive and almost a little creepy, even though it was a pretty simple change.

Night in the Cave was cool because the darkness made the cave feel completely different from the other prototypes. I liked messing around with the lighting and seeing how something so simple could make the cave feel more mysterious.

The most annoying part was honestly just getting things to work the way I wanted. There were a few times where I changed something and suddenly something else would stop working, or I’d get a blank screen and have no clue what I had broken. With Night in the Cave, I eventually realized I was missing some variables and had somehow pasted the draw() function three times. There were also little things that just didn’t look right at first, so I had to keep changing things and testing them until they actually felt good. It made me realize that a lot of prototyping is just trying something, seeing that it sucks, and changing it again.

Something’s Out There was probably the one I enjoyed the most. The first version felt pretty boring to me, but changing it so the flashlight pushes the eyes back made it way more interesting. I like that the player has to look around and react instead of just watching.

If I developed one further, I’d choose Something’s Out There. I’d add more things to discover and make the cave feel even more unpredictable. I’d want someone playing it to feel curious, but also a little uncomfortable, like something could be hiding just outside the flashlight.


   ## Prototyping Conditionals

![Don't Wake Him](prototypes-conditionals/dont-wake-him/screenshotdontwakehim.png)

Working on these three prototypes made me realize how one small change can completely change the way a game feels. I thought getting the basic mechanics working would be the hardest part, but honestly, getting them to behave the way I imagined was a whole different story.

Picky Bear was probably the most frustrating because of the little things that refused to work properly. The honey was there, I could see it, but actually reaching it was a different problem. The stuffed state also never triggered the way I expected it to. It was annoying because, in my head, the logic made perfect sense. It made me realize that just because I understand what should happen doesn't mean the computer does.

In Lucky Catch, changing the golden salmon to a 1-in-30 chance was interesting because it made finding one feel like an actual event instead of something that happens constantly. Rarity gives the player a reason to keep fishing, although I can see how making something too rare could get frustrating if the reward doesn't feel worth it.

Don't Wake Him was the one I became more interested in developing. At first, it felt like the idea was a little too simple, and I wanted the player to have more to do than just avoid waking the bear. Adding the peeking mechanic, sticks, and carrying honey gave the player more decisions to make. Suddenly, even a simple action could feel risky. I like the idea that the player has to think about every movement instead of just rushing toward an objective.

If I could keep developing one, I'd choose Don't Wake Him. I would turn it into a stealth game where the bear slowly learns your habits, forcing you to change your strategy every time you enter the cave. Maybe the bear isn't even the only thing you need to worry about. I think there's something funny and genuinely tense about being a tiny animal trying to steal honey from something that could wake up at any second. These prototypes showed me that the most interesting part of making a game isn't always adding more stuff; sometimes it's making a small mechanic matter.

## Prototyping Events
![Wake Up Bear Spam](prototypes-events/wake-up-bear-spam/wakeupbearspamscreenshot.png)
![Dear Bear](prototypes-events/dear-bear/dearbearscreenshot.png)
![Don't Leave Me](prototypes-events/dont-leave-me/Donttleavemescreenshot.png)

Events are the first time it felt like the bear was actually paying attention to me. Before this, my programs just ran and you watched. Now the bear reacts to what you do, and sometimes to what you don't do.

Wake Up Bear Spam is just pure button mashing. keyPressed() only fires once per press, so you can't cheat by holding a key down. You actually have to hammer it. The fun part was making him fall back asleep when you stop, because now it's a little fight between you and time. Also, my first time hitting Go Live I got a blank screen... again. Same problem as last time: a leftover template sitting in the wrong folder. Then Windows told me I needed administrator permission to delete a folder in my own project. Classic.

Dear Bear was my favourite to test because people type the weirdest stuff. He just looks for words like "honey" or "bees" inside your letter. Funny bug I noticed: he checks if the letter includes "bee", so typing "I've been busy" makes him panic about bees. I kind of left it in because it makes him feel jumpy and dramatic, which fits him.

Don't Leave Me surprised me the most. Switching tabs isn't even a p5 thing, it's a normal browser event, and once I used it the bear could notice when you leave and tell you exactly how many seconds you were gone. That made him feel weirdly alive and a little guilt-trippy. The assignment asked about programs "being demanding," and he is VERY demanding.

If I keep going with one, it's Don't Leave Me. I'd want him to remember how many times you've left him and get more dramatic every time.

## Prototyping Functions
![Salmon Run](Prototypes-functions/salmon-run/salmonrunscreenshot.png)
![Bear Says](prototypes-functions/bear-moods/bearmoodsscreenshot.png)
![The Great Bear](prototypes-functions/great-bear/thegreatbearscreenshot.png)

Here's the thing nobody tells you about functions: they don't let your program do anything new. They just stop you from writing the same thing fifty times. In Salmon Run, createSalmon() builds a fish and hands it back, and I used it twice: once at the start and again every time a fish got caught. Write the fish once, reuse it forever. That's the whole trick.

Of course, the first time I hit Go Live I got... a blank white screen. No error, nothing. I spent way too long staring at perfectly fine code before realizing Live Server was opening a leftover copy of the template sitting in the wrong folder. Then Windows refused to let me rename "Prototypes-functions" to lowercase because apparently a capital P is a lifelong commitment. If your screen is blank and your code looks right, check which page you're actually looking at.

Bear Says started as four buttons that changed the bear's face. It worked, but it was boring, so I turned it into a Simon Says game where the bear acts out moods and you repeat them back. Small problem: a memory game needs a list that keeps growing, and we haven't learned arrays yet. So I looked them up. I only used the basics, but it felt good to go "I need this" and then figure it out.

The Great Bear was the refactoring one, and it was kind of a mind game. I wrote the first three stars the long, copy-paste way and the file was already 266 lines. After turning it into makeStar(), drawStar() and checkStar(), it only dropped to 233, and I was like... that's it? Then I added the other ten stars and each one was a single line. That's when it clicked. The refactor doesn't pay off right away, it pays off the next time you want more.

The first version was also way too easy, so I made it meaner: trick stars (Alcor sits right next to Mizar like in the real sky, and I misclicked it constantly), a drifting sky, a sunrise timer, and a hint that vanishes after 4 seconds. If I keep going, the Little Bear is next.

## Prototyping Arrays
![Cubs Parade](prototypes-arrays/cubs-parade/cubsparadescreenshot.png)
![Bear Choir](prototypes-arrays/bear-choir/bearchoirscreenshot.png)
![Berry Season](prototypes-arrays/berry-season/berryseasonscreenshot.png)

I kind of cheated with arrays last week in Bear Says, so going into this one I already knew they were coming for me. What I didn't know was how much easier they make everything. I wanted a whole parade of cubs, and without arrays that's cub1, cub2, cub3 until I lose my mind. With an array it's just push() every time you click and one loop handles all of them. I clicked like 50 times just to see if it would break. It didn't. Mama Bear just looked stressed.

It wasn't smooth though. The first time I added cubs they all stacked on top of each other into one giant brown blob, because every single cub was chasing Mama at the same time. I had to make each cub follow the one in front of it instead, which is what actually makes it look like a parade. Then the back of the line was drawing over the front, so I flipped the loop to go backwards. Tiny fix, huge difference.

Bear Choir started with Do Re Mi and it sounded like a grade 3 recorder class. I switched to a pentatonic scale and now you can literally mash the keyboard and it sounds like a real song. The recording feature is my favourite thing I've made so far, because the song is just an array remembering which bear sang and when, and the choir reads it back. For a while I was convinced the keys were broken, then realized I'd clicked into VS Code and the page didn't even have focus. Click the stage first. Learned that the dumb way.

Berry Season is the one that feels alive. I don't really play it, I just plant bushes and watch bears fight over berries. Every bear checks every bush, and every bush has its own array of berries, so it's lists inside lists. Press B enough times and the forest gets wiped out in seconds, which is weirdly satisfying.

If I kept going with one, it'd be Berry Season. I'd add winter, so the bears have to eat enough before they hibernate or they don't wake up in the spring. Dark, but it makes the berries matter.

## Final Project Prototype: Before Winter
![Before Winter](final-project-prototype/beforewinterscreenshot.png)

Back in Berry Season I said if I kept going I'd add winter. So I did. You're a bear, it's autumn, and you've got until the snow to get fat enough to survive. No more three little games this time. It's one big forest, and everything I made this semester is hiding somewhere in it.

The camera scared me going in. I figured a world bigger than the screen meant some huge complicated system. Nope. It's translate() sliding the whole world the opposite way the bear walks, plus constrain() so you can't wander off the map. Walking right off the edge of the canvas and watching the forest just keep going was the moment it stopped feeling like a sketch and started feeling like a game.

I built it one piece at a time and committed after every step: the bear, the forest, berries, sound, rivals, bees, cubs, the cave. Every step taught me something small. The rival bears run on a state ("wander", "chase", "windup", "lunge"), which is just if/else on a word, but it makes them look like they're thinking. Anything that walks toward something uses the same trick: divide by the distance so the step is the same size in every direction, then multiply by the speed. And sin() is apparently the answer to everything. Salmon jumping, trees wobbling, bees buzzing, the old bear snoring. All sin().

It didn't all go smooth. The bear wouldn't move at first because p5 2 doesn't want keyIsDown(65) anymore, it wants keyIsDown("a"). Bear Choir's envelopes don't work with the new sound library either, so every note gets its own little timer that turns it back down. And removing things from an array means looping backwards, or you skip the next one. Cubs Parade already taught me backwards loops once. Apparently I needed it twice.

My favourite part is the bees. Swipe a hive, grab the honey, see "...BEES?!" pop up, and sprint for the river. Hits freeze the game for a split second and shake the screen, which is such a tiny trick but it makes every swipe feel heavy. I also hid my old prototypes everywhere. He breathes when you stand still. He refuses blue berries. One in thirty berries is golden. Leave the tab and come back and he'll tell you exactly how long you were gone, and he keeps count.

And that huge bear snoring in the cave? If you played Don't Wake Him, you've met him. Poke him enough times and you'll find out he still hates it. In the finished version, winter comes, and he's not moving out without a fight.

# Reflective Journal

## September 17, 2026

I'm still getting used to building a website with just Markdown and GitHub , no drag-and-drop, no visual editor, just plain text files and a folder structure that has to be exactly right or nothing shows up where it should. What surprised me most is how much of "web development" at this level is really just file management and syntax: a few characters like `#` or `![]()` completely change how a page looks once GitHub renders it.

The part I find genuinely cool is seeing a plain text file turn into a formatted, styled page the moment it's pushed , there's something satisfying about writing `# The Bear Cave` and watching it become a real heading on a live URL anyone can visit. The hardest part so far has been keeping track of *where* I am in the folder structure , VS Code, GitHub Desktop, and the actual live site all show slightly different views of the same project, and it's easy to lose track of whether I'm editing the right file in the right place.

I hope future visitors to this site get a sense of my process, not just finished work , the messiness of learning something new alongside the polish of what I eventually build. My aspiration for this course is to get comfortable enough with this workflow that it stops feeling like a chore and starts feeling like a sketchbook: a place I actually want to keep adding to.

Screenshot of the site so far:

![Screenshot of The Bear Cave homepage](./images/screenshot.png)


## September 24, 2026

### Prototyping: Instructions

![Bear Cave](prototypes/instructions/bear-cave/thebearcavescreenshot.png)

![Additive Light](prototypes/instructions/additive-light/additive-light.png)

![Upside Down Catch](prototypes/instructions/upside-down-catch/upside-down-catchsc.png)

This week I made three prototypes: Bear Cave (a bear peeking out of a cave at night), Additive Light (red, green and blue circles that mix like real light), and Upside Down Catch (a giant salmon diving out of the sky to eat my bear, who's now a bear-fish). I wanted them to feel connected, so the same bear shows up in two of them.

What surprised me most is how much you can fake. There's no moon function, so I made a crescent by covering a circle with another circle the same colour as the sky. The coolest moment was blendMode(ADD), when three coloured circles turned white in the middle. I didn't expect that at all.

Honestly, a lot of it was annoying. Finding coordinates is just guessing, saving, and guessing again. Pippin's comment in the cat example about the ears being "truly hellish" is so real. PI and TWO_PI for arcs didn't make sense until I just tried numbers, and I still don't fully get how bezier() control points pull the curve. I also forgot that draw order matters, so the bear's ears ended up on top of his head at first. On top of that, my template folder ended up nested one level too deep and OneDrive locked a folder so I couldn't rename it, which ate a lot of time for no reason.

My first idea for the weird one was a messed-up face, but it was too close to the cat example, so I changed it. I hope people see a little story instead of three random drawings. Upside Down Catch looks like a frame from a game, and I'd like to make the salmon actually fall when you click and have you steer the bear-fish out of the way.

## Prototyping Variables
![Breathing Bear](prototypes-variables/breathing-bear/screenshot.png)
![Night in the Cave](prototypes-variables/night-in-the-cave/screenshot.png)
![Something's Out There](prototypes-variables/somethings-out-there/screenshot.png)

Making these three prototypes was interesting because I didn’t know how different they would feel until I actually started building them. What surprised me most was how much a small change could shift the whole mood of a scene. In Breathing Bear, turning the bear’s mouth into a shocked face with teeth made him feel completely different. He became more expressive and almost a little creepy, even though it was a pretty simple change.

Night in the Cave was cool because the darkness made the cave feel completely different from the other prototypes. I liked messing around with the lighting and seeing how something so simple could make the cave feel more mysterious.

The most annoying part was honestly just getting things to work the way I wanted. There were a few times where I changed something and suddenly something else would stop working, or I’d get a blank screen and have no clue what I had broken. With Night in the Cave, I eventually realized I was missing some variables and had somehow pasted the draw() function three times. There were also little things that just didn’t look right at first, so I had to keep changing things and testing them until they actually felt good. It made me realize that a lot of prototyping is just trying something, seeing that it sucks, and changing it again.

Something’s Out There was probably the one I enjoyed the most. The first version felt pretty boring to me, but changing it so the flashlight pushes the eyes back made it way more interesting. I like that the player has to look around and react instead of just watching.

If I developed one further, I’d choose Something’s Out There. I’d add more things to discover and make the cave feel even more unpredictable. I’d want someone playing it to feel curious, but also a little uncomfortable, like something could be hiding just outside the flashlight.


   ## Prototyping Conditionals

![Don't Wake Him](prototypes-conditionals/dont-wake-him/screenshotdontwakehim.png)

Working on these three prototypes made me realize how one small change can completely change the way a game feels. I thought getting the basic mechanics working would be the hardest part, but honestly, getting them to behave the way I imagined was a whole different story.

Picky Bear was probably the most frustrating because of the little things that refused to work properly. The honey was there, I could see it, but actually reaching it was a different problem. The stuffed state also never triggered the way I expected it to. It was annoying because, in my head, the logic made perfect sense. It made me realize that just because I understand what should happen doesn't mean the computer does.

In Lucky Catch, changing the golden salmon to a 1-in-30 chance was interesting because it made finding one feel like an actual event instead of something that happens constantly. Rarity gives the player a reason to keep fishing, although I can see how making something too rare could get frustrating if the reward doesn't feel worth it.

Don't Wake Him was the one I became more interested in developing. At first, it felt like the idea was a little too simple, and I wanted the player to have more to do than just avoid waking the bear. Adding the peeking mechanic, sticks, and carrying honey gave the player more decisions to make. Suddenly, even a simple action could feel risky. I like the idea that the player has to think about every movement instead of just rushing toward an objective.

If I could keep developing one, I'd choose Don't Wake Him. I would turn it into a stealth game where the bear slowly learns your habits, forcing you to change your strategy every time you enter the cave. Maybe the bear isn't even the only thing you need to worry about. I think there's something funny and genuinely tense about being a tiny animal trying to steal honey from something that could wake up at any second. These prototypes showed me that the most interesting part of making a game isn't always adding more stuff; sometimes it's making a small mechanic matter.

## Prototyping Events
![Wake Up Bear Spam](prototypes-events/wake-up-bear-spam/wakeupbearspamscreenshot.png)
![Dear Bear](prototypes-events/dear-bear/dearbearscreenshot.png)
![Don't Leave Me](prototypes-events/dont-leave-me/Donttleavemescreenshot.png)

Events are the first time it felt like the bear was actually paying attention to me. Before this, my programs just ran and you watched. Now the bear reacts to what you do, and sometimes to what you don't do.

Wake Up Bear Spam is just pure button mashing. keyPressed() only fires once per press, so you can't cheat by holding a key down. You actually have to hammer it. The fun part was making him fall back asleep when you stop, because now it's a little fight between you and time. Also, my first time hitting Go Live I got a blank screen... again. Same problem as last time: a leftover template sitting in the wrong folder. Then Windows told me I needed administrator permission to delete a folder in my own project. Classic.

Dear Bear was my favourite to test because people type the weirdest stuff. He just looks for words like "honey" or "bees" inside your letter. Funny bug I noticed: he checks if the letter includes "bee", so typing "I've been busy" makes him panic about bees. I kind of left it in because it makes him feel jumpy and dramatic, which fits him.

Don't Leave Me surprised me the most. Switching tabs isn't even a p5 thing, it's a normal browser event, and once I used it the bear could notice when you leave and tell you exactly how many seconds you were gone. That made him feel weirdly alive and a little guilt-trippy. The assignment asked about programs "being demanding," and he is VERY demanding.

If I keep going with one, it's Don't Leave Me. I'd want him to remember how many times you've left him and get more dramatic every time.

## Prototyping Functions
![Salmon Run](Prototypes-functions/salmon-run/salmonrunscreenshot.png)
![Bear Says](prototypes-functions/bear-moods/bearmoodsscreenshot.png)
![The Great Bear](prototypes-functions/great-bear/thegreatbearscreenshot.png)

Here's the thing nobody tells you about functions: they don't let your program do anything new. They just stop you from writing the same thing fifty times. In Salmon Run, createSalmon() builds a fish and hands it back, and I used it twice: once at the start and again every time a fish got caught. Write the fish once, reuse it forever. That's the whole trick.

Of course, the first time I hit Go Live I got... a blank white screen. No error, nothing. I spent way too long staring at perfectly fine code before realizing Live Server was opening a leftover copy of the template sitting in the wrong folder. Then Windows refused to let me rename "Prototypes-functions" to lowercase because apparently a capital P is a lifelong commitment. If your screen is blank and your code looks right, check which page you're actually looking at.

Bear Says started as four buttons that changed the bear's face. It worked, but it was boring, so I turned it into a Simon Says game where the bear acts out moods and you repeat them back. Small problem: a memory game needs a list that keeps growing, and we haven't learned arrays yet. So I looked them up. I only used the basics, but it felt good to go "I need this" and then figure it out.

The Great Bear was the refactoring one, and it was kind of a mind game. I wrote the first three stars the long, copy-paste way and the file was already 266 lines. After turning it into makeStar(), drawStar() and checkStar(), it only dropped to 233, and I was like... that's it? Then I added the other ten stars and each one was a single line. That's when it clicked. The refactor doesn't pay off right away, it pays off the next time you want more.

The first version was also way too easy, so I made it meaner: trick stars (Alcor sits right next to Mizar like in the real sky, and I misclicked it constantly), a drifting sky, a sunrise timer, and a hint that vanishes after 4 seconds. If I keep going, the Little Bear is next.

## Prototyping Arrays
![Cubs Parade](prototypes-arrays/cubs-parade/cubsparadescreenshot.png)
![Bear Choir](prototypes-arrays/bear-choir/bearchoirscreenshot.png)
![Berry Season](prototypes-arrays/berry-season/berryseasonscreenshot.png)

I kind of cheated with arrays last week in Bear Says, so going into this one I already knew they were coming for me. What I didn't know was how much easier they make everything. I wanted a whole parade of cubs, and without arrays that's cub1, cub2, cub3 until I lose my mind. With an array it's just push() every time you click and one loop handles all of them. I clicked like 50 times just to see if it would break. It didn't. Mama Bear just looked stressed.

It wasn't smooth though. The first time I added cubs they all stacked on top of each other into one giant brown blob, because every single cub was chasing Mama at the same time. I had to make each cub follow the one in front of it instead, which is what actually makes it look like a parade. Then the back of the line was drawing over the front, so I flipped the loop to go backwards. Tiny fix, huge difference.

Bear Choir started with Do Re Mi and it sounded like a grade 3 recorder class. I switched to a pentatonic scale and now you can literally mash the keyboard and it sounds like a real song. The recording feature is my favourite thing I've made so far, because the song is just an array remembering which bear sang and when, and the choir reads it back. For a while I was convinced the keys were broken, then realized I'd clicked into VS Code and the page didn't even have focus. Click the stage first. Learned that the dumb way.

Berry Season is the one that feels alive. I don't really play it, I just plant bushes and watch bears fight over berries. Every bear checks every bush, and every bush has its own array of berries, so it's lists inside lists. Press B enough times and the forest gets wiped out in seconds, which is weirdly satisfying.

If I kept going with one, it'd be Berry Season. I'd add winter, so the bears have to eat enough before they hibernate or they don't wake up in the spring. Dark, but it makes the berries matter.

## Final Project Prototype: Before Winter
![Before Winter](final-project-prototype/beforewinterscreenshot.png)

Back in Berry Season I said if I kept going I'd add winter. So I did. You're a bear, it's autumn, and you've got until the snow to get fat enough to survive. No more three little games this time. It's one big forest, and everything I made this semester is hiding somewhere in it.

The camera scared me going in. I figured a world bigger than the screen meant some huge complicated system. Nope. It's translate() sliding the whole world the opposite way the bear walks, plus constrain() so you can't wander off the map. Walking right off the edge of the canvas and watching the forest just keep going was the moment it stopped feeling like a sketch and started feeling like a game.

I built it one piece at a time and committed after every step: the bear, the forest, berries, sound, rivals, bees, cubs, the cave. Every step taught me something small. The rival bears run on a state ("wander", "chase", "windup", "lunge"), which is just if/else on a word, but it makes them look like they're thinking. Anything that walks toward something uses the same trick: divide by the distance so the step is the same size in every direction, then multiply by the speed. And sin() is apparently the answer to everything. Salmon jumping, trees wobbling, bees buzzing, the old bear snoring. All sin().

It didn't all go smooth. The bear wouldn't move at first because p5 2 doesn't want keyIsDown(65) anymore, it wants keyIsDown("a"). Bear Choir's envelopes don't work with the new sound library either, so every note gets its own little timer that turns it back down. And removing things from an array means looping backwards, or you skip the next one. Cubs Parade already taught me backwards loops once. Apparently I needed it twice.

My favourite part is the bees. Swipe a hive, grab the honey, see "...BEES?!" pop up, and sprint for the river. Hits freeze the game for a split second and shake the screen, which is such a tiny trick but it makes every swipe feel heavy. I also hid my old prototypes everywhere. He breathes when you stand still. He refuses blue berries. One in thirty berries is golden. Leave the tab and come back and he'll tell you exactly how long you were gone, and he keeps count.

And that huge bear snoring in the cave? If you played Don't Wake Him, you've met him. Poke him enough times and you'll find out he still hates it. In the finished version, winter comes, and he's not moving out without a fight.

## Final Project: Before Winter
![Before Winter](final-project/final-project-screenshot.png)

The prototype had a forest full of stuff to do but no reason to do any of it. So the first thing I added was a checklist: eat berries, find your cubs, beat the rivals. Then I tied it to the seasons. Every task you finish, the forest gets more brown, and when you finish all three, it snows. The ground colour is literally an array, and the number of tasks you've done picks which one. The season is the progress bar.

The Old Bear fight was the part I was most scared of, because a boss that just hits you until you die isn't fun. So I gave him rules. He always shows you where he's about to charge with a red line on the ground, and he's always tired afterwards. You don't win by mashing space, you win by watching him. At half health he gets angry, and that whole second phase is one variable: speedUp is 1, or 1.5 when he's mad, and every speed and timer in the fight gets multiplied by it. Testing changed things too. He kept charging off the top of the screen where you couldn't see him, so now he walks out of the cave into the open snow before the fight starts. His health bar was sitting on top of mine, so during the fight his takes over the top of the screen.

Then the choice. When he's down to his last few hits, everything stops and it just says "He can't get up." You've been mashing space the whole fight, so I made it wait two seconds before it listens. Otherwise everyone would finish him by accident without ever knowing there was another option. If you swipe, you get the cave, and you spend the winter in it alone. If you sit down, every bear I made this semester walks into the cave one at a time with its name on a card, your cubs come in as a parade, and the Big Dipper lights up outside for The Great Bear. The list of bears comes from a JSON file, the same loadJSON() from the data challenge. Then the Old Bear gets the last word: fat gets you through the winter, friends get you to spring.

Looking back, my first prototype was a bear peeking out of a cave, made of circles I was guessing coordinates for. This one is a whole forest, and almost every piece of it is something I made earlier in the semester and didn't know I'd need again. Berry Season's bushes, Cubs Parade's line, Bear Choir's notes, Don't Wake Him's bear. I used to think of each prototype as its own little thing. Now they feel more like a sketchbook I kept coming back to. Programming started as getting shapes on a screen, and it ended up being how I tell a story about a bear and his friends.
# Emberchain — a player's field guide

Emberchain looks gentle: a word on an anvil, a warm forge, eight
links to win. It is not gentle. The forge cools every second, the
word list is smaller than your vocabulary, and every mistake costs
you heat, your streak, and the multiplier you were building. This
guide is how to play it well: the opening, the heat economy, when
a hint is worth its price, how to hunt ember letters, how to keep
a streak alive, and how not to walk into a dead end. The last
section explains why the game is built the way it is.

## What a run looks like

You are dealt a start word and three ember letters. The forge
starts at 62 heat and cools at 1.05 heat per second. Each turn
you type a word and press ENTER. The word must differ from the
word on the anvil by exactly one letter — swap one letter, add
one, or take one away — it must be a word the forge knows (its
list holds 1778 common English words of three to seven letters),
and it must not already be in your chain. A forged word is one
link; eight links win the run. At zero heat the forge is cold and
the run ends where it stands.

Three things happen when a word is forged:

- Heat comes back: 7 heat plus the value of the letter you
  changed. A plain swap of a common letter returns 8; swapping in
  a Q or Z returns 17.
- Score lands: the letter values of the whole word, times your
  streak multiplier, doubled if the word newly uses an ember
  letter.
- The streak grows by one, raising the multiplier on the next
  link by 10% (it caps at +100%, though eight links only ever
  reach +70%).

A refused word does the opposite: minus 4 heat, streak back to
zero, and a message telling you exactly why — wrong length, not
one letter away, already in the chain, or not a word the forge
knows. Read those messages. They are the game's only teacher.

## The numbers that matter

- Heat: 62 at the start, 100 at most, cooling 1.05 per second.
  Idling from a full forge, you have about 95 seconds. Idling
  from the starting 62, about 59.
- A forged word buys back roughly 8 to 16 seconds of cooling.
  Forge a word every ten seconds or so and the forge holds;
  forge faster and you bank heat toward the cap.
- Letter values: Q and Z are worth 10, J and X 8, K 5, F H V W Y
  4, B C M P 3, D and G 2, everything else 1.
- The streak multiplier on link number n of an unbroken run is
  1 + 0.1 × (n − 1): link one pays ×1.0, link four ×1.3, link
  eight ×1.7.
- An ember letter doubles the word only when that letter is new
  to the word — if the word on the anvil already contains it,
  keeping it pays nothing extra.
- A hint costs 8 heat, about seven and a half seconds of forge
  time. A refused word costs 4 heat and your whole streak.

Keep those six facts in your head and most decisions make
themselves.

## The opening: links one and two

The first link pays the lowest multiplier there is, so do not
spend anything precious on it. The opening has three jobs:

1. Start the streak. Any safe, common word one letter away does
   this. Speed matters more than value: every second spent
   admiring the start word is heat you never get back.
2. Bank heat. Two quick plain swaps return about 16 heat, which
   lifts you from 62 toward the high seventies and buys thinking
   room for the middle of the chain.
3. Stay in a crowded neighbourhood. The start words are dealt
   from a pool chosen for deep one-letter neighbourhoods, so the
   opening is generous — do not waste that generosity by jumping
   to an exotic word with two neighbours. Move to a word that
   itself has many exits.

What to avoid early: introducing an ember letter on link one
(the double applies to the smallest multiplier of the run), and
swapping in a rare letter just because you can (a Q on link one
returns the same 17 heat it would on link six, but scores at
×1.0 instead of ×1.5). Rare letters and ember letters are
ammunition. The opening is for warming up, not for spending.

A good opening feels boring: two fast, obvious, common words.
That boredom is worth about 20 heat and a ×1.2 multiplier by the
time the real decisions start.

## Heat management: the forge is a budget

Heat is not a timer you watch; it is a budget you spend. Every
second of thinking costs 1.05 heat. Every forged word refunds
7 plus the changed letter's value. So the real question on every
turn is: is this word worth the seconds it took to find?

Practical rules:

- Think while typing, not before. The clock runs while you
  stare. Have the next word half-formed before the current one
  lands.
- Prefer the word you already see over the better word you
  might find in fifteen seconds. Fifteen seconds of searching
  costs about 16 heat — more than most words refund. A plain
  word now beats a brilliant word after the forge cools.
- When heat is high (above 70), you can afford one slow,
  valuable move: hunt the rare-letter swap or the ember word.
  When heat is low (below 30), take the first legal word you
  see and think later.
- The cap is 100. Forging at 98 heat wastes most of the refund.
  If you are near the cap, that is the moment to spend a few
  seconds on a high-value word — the heat you would waste is
  free thinking time.
- Never let a refusal happen at low heat. A refusal costs 4
  heat on top of the seconds you already burned, and at 15 heat
  that can be the run. If you are unsure a word is in the list,
  do not type it when the bar is red.

The deepest heat trick is the changed letter itself. The refund
is 7 plus the value of the letter that changed — the new letter
when you swap or add, the removed letter when you take one away.
Swapping in a K, F, H, V, W, or Y refunds 11 or 12; a J or X
refunds 15; a Q or Z refunds 17, more than double a plain swap.
When the forge is cooling and you need time, one rare-letter
swap buys you two plain moves' worth of heat. That is the
emergency bellows, and it is free.

## Scoring: where the points actually come from

A forged word scores its letter-value sum, times the streak
multiplier, times two if it newly uses an ember letter. Three
levers, and they multiply each other, which means the order you
play your good words in matters as much as the words themselves.

Consider two runs forging the same eight words. If the best word
(a 20-point ember word) lands on link two at ×1.1 it pays 44; on
link seven at ×1.6 it pays 64. Same words, twenty points apart —
purely from sequencing. Sort your chain so value rises.

The streak is the quiet lever. An unbroken run pays ×1.0, ×1.1,
×1.2 … up to ×1.7 on the eighth link. One refusal anywhere
resets it to zero, and every later link pays the small
multiplier again. A refusal on link six does not just cost 4
heat; it taxes links six, seven, and eight. That is why streak
discipline (below) is worth more than any single clever word.

Word length is the third lever, and the easiest to overlook.
Score is the sum of the whole word's letters, so a five-letter
word of plain letters (5 points) beats a three-letter word with
a K in it (7 points) only sometimes — but a five-letter word
with one mid-value letter (say 8 points) beats both. Growing
the word — adding a letter instead of swapping — is a legal
move, and drifting from three letters toward five or six across
the chain raises every later link's base score. The trade-off
is neighbourhood size: longer words usually have fewer exits.
Grow when the neighbourhood allows it; shrink back when it does
not. Taking a letter away is also a move, and dropping a
10-point letter refunds its value in heat, which can save a
cooling forge.

## Streak discipline

The streak breaks on any refusal: wrong length, not one letter
away, a word already in the chain, or a word the forge does not
know. Four failure modes, four habits:

- Length: the forge takes three to seven letters. Two-letter
  and eight-letter attempts are refused before anything else is
  checked. Count before you press ENTER when a word feels long.
- One letter away: the most common refusal. Two changes that
  feel like one ("warm" to "worm" changes a vowel and keeps the
  rest — that is one change and legal; "warm" to "word" is two
  and refused). When in doubt, compare the words letter by
  letter, out loud if you have to.
- Already in the chain: the chain is printed under the anvil.
  Glance at it before reusing a comfortable word — the
  comfortable word is usually the one you forged two links ago.
- Not a word the forge knows: the list is 1778 common words.
  Your vocabulary is bigger. Scrabble words, plurals the list
  does not carry, and clever obscurities will be refused. Play
  everyday words: the kind a child reads aloud. If a word
  feels like a trivia answer, it is probably not in the forge.

The deeper discipline is tempo. Most refusals happen when a
player panics at low heat and types the first thing that comes
to mind. The cure is the heat budget from the earlier section:
bank heat early with fast safe words so that you never have to
guess in the red. A streak is not protected by caution at the
moment of typing; it is protected by the heat you banked three
links earlier.

## Ember-letter hunting

Three ember letters are dealt each day, drawn from the letters
worth chasing (consonants and mid/high-value letters, never a
vowel-only set). They are printed on the title screen and above
the anvil. A word that newly uses an ember letter — the letter
appears in your word but was not in the word on the anvil —
scores double.

Hunting rules:

- Newly is the whole game. If the anvil word already contains
  the ember letter, keeping it pays nothing. You must introduce
  the letter. That also means an ember letter can only pay out
  once per introduction: forge it in, and the next word keeps it
  for free but scores plain. To cash the same ember twice you
  would have to remove it and bring it back — possible, rarely
  worth the detour.
- Introduce embers late. The double multiplies with the streak
  multiplier, so an ember word on link seven at ×1.6 pays 3.2
  times its letter sum. The same word on link one pays 2 times.
  Plan the route so the ember introduction lands on links five
  through eight.
- Introduce embers into rich words. Doubling a 6-point word
  gains 6; doubling a 14-point word gains 14. If you can choose
  between introducing the ember now into a plain word or one
  link later into a word that also carries a K or an F, wait
  the link — provided the heat budget allows it.
- Watch all three embers, not one. A word can only be one
  letter from the anvil word, so at most one new letter arrives
  per link; but across eight links there is room to introduce
  two or three different embers. The title screen shows the
  day's three before you start: sketch a route that touches at
  least two of them.
- Do not chase an ember into a dead end. A doubled word that
  strands the chain loses more than it gains. The ember is a
  bonus on a good move, never a reason to make a bad one.

## When to spend a hint

Pressing TAB asks the bellows for a hint: it names a legal next
word — always one the forge will accept, because the bellows
search the same list — and charges 8 heat. The word it names is
chosen at random from the legal moves that keep the chain
finishable (when one exists), so a hint guarantees survival,
not quality.

Spend a hint when:

- You have stared for ten seconds or more without seeing a
  move. Ten seconds already cost about 10 heat; the hint's 8
  more is cheaper than another ten seconds of staring.
- Heat is above 35 and the chain is mid-run. You can afford
  the 8, and the hinted word refunds at least 8 back when you
  forge it, so the true cost is close to zero if you play it
  immediately.
- You suspect a dead end. If no legal move exists, the bellows
  say so — and that answer is free: the heat charge only lands
  when a hint is actually given. Probing with TAB on a word you
  fear is stranded costs nothing if you are right, and 8 heat
  if you are wrong. (Knowing you are stranded does not save
  the run, but it tells you to press ESC and re-deal at once
  instead of wasting the remaining heat on guesses.)

Do not spend a hint when:

- Heat is under 20 and you can see any legal word at all. The
  8-heat charge plus the seconds to read the hint can end the
  run before you type it.
- You are hunting score. The bellows name a random legal word
  that keeps the chain finishable, often a plain one. A hint
  keeps the chain alive; it does not find the ember word or
  the rare-letter swap. Use hints to
  survive, never to optimise.
- The streak is long and the word you are unsure about is a
  guess. A hint preserves the streak (asking is not a refusal);
  a wrong guess breaks it. When the choice is hint-or-guess on
  link six, the hint is almost always the better buy.

One more consideration: a hint does not type the word for you.
You still type it and press ENTER, and the forge still cools
while you do. Read the hint, type it, forge it — do not sit
admiring it.

## Dead ends: the quiet way runs die

A dead end is a word with no legal next word: every one-letter
neighbour is either not in the forge's list or already in your
chain. The forge does not warn you. You find out when the
bellows answer "no move" or when your own search comes up empty
and the heat runs out. Most cold forges are not slow players;
they are players who walked into a cul-de-sac at link five.

How to stay out:

- Think one move ahead, every move. Before forging a word, ask
  what follows it. If you cannot name at least two plausible
  next words, the move is a gamble — take it only when heat
  forces your hand.
- Prefer crowded words. Words built from common patterns —
  the -ing, -and, -one, -ear, -old families and their kin —
  tend to have many neighbours. Words with unusual endings,
  double rare letters, or awkward consonant clusters tend to
  have few. The word list is small; its crowded corners are
  the everyday words.
- Do not burn bridges. A word already in the chain cannot be
  forged again, so the chain consumes its own exits. If a word
  is the only bridge between two neighbourhoods, crossing it
  early can strand you later. When two moves look equal, take
  the one that leaves the bridge standing.
- Mind the used set late. By link six, six words are spent,
  including some you might want again. The chain printed under
  the anvil is your map of what is gone; read it before
  planning the last two links.
- Short words are usually safer than long ones. Three- and
  four-letter words sit in the densest part of the list. A run
  that stays at four letters rarely strands; a run that climbs
  to six or seven for score should do so late, when fewer
  links remain to survive.

If you do land on a dead end, the run is over — there is no
undo. The bellows will confirm it for free. Press ESC: the
round is abandoned, the same daily forge is dealt again, and
now you know where its cul-de-sac is. (ESC works any time in
a round, not only at a dead end — but it forfeits the chain
and the score, so spend it only when the run is truly spent.)

## Route planning: the whole chain at a glance

Good Emberchain play is route planning under a clock. The
shape of a strong run:

1. Links one and two: fast, plain, crowded words. Bank heat,
   start the streak, spend nothing rare.
2. Links three and four: grow the word if the neighbourhood
   allows (four letters toward five), and position a letter
   slot where an ember or a rare letter can enter next.
3. Links five and six: introduce the first ember into the
   richest word you can reach; if a rare-letter swap is
   available, this is where its heat refund and score both
   matter.
4. Links seven and eight: cash the multiplier. The second
   ember if the route allows, the longest word you can safely
   forge, and no gambles — a refusal here taxes the two most
   valuable links of the run.

That shape is a default, not a script. The dealt start word and
the day's embers will bend it. The discipline is in the
ordering principle: value rises, risk falls, and the last two
links are played like a landing, not a leap.

## The daily forge

The start word and the three ember letters are dealt from a
seeded stream, and the seed is the UTC date written as a code —
EC-20261206, for example. Every player on Earth who opens the
game that day gets the same start word and the same embers.
Consequences worth knowing:

- Scores are comparable. Two players' runs on the same code
  faced the same forge; the difference is play, not luck of
  the deal.
- The forge can be learned. Pressing R after a run deals the
  same start word and embers again (the code only changes at
  UTC midnight). A second attempt on the same day is a
  rehearsed run: you know the neighbourhood, the dead ends,
  and where the embers fit. Treat the first run of the day as
  reconnaissance if you care about the score.
- The code is shareable. "EC-20261206, 214 points, chain:
  love dove dome dame dam ham hat heat heart" is a complete
  account of a run — anyone can replay the same forge and try
  to beat the chain.
- Start words are dealt from a curated pool of words with deep
  neighbourhoods, so every daily forge admits at least one
  eight-link chain. If you cannot find it, the chain exists;
  the bellows and a second attempt will find it with you.

## Practice drills

- The sixty-second drill: forge eight links with no refusals,
  ignoring score. This trains tempo — the heat budget only
  punishes hesitation, and hesitation is trainable.
- The plain-words drill: win a run using only words whose
  letters are all worth 1 or 2. This trains neighbourhood
  sense, because plain words live in the crowded corners.
- The ember drill: win a run introducing at least two ember
  letters, both on links five or later. This trains route
  planning — you must hold the embers back while the
  multiplier grows.
- The no-hint drill: win without pressing TAB. Then win again
  allowing exactly one hint, and notice where you spent it.
  The gap between those runs is your hint judgement.
- The rehearsal drill: play the daily forge twice. First run,
  explore freely. Second run, play the route you found. The
  score difference is what reconnaissance is worth.

## Why the game is built this way

Emberchain's twist is the one-letter chain itself. Most word
games test whether you can find words (in a grid, in a rack, in
a guess). Emberchain tests whether you can *move between*
words — whether your vocabulary is connected. Every turn is a
small proof that two words are neighbours, and the chain you
build is a path through the language. That is a different skill
from finding or guessing, and it is the skill the whole design
serves.

The forge heat exists to make that skill happen under pressure
without a hard timer. A countdown clock would end runs at an
arbitrary second; heat ends runs when the player stops
producing words, and production is the skill being tested.
Because forged words refund heat, the clock is really a
*fluency meter*: play fluently and it never runs out; hesitate
and it drains. The refund scaling with the changed letter's
value ties the clock to the scoring — the brave, rare-letter
play that scores most also buys the most time, so risk and
reward point the same way instead of fighting.

Ember letters exist to make each day's forge different without
changing the rules. Three letters, dealt from the day's seed,
quietly rewrite the route: today the chain wants a K early,
tomorrow it wants to save a slot for a Z. They also give the
player something to plan *toward* — a run with no target is
just survival; a run with embers has a shape.

The streak multiplier rewards the thing the heat cannot see:
accuracy. Heat punishes slowness; the streak punishes error.
Together they describe the two halves of fluency — fast and
right — and a player who is only one of those will feel the
missing half in every run.

Eight links is a deliberate length: long enough for a route to
have a beginning, a middle, and a landing; short enough that a
run fits in a coffee break and a cold forge never wastes more
than a couple of minutes. The word list is deliberately small
and common — 1778 everyday words — so that refusals teach the
player the forge's vocabulary instead of ambushing them with
obscurities, and so that the hint bellows, which search the
same list, can never name a word the forge would refuse. The
curated start pool guarantees every dealt forge is winnable;
the daily seed guarantees every player that day faces the same
one. Fairness first, then pressure, then score.

## Quick reference

- Eight links to win. One letter per link: swap, add, remove.
- Heat 62 → 100 max, cooling 1.05/second. Forged word refunds
  7 + changed letter's value.
- Refusal: −4 heat, streak reset. Hint: −8 heat, always legal,
  random quality. Dead-end probe with TAB: free. ESC restarts
  the round (same daily forge re-dealt).
- Score = letter sum × streak multiplier × 2 if an ember
  letter is newly introduced.
- Multiplier: ×1.0 on link one, +0.1 per unbroken link, ×1.7
  on link eight.
- Letter values: Q Z = 10, J X = 8, K = 5, F H V W Y = 4,
  B C M P = 3, D G = 2, rest = 1.
- Early: fast plain words, bank heat. Late: embers and rare
  letters into rich words. Always: think one move ahead.
- The forge you share is the forge you played: EC-YYYYMMDD.

Forge well. The chain is the trophy; the score is just how
brightly it glows.

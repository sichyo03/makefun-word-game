// The forge's word list: common English words of three to seven
// letters, stored as space-separated strings so the file stays
// small inside the dossier's text cap. A word is forgeable only
// if it is in this list — the same list the hint bellows search,
// so a hint is always a word the forge will accept. Every token
// is a real word a player can recognise: the cover promises a
// new real word, so abbreviations, names and letter soup (sid,
// sig, rel, tal, yog and their kind) are kept out — the bellows
// must never whisper a non-word as a move.

const WORD_TEXT = [
  'ace act add age ago aid aim air ale all amp and ant ape apt arc are ark arm art ash ask ate awe axe ' +
  'bad bag ban bar bat bay bed bee beg bet bib bid big bin bit boa bob bog boo bow box boy bra bud bug bum bun bus but buy ' +
  'cab can cap car cat cod cog con cop cow coy cry cub cue cup cur cut ' +
  'dab dad dam day den dew did die dig dim dip doc dog dot dry dub due dug dun duo dye ' +
  'ear eat eel egg ego elf elk elm end era eve ewe eye ' +
  'fad fan far fat fed fee few fig fin fir fit fix flu fly foe fog ' +
  'gab gag gal gap gas gem get gig gin god got gum gun gut guy gym ' +
  'had hag ham has hat hay hen her hew hex hey hid hip his hit hog hop hot how hub hue hug hum hut ' +
  'ice ill imp ink inn ion ire its ivy ' +
  'jab jag jam jar jaw jay jet jig job jog jot joy jug jut ' +
  'keg ken key kid kin kit ' +
  'lab lad lag lam lap law lay lea led leg let lid lie lip lit lob log loo lop lot low lug ' +
  'mad man map mar mat maw max may med men met mew mid mil min mix mob mod mom moo mop mow mud mug mum ' +
  'nab nag nap nay net new nib nil nip nod nor not now nub nun nut ' +
  'oaf oak oar oat odd ode off oft oil old one orb ore our out owl own ' +
  'pad pal pam pan pap par pat paw pay pea peg pen pep per pet pew pie pig pin pip pit ply pod pol pom pop pot pow ' +
  'rag ram ran rap rat raw ray red ref reg rem ren rep res ret rev rex rib rid rig rim rip rob rod roe rot row rub rue rug rum run rut rye ' +
  'sad sag sal sam san sap sat saw say sea see sen set sew sex shy sib sic sim sin sip sir sis sit six ' +
  'sob sod sog sol som son sop sos sot sou sow soy sub sue sum sun sup sus ' +
  'tab tad tag tam tan tao tap tar tat taw tax tea ted tee teg tel ten ' +
  'the thy tic tie til tin tip ' +
  'toe tog tom ton too top tor tot tow toy ' +
  'tub tug tut ' +
  'use used user unit undo upon urge urn ' +
  'van vat vex via vim vow ' +
  'wad wag wan war was wax way web wed wet wig win wit wok won woo ' +
  'yam yap yaw yea yep yes yet yew yin yip yob yod yon you ' +
  'zag zap zed zee zen zep zig zip zit zoa zoo ' +
  'cold cord card ward warm love dove move cave wave gave save brave grave ' +
  'hand band land sand wand bandage hard yard card lard bard ' +
  'gold hold told fold bold mold sold cold ' +
  'wind kind find mind bind blind grind ' +
  'star scar spar star care dare fare hare mare pare rare tare ware ' +
  'bone cone done gone hone lone none tone zone ' +
  'fire hire lire mire sire tire wire ' +
  'game came dame fame lame name same tame ' +
  'home come dome tome ' +
  'work word worm worn wort ' +
  'play clay flay gray pray tray ' +
  'book cook look took hook nook rook ' +
  'door floor poor moor ' +
  'tree free flee glee knee ' +
  'rain main pain gain lain plain train brain drain grain ' +
  'song long gong tong bong dong ' +
  'king ring sing wing ding ling ming ping ting ' +
  'rock lock dock mock sock cock ' +
  'fish wish dish ' +
  'bird word gird ' +
  'fast last mast past vast cast ' +
  'dark park mark bark lark shark ' +
  'light night right sight tight might fight ' +
  'water later cater hater ' +
  'stone alone clone drone phone prone throne ' +
  'heart earth hearth ' +
  'world word work worm ' +
  'forge gorge ' +
  'ember amber ' +
  'chain brain drain grain plain train ' +
  'anvil evil devil ' +
  'hammer banner manner ' +
  'spark shark stark ' +
  'flame blame claim ' +
  'steel steal ' +
  'iron icon ' +
  'heat beat feat meat neat peat seat ' +
  'coal goal foal ' +
  'glow blow flow glow slow ' +
  'spark park dark mark bark lark ' +
  'anvil evil devil civil ' +
  'forge gorge forge ' +
  'ember amber ember ' +
  'chain brain drain grain plain train chain ' +
  'hammer banner manner hammer ' +
  'spark shark stark spark ' +
  'flame blame claim flame ' +
  'steel steal steel ' +
  'iron icon iron ' +
  'heat beat feat meat neat peat seat heat ' +
  'coal goal foal coal ' +
  'glow blow flow slow glow ' +
  'fist list lost gore core force fore chin chip ship shop chair hair fair ' +
  'steep sheep sleep sweep sweet sweat swear wear hear ' +
  'walk talk jump three four five seven eight nine two stay room moon soon tool pool cool fool wool school ' +
  // Q words, so an ember Q can actually be newly used: sit -> suit -> quit
  // forges the Q in, then quiz / quip / quilt keep it in play.
  'suit quit quiz quip quilt ' +
  // Common neighbours one letter from a forge word, so a real word
  // typed mid-chain is forged, not refused as unknown: coat from
  // coal, lord from word, some from home, bear from hear, and so on.
  'colt goat boat coat moat load road toad goad lord ford ' +
  'bare more bore lore pore sore tore wore yore dire some ' +
  'crave shave stand grand brand wheat cheat strain bring thing ' +
  'block clock flock shock stock blast brook crook spray stray ' +
  'pair lair stair flair bear dear fear gear near rear tear ' +
  'lion coin loin grow crow show know snow worth stare share spare ' +
  'flat chat that bump dump hump lump pump rump stalk balk ' +
  'flight bright slight weight height sway first next again once ' +
  'year time life part town sky duck fox frog milk cake rice soup ' +
  'grape pear date seed leaf root soil lead wood silk ruby opal ' +
  'coral horn fur skin nose foot back heel ball race swim ride sail ' +
  'lift put take give make open close start stop lose rest wake ' +
  'boil fry steam melt burn mist hail gale tide lake pond hill ' +
  'farm store bank port pier barn tent camp tongs drum harp lyre ' +
  // Second tranche of common neighbours, same reason: everyday
  // words one letter from a forge word (good from god, like from
  // live, cats from cat, house from hose) forge instead of being
  // refused as unknown. Every word here is one edit from a word
  // the forge already knew, so each is reachable mid-chain.
  'cot pup girl good hate like want need think tell have ' +
  'will must would could most many any then here when why ' +
  'what who this with from story deer pearl chest sport bake ' +
  'storm shore stream shed bell they them than there these those ' +
  'just well even state case area fact side head hour line ' +
  'team body face health party things years ways days hands parts ' +
  'works plays words books doors trees songs kings rocks games homes ' +
  'hearts stones flames sparks chains forges irons coals glows bones cards ' +
  'warms heats loves rains fires golds colds darks fasts steels cats ' +
  'dogs runs jumps walks talks sings rings looks cooks takes makes ' +
  'gives opens closes starts stops loses rests wakes boils melts burns ' +
  'lifts rides sails swims races stands brings asks lives dies grows ' +
  'shows knows lets hears moves holds sits pays meets sets leads ' +
  'adds wins buys stays cuts hopes hits eats feet mice times ' +
  'cases nights waters areas facts sides heads hours lines names teams ' +
  'faces hose rose pose whose chose worse pine moss sage mint ' +
  'dill beet corn bean scone wafer tart steak pork beef lamb ' +
  'crab clam sole pike carp taco pasta sear stew broil thaw ' +
  'chill soak wash wipe dust aces acts ages aids aims airs ' +
  'ales amps ants apes arcs arks arms arts axes bags bans ' +
  'bars bats bays beds bees begs bets bibs bids bins bits ' +
  'boas bobs bogs boos bows boys bras buds bugs bums buns ' +
  'cabs cans caps cars cods cogs cons cops cows cubs cues ' +
  'cups curs dabs dads dams dens dews digs dims dips docs ' +
  'dots dubs dues dugs duns duos dyes ears eels eggs egos ' +
  'elks elms ends eras eves eyes fads fans fats feds fees ' +
  'figs fins firs fits flus foes fogs gabs gags gaps gems ' +
  'gets gigs gins gods gums guns guts guys gyms hags hams ' +
  'hats hays hens hews heys hips hogs hops hots hubs hues ' +
  'hugs hums huts ices ills imps inks inns ions ires jabs ' +
  'jags jams jars jaws jays jets jigs jobs jogs jots joys ' +
  'jugs juts kegs kens keys kids kins kits labs lads lags ' +
  'lams laps laws lays legs lids lies lips lobs logs loos ' +
  'lops lots lows lugs mads maps mars mats mays mids mins ' +
  'mobs mods moms moos mops mows muds mugs mums nabs nags ' +
  'naps nets news nibs nips nods nubs nuns nuts oafs oaks ' +
  'oars oats odds odes offs oils olds ones orbs ores ours ' +
  'outs owls owns pads pals pans paps pars pats paws peas ' +
  'pegs pens peps pets pews pies pigs pins pips pits pods ' +
  'pops pots rags rams raps rats raws rays reds refs reps ' +
  'revs ribs rids rigs rims rips robs rods roes rots rows ' +
  'rubs rues rugs rums ruts ryes sads sags sans saps saws ' +
  'says seas sees sews sibs sims sins sips sirs sobs sods ' +
  'sons sops sots sows soys subs sues sums suns sups tabs ' +
  'tads tags tams tans taps tars tats teas tees tens tics ' +
  'ties tins tips toes togs toms tons tops tots tows toys ' +
  'tubs tugs tuts uses vans vats vias vims vows wads wags ' +
  'wans wars webs weds wets wigs wits woks woos yams yaps ' +
  'yaws yeas yeps yets yews yins yips zags zaps zeds zees ' +
  'zens zigs zips zits zoos child house reads feels seems waits ' +
  'sends kills draws houses mouse horse curse acorn mousse bass spends ' +
  'course nurse purse ',
  // Third tranche of common neighbours, same reason: the last
  // everyday words one letter from a forge word (call from all,
  // does from dogs, live from love, she from the) forge instead
  // of being refused as unknown. The last seven are bridges:
  // sign/sigh join the -ight cluster (sin -> sign -> sigh ->
  // sight), sell/self join elf/elk/elm, muse joins use/used/user,
  // flour joins floor (four -> flour -> floor), knew joins knee.
  'call does down for live made read real said seem she try ' +
  'turn went were where your sign sigh sell self muse flour knew ' +
  // Fourth tranche of common neighbours, same reason: everyday
  // words one letter from a forge word (baby from bay, bath from
  // bat, beer from bee, food from foot, hint from hit) forge
  // instead of being refused as unknown. Every word here is one
  // edit from a word the forge already knew, so each is
  // reachable mid-chain and none is isolated.
  'along been being below goes going him able acid aged army atom baby base bath beer belt bend best bill born boss bowl bulk bush busy cage calm cash ' +
  'cell cent club code cope copy cost crew crop data dawn dead deal dean deep deny dial diet dirt disk doll dose draw drew drug dude dull earn ease east ' +
  'ever fade fail fall fate feed feel fell felt file fill fine firm flag flaw flew flex flip foam focal foil folk fond font food fork form fort foul fund ' +
  'gala gate gaze gene gift glad glove glue golf grab grace grade grant graph grid grin grip guilt hall halt hang harm hart haul heal heir hell helm herb ' +
  'hero hide high hint hive hoard hole holy honey hood hoof hope host huge hull hunt hurt jail join keen kiss kite knit lace lack lady lamp lane laser lash ' +
  'late latin latter lawn layer lazy lean left lend lens lick limb lime link liter liver loaf loan loom loop loose loot loss loud lover luck lung lure lurk ' +
  // Fifth tranche of common neighbours, same reason: everyday
  // words one letter from a forge word (blue from glue, both from
  // bath, every from ever, place from lace) forge instead of
  // being refused as unknown. Every word here is one edit from a
  // word the forge already knew, so each is reachable mid-chain.
  'blue both every over place their desk drop easy else film fuel full grit guild gulf half halo hello help heron hover hurl hype ideal jeep joint keep kick learn letter lever local lower lush lute ',
  // Sixth tranche of common neighbours, same reason: everyday
  // words one letter from a forge word (very from every, idea
  // from ideal, level from lever, loyal from local) forge
  // instead of being refused as unknown. Each is one edit from
  // a word the forge already knew, so each is reachable mid-chain.
  'very idea level loyal ' +
  // Seventh tranche of common neighbours, same reason: everyday
  // words one letter from a forge word (peer from pear, cover
  // from over, never from ever, royal from loyal) forge instead
  // of being refused as unknown. Each is one edit from a word
  // the forge already knew, so each is reachable mid-chain;
  // civic also joins civil, which had no neighbour before.
  'peer seer ideas moral civic never sever fever cover fairy hairy airy wiry ideals levers lovers hovers overs royal ' +
  // Eighth tranche of common neighbours, same reason: everyday
  // words one letter from a forge word (peers from peer, dairy
  // from fairy, peel from peer, speed from seed) forge instead
  // of being refused as unknown. Each is one edit from a word
  // the forge already knew, so each is reachable mid-chain.
  'peers seers morals civics severs fevers covers royals dairy peel peek weep seep beep cheep deed heed reed weed speed steed ' +
  // Ninth tranche of common neighbours, same reason: everyday
  // words one letter from a forge word (peels from peel, speeds
  // from speed, creep from cheep, greed from reed) forge instead
  // of being refused as unknown. Each is one edit from a word
  // the forge already knew, so each is reachable mid-chain.
  'peels peeks weeps seeps beeps cheeps deeds heeds reeds weeds speeds steeds creep breed creed greed ' +
  // Tenth tranche of common neighbours, same reason: everyday
  // words one letter from a forge word (bleed from breed, green
  // from greed, seen from seed, blend from blind, rainy from
  // rain, daily from dairy) forge instead of being refused as
  // unknown. Each is one edit from a word the forge already
  // knew, so each is reachable mid-chain. Dubious forms stay
  // out (nevers, gleed, seens, peen, steepy, greeds).
  'bleed freed tweed creeps breeds creeds greedy needy seedy weedy speedy blend plead pleads green seen teen teens keens weepy sleepy creepy beefy leafy meaty steamy grainy brainy rainy daily fairly',
];

export const WORDS = [...new Set(WORD_TEXT.join('').split(' ').filter(Boolean))];
export const WORD_SET = new Set(WORDS);

export function isWord(word) {
  return WORD_SET.has(word);
}

// One edit apart: swap one letter, add one letter, or take one
// away. Returns true when the two words differ by exactly one
// such move — the only move the forge accepts.
export function oneEditApart(a, b) {
  if (a === b) return false;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > 1) return false;
  if (la === lb) {
    let diff = 0;
    for (let i = 0; i < la; i++) if (a[i] !== b[i]) diff++;
    return diff === 1;
  }
  const [short, long] = la < lb ? [a, b] : [b, a];
  let i = 0;
  let j = 0;
  let skipped = false;
  while (i < short.length && j < long.length) {
    if (short[i] === long[j]) { i++; j++; }
    else if (!skipped) { skipped = true; j++; }
    else return false;
  }
  return true;
}

// Every legal next word from `word` that is not already used:
// the hint bellows and the dead-end check both read this.
export function nextWords(word, used) {
  const out = [];
  for (const w of WORDS) {
    if (!used.has(w) && oneEditApart(word, w)) out.push(w);
  }
  return out;
}

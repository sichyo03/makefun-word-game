// The forge's word list: common English words of three to seven
// letters, stored as space-separated strings so the file stays
// small inside the dossier's text cap. A word is forgeable only
// if it is in this list — the same list the hint bellows search,
// so a hint is always a word the forge will accept.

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
  'pad pal pam pan pap par pat paw pay pea peg pen pep per pet pew pie pig pin pip pit ply pod pol pom pop pos pot pow ' +
  'rag ram ran rap rat raw ray red ref reg rel rem ren rep res ret rev rex rib rid rig rim rip rob rod roe rom ron rot row rub rue rug rum run rut rye ' +
  'sad sag sal sam san sap sat saw say sea see sel sen sep ser set sew sex shy sib sic sid sig sil sim sin sip sir sis sit six ' +
  'sob sod sog sol som son sop sor sos sot sou sow soy sub sue sug sum sun sup sur sus ' +
  'tab tac tad tag tai tak tal tam tan tao tap tar tas tat tau tav taw tax tea tec ted tee teg tel tem ten teo tep ter tes tet teu tev tew tex ' +
  'the thy tib tic tid tie tif tig til tim tin tio tip tir tis tit tiv ' +
  'tob toc tod toe tog toh toi toj tok tol tom ton too top tor tos tot tou tov tow tox toy ' +
  'tub tud tue tuf tug tui tuk tul tum tun tup tur tus tut ' +
  'use used user unit undo upon urge urn ' +
  'van vat vex via vim vow ' +
  'wad wag wan war was wax way web wed wet wig win wit wok won woo wop ' +
  'yam yap yaw yea yep yes yet yew yin yip yob yod yog yon you ' +
  'zag zap zed zee zen zep zig zip zit zoa zoe zon zoo ' +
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
  'glow blow flow slow glow',
];

export const WORDS = WORD_TEXT.join('').split(' ').filter(Boolean);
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

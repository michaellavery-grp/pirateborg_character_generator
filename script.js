// PIRATE BORG Character Generator - JavaScript Logic
// Mock data with placeholder content - user will replace with rulebook data

// ==================== DICE ROLLING FUNCTIONS ====================

function roll(sides) {
    return Math.floor(Math.random() * sides) + 1;
}

function rollDice(count, sides) {
    let total = 0;
    for (let i = 0; i < count; i++) {
        total += roll(sides);
    }
    return total;
}

// Roll 3d6 and return the sum (standard RPG ability rolls)
function rollAbility() {
    return roll(6) + roll(6) + roll(6);
}

// Roll 4d6 and drop the lowest die (landlubber mode for better survivability)
function rollAbilityLandlubber() {
    const dice = [roll(6), roll(6), roll(6), roll(6)];
    // Sort dice and drop the lowest (remove the first element after sorting)
    dice.sort((a, b) => a - b);
    // Sum the top 3 dice
    return dice[1] + dice[2] + dice[3];
}

// Roll 2d6 and read left-to-right (e.g., 2 and 6 = "26", not 8)
// Results in 36 combinations (11-66)
function roll2d6LeftToRight() {
    const die1 = roll(6);
    const die2 = roll(6);
    return `${die1}${die2}`;
}

// Roll with house rules option - makes low rolls high
// Example: d8 roll of 1-4 becomes 5-8 (players get advantage at first level)
function rollHighSided(sides, useHouseRules) {
    const result = roll(sides);
    if (useHouseRules) {
        const midpoint = Math.ceil(sides / 2);
        if (result <= midpoint) {
            // Low roll (1 to midpoint) becomes high roll (midpoint+1 to max)
            return sides - midpoint + result;
        }
    }
    return result;
}

// ==================== MOCK CHARACTER DATA ====================

// Name Generator - 2d6 read left-to-right (e.g., 2 and 6 = 26, not 8)
// Results in 36 combinations (11-66)
// Format: {roll: "number", male: "name", female: "name"}
const FIRST_NAMES = [
    {roll: "11", male: "Esteban", female: "Bridget"},
    {roll: "12", male: "Richard", female: "Juliette"},
    {roll: "13", male: "Hendrik", female: "Esther"},
    {roll: "14", male: "Raymond", female: "Rose"},
    {roll: "15", male: "John", female: "Beatrice"},
    {roll: "16", male: "Edmund", female: "Olive"},
    {roll: "21", male: "Charles", female: "Antonia"},
    {roll: "22", male: "Peter", female: "Charlotte"},
    {roll: "23", male: "Oliver", female: "Isabel"},
    {roll: "24", male: "Barth", female: "Adine"},
    {roll: "25", male: "Henry", female: "Angela"},
    {roll: "26", male: "Roger", female: "Cecile"},
    {roll: "31", male: "Don", female: "Edwidge"},
    {roll: "32", male: "Martin", female: "Catalina"},
    {roll: "33", male: "Louis", female: "Elizabeth"},
    {roll: "34", male: "Fredrick", female: "Madeleine"},
    {roll: "35", male: "Willem", female: "Anastasia"},
    {roll: "36", male: "Nicholas", female: "Emma"},
    {roll: "41", male: "Jerry", female: "Mary"},
    {roll: "42", male: "Edward", female: "Francisca"},
    {roll: "43", male: "Alvaro", female: "Ana"},
    {roll: "44", male: "Gaspar", female: "Agnes"},
    {roll: "45", male: "Francisco", female: "Marie"},
    {roll: "46", male: "Johan", female: "Eleanor"},
    {roll: "51", male: "Carlos", female: "Anne"},
    {roll: "52", male: "Francis", female: "Henrietta"},
    {roll: "53", male: "Jacques", female: "Alice"},
    {roll: "54", male: "Jack", female: "Margaret"},
    {roll: "55", male: "Francois", female: "Jeannette"},
    {roll: "56", male: "Silas", female: "Carmela"},
    {roll: "61", male: "Thomas", female: "Catherine"},
    {roll: "62", male: "Jacob", female: "Ursula"},
    {roll: "63", male: "Juan", female: "Annette"},
    {roll: "64", male: "Philippe", female: "Gabriela"},
    {roll: "65", male: "Jean", female: "Esme"},
    {roll: "66", male: "Billy", female: "Marion"}
];

// Nicknames (gender-neutral)
const MIDDLE_NAMES = [
    {roll: "11", name: "Sir/Madam"},
    {roll: "12", name: "Sea"},
    {roll: "13", name: "Turtle"},
    {roll: "14", name: "Siren"},
    {roll: "15", name: "Red"},
    {roll: "16", name: "One-Eye"},
    {roll: "21", name: "Crimson"},
    {roll: "22", name: "Blue"},
    {roll: "23", name: "Water"},
    {roll: "24", name: "Skull"},
    {roll: "25", name: "Tall-Tale"},
    {roll: "26", name: "Old"},
    {roll: "31", name: "Blood"},
    {roll: "32", name: "Mr./Mrs/Ms."},
    {roll: "33", name: "Gunpowder"},
    {roll: "34", name: "King/Queen"},
    {roll: "35", name: "Bow-legged"},
    {roll: "36", name: "Fish"},
    {roll: "41", name: "Whale"},
    {roll: "42", name: "Bones"},
    {roll: "43", name: "Squid"},
    {roll: "44", name: "Scurvy"},
    {roll: "45", name: "Bilge"},
    {roll: "46", name: "Shark"},
    {roll: "51", name: "Heart"},
    {roll: "52", name: "The Bride/Groom"},
    {roll: "53", name: "Black"},
    {roll: "54", name: "White"},
    {roll: "55", name: "Death"},
    {roll: "56", name: "Devil"},
    {roll: "61", name: "Knife"},
    {roll: "62", name: "Claw"},
    {roll: "63", name: "Rat"},
    {roll: "64", name: "Dark"},
    {roll: "65", name: "Green"},
    {roll: "66", name: "Planktooth"}
];

// Surnames (gender-neutral)
const LAST_NAMES = [
    {roll: "11", name: "Perez"},
    {roll: "12", name: "Thompson"},
    {roll: "13", name: "Jansen"},
    {roll: "14", name: "Williams"},
    {roll: "15", name: "Alva"},
    {roll: "16", name: "Dubois"},
    {roll: "21", name: "De Leon"},
    {roll: "22", name: "Brown"},
    {roll: "23", name: "Jones"},
    {roll: "24", name: "Johnson"},
    {roll: "25", name: "Thatch"},
    {roll: "26", name: "Davies"},
    {roll: "31", name: "Archer"},
    {roll: "32", name: "Blanc"},
    {roll: "33", name: "Evans"},
    {roll: "34", name: "Wright"},
    {roll: "35", name: "Smith"},
    {roll: "36", name: "Wilson"},
    {roll: "41", name: "Bernard"},
    {roll: "42", name: "Roberts"},
    {roll: "43", name: "White"},
    {roll: "44", name: "Jean"},
    {roll: "45", name: "Santiago"},
    {roll: "46", name: "Morel"},
    {roll: "51", name: "Rodriguez"},
    {roll: "52", name: "Garcia"},
    {roll: "53", name: "Robinson"},
    {roll: "54", name: "Lopez"},
    {roll: "55", name: "Baker"},
    {roll: "56", name: "Black"},
    {roll: "61", name: "Bonnet"},
    {roll: "62", name: "Walker"},
    {roll: "63", name: "Martin"},
    {roll: "64", name: "Jackson"},
    {roll: "65", name: "Diaz"},
    {roll: "66", name: "Taylor"}
];

const CLASSES = [
    {
        name: "Brute",
        hp: "d12",
        devilsLuck: "d2",
        featureDie: "d6",
        abilities: "A tough melee combatant prone to fits of RAGE. When you're not bashing, smashing, slashing or crashing, you're ... well, that's all you really know how to do. you can't use Arcane Rituals, but your muscles are basically \"magic.\" (pg. 34)",
        modifiers: {strength: 1, agility: 0, presence: -1, toughness: 1, spirit: -1}
    },
    {
        name: "Rapscallion",
        hp: "d8",
        devilsLuck: "d2",
        featureDie: "d6",
        abilities: "A sneaky, cutthroat scallywag good at backstabbing, breaking and entering, stealing, cheating and escaping. Found in taverns, shadows, and shallow graves. You will need a deck of playing cards... (pg.36)",
        modifiers: {strength: -1, agility: 2, presence: 0, toughness: -1, spirit: 0}
    },
    {
        name: "Buccaneer",
        hp: "d8",
        devilsLuck: "d2",
        featureDie: "d6",
        abilities: "Buccaneers are skilled trackers and survivalists. Also expert sharpshooters. Start with musket and 10 + PRESENCE rounds of shot. (pg. 38)",
        modifiers: {strength: 0, agility: -1, presence: 2, toughness: 0, spirit: -1}
    },
    {
        name: "Swashbuckler",
        hp: "d10",
        devilsLuck: "d2",
        featureDie: "d6",
        abilities: "A brash fighter with bravado and swagger. (pg. 41)",
        modifiers: {strength: 1, agility: 1, presence: -1, toughness: 0, spirit: -1}
    },
    {
        name: "Zealot",
        hp: "d8",
        devilsLuck: "d4",
        featureDie: "d10",
        abilities: "A clergy member, cultist, shaman or believer. Thou may use ancient relics and arcane rituals whilst wearing medium armor (tier 2 or lower). d2 + SPIRIT prayers per day. (pg. 42)",
        modifiers: {strength: 0, agility: -1, presence: 0, toughness: -1, spirit: 2}
    },
    {
        name: "Sorcerer",
        hp: "d8",
        devilsLuck: "d4",
        featureDie: "d6",
        abilities: "An eldritch occultist, frail and enigmatic. They are conduits for meddlesome natural spirits and devious necromantic entities. (pg. 44)",
        modifiers: {strength: -1, agility: 0, presence: 0, toughness: -1, spirit: 2}
    },

    {
        name: "The Antiquarian",
        hp: "d8",
        devilsLuck: "d2",
        featureDie: "d6",
        abilities: "Down Among the Dead (pg. 8)",
        modifiers: {strength: 0, agility: 0, presence: 0, toughness: 0, spirit: 0},
        abilityChoices: 1       // +1 to one ability of the player's choice (drop-down on the sheet)
    },

    {
        name: "Deep One",
        hp: "d6",
        devilsLuck: "d2",
        featureDie: "d8",
        abilities: "Down Among the Dead (pg. 10-11)",
        modifiers: {strength: 0, agility: 0, presence: 0, toughness: 0, spirit: 0}, // unused: modifiers come from the origin roll
        rollsOrigin: true       // d8 on DEEP_ONE_ORIGINS sets ability modifiers
    },

    {
        name: "Unlocked Soul",
        hp: "d4",
        devilsLuck: "d2",
        featureDie: "d6",
        abilities: "Down Among the Dead (pg. 12-13)",
        modifiers: {strength: -1, agility: -1, presence: -1, toughness: -1, spirit: -1}
    }
];

// Class Features - Brute (d6)
const BRUTE_FEATURES = [
    "Brass Anchor, two-handed, d8 (pg. 35)",
    "Whaling Harpoon, d8 can be thrown w/AGI (pg. 35)",
    "Meat Cleaver, d4 roll 1 for disease (pg.35)",
    "Part of a Broken Mast,d8 +d6 for crit (pg. 35)",
    "Runic Machete, d6 glows when undead nearby (pg. 35)",
    "Rotten Cargo Net,AGI DR12 to entrap (pg.35)"
];

// Class Features - Rapscallion (d6)
const RAPSCALLION_FEATURES = [
    "Backstabber,lower attack dr by 2, d2 extra damage (pg. 36-37)",
    "Burglar,lockpicks, -4 DR to pickpocket, disarm, disable trap (pg. 36-37)",
    "Skylarker,acrobatic roll AGI DR10 to hit after maneuver (pg. 36-37)",
    "Sneaky Bastard,sneak attack AGI DR12, auto-crit (pg. 36-37)",
    "Lucky Devil,when using Devil's Luck draw a card  (pg. 36-37)",
    "Grog Brewer,brew d4 servings per day of grog poison (pg. 36-37)"
];

// Class Features - Buccaneer (d6)
const BUCCANEER_FEATURES = [
    "Treasure Hunter, map and trap stuff -3 DR (pg.38)",
    "Crack Shot, All ranged attacks -2 DR (pg.38)",
    "Fix Bayonets!, Your musket is equipped with a bayonet(d4).  (pg.38)",
    "Focused Aim, Attacks vs. enemies already shot this combat are -4 DR (pg.38)",
    "Buccan Cook, Start w/d8 rations of smoked meat. Eat for d4 HP. Can cook more (pg.38)",
    "Survivalist, +1 TOUGHNESS, can't be infected, sick, or poisoned +d4 HP (pg.38)"
];

// Class Features - Swashbuckler (d6)
const SWASHBUCKLER_FEATURES = [
    "Ostentatious Fencer, ATK/DEF DR -2 w/cutlass or rapier. Dueling +1 DMG (pg. 41)",
    "Flintlock Fanatic, use up to three flintlocks per round. Reload takes one action (pg. 41)",
    "Scurvy Scallywag, -2 DR when attacking an already atacked enemy (pg. 41)",
    "Inspiring Leader, during combat roll d4, allies may use this value to add or subtract from rolls (pg. 41)",
    "Knife Knave, start w/two knives, -2 DR to hit, auto-hit on first hit (pg. 41)",
    "Black Powder Poet, start w/Bombs from bomb table (pg.53) , -2 DR when lobbing bombs (pg. 41)"
];

// Class Features - Zealot (d10) - Priestly powers
const ZEALOT_FEATURES = [
    "Heal, d8 HP gain (pg. 42)",
    "Curse, DR10 SPIRIT check, D8 + SPIRIT DMG to unseen enemy, d10 if wounded already (pg. 42)",
    "Death Ward, Resurrect on SPIRIT check DR10 (pg. 42)",
    "Control Weather, SPIRIT check DR10 to change wind direction (pg. 42)",
    "Blessed Guidance, Add d4 to roll of any player including self (pg. 42)",
    "Holy Protection, -4 DR on defense for one round, can be used anytime (pg. 42)",
    "Divine Light, bright light surrounds you for d6 x 10 minutes. Enemies are -2 DR to defend against (pg. 42)",
    "Silence, for 2d6 x 10 minutes everything within 25' makes no noise (pg. 42)",
    "Sanctuary, All allies within sight do d4 HP DMG (pg. 42)",
    "Commune, Ask your deity a Yay or Nay question SPIRIT DR8 (pg. 42)"
];

// Class Features - Sorcerer (d6) - Arcane spells
const SORCERER_FEATURES = [
    "Dead Head, SPIRIT DR12 summon skull that ignores armor and deals 2d4 DMG (pg. 45)",
    "Spiritual Possession, Random creature possessed by ghost, -2 DR ATK/DEF (pg. 45)",
    "Protection, Summon spirit to protect ally -d2 armor for one hour (pg. 45)",
    "Clairvoyance, SPIRIT check DR12 to ask spirit what is in nest room/area (pg. 45)",
    "Necro-Sleep, SPIRIT check DR12 to sleep creature for d2 rounds (pg. 45)",
    "Raise the Dead, Make thralls from corpses, 1 thrall at level 1, last until sunrise (pg. 45)"
];

// Class Features - Antiquarian (6) - Antiquarian skills
const ANTIQUARIAN_FEATURES = [
    "Theology/Arcana - Gain a spell or prayer from Sorcery (PB45) or Zealot (PB42)",
    "Philology - Read and Translate ancient texts. Mystical mishap on fail (PB66)",
    "Athletics - Athletics tests are -4 DR no matter the ability required",
    "Acquisitions - Treasure takes half the space and sells for double value",
    "Archaelogy - double any relic rolls or effects. Able to fix broken relics",
    "Occultism - Devil's Luck +1. Chance of summoning a Coral Shoggoth (DD9)"
];

// Class Features - Deep One (d8) - Spellcasting Focus
const DEEP_ONE_FEATURES = [
    "Coral Staff",
    "Conch or other Seashell",
    "Barnacle-covered Oar, Anchor or Driftwood",
    "Giant Pearl or Sea Glass Gemstone",
    "Cosmic Jellyfish of Fish in a Jar",
    "Bird (Osprey, Pelican, Gull, Parrot)",
    "Axolotl, small crab, or fat lobster",
    "Octopus or Squid"
];

// Deep One Origins (d8) - how deep the Deep One comes from (Down Among the Dead pg. 10-11).
// Each origin replaces the class ability modifiers.
//   abilityChoices: number of different abilities the player picks for +1 each (drop-downs on the sheet)
//   extraHp:        extra HP die rolled at creation and added to HP
//   note:           rule text shown on the sheet
const ZERO_MODS = {strength: 0, agility: 0, presence: 0, toughness: 0, spirit: 0};
const DEEP_ONE_ORIGINS = [
    {name: "Hybrid - human/deep one offspring (land-based)",
     modifiers: {...ZERO_MODS}, abilityChoices: 2},
    {name: "Lentic - still freshwater",
     modifiers: {...ZERO_MODS, toughness: 1, agility: 1}},
    {name: "Lotic - moving freshwater",
     modifiers: {...ZERO_MODS, agility: 1, presence: 1}},
    {name: "Neritic - coastal saltwater",
     modifiers: {...ZERO_MODS, presence: 1, strength: 1}},
    {name: "Photic - sunlit open ocean",
     modifiers: {...ZERO_MODS, agility: 1, strength: 1}},
    {name: "Bathyal - no sunlight",
     modifiers: {...ZERO_MODS, strength: 1, toughness: 1}},
    {name: "Abyssal - no sunlight, ocean floor",
     modifiers: {...ZERO_MODS, toughness: 1},
     note: "Lure as a light source and can see in the dark. +2 DR in sunlight."},
    {name: "Ancient - otherworldly Elder God descendant",
     modifiers: {...ZERO_MODS, spirit: 2}, extraHp: "d4",
     note: "You are huge. Defense rolls +1. Start with d4 extra HP."}
];

// Class features - Unlocked Soul (d6) - Feature
const UNLOCKED_SOUL_FEATURES = [
     "Frozen in Time - Heal d4 or reduce d4 DMG, once per hour",
     "Wraith Walk - Teleport up to 50' once per hour",
     "Skeleton's Cant - Once per day speak with the dead (Y/N question twice)",
     "Visions of Doom - At Dawn roll d20 , swap once for any other roll",
     "Aqueous Symbiosis - Turn to water for d6 rounds, -4 DR to be seen",
     "Netherworld Reject - When injured to negative hit points, instead stop at 0"
];

// d100 Thing of Importance Table
const THING_OF_IMPORTANCE = [
    "animal pelt",
    "oyster pearl",
    "silver locket",
    "conch shell",
    "pipe carved from wood",
    "severed toes from bandits",
    "evil jade figurine",
    "ancient gold coin",
    "piece of a treasure map",
    "map of an unknown place",
    "diary written in another language",
    "ivory chess piece",
    "ivory dice",
    "jar containing a severed hand",
    "necklace of bones & feathers",
    "book of scripture",
    "hand you found as a child",
    "bizarre silk handkerchief",
    "pouch containing animal teeth",
    "old fillet knife",
    "faceted ball of strange fish",
    "piece of colorful coral",
    "small ship in a bottle",
    "letter from a loved one",
    "the portrait of a dead explorer",
    "some embossed snuff, a necromaid",
    "vial of holy water from clergy in old homeport",
    "the remains of a small squid in a jar",
    "precious cooking salts in a tiny chest",
    "tankard made from a horn",
    "jar of the finest tobacco",
    "golden letter opener",
    "small, mint bronze owl figurine",
    "collection of sea shells and rocks",
    "necklace carved from jade",
    "a recently deceased relative will naming you as the sole heir",
    "drawing of a loved one",
    "bag of 'magical' white powder",
    "old rusted key with a blue gem that glows in the moonlight",
    "compass that doesn't point north",
    "clay jar you are using as an urn",
    "definitive proof of an enemy's (or loved one's) crime",
    "small golden bell",
    "old bottle of red wine (Bordeaux, incredible vintage)",
    "jar of dried jellyfish dust",
    "multi-colored feather",
    "necklace from a loved one",
    "ring that doesn't fit on your fingers",
    "single diamond earring",
    "finely made leather eye patch",
    "set of gardening tools",
    "dried flower",
    "animal skull",
    "human skull",
    "gem that glows in seawater",
    "dinosaur or monster bone or claw",
    "jar of fireflies",
    "leather-bound tome in a language you don't recognize",
    "blueprints to a new type of ship",
    "carved arrowhead",
    "stone tablet inscribed with ancient pictographs or hieroglyphs",
    "perfect cube made of crystal",
    {subRoll: {die: 4, results: ["tattoo: love", "tattoo: revenge", "tattoo: ancestor", "tattoo: unknown origin"]}},  // roll d4
    "bottle of perfumed oil",
    "broken set of manacles",
    "broken compass",
    "pewel with one shot answer for [?]",
    "cork from a bottle, from a special occasion",
    "flag of personal significance",
    "broken spyglass with a scroll or map hidden inside",
    "length of rope you made",
    "carved gaming pieces",
    "set of runestones",
    "twig from a very old tree",
    "noose taken from a corpse",
    "d'length of chain",
    "gills scars from lashes on your back",
    "long scar on your face",
    "coconut carved to perfection",
    "dark robe, cape, or cloak",
    "cask of strong sassafras beer",
    "set of keys on a large key ring",
    "small keg of something valuable (rum, powder, ashes, ASH)",
    "magnifying lens (glass only)",
    "cannonball",
    "deck of cards with d4 cards missing and d6 'extra' cards",
    "garment from someone special",
    {subRoll: {die: 4, results: ["wanted poster: legend", "wanted poster: enemy", "wanted poster: loved one", "wanted poster: stranger"]}},  // roll d4
    "fancy wig",
    "letter of political importance",
    "tanned whale skin or jar of blubber",
    "petrified egg",
    "monkey paw extending 1 finger",
    "memorized poem that sounds like a map",
    "medallion that might be the top of a staff",
    "talisman shaped like a snake",
    "glass vial of dark blood",
    "shard of crystal",
    "pipe made of bone",
    "silver ring"
];

// d100 Background Table - Each entry: {name, silver, item/trait}
const BACKGROUNDS = [
    {name: "sailor", silver: "2d6 x 10s", item: "a reason to go to sea", rolls: 20},  // 1-20 on the d100
    {name: "actor", silver: "2d6 x 10s", item: "a play or book"},
    {name: "apothecary", silver: "2d6 x 10s", item: "healing kit"},
    {name: "artist", silver: "2d6 x 10s", item: "art supplies"},
    {name: "assassin", silver: "2d6 x 10s", item: "a dagger"},
    {name: "bandit", silver: "2d6 x 10s", item: "a club"},
    {name: "barkeep", silver: "2d6 x 10s", item: "a flask of fine rum"},
    {name: "blacksmith", silver: "2d6 x 10s", item: "a set of files and tools"},
    {name: "bosun", silver: "2d6 x 10s", item: "the trust of the entire crew"},
    {name: "business person", silver: "3d6 x 10s", item: "a profitable past"},
    {name: "cabin boy/girl", silver: "2d8 x 10s", item: "a small toy or trinket",
     genderedName: {male: "cabin boy", female: "cabin girl"}},  // name follows the character's gender
    {name: "captain", silver: "2d8 x 10s", item: "a spyglass"},
    {name: "former captive", silver: "1d8 x 10s", item: "your freedom"},
    {name: "castaway", silver: "2d4 x 10s", item: "a keepsake from the island"},
    {name: "chef", silver: "2d6 x 10s", item: "a book of recipes"},
    {name: "cook", silver: "2d6 x 10s", item: "some fine cooking spices"},
    {name: "craftsman", silver: "2d6 x 10s", item: "a set of tools"},
    {name: "criminal", silver: "1d10 x 10s", item: "lock picks or a crowbar"},
    {name: "cultist", silver: "2d6 x 10s", item: "a book of scripture"},
    {name: "deserter", silver: "2d4 x 10s", item: "a small bounty on your head"},
    {name: "doctor", silver: "3d6 x 10s", item: "a medical kit"},
    {name: "explorer", silver: "2d6 x 10s", item: "a map and compass"},
    {name: "farmer", silver: "2d4 x 10s", item: "a reason to leave your farm"},
    {name: "first mate", silver: "2d6 x 10s", item: "a loyal friend"},
    {name: "gambler", silver: "1d12 x 10s", item: "a sizable debt"},
    {name: "grave robber", silver: "2d6 x 10s", item: "something from a corpse"},
    {name: "guard", silver: "2d6 x 10s", item: "a keen eye for mischief"},
    {name: "gunner", silver: "2d6 x 10s", item: "skill at shooting"},
    {name: "harlot", silver: "2d8 x 10s", item: "an admirer and syphilis"},
    {name: "heretic", silver: "2d4 x 10s", item: "a blasphemous disposition"},
    {name: "homemaker", silver: "2d6 x 10s", item: "a loved one back home"},
    {name: "hunter", silver: "2d4 x 10s", item: "a skinning knife"},
    {name: "former servant", silver: "2d4 x 10s", item: "someone looking for you"},
    {name: "innkeeper", silver: "2d4 x 10s", item: "a small inn somewhere"},
    {name: "landowner", silver: "3d6 x 10s", item: "property somewhere"},
    {name: "loner", silver: "2d6 x 10s", item: "a dislike of others"},
    {name: "cartographer", silver: "2d6 x 10s", item: "map making tools"},
    {name: "marine", silver: "2d6 x 10s", item: "a military cutlass"},
    {name: "medic", silver: "2d6 x 10s", item: "a medical kit"},
    {name: "merchant", silver: "2d8 x 10s", item: "good negotiating skills"},
    {name: "military", silver: "2d6 x 10s", item: "combat training"},
    {name: "missionary", silver: "2d4 x 10s", item: "a holy symbol and scripture"},
    {name: "monk", silver: "2d6 x 10s", item: "a holy symbol and scripture"},
    {name: "musician", silver: "2d6 x 10s", item: "ROLL_INSTRUMENT"},  // roll d10 on INSTRUMENTS (pg. 27)
    {name: "naval deserter", silver: "2d4 x 10s", item: "a price on your head"},
    {name: "navigator", silver: "2d6 x 10s", item: "a compass"},
    {name: "noble", silver: "3d6 x 10s", item: "good manners"},
    {name: "nobody", silver: "2d4 x 10s", item: "a desire for a purpose"},
    {name: "nurse", silver: "2d6 x 10s", item: "a medical kit"},
    {name: "officer", silver: "2d8 x 10s", item: "a cutlass and military training"},
    {name: "orphan", silver: "2d4 x 10s", item: "a longing for new parental figures"},
    {name: "performer", silver: "2d6 x 10s", item: "ROLL_INSTRUMENT"},  // roll d10 on INSTRUMENTS (pg. 27)
    {name: "philosopher", silver: "2d6 x 10s", item: "a book and a puzzling disposition"},
    {name: "pilot", silver: "2d6 x 10s", item: "a compass"},
    {name: "pirate", silver: "2d6 x 10s", item: "an empty bottle of rum"},
    {name: "politician", silver: "2d6 x 10s", item: "skill at deception"},
    {name: "priest", silver: "2d6 x 10s", item: "a holy symbol and scripture"},
    {name: "privateer", silver: "2d6 x 10s", item: "a letter of marque"},
    {name: "quartermaster", silver: "2d6 x 10s", item: "the respect of a ship's crew"},
    {name: "refugee", silver: "2d4 x 10s", item: "strong survival instincts"},
    {name: "religious follower", silver: "2d4 x 10s", item: "a strong sense of faith"},
    {name: "revolutionary", silver: "2d6 x 10s", item: "bold plans and a few allies"},
    {name: "rumored sorcerer", silver: "2d6 x 10s", item: "dark and powerful knowledge"},
    {name: "runaway", silver: "2d4 x 10s", item: "a desire for a new home"},
    {name: "sail maker", silver: "2d6 x 10s", item: "skill with sails"},
    {name: "scholar", silver: "2d8 x 10s", item: "a few books"},
    {name: "scoundrel", silver: "2d8 x 10s", item: "a few enemies along the way"},
    {name: "scout", silver: "2d6 x 10s", item: "keen senses and a map"},
    {name: "shaman", silver: "2d4 x 10s", item: "herbs and mystic knowledge"},
    {name: "shipwright", silver: "2d6 x 10s", item: "skill with woodworking"},
    {name: "smuggler", silver: "2d6 x 10s", item: "a bounty on your head"},
    {name: "soldier", silver: "2d6 x 10s", item: "a tactical mind"},
    {name: "spy", silver: "2d6 x 10s", item: "a dark cloak"},
    {name: "student", silver: "2d4 x 10s", item: "a strong will to learn"},
    {name: "surgeon", silver: "2d6 x 10s", item: "a medical kit"},
    {name: "thief", silver: "1d12 x 10s", item: "lock picks"},
    {name: "vagabond", silver: "2d4 x 10s", item: "a leather backpack"},
    {name: "victim", silver: "2d6 x 10s", item: "a haunted past"},
    {name: "warrior", silver: "2d4 x 10s", item: "a cultural weapon"},
    {name: "whaler", silver: "2d4 x 10s", item: "a harpoon"},
    {name: "writer", silver: "2d6 x 10s", item: "ink, quills, and parchment"}
];

const DISTINCTIVE_FLAWS = [
    "Drunken Lush", "Stubborn", "Mocking, sardonic cheer", "Way too loud", "Stupid",
    "Coward", "Cocky", "Slightly deranged", "Agressive", "Anxious", "Cheater", "Selfish",
    "Lazy", "Hedonistic", "Impulsive", "Ostentatious", "Paranoid", "Prententious",
    "Sadistic", "Disloyal"
];

// d20 Idiosyncrasies Table
const IDIOSYNCRASIES = [
    "You smoke constantly, and cough even more.",
    "\"Functioning\" alcoholic. You're probably drunk right now.",
    "You bet on everything possible.",
    "Constantly counting. Teeth, cannon balls... everything.",
    "Rats are your favorite meal.",
    "You know every tall tale ever told. You make sure everyone else knows you know them.",
    "You are afraid of prime numbers larger than 3. d20 rolls of 5, 7, 11, 13, 17, and 19 fill you with superstitious terror.",
    "You become a murderous grump when hungry.",
    "Habitual procrastinator... if you even finish the task.",
    "You are a voluntary insomniac. Sleep is for the dead.",
    "You prefer to shoot first and never ask questions.",
    "Overly, annoyingly religious.",
    "You collect something, and you often talk to your collection.",
    "They are your friends. Always trying to trick your crewmates, just for fun.",
    "Why even pay for anything when you can steal it?",
    "You talk to yourself when alone, but you often think you're alone when you aren't.",
    "You secretly enjoy the taste of human flesh.",
    "You always say you \"know the right way\" but are prone to getting lost.",
    "You blame everyone but yourself for all of your mistakes.",
    "Extremely obsessive with tasks and relationships."
];

// d20 Unfortunate Incidents & Conditions Table
const UNFORTUNATE_INCIDENTS = [
    "Your loved ones were burned alive. Revenge is imminent.",
    "You are a known pirate. You face the gallows if caught.",
    "You betrayed former crewmates. Now they hunt you.",
    "You were marooned on an island for far too long. The voices must be real.",
    "You stole a ship. The owner wants your money or your head, but will settle for both.",
    "You escaped captivity, and will never go back.",
    "A close relative has become your greatest enemy.",
    "The last three ships you crewed all sank.",
    "Your last crew was killed by undead. They left you alive on purpose.",
    "Political leaders hold your loved one(s) captive.",
    "An undead spirit you don't like possesses you regularly.",
    "You wronged an infamous pirate lord.",
    "You narrowly escaped a cannibalistic ending, but you didn't escape that smell.",
    "You slaughtered them. Like animals.",
    "You are the mysterious lone survivor of a treasure expedition gone awry.",
    {subRoll: {die: 2, results: ["You are a failed mutineer.", "You are a successful mutineer."]}},  // 16: roll d2
    "A silent ghost haunts you. It is always watching, but only you can see it.",
    "You deserted the military, but you're sure who knows of it.",
    "You have no memory before a few days ago.",
    "You died once already, but Hell didn't want you."
];


const RITUALS = [
    {
        name: "Call of the Sea",
        description: "d6 creatures can swim underwater and swim 40' a round for d4 + Spirit hours."
    },
    {
        name: "Curse of the Drowned",
        description: "For d6 rounds, a creature gets +4 to all DRS and is DR -4 to defend against."
    },
    {
        name: "Dark Delusions",
        description: "An illusion or vision of your design appears in the mind of any creatures you can see for d4 + SPIRIT minutes."
    },
    {
        name: "Obfuscate Time",
        description: "d2 creatures recovers 2d10 + SPIRIT HP, but age 2d10 months."
    },
    {
        name: "Eldritch Tentacles",
        description: "They appear and attack up to d6 craetures of your choice, taking d6 damage each."
    },
    {
        name: "Heart Hex",
        description: "Increase the reaction of one creature by one level (pg. 31). If they are already friendly, they fall in love with a crature of your choice for d4 + SPIRIT  days."
    },
    {
        name: "Thalassomancy",
        description: "d2 + SPRIT creatures lungs fill with sea water. They suffocate for d4 rounds, losing d4 HP each round."
    },
    {
        name: "Light of a thousand Stars",
        description: "30' of light radiates from an object for 2d12 hours. It cannot be extinguished. All attacks are -4 DR to hit/+4 to defend."
    },
    {
        name: "Return from the Locker",
        description: "A recently killed creature returns to life with 1 HP, their lungs expel black ichor and bilge water."
    },
    {
        name: "Mind Manacles",
        description: "One creature you can see must obey your commands for d2 + SPIRIT rounds."
    },
    {
        name: "Mists of Confusion",
        description: "d4 + SPIRIT creatures each roll for a new reaction (pg. 31)."
    },
    {
        name: "Divination",
        description: "Ask the spirits or gods 3 yes or no questions."
    },
    {
        name: "Phantasmal Fauna",
        description: "You summon a ghostly hound or shark. It obeys your commands. It dissipates at sunset. HP 5, Morale - Ghostly Form -d2 Bite d6."
    },
    {
        name: "Release the Kraken",
        description: "The Kraken appears in nearby waters."
    },
    {
        name: "Reopen the Grave",
        description: "You summon d2 + SPIRIT zombies or skeletons. They are under your control."
    },
    {
        name: "Mermaid's Kiss",
        description: "A creature gains +1 to STRENGTH, AGILITY, and TOUGHNESS for d4 days."
    },
    {
        name: "Spiritual Ward",
        description: "One creature gains -d4 protection for d2 days. Works in addition to armor."
    },
    {
        name: "Summon the Ferryman",
        description: "A human of your choice loses 3d8 HP. If you fail, you or an ally loses the HP instead (don't roll a Mishap)."
    },
    {
        name: "The Black Spot",
        description: "Name a human you have met. They must test DR12 or die within d8 days."
    },
    {
        name: "Weathercraft",
        description: "For the next d4 hours, the weather obeys your commands. Change the direction & speed of the wind (all ships get +/- 1 speed) and start or stop rain, fog, or thunderstorms."
    }
];

const PHYS_TRADEMARK = [
    "Cursed: visibly part skeleton/ghost/water/flames/coral.", "Missing an eye.", "Matted, dreaded hair",
    "Missing a leg: peg leg or crutch", "Missing hand: hook or claw instead.", "Missing an ear",
    "Many, many tattoos", "Never blinked. Ever.", "Rotten or broken teeth", "Twitches constantly, especially trigger finger.",
    "A nigh incurable case of scurvy: permanently bleeding gums", "Infested with bugs", "Gnarly facial scar",
    "Hideously ugly.", "Corpulent", "Increasingly gangrenous.", "Putrid, bilge stench", "Contagious",
    "Gaunt & Frail", "So good looking, people are jealous"
];

const CONTAINERS = [
    "bucket (4 items)",
    "bandolier (6 small items)",
    "satchel (8 items)",
    "backpack (10 items)",
    "large sea chest (20 items)",
    "dinghy"
];

const CHEAP_GEAR = [
    "lantern (d6 hours of oil)",
    "d4 candles (1 hour each)",
    "30' of rope",
    "shovel",
    "medical kit",
    "weighted dice",
    "flint & steel",
    "hammer & nails",
    "mess kit",
    "pipe & tobacco pouch",
    "d6 torches (1 hour each)",
    "ROLL_PET" // Roll d10 for pet
];

const PETS = [
    "snake",
    "rat",
    "lizard",
    "monkey",
    "parrot",
    "cat",
    "dog",
    "hawk",
    "hermit crab",
    "fish in a jar"
];

const FANCY_GEAR = [
    "compass",
    "spyglass",
    "fishing rod",
    "ROLL_RELIC", // Roll for random relic (d20)
    "bottle of fine rum",
    "olde pocket watch",
    "blanket & pillow",
    "ink, quill, parchment",
    "worn out book",
    "tent",
    "whetstone",
    "ROLL_INSTRUMENT" // Roll d10 for instrument
];

const RELICS = [
    "Cross of the Paragon",
    "Conch Shell from the Abyss",
    "Map inked in Ectoplasm",
    "Will O' the Wisp lantern",
    "Pages from the Necronomicon",
    "Rune-Encrusted flintlock pistol",
    "Jade Die",
    "Undead bird",
    "Mermaid scales",
    "Charon's Obol",
    "Cup of the Carpenter",
    "Heart of the Sea",
    "Necklace of Eyeballs",
    "Crown of the Sunken Lord",
    "Crystalline Skull",
    "Codex Tablet",
    "Skeleton Key",
    "Mummifed monkey head",
    "Great Old One figurine",
    "Broken Compass"
];

const INSTRUMENTS = [
    "concertina",
    "drum",
    "flute",
    "fiddle",
    "banjo",
    "horn",
    "hurdy-gurdy",
    "guitar",
    "mandolin",
    "voice of an angel"
];

const WEAPONS = [
    "Marlinspike or Belaying Pin (d4)",
    "Knife or Bayonet (d4)",
    "Smallsword or Machete (d4)",
    "Cat O'nine tails(d4, range 10')",
    "Boarding Axe (d6)", 
    "Cutlass (d6)",
    "Flintlock Pistol(2d4, range 30')",
    "Finely crafted Rapier (d8)",
    "Boarding Pike (d10 range 10')",
    "Musket (2d6, range 150')"
];

const CLOTHING = [
    "Rags",
    "Rags",
    "Commoners Clothes",
    "Commoners Clothes",
    "Old Uniform",
    "Fancy Clothes",
    "Leather Armor (-d2)",
    "Hide Armor (-d2)",
    "Chain shirt (-d4, DR +2)",
    "Conquistador Plate (-d6, DR +4)"
];

const HATS = [
    "None",
    "None",
    "None",
    "None",
    "Wig",
    "Bandanna",
    "Cavalier",
    "Bicorne",
    "Plain tricorne",
    "Fancy tricorne",
    "Metal-lined hat (-1 dmg.)",
    "Morion (-1 dmg.), break for no damage"
];

// ==================== CHARACTER GENERATION ====================

// Every table rolled with a die, and the die used. rollOnTable() uses these,
// and test_abilities.html checks each table has exactly as many entries as its die.
const DICE_TABLES = {
    BACKGROUNDS:           {die: 100, table: BACKGROUNDS},
    THING_OF_IMPORTANCE:   {die: 100, table: THING_OF_IMPORTANCE},
    WEAPONS:               {die: 10,  table: WEAPONS},
    CLOTHING:              {die: 10,  table: CLOTHING},
    HATS:                  {die: 12,  table: HATS},
    CONTAINERS:            {die: 6,   table: CONTAINERS},
    CHEAP_GEAR:            {die: 12,  table: CHEAP_GEAR},
    PETS:                  {die: 10,  table: PETS},
    FANCY_GEAR:            {die: 12,  table: FANCY_GEAR},
    RELICS:                {die: 20,  table: RELICS},
    INSTRUMENTS:           {die: 10,  table: INSTRUMENTS},
    IDIOSYNCRASIES:        {die: 20,  table: IDIOSYNCRASIES},
    UNFORTUNATE_INCIDENTS: {die: 20,  table: UNFORTUNATE_INCIDENTS},
    DEEP_ONE_ORIGINS:      {die: 8,   table: DEEP_ONE_ORIGINS}
};

// Class feature tables, rolled with each class's featureDie
const CLASS_FEATURE_TABLES = {
    "Brute": BRUTE_FEATURES,
    "Rapscallion": RAPSCALLION_FEATURES,
    "Buccaneer": BUCCANEER_FEATURES,
    "Swashbuckler": SWASHBUCKLER_FEATURES,
    "Zealot": ZEALOT_FEATURES,
    "Sorcerer": SORCERER_FEATURES,
    "The Antiquarian": ANTIQUARIAN_FEATURES,
    "Deep One": DEEP_ONE_FEATURES,
    "Unlocked Soul": UNLOCKED_SOUL_FEATURES
};

const ABILITY_KEYS = ['strength', 'agility', 'presence', 'toughness', 'spirit'];

// Table entries normally cover one roll each. An entry with `rolls: N` covers N
// rolls in a row (e.g. sailor is 1-20 on the d100 backgrounds table).
function rollsCovered(entry) {
    return (entry && entry.rolls) || 1;
}

// Number of die results a table covers (should equal its die size)
function tableFaces(table) {
    return table.reduce((sum, entry) => sum + rollsCovered(entry), 0);
}

// The entry for a given die result (1-based), or undefined if the table is too short
function entryForRoll(table, result) {
    let last = 0;
    for (const entry of table) {
        last += rollsCovered(entry);
        if (result <= last) return entry;
    }
    return undefined;
}

// An entry with `subRoll: {die, results}` rolls again for its result
// (e.g. Unfortunate Incident 16: d2 failed or successful mutineer)
function resolveEntry(entry) {
    if (entry && entry.subRoll) {
        return entry.subRoll.results[roll(entry.subRoll.die) - 1];
    }
    return entry;
}

function rollOnTable(key) {
    const {die, table} = DICE_TABLES[key];
    return resolveEntry(entryForRoll(table, roll(die)));
}

function capAbility(value) {
    return Math.max(-3, Math.min(6, value));
}

// Picks n different abilities at random (starting values for the choice drop-downs)
function pickDifferentAbilities(n) {
    const keys = [...ABILITY_KEYS];
    const picks = [];
    for (let i = 0; i < n; i++) {
        picks.push(keys.splice(roll(keys.length) - 1, 1)[0]);
    }
    return picks;
}

// Final abilities = base abilities (class modifiers already applied and capped)
// plus +1 for each chosen ability (Antiquarian, Hybrid Deep One), capped again at -3 to +6
function getFinalAbilities(character) {
    const final = {...character.baseAbilities};
    character.bonusAbilities.forEach(key => {
        final[key] = capAbility(final[key] + 1);
    });
    return final;
}

// HP = hit die roll + any extra HP roll (Ancient Deep One) + final Toughness, minimum 1
function getHitPoints(character) {
    return Math.max(1, character.hpRoll + character.extraHpRoll + getFinalAbilities(character).toughness);
}

// Rolls a complete character and returns it as data (no page changes).
// options: {useHouseRules, useLandlubber, forceClass}; forceClass is a class name, used by tests
function rollCharacter(options = {}) {
    const useHouseRules = options.useHouseRules || false;
    const useLandlubber = options.useLandlubber || false;

    // Name: gender d2, then 2d6 read left-to-right three times
    const gender = roll(2) === 1 ? "male" : "female";
    const firstRoll = roll2d6LeftToRight();
    const middleRoll = roll2d6LeftToRight();
    const lastRoll = roll2d6LeftToRight();
    const firstName = FIRST_NAMES.find(n => n.roll === firstRoll)[gender];
    const middleName = MIDDLE_NAMES.find(n => n.roll === middleRoll).name;
    const lastName = LAST_NAMES.find(n => n.roll === lastRoll).name;

    // Class
    const charClass = options.forceClass
        ? CLASSES.find(c => c.name === options.forceClass)
        : CLASSES[Math.floor(Math.random() * CLASSES.length)];

    // Class feature
    const featureDieSize = parseInt(charClass.featureDie.substring(1));
    const classFeature = CLASS_FEATURE_TABLES[charClass.name][roll(featureDieSize) - 1];

    // Ability modifiers: Deep Ones take theirs from a d8 origin roll instead of the class
    let origin = null;
    let modifiers = charClass.modifiers;
    if (charClass.rollsOrigin) {
        origin = rollOnTable('DEEP_ONE_ORIGINS');
        modifiers = origin.modifiers;
    }

    // Base abilities (3d6, or 4d6 drop lowest), converted to modifiers, plus class modifiers, capped
    const abilityRoller = useLandlubber ? rollAbilityLandlubber : rollAbility;
    const rolledAbilities = {};
    const baseAbilities = {};
    ABILITY_KEYS.forEach(key => {
        rolledAbilities[key] = calculateModifier(abilityRoller());
        baseAbilities[key] = capAbility(rolledAbilities[key] + modifiers[key]);
    });

    // +1 to abilities of the player's choice: one for the Antiquarian, two different
    // ones for a Hybrid Deep One. Starts on random abilities; the drop-downs on the
    // sheet let the player change them.
    const choiceCount = (origin && origin.abilityChoices) || charClass.abilityChoices || 0;
    const bonusAbilities = pickDifferentAbilities(choiceCount);
    const bonusSource = choiceCount === 0 ? null : (origin ? origin.name.split(' - ')[0] : charClass.name.replace(/^The /, ''));

    // HP die (house rules: low rolls become high rolls), plus any extra HP die from the origin
    const hpRoll = rollHighSided(parseInt(charClass.hp.substring(1)), useHouseRules);
    const extraHpRoll = (origin && origin.extraHp)
        ? rollHighSided(parseInt(origin.extraHp.substring(1)), useHouseRules)
        : 0;

    // Devil's Luck
    const devilsLuck = rollHighSided(parseInt(charClass.devilsLuck.substring(1)), useHouseRules);

    // Background and starting silver
    const background = rollOnTable('BACKGROUNDS');
    const silver = rollSilver(background.silver);
    // Musician and performer start with a random instrument
    // Gendered backgrounds (cabin boy/girl) follow the character's gender
    const backgroundName = background.genderedName ? background.genderedName[gender] : background.name;
    const backgroundItem = background.item === "ROLL_INSTRUMENT"
        ? rollOnTable('INSTRUMENTS')
        : background.item;

    // Equipment
    let cheapGear = rollOnTable('CHEAP_GEAR');
    if (cheapGear === "ROLL_PET") {
        cheapGear = rollOnTable('PETS');
    }
    let fancyGear = rollOnTable('FANCY_GEAR');
    if (fancyGear === "ROLL_RELIC") {
        fancyGear = rollOnTable('RELICS');
    } else if (fancyGear === "ROLL_INSTRUMENT") {
        fancyGear = rollOnTable('INSTRUMENTS');
    }

    // Ritual only for Zealot and Sorcerer
    const hasRitual = charClass.name === "Zealot" || charClass.name === "Sorcerer";

    return {
        name: `${firstName} "${middleName}" ${lastName}`,
        charClass,
        classFeature,
        origin,
        rolledAbilities,
        baseAbilities,
        bonusAbilities,
        bonusSource,
        hpRoll,
        extraHpRoll,
        devilsLuck,
        gender,
        background,
        backgroundName,
        backgroundItem,
        silver,
        weapon: rollOnTable('WEAPONS'),
        clothing: rollOnTable('CLOTHING'),
        hat: rollOnTable('HATS'),
        container: rollOnTable('CONTAINERS'),
        cheapGear,
        fancyGear,
        idiosyncrasy: rollOnTable('IDIOSYNCRASIES'),
        unfortunateIncident: rollOnTable('UNFORTUNATE_INCIDENTS'),
        thingOfImportance: rollOnTable('THING_OF_IMPORTANCE'),
        distinctiveFlaw: DISTINCTIVE_FLAWS[Math.floor(Math.random() * DISTINCTIVE_FLAWS.length)],
        ritual: hasRitual ? RITUALS[Math.floor(Math.random() * RITUALS.length)] : null,
        physicalTrademark: PHYS_TRADEMARK[Math.floor(Math.random() * PHYS_TRADEMARK.length)]
    };
}

// The character currently shown on the sheet (the drop-downs change its bonusAbilities)
let currentCharacter = null;

// Write abilities and HP to the sheet (re-run when the Antiquarian bonus changes)
function renderAbilities(character) {
    const final = getFinalAbilities(character);
    ABILITY_KEYS.forEach(key => {
        document.getElementById(key).textContent = formatModifier(final[key]);
    });
    document.getElementById('hitPoints').textContent = getHitPoints(character);

    const bonusRow = document.getElementById('abilityBonusRow');
    if (!bonusRow) return;
    const picks = character.bonusAbilities;
    bonusRow.style.display = picks.length ? 'block' : 'none';
    if (!picks.length) return;

    document.getElementById('abilityBonusLabel').textContent =
        `${character.bonusSource.toUpperCase()} +1 TO${picks.length > 1 ? ' ' + picks.length + ' DIFFERENT ABILITIES' : ''}:`;
    BONUS_SELECT_IDS.forEach((id, i) => {
        const select = document.getElementById(id);
        select.style.display = i < picks.length ? 'inline-block' : 'none';
        if (i < picks.length) select.value = picks[i];
    });
    document.getElementById('abilityBonusNote').textContent = getBonusNote(character);
}

// e.g. "Hybrid bonus: +1 STRENGTH, +1 AGILITY"
function getBonusNote(character) {
    if (!character.bonusAbilities.length) return '';
    return `${character.bonusSource} bonus: ` +
        character.bonusAbilities.map(k => `+1 ${k.toUpperCase()}`).join(', ');
}

// One drop-down per ability choice (the page has two)
const BONUS_SELECT_IDS = ['abilityBonusSelect1', 'abilityBonusSelect2'];

// Player changed drop-down `index`. Picks must be different abilities, so if the
// new ability is already picked in another drop-down, the two swap.
function chooseBonusAbility(character, index, ability) {
    const picks = character.bonusAbilities;
    const other = picks.indexOf(ability);
    if (other !== -1 && other !== index) {
        picks[other] = picks[index];
    }
    picks[index] = ability;
}

function renderCharacter(character) {
    const set = (id, text) => { document.getElementById(id).textContent = text; };

    set('charName', character.name);
    set('charClass', character.charClass.name);
    renderAbilities(character);
    set('omens', character.devilsLuck);
    set('silver', character.silver);
    set('weapon', character.weapon);
    set('clothing', character.clothing);
    set('hat', character.hat);
    set('container', character.container);
    set('cheapGear', character.cheapGear);
    set('fancyGear', character.fancyGear);
    set('idiosyncrasy', character.idiosyncrasy);
    set('unfortunateIncident', character.unfortunateIncident);
    set('background', `${character.backgroundName} - ${character.backgroundItem}`);
    set('thingOfImportance', character.thingOfImportance);
    set('quirk', character.distinctiveFlaw);
    set('trademark', character.physicalTrademark);

    let classHtml = `<p>${character.charClass.abilities}</p>`;
    if (character.origin) {
        classHtml += `<p><strong>Origin:</strong> ${character.origin.name}`;
        if (character.origin.note) classHtml += `. ${character.origin.note}`;
        if (character.extraHpRoll) classHtml += ` (rolled ${character.extraHpRoll} extra HP, included in Hit Points)`;
        classHtml += `</p>`;
    }
    classHtml += `<p><strong>Class Feature:</strong> ${character.classFeature}</p>`;
    document.getElementById('classAbilities').innerHTML = classHtml;

    const ritualSection = document.getElementById('ritualSection');
    if (character.ritual) {
        document.getElementById('ritual').innerHTML = `
            <p><strong>${character.ritual.name}</strong></p>
            <p>${character.ritual.description}</p>
        `;
        ritualSection.style.display = 'block';
    } else {
        ritualSection.style.display = 'none';
    }
}

function generateCharacter() {
    currentCharacter = rollCharacter({
        useHouseRules: document.getElementById('houseRulesCheckbox')?.checked || false,
        useLandlubber: document.getElementById('landlubberCheckbox')?.checked || false
    });
    renderCharacter(currentCharacter);
}

// ==================== HELPER FUNCTIONS ====================

function calculateModifier(abilityScore) {
    // Standard D&D style: (score - 10) / 2, rounded down
    // Range: 3d6 = 3-18, modifiers = -3 to +4 naturally
    // Capped at -3 to +6 for game balance
    let modifier = Math.floor((abilityScore - 10) / 2);
    return Math.max(-3, Math.min(6, modifier));
}

function rollSilver(diceNotation) {
    // Parse notation like "2d6 x 10s" or "3d6 x 10s"
    const match = diceNotation.match(/(\d+)d(\d+)\s*x\s*(\d+)/);
    if (!match) return 0;

    const numDice = parseInt(match[1]);
    const dieSize = parseInt(match[2]);
    const multiplier = parseInt(match[3]);

    let total = 0;
    for (let i = 0; i < numDice; i++) {
        total += roll(dieSize);
    }
    return total * multiplier;
}

function formatModifier(modifier) {
    if (modifier >= 0) {
        return `+${modifier}`;
    }
    return `${modifier}`;
}

// ==================== PRINT FUNCTION ====================

function printCharacter() {
    // Collect all character data
    const characterData = {
        name: document.getElementById('charName').textContent,
        class: document.getElementById('charClass').textContent,
        strength: document.getElementById('strength').textContent,
        agility: document.getElementById('agility').textContent,
        presence: document.getElementById('presence').textContent,
        toughness: document.getElementById('toughness').textContent,
        spirit: document.getElementById('spirit').textContent,
        hp: document.getElementById('hitPoints').textContent,
        luck: document.getElementById('omens').textContent,
        silver: document.getElementById('silver').textContent,
        weapon: document.getElementById('weapon').textContent,
        clothing: document.getElementById('clothing').textContent,
        hat: document.getElementById('hat').textContent,
        container: document.getElementById('container').textContent,
        cheapGear: document.getElementById('cheapGear').textContent,
        fancyGear: document.getElementById('fancyGear').textContent,
        classAbilities: document.getElementById('classAbilities').textContent +
            (currentCharacter?.bonusAbilities.length ? ' ' + getBonusNote(currentCharacter) : ''),
        idiosyncrasy: document.getElementById('idiosyncrasy').textContent,
        unfortunateIncident: document.getElementById('unfortunateIncident').textContent,
        background: document.getElementById('background').textContent,
        thingOfImportance: document.getElementById('thingOfImportance').textContent,
        distinctiveFlaw: document.getElementById('quirk').textContent,
        physicalTrademark: document.getElementById('trademark').textContent
    };

    // Encode data and open print page
    const encodedData = encodeURIComponent(JSON.stringify(characterData));
    window.open(`print.html?data=${encodedData}`, '_blank');
}

// ==================== EVENT LISTENERS ====================

document.addEventListener('DOMContentLoaded', function() {
    // Only wire up the generator page (test pages load this script too)
    if (!document.getElementById('generateBtn')) return;

    // Generate button
    document.getElementById('generateBtn').addEventListener('click', generateCharacter);

    // Print buttons (header and footer)
    document.getElementById('printBtnHeader').addEventListener('click', printCharacter);
    document.getElementById('printBtn').addEventListener('click', printCharacter);

    // Antiquarian / Hybrid Deep One: player picks which abilities get +1
    BONUS_SELECT_IDS.forEach((id, index) => {
        document.getElementById(id).addEventListener('change', function() {
            if (!currentCharacter) return;
            chooseBonusAbility(currentCharacter, index, this.value);
            renderAbilities(currentCharacter);
        });
    });

    // Generate initial character on page load
    generateCharacter();
});

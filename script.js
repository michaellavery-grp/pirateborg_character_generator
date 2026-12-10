// PIRATE BORG Character Generator - JavaScript Logic
// Rolls and character sheet logic. All tables are in the data/ folder (JSON).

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

// A nickname entry is {name} or, by gender, {male, female}; a list means pick one at random
// (e.g. female "Mrs." or "Ms.")
function nicknameFor(entry, gender) {
    const value = entry.name !== undefined ? entry.name : entry[gender];
    return Array.isArray(value) ? value[roll(value.length) - 1] : value;
}

// Nicknames marked `before` go in front (Old Esteban Perez, Queen Bridget Perez);
// the rest go in quotes in the middle (Esteban "Shark" Perez)
function fullName(firstName, nickname, before, lastName) {
    return before ? `${nickname} ${firstName} ${lastName}` : `${firstName} "${nickname}" ${lastName}`;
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

// ==================== GAME DATA (loaded from data/*.json) ====================
// All tables live in the data folder; this file only rolls dice and builds the sheet.
//   names.json        2d6 name tables
//   classes.json      classes
//   tables.json       core tables (backgrounds, gear, rituals, ...)
//   class_tables.json class features, Deep One origins and subclasses
//   time_traveler.json homebrew Time Traveler tables
// Every table is {die, entries}; they are merged into DICE_TABLES by name.

const DATA_FOLDER = 'data/';
const TABLE_FILES = ['tables.json', 'class_tables.json', 'time_traveler.json'];

let NAMES = null;        // {first, middle, last}
let CLASSES = [];
let DICE_TABLES = {};    // table name -> {die, entries, ...}

async function fetchJson(file, folder) {
    const response = await fetch(folder + file);
    if (!response.ok) throw new Error(`Could not load ${folder}${file} (${response.status})`);
    return response.json();
}

// Loads every data file. Call once before rolling; resolves when the data is ready.
async function loadData(folder = DATA_FOLDER) {
    const [names, classes, ...tableFiles] = await Promise.all(
        ['names.json', 'classes.json', ...TABLE_FILES].map(f => fetchJson(f, folder)));
    NAMES = names;
    CLASSES = classes.classes;
    DICE_TABLES = {};
    tableFiles.forEach((tables, i) => {
        Object.entries(tables).forEach(([name, table]) => {
            if (name.startsWith('_')) return;  // _about notes
            if (DICE_TABLES[name]) throw new Error(`Table ${name} is in two data files (${TABLE_FILES[i]})`);
            DICE_TABLES[name] = table;
        });
    });
    return {NAMES, CLASSES, DICE_TABLES};
}

// Every table name a class refers to (for the tests and for clear errors)
function tablesUsedBy(charClass) {
    const used = [];
    if (charClass.feature) {
        used.push(charClass.feature.table);
        used.push(...tablesInText(charClass.feature.table));
    }
    [charClass.origin, charClass.subclass].filter(Boolean).forEach(key => {
        used.push(key);
        (DICE_TABLES[key]?.entries || []).forEach(entry => {
            (entry.grants || []).forEach(g => { used.push(g.table); used.push(...tablesInText(g.table)); });
            Object.values(entry.replaces || {}).forEach(t => used.push(t));
        });
    });
    return used;
}

// ==================== CHARACTER GENERATION ====================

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
// (e.g. Unfortunate Incident 16: d2 failed or successful mutineer).
// An entry with `rollOn: TABLE` rolls on that table instead (pets, relics, instruments).
function resolveEntry(entry) {
    if (entry && entry.subRoll) {
        return entry.subRoll.results[roll(entry.subRoll.die) - 1];
    }
    if (entry && entry.rollOn) {
        return rollOnTable(entry.rollOn);
    }
    return entry;
}

function rollOnTable(key, die) {
    const table = DICE_TABLES[key];
    if (!table) throw new Error(`No table named ${key} in the data files`);
    return resolveEntry(entryForRoll(table.entries, die ? rollDieExpression(die) : roll(table.die)));
}

// "d10" or "d10+1" -> {sides: 10, plus: 1}
function parseDieExpression(die) {
    const match = /^d(\d+)(?:\+(\d+))?$/.exec(die);
    if (!match) throw new Error(`Can't read the die "${die}" (use e.g. d10 or d10+1)`);
    return {sides: parseInt(match[1]), plus: parseInt(match[2] || '0')};
}

function rollDieExpression(die) {
    const {sides, plus} = parseDieExpression(die);
    return roll(sides) + plus;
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

// Items a character can carry: 8 + Strength (packs don't count)
function getCarryingCapacity(character) {
    return 8 + getFinalAbilities(character).strength;
}

// HP = hit die roll + any extra HP roll (Ancient Deep One) + final Toughness, minimum 1
function getHitPoints(character) {
    return Math.max(1, character.hpRoll + character.extraHpRoll + getFinalAbilities(character).toughness);
}

// Rolls a complete character and returns it as data (no page changes).
// options: {useHouseRules, useLandlubber, books, forceClass}
//   books: which books to roll a class from (e.g. ["Core", "Custom"]); all classes if not given
//   forceClass: a class name, used by tests
function rollCharacter(options = {}) {
    const useHouseRules = options.useHouseRules || false;
    const useLandlubber = options.useLandlubber || false;

    // Name: gender d2, then 2d6 read left-to-right three times
    const gender = roll(2) === 1 ? "male" : "female";
    const firstRoll = roll2d6LeftToRight();
    const middleRoll = roll2d6LeftToRight();
    const lastRoll = roll2d6LeftToRight();
    const firstName = NAMES.first.find(n => n.roll === firstRoll)[gender];
    const nicknameEntry = NAMES.middle.find(n => n.roll === middleRoll);
    const nickname = nicknameFor(nicknameEntry, gender);
    const nicknameBefore = !!nicknameEntry.before;
    const lastName = NAMES.last.find(n => n.roll === lastRoll).name;

    // Class
    let charClass;
    if (options.forceClass) {
        charClass = CLASSES.find(c => c.name === options.forceClass);
        if (!charClass) throw new Error(`No class named ${options.forceClass}`);
    } else {
        const pool = classesFromBooks(options.books);
        if (!pool.length) throw new Error(`No classes in ${options.books.join(', ') || 'no books'}`);
        charClass = pool[roll(pool.length) - 1];
    }

    // Origin (Deep One d8): its modifiers replace the class modifiers.
    // Subclass (Deep One Warrior/Shaman, Time Traveler type): adds features and may replace gear tables.
    const origin = charClass.origin ? rollOnTable(charClass.origin) : null;
    const subclass = charClass.subclass ? rollOnTable(charClass.subclass) : null;
    // Class features: the class's own feature roll, then any rolls the subclass grants.
    // A feature is a string, or an object (Barnacle packs) with its own ability bonus,
    // silver and rolls inside its text; those are filled in once the abilities are known.
    const featureRolls = [];
    if (charClass.feature) {
        featureRolls.push({label: charClass.feature.label, entry: rollOnTable(charClass.feature.table)});
    }
    ((subclass && subclass.grants) || []).forEach(g => {
        featureRolls.push({label: g.label, entry: rollOnTable(g.table)});
    });

    // Class (or origin) modifiers, plus any ability bonus from the features
    const modifiers = {...((origin && origin.modifiers) || charClass.modifiers)};
    featureRolls.forEach(f => {
        Object.entries((f.entry && f.entry.abilityBonus) || {}).forEach(([k, v]) => { modifiers[k] += v; });
    });

    // Base abilities (3d6, or 4d6 drop lowest), converted to modifiers, plus class modifiers, capped
    const abilityRoller = useLandlubber ? rollAbilityLandlubber : rollAbility;
    const rolledAbilities = {};
    const baseAbilities = {};
    ABILITY_KEYS.forEach(key => {
        rolledAbilities[key] = calculateModifier(abilityRoller());
        baseAbilities[key] = capAbility(rolledAbilities[key] + modifiers[key]);
    });

    // Feature text, with its rolls made using the abilities just rolled (e.g. D10 + Presence knives)
    const features = featureRolls.map(f => describeFeature(f.label, f.entry, baseAbilities));
    // Packs (The Barnacle): listed in the inventory, outside the carrying capacity
    const packs = charClass.feature && charClass.feature.packs
        ? features.slice(0, 1).map(f => ({name: f.name, items: f.items}))
        : [];
    const featureSilver = featureRolls.reduce((sum, f) => sum + ((f.entry && f.entry.silver) || 0), 0);

    // +1 to abilities of the player's choice: one for the Antiquarian, two different
    // ones for a Hybrid Deep One. Starts on random abilities; the drop-downs on the
    // sheet let the player change them.
    const choiceCount = (origin && origin.abilityChoices) || charClass.abilityChoices || 0;
    const bonusAbilities = pickDifferentAbilities(choiceCount);
    const bonusSource = choiceCount === 0 ? null : (origin && origin.abilityChoices ? origin.name.split(' - ')[0] : charClass.name.replace(/^The /, ''));

    // HP die (house rules: low rolls become high rolls), plus any extra HP die from the origin
    const hpRoll = rollClassDie(charClass.hp, useHouseRules);
    const extraHpRoll = (origin && origin.extraHp)
        ? rollClassDie(origin.extraHp, useHouseRules)
        : 0;

    // Devil's Luck (e.g. d4, or d2+1 for the Barnacle)
    const devilsLuck = rollClassDie(charClass.devilsLuck, useHouseRules);

    // Background and starting silver
    const background = rollOnTable('BACKGROUNDS');
    const silver = rollSilver(background.silver) + featureSilver;
    // Gendered backgrounds (cabin boy/girl) follow the character's gender;
    // musician and performer roll their instrument (item: {rollOn: "INSTRUMENTS"})
    const backgroundName = background.genderedName ? background.genderedName[gender] : background.name;
    const backgroundItem = resolveEntry(background.item);

    // A subclass can swap a gear table for its own (Time Traveler clothing and cosmic gear)
    const gearTable = (slot, normal) => (subclass && subclass.replaces && subclass.replaces[slot]) || normal;
    // A class can roll a smaller die on the starting gear tables (class `gear`, e.g. Ash Dealer:
    // weapon d10, clothing d8, hat d10+1). A subclass's replacement table uses its own die.
    const gearDie = (slot, normal) => (gearTable(slot, normal) === normal && charClass.gear && charClass.gear[slot]) || undefined;

    return {
        name: fullName(firstName, nickname, nicknameBefore, lastName),
        firstName,
        nickname,
        nicknameBefore,
        lastName,
        charClass,
        origin,
        subclass,
        features,
        packs,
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
        weapon: rollOnTable('WEAPONS', gearDie('weapon', 'WEAPONS')),
        clothing: rollOnTable(gearTable('clothing', 'CLOTHING'), gearDie('clothing', 'CLOTHING')),
        hat: rollOnTable('HATS', gearDie('hat', 'HATS')),
        container: rollOnTable('CONTAINERS'),
        cheapGear: rollOnTable('CHEAP_GEAR'),
        fancyGear: rollOnTable(gearTable('fancyGear', 'FANCY_GEAR')),
        idiosyncrasy: rollOnTable('IDIOSYNCRASIES'),
        unfortunateIncident: rollOnTable('UNFORTUNATE_INCIDENTS'),
        thingOfImportance: rollOnTable('THING_OF_IMPORTANCE'),
        distinctiveFlaw: rollOnTable('DISTINCTIVE_FLAWS'),
        ritual: charClass.rituals ? rollOnTable('RITUALS') : null,
        physicalTrademark: rollOnTable('PHYSICAL_TRADEMARKS')
    };
}

// Classes whose book is in the list (all classes if no list is given)
function classesFromBooks(books) {
    return books ? CLASSES.filter(c => books.includes(c.book)) : CLASSES;
}

// A feature as shown on the sheet: {label, text, abilityBonus, silver}.
// Plain strings are shown as they are. An object entry is "Name, text [+1 Ability]. Note",
// with any {d10+presence} / {TABLE} rolls in its text filled in.
function describeFeature(label, entry, abilities) {
    if (typeof entry !== 'object' || entry === null || entry.text === undefined) {
        return {label, text: entry, name: null, items: null, abilityBonus: {}, silver: 0};
    }
    const bonus = entry.abilityBonus || {};
    const bonusText = Object.entries(bonus)
        .map(([k, v]) => `${formatModifier(v)} ${k.charAt(0).toUpperCase()}${k.slice(1)}`).join(', ');
    const items = fillRolls(entry.text, abilities);
    let text = `${entry.name}, ${items}`;
    if (bonusText) text += ` [${bonusText}]`;
    if (entry.note) text += `. ${entry.note}`;
    return {label, text, name: entry.name, items, abilityBonus: bonus, silver: entry.silver || 0};
}

// Fills in the rolls written in braces in a feature's text:
//   {d4}             -> a d4 roll
//   {d10+presence}   -> d10 + that ability (minimum 1)
//   {HATS}           -> a roll on that table
function fillRolls(text, abilities) {
    return text.replace(/\{([^}]+)\}/g, (whole, inside) => {
        const dice = /^d(\d+)(?:\+([a-z]+))?$/.exec(inside);
        if (dice) {
            const ability = dice[2];
            if (ability && !ABILITY_KEYS.includes(ability)) throw new Error(`Unknown ability in ${whole}`);
            const total = roll(parseInt(dice[1])) + (ability ? abilities[ability] : 0);
            return String(ability ? Math.max(1, total) : total);
        }
        const result = rollOnTable(inside);
        return typeof result === 'object' && result !== null ? (result.name || JSON.stringify(result)) : result;
    });
}

// Tables named in braces in a table's entries, e.g. {HATS} in the Barnacle packs
function tablesInText(key) {
    return (DICE_TABLES[key]?.entries || []).flatMap(entry =>
        [...((entry && entry.text) || '').matchAll(/\{([A-Z_]+)\}/g)].map(m => m[1]));
}

// HP and Devil's Luck dice: "d8" or "d2+1". House rules raise the die roll; the +N is added after.
function rollClassDie(die, useHouseRules) {
    const {sides, plus} = parseDieExpression(die);
    return rollHighSided(sides, useHouseRules) + plus;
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
    const capacity = document.getElementById('capacity');
    if (capacity) capacity.textContent = capacityText(character);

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

// "8 + Strength (+1) = 9 items"
function capacityText(character) {
    return `8 + Strength (${formatModifier(getFinalAbilities(character).strength)}) = ${getCarryingCapacity(character)} items`;
}

// Packs as one line each: "Pack 6: 4 ASH (D4)"
function packsText(character) {
    return character.packs.map(p => `${p.name}: ${p.items}`).join('\n');
}

function renderCharacter(character) {
    const set = (id, text) => { document.getElementById(id).textContent = text; };

    set('charName', character.name);
    set('charClass', character.subclass
        ? `${character.charClass.name} (${character.subclass.name})`
        : character.charClass.name);
    renderAbilities(character);
    set('omens', character.devilsLuck);
    set('silver', character.silver);
    set('weapon', character.weapon);
    set('clothing', character.clothing);
    set('hat', character.hat);
    set('container', character.container);
    set('cheapGear', character.cheapGear);
    set('fancyGear', character.fancyGear);
    const packSection = document.getElementById('packSection');
    if (packSection) {
        packSection.style.display = character.packs.length ? 'block' : 'none';
        set('packs', packsText(character));
    }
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
    if (character.subclass) {
        classHtml += `<p><strong>Subclass:</strong> ${character.subclass.name}`;
        if (character.subclass.note) classHtml += `. ${character.subclass.note}`;
        classHtml += `</p>`;
    }
    character.features.forEach(f => {
        classHtml += `<p><strong>${f.label}:</strong> ${f.text}</p>`;
    });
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

// Books ticked in the class filter (Core, Down Among the Dead, Cabin Fever, Custom).
// null (all classes) if the page has no class filter.
function selectedBooks() {
    const boxes = [...document.querySelectorAll('.book-checkbox')];
    if (!boxes.length) return null;
    return boxes.filter(box => box.checked).map(box => box.value);
}

function generateCharacter() {
    currentCharacter = rollCharacter({
        useHouseRules: document.getElementById('houseRulesCheckbox')?.checked || false,
        useLandlubber: document.getElementById('landlubberCheckbox')?.checked || false,
        books: selectedBooks()
    });
    renderCharacter(currentCharacter);
}

// ==================== HELPER FUNCTIONS ====================

// Ability score -> modifier, from the Pirate Borg ability table:
// 1-4: -3, 5-6: -2, 7-8: -1, 9-12: 0, 13-14: +1, 15-16: +2, 17-20: +3
function calculateModifier(abilityScore) {
    if (abilityScore <= 4) return -3;
    if (abilityScore <= 6) return -2;
    if (abilityScore <= 8) return -1;
    if (abilityScore <= 12) return 0;
    if (abilityScore <= 14) return 1;
    if (abilityScore <= 16) return 2;
    return 3;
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
        capacity: currentCharacter ? capacityText(currentCharacter) : '',
        packs: currentCharacter ? packsText(currentCharacter) : '',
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

    // Class filter: at least one book must stay ticked
    document.querySelectorAll('.book-checkbox').forEach(box => {
        box.addEventListener('change', function() {
            const note = document.getElementById('classBooksNote');
            if (selectedBooks().length === 0) {
                this.checked = true;
                note.textContent = 'At least one book must be selected.';
            } else {
                note.textContent = '';
            }
        });
    });

    // Load the data files, then roll the first character
    const generateBtn = document.getElementById('generateBtn');
    generateBtn.disabled = true;
    loadData()
        .then(() => {
            generateBtn.disabled = false;
            // Show how many classes each book has, e.g. "Core (6)"
            document.querySelectorAll('.book-count').forEach(span => {
                span.textContent = `(${classesFromBooks([span.dataset.book]).length})`;
            });
            generateCharacter();
        })
        .catch(error => {
            // Browsers block loading data files from a file:// page
            const hint = location.protocol === 'file:'
                ? ' Open the page through a web server instead, e.g. run "python3 -m http.server" in this folder and go to http://localhost:8000.'
                : '';
            document.getElementById('charName').textContent = 'Could not load the game data.' + hint;
            console.error(error);
        });
});

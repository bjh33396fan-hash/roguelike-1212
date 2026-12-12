// ROLE: the story of EMBERLINE as data — why the last ember train runs,
// what waits at the end of the line, the conductor who came before you,
// act interludes, boss confrontations, chained station events, endings
// and the first-battle tutorial. Engines and renderers read these rows;
// every beat is skippable and never blocks a decision for long.
'use strict';
const STORY = {
  opening: {
    kicker: 'THE LAST DEPARTURE',
    title: 'Why the train still runs',
    body: 'The ash took the sun a century ago, then the cities, then every '
      + 'station but one. The Emberline is the last train still crossing '
      + 'the ash desert, and you are its conductor and its stoker.\n\n'
      + 'Your furnace does not burn coal. It burns possibility: every '
      + 'card in your hand is a thing you could do — or fuel. Burn a card '
      + 'and the fire gives you energy and Ember. Keep it, and it may save '
      + 'your life. That choice, fifteen floors of it, is the whole job.\n\n'
      + 'At the end of the line waits the Ashen Terminus, the station '
      + 'that eats trains. Reach it, break it, and dawn can come back. '
      + 'Fail, and somewhere a conductor who looks like you lights a match.\n\n'
      + 'Two conductors still answer the bell: Ash, who drives hot and '
      + 'direct, and Mara of the Night Mail, carrying letters the ash '
      + 'could not burn. Whoever takes the throttle, the stations will '
      + 'remember what you did at the last one — a ticket kept, a signal '
      + 'mended, an ember planted — and answer for it down the line.',
    button: 'Stoke the furnace ▶',
  },
  acts: {
    2: {
      kicker: 'ACT II · THE RUST YARDS',
      title: 'The conductor before you',
      body: 'Past the ash flats the track runs through the rust yards, '
        + 'where dead engines rust in rows like pews. The signal lamps '
        + 'here still change for a train that burned down in 1911.\n\n'
        + 'Your predecessor never arrived. His timetable is in your '
        + 'pocket, his handwriting in the margins: "It knows my name. '
        + 'Do not answer when the platform calls yours." Somewhere ahead '
        + 'he is still on duty — the Ashen Conductor, punching tickets '
        + 'for the Terminus now. The Coal Dragon nests in his tender '
        + 'car, and the Station Master stamps every timetable DEAD.\n\n'
        + 'His other margin notes read like a firing drill: burn in '
        + 'chains, let the furnace reach white heat, ring the driver\'s '
        + 'bell third, answer an echo second, and trust a Departure card '
        + 'to ripen with the clock. Mara\'s postmarks and return receipts '
        + 'say the same in her hand: the mail, too, arrives in order.',
      button: 'Into the rust yards ▶',
    },
    3: {
      kicker: 'ACT III · THE BLACK TERMINUS',
      title: 'The station that eats trains',
      body: 'The ash falls upward here. Every window of your train shows '
        + 'a different year, and in all of them the platform is crowded '
        + 'with passengers who never got off.\n\n'
        + 'The Terminus was built to be the end of every journey, and it '
        + 'took the job literally: it swallows trains, crews and names, '
        + 'and burns them in a furnace the size of a cathedral — the '
        + 'Black Sun Engine at its heart. One of the two will be waiting '
        + 'at floor 15. Your predecessor\'s last margin note says only: '
        + '"Burn the right cards."',
      button: 'Face the black terminus ▶',
    },
  },
  bossIntro: {
    ashen_terminus: {
      kicker: 'FLOOR 15 · THE END OF THE LINE',
      title: 'THE ASHEN TERMINUS',
      body: 'The station unfolds around the track like a mouth learning '
        + 'a word. A thousand departure boards flip at once, and every '
        + 'one of them lists your name, your train, and a time: NOW.\n\n'
        + '"ALL PASSENGERS MUST ALIGHT," says the station, in your '
        + 'predecessor\'s voice. "THE LINE ENDS. THE FIRE GOES OUT. '
        + 'THANK YOU FOR TRAVELLING."\n\n'
        + 'You open the furnace door. "Not this train."',
      button: 'Burn everything ▶',
    },
    black_sun_engine: {
      kicker: 'FLOOR 15 · THE END OF THE LINE',
      title: 'THE BLACK SUN ENGINE',
      body: 'Behind the last platform hangs the thing the Terminus '
        + 'worships: a locomotive the size of a cathedral, burning a '
        + 'black sun in its boiler. It ate the daylight a century ago '
        + 'and has been hungry ever since.\n\n'
        + 'Its whistle sounds like every name it ever swallowed, read '
        + 'aloud at once. Yours is in there. So is your predecessor\'s.\n\n'
        + 'You open the furnace door. "Then choke on this."',
      button: 'Burn everything ▶',
    },
  },
  // Lines spoken when a named foe first blocks the line.
  foeLines: {
    ashen_conductor: '"Tickets, please." The Ashen Conductor wears your '
      + 'predecessor\'s face, and his punch is hungry.',
    widow_of_the_line: 'The Widow of the Line has waited at this platform '
      + 'since 1911. She is done waiting.',
    iron_abbot: 'The Iron Abbot rings his boiler-bell for the last train. '
      + 'He intends it to be yours.',
    boiler_knight: 'A knight of the old line, still guarding a crossing '
      + 'that no longer exists.',
    coal_dragon: 'The Coal Dragon nests in the tender car of a train '
      + 'that burned in 1911. It remembers the taste of conductors.',
    station_master: '"No departures," says the Station Master, stamping '
      + 'your timetable with a date a century dead. "Not yours."',
    mother_of_sparks: 'The Mother of Sparks folds her burning wings '
      + 'around a clutch of ember eggs. Every one is a name.',
    night_porter: 'The Night Porter carries luggage nobody packed, '
      + 'for passengers nobody can see. He wants your bag too.',
    furnace_mimic: 'That is not your furnace. That is not your furnace. '
      + 'It opens its door anyway, and smiles with your fire.',
    pocket_gnome: 'The Pocket Gnome has your spare key, your loose '
      + 'change, and strong opinions about both.',
    tender_of_ash: 'The Tender of Ash keeps the dead engines fed, '
      + 'one shovelful of names at a time.',
    ash_miller: 'The Ash Miller grinds the desert between two millstones '
      + 'and sells the flour back to the wind.',
    mirror_porter: 'The Mirror Porter carries your reflection to a '
      + 'platform you have not reached yet. It is already tired.',
    dawn_eater: 'The Dawn Eater has swallowed every sunrise since the '
      + 'ash fell. It can hear yours coming.',
    night_dispatcher: '"All trains are cancelled," says the Night '
      + 'Dispatcher, chalking your name off the board. "Especially yours."',
    cinder_archivist: 'The Cinder Archivist files every burned card '
      + 'by name. Yours has its own drawer.',
    platform_usher: 'The Platform Usher shows you to a seat that has '
      + 'been empty for a century. It is still warm.',
    soot_ferret: 'The Soot Ferret has stolen three tickets and a '
      + 'sandwich. It regrets nothing.',
    siding_sprite: 'The Siding Sprite lives in the trains that never '
      + 'left. It waves at every one that does.',
    ash_badger: 'The Ash Badger digs through cinders for yesterday\'s '
      + 'lunches and tomorrow\'s grudges.',
    rivet_crab: 'The Rivet Crab wears the hull of a wrecked engine '
      + 'and clicks like a timetable.',
    switch_witch: 'The Switch Witch throws every lever twice: once '
      + 'for the train, once for the curse.',
    signal_harpy: 'The Signal Harpy nests on the gantry and screams '
      + 'the departures in the wrong order.',
    kiln_hound: 'The Kiln Hound sleeps in the furnace and dreams '
      + 'in sparks. Do not whistle.',
    cinder_duchess: 'The Cinder Duchess holds court in a burnt '
      + 'first-class carriage. Bow, or burn.',
    engine_ghost: 'The Engine Ghost is the train that never arrived, '
      + 'still arriving, forever.',
    coal_baron: '"Every lump on this line is mine," says the Coal '
      + 'Baron, counting your deck like coin.',
    mother_of_signals: 'The Mother of Signals raised every lamp on '
      + 'the line. She is disappointed in all of them.',
  },
  victory: {
    ashen_terminus: 'The departure boards go blank, one by one, like '
      + 'eyes closing. The station folds its mouth shut forever, and '
      + 'behind it — impossible, ordinary, gold — the sun comes up over '
      + 'the ash desert for the first time in a hundred years.\n\n'
      + 'On the empty platform stands your predecessor, hat in his '
      + 'hands, finally off duty. "Good run, conductor," he says, and '
      + 'is gone before the light reaches him.',
    black_sun_engine: 'The black sun cracks like an egg. Daylight pours '
      + 'out of the boiler in a slow golden flood, and the great engine '
      + 'settles onto the rails, cold and ordinary and dead.\n\n'
      + 'Every name it swallowed comes back as birdsong. Yours. Your '
      + 'predecessor\'s. The whole line, free at last — and your little '
      + 'train, still burning, rolls into the morning.',
  },
  defeat: 'The train stops between stations, the way all of them stop: '
    + 'quietly, and then forever. Ash covers the windows. The furnace '
    + 'ticks as it cools.\n\n'
    + 'Somewhere down the line, a new conductor who looks like you '
    + 'wakes on an empty platform, a timetable in their pocket, your '
    + 'handwriting in the margins. The line is patient. It can wait '
    + 'for the next match to be lit.',
};
// Chained events: a choice in one station changes what another station
// offers later in the same run. `flag` is set by an event choice (the
// ['flag', name] effect in data-world.js); when the player later reaches
// `event` carrying that flag, a third choice appears.
const EVENT_CHAINS = [
  {
    flag: 'child_ticket', event: 'last_passenger',
    label: 'Show her the child\'s ticket',
    result: 'Her knitting stops. "She gave you that? Then the line has '
      + 'already decided." She presses a relic into your hand and tells '
      + 'you the Terminus\'s true name.',
    fx: [['relic', 1], ['heal', 10]],
  },
  {
    flag: 'heard_her_story', event: 'widows_platform',
    label: 'Tell her what the last passenger said',
    result: 'You repeat the story word for word. The widow laughs for '
      + 'the first time since 1911, and the platform lets her go.',
    fx: [['maxHp', 10], ['heal', 14]],
  },
  {
    flag: 'inspector_stamp', event: 'broken_signal',
    label: 'Show the inspector\'s stamp',
    result: 'The signal arm salutes your stamped hand and swings to '
      + 'green. The whole line ahead runs clear and generous.',
    fx: [['gold', 60], ['upgrade', 1]],
  },
  {
    flag: 'garden_planted', event: 'dawn_platform',
    label: 'Show the dawn your planted ember',
    result: 'Your ember answers the horizon, row by row, until the '
      + 'whole garden stands lit behind you like a second sunrise.',
    fx: [['maxHp', 10], ['heal', 16]],
  },
  {
    flag: 'read_timetable', event: 'porters_lodge',
    label: 'Find your coat by its departure time',
    result: 'Third hook from the left. In the pocket: a relic, and a '
      + 'note in your handwriting — "you made it further this time."',
    fx: [['relic', 1], ['upgrade', 1]],
  },
  {
    flag: 'mara_seat', event: 'maras_platform',
    label: 'Tell Mara her seat kept you warm',
    result: 'Mara laughs and hangs her spare lantern on your belt. '
      + '"Then the mail rides with you now. Do not drop it."',
    fx: [['relic', 1], ['heal', 12]],
  },
  {
    flag: 'signal_fixed', event: 'signal_box',
    label: 'Pull the lever you repaired',
    result: 'The track you mended answers. A supply car you never '
      + 'coupled rolls out of the ash, loaded and yours.',
    fx: [['relic', 1], ['potion', 1]],
  },
  {
    flag: 'mail_sorted', event: 'dawn_signal_tower',
    label: 'Deliver the warm envelope',
    result: 'The envelope opens itself in the signal light: a relic, '
      + 'and a timetable with tomorrow finally printed on it.',
    fx: [['relic', 1], ['heal', 10]],
  },
  {
    flag: 'locker_key', event: 'dawn_signal_tower',
    label: 'Unlock the tower with the locker key',
    result: 'The key you never took turns anyway. Inside, the dawn '
      + 'lens waits, polished by a hundred years of waiting.',
    fx: [['upgrade', 1], ['gold', 50]],
  },
];
function chainChoiceFor(eventId) {
  if (!G.run || !G.run.flags) return null;
  return EVENT_CHAINS.find(c => c.event === eventId && G.run.flags[c.flag]) || null;
}
// First-battle tutorial: five short beats, shown one at a time over the
// fight, skippable, and remembered between runs.
const TUTORIAL_STEPS = [
  ['READ THE INTENT', 'The badge over each foe shows what it will do '
    + 'next — attack, guard, curse. Plan around it before you spend a card.'],
  ['PLAY OR BURN', 'Click a card to play it for its cost. Or press '
    + '🔥 BURN A CARD and pick a card to feed the furnace: +1 energy, '
    + '+1 Ember, and your attacks hit harder. The burned card is gone '
    + 'for this battle.'],
  ['EMBER IS DAMAGE', 'Every point of Ember adds +1 damage to every '
    + 'attack. Burn two cards, then land your biggest attack — the PLAN '
    + 'line prices the chain for you.'],
  ['CHAINS PAY OUT', 'Burn 2+ cards for a BURN CHAIN, reach 6 Ember for '
    + 'WHITE HEAT, play Combo cards third, Echo cards second, and let '
    + 'Departure cards ripen to turn 5 — the banner tells you it landed.'],
  ['END THE TURN', 'When your energy is spent, press END TURN (key E). '
    + 'Block resets each turn, so spend it or lose it. Good luck, conductor.'],
];

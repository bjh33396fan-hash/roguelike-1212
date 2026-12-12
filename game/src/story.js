// ROLE: the story of EMBERLINE as data — why the last ember train runs,
// three conductors with arcs of their own, the predecessor still on duty,
// three acts that foreshadow whichever boss waits at floor 15, seventeen
// chained station events whose choices echo in the ending ledger, boss
// confrontations, victory and defeat codas, and the tutorial. Engines
// and renderers read these rows; every beat is skippable.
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
      + 'Three conductors still answer the bell: Ash, who drives hot and '
      + 'direct, Mara of the Night Mail, carrying letters the ash '
      + 'could not burn, and Wren of the Signal Tower, who kept every '
      + 'signal green for a train that never came. Whoever takes the '
      + 'throttle, the stations will '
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
        + 'car, and the Station Master stamps every timetable DEAD. '
        + 'Beyond them the deep line crowds in: ember warlords, ash '
        + 'abbesses, a coal leviathan under the ballast — a hundred '
        + 'haunters now, and every siding a station with a choice.\n\n'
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
        + 'Now you understand the whole century: the Terminus does '
        + 'not eat trains. It hires their conductors, one surrendered '
        + 'name at a time, and your predecessor — who taught you the '
        + 'shovel, the timetable, the rule about naming cards — has '
        + 'been punching its tickets ever since. Break the station, '
        + 'and he is finally off duty. Lose, and the boards flip to '
        + 'a new name: yours.\n\n'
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
        + 'Now you understand the whole century: the Engine does not '
        + 'burn coal, or cards, or even daylight. It burns names, and '
        + 'a conductor who surrenders theirs becomes its stoker '
        + 'forever. Your predecessor has fed it for a hundred years. '
        + 'Crack the black sun, and every name comes back. Lose, and '
        + 'the whistle learns one more.\n\n'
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
    ember_warlord: '"This stretch of line pays me in coal," says the '
      + 'Ember Warlord. "You will pay in full."',
    ashen_abbess: 'The Ashen Abbess keeps the timetable of the dead. '
      + 'Your name is pencilled in, lightly.',
    coal_leviathan: 'Something vast uncoils from the tender siding. '
      + 'The Coal Leviathan has eaten whole trains for less.',
    dawn_inquisitor: '"Confess the sunrise," says the Dawn Inquisitor, '
      + 'raising a lamp like a verdict.',
    mother_of_ash: 'The Mother of Ash gathers every cinder the line '
      + 'ever shed. She has come for yours.',
    terminus_warden: '"No one leaves the terminus," says its Warden, '
      + 'locking a gate that was never open.',
    night_conductor: 'The Night Conductor punches tickets on the '
      + 'train behind yours. It is catching up.',
    last_signalman: 'The Last Signalman has held the red lamp for a '
      + 'century. He will not lower it for you.',
  },
  // Bosses talk through the fight, and what they say reads the board:
  // your Ember, your wounds, their phases, the tightening timetable.
  bossLines: {
    ashen_terminus: {
      phase2: '"ALL PASSENGERS MUST ALIGHT," says the station, in your '
        + 'predecessor\'s voice. Every door on the platform opens at once.',
      phase3: '"LAST DEPARTURE," the boards spell, in letters of ash. '
        + '"NO RETURNS. NO EXCHANGES. NO NAMES KEPT."',
      emberHigh: '"Such a bright fire," says the Terminus. "The '
        + 'platform lights have missed company."',
      playerLow: '"Your name is already printed," it says, almost '
        + 'kindly. "Alight, and the hurting stops."',
      bossLow: 'The departure boards stutter. Somewhere inside the '
        + 'station, a man is shouting your name — warning, or welcome?',
      enrage: 'Every clock in the station strikes at once. The '
        + 'timetable tightens around your throat.',
    },
    black_sun_engine: {
      phase2: 'The black sun cracks wider. Daylight leaks out like '
        + 'steam, and the Engine drinks it through every rivet.',
      phase3: '"ECLIPSE," whistles the Engine, in your predecessor\'s '
        + 'voice. The ash desert goes dark at noon that never was.',
      emberHigh: '"MORE," says the Black Sun Engine, leaning toward '
        + 'your furnace. "YOU BURN SO BRIGHTLY. SHARE."',
      playerLow: '"YOUR NAME IS ALMOST FUEL," it says. "ONE MORE '
        + 'SHOVELFUL AND THE WHISTLE SINGS IT."',
      bossLow: 'Cracks of real morning run across the black sun. '
        + 'The Engine\'s rhythm falters — it has forgotten this sound.',
      enrage: 'The boiler pressure climbs past every red line ever '
        + 'painted. The Engine will not be outwaited.',
    },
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
  // Each conductor carries a private reason down the line; the opening,
  // both act interludes and the ending speak to it, so Ash, Mara and Wren
  // are three tellings of the same last run, not three stat blocks.
  conductors: {
    ash: {
      epithet: 'the stoker who would not bank the fire',
      opening: 'You are Ash. You were nine when the ash took the sun, '
        + 'and you have kept one furnace lit every night since — first '
        + 'a kitchen stove, then a signal hut, now this train. People '
        + 'call it stubbornness. You call it the job: while one fire '
        + 'burns on the line, the dark has not won yet.',
      act2: 'The rust yards know you. You stoked half these dead '
        + 'engines as a boy, and their boilers tick as you pass, '
        + 'cooling a century too late. Your predecessor taught you '
        + 'the shovel work here. He also taught you the rule he broke: '
        + 'never burn a card you cannot name.',
      act3: 'Your hands know this furnace better than your own name. '
        + 'Good. The Terminus trades in names, and yours is the one '
        + 'coin you refuse to spend. Feed it possibilities instead — '
        + 'you have a whole deck of them, and a fire that has never '
        + 'once gone out on your watch.',
      victory: 'Ash banks the furnace for the first time in his life — '
        + 'not out, never out, just low and content — and sleeps in '
        + 'the cab while the morning does the driving.',
      defeat: 'The furnace Ash kept lit for forty years cools with '
        + 'his hands still on the shovel. Somewhere a nine-year-old '
        + 'wakes, strikes a match, and refuses, again, to bank the fire.',
    },
    mara: {
      epithet: 'the night mail, delivered at last',
      opening: 'You are Mara of the Night Mail. For thirty years you '
        + 'have carried letters the ash could not burn — apologies, '
        + 'promises, one marriage proposal still warm — to stations '
        + 'that no longer exist. Tonight the last letter in your bag '
        + 'is addressed to the Terminus itself, and you mean to '
        + 'deliver it in person.',
      act2: 'Every siding here owes you postage. The rust-yard '
        + 'engines carry your postmarks on their flanks, and the '
        + 'Station Master stamps DEAD on timetables you once '
        + 'delivered by hand. Your predecessor sorted mail beside '
        + 'you, the winter the line went dark. His last letter is '
        + 'still in your bag, unopened. It is not addressed to you.',
      act3: 'The Terminus has been returning your mail for a century, '
        + 'stamped ADDRESSEE GONE. Tonight you knock. Thorns on the '
        + 'boiler, a deck like a sorted bundle, and one envelope '
        + 'that has waited longer than the dark: whatever answers '
        + 'the door, the delivery gets made.',
      victory: 'Mara delivers the last letter to an empty platform, '
        + 'gets a signature from the sunrise, and opens her '
        + 'predecessor\'s envelope at last. It says: "Knew you would '
        + 'make the run. Kettle is on. — E."',
      defeat: 'The mail bag is found years later, dry inside, every '
        + 'letter intact — all but one, which the ash keeps. '
        + 'Somewhere a girl with a satchel starts walking the line, '
        + 'and the stations begin, again, to expect her.',
    },
    wren: {
      epithet: 'the signal keeper who held the road',
      opening: 'You are Wren of the Signal Tower. For forty years you '
        + 'have pulled the levers, trimmed the lamps and set every '
        + 'signal green for a train that never came — because the one '
        + 'night you set them red, a century ago, is the night the ash '
        + 'took the sun. Tonight you leave the tower, climb into the '
        + 'cab yourself, and drive the road you have been holding open.',
      act2: 'The rust yards run on your signals still: dead engines '
        + 'wait at your reds, patient as cattle. Your predecessor '
        + 'taught you the lever frame here, and the rule under all the '
        + 'rules — a signal is a promise. Somewhere ahead he is '
        + 'breaking his, punching tickets for the station that eats '
        + 'trains. You mean to set him green one last time.',
      act3: 'Every lamp on the line behind you burns green, a road '
        + 'held open all the way home. The Terminus wants the last '
        + 'signal set red forever, the road closed, the promise '
        + 'broken. You have a wall of Block, a deck like a lever '
        + 'frame, and forty years of practice at holding. Hold.',
      victory: 'Wren sets the last signal green, watches the dawn '
        + 'come down the line she held open, and finally — finally — '
        + 'lets the levers rest. The tower lamp stays lit. Some roads '
        + 'you keep green out of love, not fear.',
      defeat: 'The tower stands dark for the first time in a '
        + 'century, levers mid-pull, one lamp still green. Somewhere '
        + 'a child climbs the stairs, reads the logbook, and starts '
        + 'trimming lamps — because a signal is a promise.',
    },
  },
  // The boss is chosen at departure and foreshadowed all run: each act
  // interlude ends by naming what waits, so floor 15 is a payoff, not
  // a surprise. The predecessor's fate is the thread through both.
  bossForeshadow: {
    ashen_terminus: {
      act2: 'And under the rust, a sound like a thousand departure '
        + 'boards flipping in their sleep. The Ashen Terminus is '
        + 'dreaming of your arrival, and it has already printed '
        + 'your name on the board. Your predecessor answers its '
        + 'bell now. You mean to ring him off duty.',
      act3: 'The boards all say NOW. The station that eats trains '
        + 'has your predecessor\'s voice, his punch, his patience — '
        + 'and it has been rehearsing your arrival for fifteen '
        + 'floors. Whatever it offers you at the platform edge, '
        + 'do not alight.',
    },
    black_sun_engine: {
      act2: 'At night the rust yards glow faintly from inside the '
        + 'dead boilers, all of them ticking toward one rhythm. '
        + 'Something at the end of the line is stoking them in '
        + 'their sleep: the Black Sun Engine, the locomotive that '
        + 'ate the daylight, still hungry, still counting names.',
      act3: 'The dark here has a heartbeat, and it is a boiler '
        + 'pressure gauge climbing. The Black Sun Engine burned '
        + 'your predecessor\'s name for fuel and kept his voice '
        + 'for the whistle. Yours is next on the manifest — '
        + 'unless the fire in your cab burns brighter.',
    },
  },
  // Defeat reads differently by how far the line let you get.
  defeatByAct: {
    1: 'The ash flats keep the train. It is not the first wreck '
      + 'out here, only the newest, and the crows are already '
      + 'learning its name.',
    2: 'The rust yards add one more engine to their rows of pews. '
      + 'The signal lamps change for it once, politely, and then '
      + 'never again.',
    3: 'So close that the departure boards had already flipped to '
      + 'your name. The Terminus keeps the timetable, the train, '
      + 'and — for now — the dawn.',
  },
  // What the stations remember: every chain flag the run set is read
  // back in the ending, so choices made at floor 3 are answered at 15.
  chainEchoes: {
    child_ticket: 'a child\'s ticket, still warm',
    heard_her_story: 'a story carried word for word',
    inspector_stamp: 'an inspector\'s stamp, honoured',
    garden_planted: 'an ember garden, lit behind you',
    read_timetable: 'a timetable read to the last margin',
    mara_seat: 'a seat kept warm for Mara',
    signal_fixed: 'a signal mended by your own hands',
    mail_sorted: 'the night mail, sorted and delivered',
    locker_key: 'a locker key that turned anyway',
    read_low_timetable: 'a departure caught exactly on time',
    rang_foundry_bell: 'a foundry bell, answered in harmony',
    well_answered: 'a knock from the well, answered kindly',
    ate_widow_soup: 'seconds at the coal widow\'s table',
    saw_dawn: 'a dawn glimpsed, and believed',
    hatched_moth: 'a moth hatched and set among the palms',
    recovered_mail: 'a dawn parcel, filed at last',
    took_signal_key: 'the signalman\'s key, used as intended',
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
  // Gen20 chains: the new stations remember each other too.
  {
    flag: 'read_low_timetable', event: 'sunken_platform',
    label: 'Wait for your on-time departure',
    result: 'A train sighs up out of the ash, exactly on schedule. '
      + 'The conductor nods like an old colleague and hands you a parcel.',
    fx: [['relic', 1], ['heal', 10]],
  },
  {
    flag: 'rang_foundry_bell', event: 'ash_choir_loft',
    label: 'Answer the bell with the hymn',
    result: 'Bell and choir find the same note. The whole loft '
      + 'brightens, and something bright falls from the rafters.',
    fx: [['relic', 1], ['upgrade', 1]],
  },
  {
    flag: 'well_answered', event: 'last_water_tower',
    label: 'Draw water for whoever knocked',
    result: 'You lower a full bottle into the dark below the tower. '
      + 'Something drinks, sighs, and leaves gold on the rim.',
    fx: [['gold', 70], ['heal', 10]],
  },
  {
    flag: 'ate_widow_soup', event: 'coal_widows_kitchen',
    label: 'Ask for seconds',
    result: 'She ladles without looking up. "Knew you would," she says. '
      + 'The second bowl is even better.',
    fx: [['heal', 18], ['maxHp', 6]],
  },
  {
    flag: 'saw_dawn', event: 'dawn_observatory',
    label: 'Look again, longer',
    result: 'Gold again — and this time it stays a breath longer. '
      + 'The telescope is warm when you step back.',
    fx: [['upgrade', 1], ['heal', 12]],
  },
  {
    flag: 'hatched_moth', event: 'glasshouse_station',
    label: 'Release your moth among the palms',
    result: 'It joins the drifting hats of light, then returns with '
      + 'a gift held in six tiny legs.',
    fx: [['relic', 1], ['potion', 1]],
  },
  {
    flag: 'recovered_mail', event: 'night_mail_office',
    label: 'File the dawn parcel',
    result: 'The office accepts it with a stamp like a small sunrise. '
      + 'Mara will hear of this. Mara always hears.',
    fx: [['gold', 60], ['upgrade', 1]],
  },
  {
    flag: 'took_signal_key', event: 'dawn_signal_tower',
    label: 'Try the signalman\u2019s key',
    result: 'It fits. Of course it fits. Inside: a lens, a ledger, '
      + 'and a note — BACK BY DAWN, underlined twice.',
    fx: [['relic', 1], ['gold', 40]],
  },
];
// Story assembly: the shared spine plus this conductor's arc and this
// run's boss, so the same interlude never reads identically twice.
function conductorArc() {
  const id = G.run && G.run.conductor ? G.run.conductor : 'ash';
  return STORY.conductors[id] || STORY.conductors.ash;
}
function storyOpening() {
  return { ...STORY.opening,
    body: STORY.opening.body + '\n\n' + conductorArc().opening };
}
function storyAct(act) {
  const card = STORY.acts[act];
  if (!card) return null;
  const arc = conductorArc();
  const fore = G.run && STORY.bossForeshadow[G.run.bossId];
  const extra = [act === 2 ? arc.act2 : arc.act3,
    fore ? fore[act === 2 ? 'act2' : 'act3'] : ''].filter(Boolean);
  return { ...card, body: card.body + '\n\n' + extra.join('\n\n') };
}
function chainEchoes() {
  if (!G.run || !G.run.flags) return [];
  return Object.keys(STORY.chainEchoes)
    .filter(flag => G.run.flags[flag])
    .map(flag => STORY.chainEchoes[flag]);
}
function storyEnding(won) {
  const r = G.run;
  const arc = conductorArc();
  const parts = [won ? STORY.victory[r.bossId]
    : (STORY.defeatByAct[r.act] || '') + '\n\n' + STORY.defeat];
  const echoes = chainEchoes();
  if (echoes.length) {
    parts.push('The line remembers what you did along it: '
      + echoes.join('; ') + '. No station on the Emberline '
      + 'forgets a conductor who kept faith with it.');
  }
  parts.push(won ? arc.victory : arc.defeat);
  return parts.join('\n\n');
}
function chainChoiceFor(eventId) {
  if (!G.run || !G.run.flags) return null;
  return EVENT_CHAINS.find(c => c.event === eventId && G.run.flags[c.flag]) || null;
}
// First-ride tutorial: eight short beats over the first battle —
// intents, burn, Ember, chains, potions and relics, the map, the
// reward choice, and ending the turn. Skippable, remembered between
// runs, and replayable any time from the title screen.
const TUTORIAL_STEPS = [
  ['READ THE INTENT', 'The badge over each foe shows what it will do '
    + 'next — red attack, blue guard, gold stoke, violet hex. Plan '
    + 'around it before you spend a card. Bosses change phase at half '
    + 'and quarter health, with signature intents of their own.'],
  ['PLAY OR BURN', 'Click a card to play it for its cost. Or press '
    + '🔥 BURN A CARD (key B) and pick a card to feed the furnace: '
    + '+1 energy, +1 Ember, and your attacks hit harder. The burned '
    + 'card is gone for this battle — even a curse burns clean.'],
  ['EMBER IS DAMAGE', 'Every point of Ember adds +1 damage to every '
    + 'attack. Burn two cards, then land your biggest attack — the PLAN '
    + 'line prices the whole chain for you before you commit.'],
  ['CHAINS PAY OUT', 'Burn 2+ cards for a BURN CHAIN, reach 6 Ember for '
    + 'WHITE HEAT, play Echo cards second, Combo cards third, and let '
    + 'Departure cards ripen to turn 5. The chain bar on the left '
    + 'counts every chain live; a glowing CHAIN LIVE card is armed.'],
  ['POTIONS & RELICS', 'Potions (keys A/S/D) are free actions — drink '
    + 'before the big turn, not after. Relics trigger on their own: '
    + 'hover any icon in the top bar to read what it does, and the '
    + 'pause menu opens the full codex mid-run.'],
  ['THE MAP IS A CHOICE', 'After the fight, the map offers rooms on '
    + 'rails: battles for cards, elites for relics, rests to heal or '
    + 'upgrade, shops, events with long memories, treasure. The name '
    + 'plates say where each line goes — pick your risk.'],
  ['TAKE THE CARD THAT FITS', 'Rewards offer cards from a 332-card '
    + 'pool. A FITS tag marks cards that feed a chain you already run; '
    + 'skipping is allowed and often right. A lean deck burns hotter.'],
  ['END THE TURN', 'When your energy is spent, press END TURN (key E). '
    + 'Block resets each turn, so spend it or lose it. Fifteen floors, '
    + 'three acts, one station that eats trains. Good luck, conductor.'],
];

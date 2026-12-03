// The word bank: every round of DOUBLE DUTY is one of these words.
// Each entry is a single English word with TWO unrelated meanings.
//   w    — the answer, upper case
//   c1   — clue for the first meaning
//   c2   — clue for the second meaning
//   why  — one line shown when the word is found, explaining both meanings
//   d    — difficulty: 1 easy (rounds 1-3), 2 medium (rounds 4-7), 3 hard (rounds 8-10)
// All 60 entries are hand-written for this game; nothing is fetched from a network.

export const WORDS = [
  // ---- Easy (d: 1) ----
  { w: "BANK", c1: "Where you keep your money", c2: "The grassy edge of a river", why: "A bank holds your money — and a river bank holds back the water.", d: 1 },
  { w: "BAT", c1: "A flying mammal that sleeps upside down", c2: "What a baseball player swings", why: "A bat flies at night — and a bat hits home runs.", d: 1 },
  { w: "BOW", c1: "A ribbon tied in a loop", c2: "To bend forward in respect", why: "You tie a bow on a gift — and take a bow on stage.", d: 1 },
  { w: "FAIR", c1: "Honest and just", c2: "A carnival with rides and games", why: "A fair judge is honest — and a fairground is full of rides.", d: 1 },
  { w: "ROCK", c1: "A hard stone", c2: "Loud guitar music", why: "A rock is a stone — and rock is loud guitar music.", d: 1 },
  { w: "RING", c1: "Jewellery worn on a finger", c2: "The sound a bell makes", why: "A ring goes on a finger — and a bell rings.", d: 1 },
  { w: "SEAL", c1: "A sea mammal that balances balls", c2: "To close an envelope shut", why: "A seal swims in the sea — and you seal a letter shut.", d: 1 },
  { w: "SPRING", c1: "The season after winter", c2: "To jump up suddenly", why: "Spring follows winter — and you spring out of bed.", d: 1 },
  { w: "WAVE", c1: "A swell rolling onto the shore", c2: "To greet someone with your hand", why: "A wave breaks on the beach — and you wave hello.", d: 1 },
  { w: "PARK", c1: "A green space with trees and benches", c2: "To leave your car somewhere", why: "You stroll in a park — and you park your car.", d: 1 },
  { w: "MATCH", c1: "A game between two teams", c2: "A small stick that makes fire", why: "A football match is a game — and a match lights a candle.", d: 1 },
  { w: "LIGHT", c1: "Not heavy at all", c2: "What a lamp gives off", why: "A feather is light — and a lamp gives light.", d: 1 },
  { w: "COACH", c1: "A bus for long trips", c2: "The person who trains a team", why: "A coach carries passengers — and a coach trains the team.", d: 1 },
  { w: "NOVEL", c1: "A long fictional book", c2: "Something brand new", why: "A novel is a book — and a novel idea is a new one.", d: 1 },
  { w: "CRANE", c1: "A tall bird with long legs", c2: "A machine that lifts heavy loads", why: "A crane wades in the marsh — and a crane lifts steel beams.", d: 1 },
  { w: "DATE", c1: "A sweet brown fruit", c2: "A day on the calendar", why: "A date is a fruit — and a date is a day on the calendar.", d: 1 },
  { w: "DUCK", c1: "A bird that quacks", c2: "To crouch down quickly", why: "A duck quacks — and you duck to dodge something.", d: 1 },
  { w: "LEAF", c1: "The green part of a tree", c2: "A single page of a book", why: "A leaf grows on a tree — and a book is made of leaves.", d: 1 },
  { w: "MINT", c1: "A cool, fresh flavour", c2: "Where coins are made", why: "Mint freshens your breath — and a mint makes coins.", d: 1 },
  { w: "NAIL", c1: "The hard tip of a finger", c2: "What you hammer into wood", why: "A nail grows on your finger — and a nail holds wood together.", d: 1 },

  // ---- Medium (d: 2) ----
  { w: "BILL", c1: "A bird's beak", c2: "A paper asking you to pay", why: "A duck's bill is its beak — and a bill asks you to pay.", d: 2 },
  { w: "CHECK", c1: "To make sure something is right", c2: "A paper payment from a bank", why: "You check your work — and you pay by check.", d: 2 },
  { w: "CLUB", c1: "A group of people with a shared hobby", c2: "A stick for hitting a golf ball", why: "A book club meets to talk — and a golf club hits the ball.", d: 2 },
  { w: "DRAFT", c1: "A cold breeze through a room", c2: "Choosing players for a team", why: "A draft chills a room — and a draft picks new players.", d: 2 },
  { w: "FAN", c1: "A device that blows cool air", c2: "Someone who loves a team", why: "A fan cools the room — and a fan cheers for the team.", d: 2 },
  { w: "GRAVE", c1: "Very serious", c2: "A burial place", why: "A grave mistake is serious — and a grave is a burial place.", d: 2 },
  { w: "JAM", c1: "Sweet fruit spread", c2: "Traffic that won't move", why: "Jam goes on toast — and a traffic jam goes nowhere.", d: 2 },
  { w: "KEY", c1: "What opens a lock", c2: "A single note on a piano", why: "A key opens a door — and a piano key plays a note.", d: 2 },
  { w: "LOG", c1: "A cut piece of a tree trunk", c2: "A written record of events", why: "A log burns in the fire — and a captain keeps a log.", d: 2 },
  { w: "MOLE", c1: "A small burrowing animal", c2: "A spy inside an organisation", why: "A mole digs tunnels — and a mole spies from the inside.", d: 2 },
  { w: "PEN", c1: "What you write with", c2: "A fenced area for animals", why: "A pen writes letters — and sheep live in a pen.", d: 2 },
  { w: "PLOT", c1: "A small piece of land", c2: "The story of a book or film", why: "A plot of land is for building — and a plot is the story.", d: 2 },
  { w: "POUND", c1: "A unit of weight", c2: "Where stray dogs are kept", why: "A pound weighs about half a kilo — and a dog pound holds strays.", d: 2 },
  { w: "RACE", c1: "A contest of speed", c2: "A group sharing ancestry", why: "A race is run to win — and a race is a shared ancestry.", d: 2 },
  { w: "ROSE", c1: "A flower with thorns", c2: "Got up — past tense of rise", why: "A rose smells sweet — and she rose from her chair.", d: 2 },
  { w: "SHIP", c1: "A large boat", c2: "To send a package", why: "A ship sails the sea — and you ship a parcel.", d: 2 },
  { w: "SLIP", c1: "To slide and almost fall", c2: "A light dress worn under clothes", why: "You slip on ice — and a slip is worn under a dress.", d: 2 },
  { w: "STAR", c1: "A famous celebrity", c2: "A bright point in the night sky", why: "A movie star is famous — and a star shines at night.", d: 2 },
  { w: "STICK", c1: "A thin piece of wood", c2: "To attach with glue", why: "A stick is a twig — and glue makes things stick.", d: 2 },
  { w: "STORY", c1: "A tale someone tells", c2: "One floor of a building", why: "A story is a tale — and a house has one story per floor.", d: 2 },

  // ---- Hard (d: 3) ----
  { w: "CAPITAL", c1: "A country's seat of government", c2: "Money used to start a business", why: "Paris is a capital city — and capital funds a new business.", d: 3 },
  { w: "CONSOLE", c1: "To comfort someone sad", c2: "The control panel of a game", why: "You console a friend — and you play on a games console.", d: 3 },
  { w: "CONTENT", c1: "Happy and satisfied", c2: "What is inside something", why: "She felt content — and the box's contents are inside.", d: 3 },
  { w: "CONVICT", c1: "To find someone guilty in court", c2: "A person serving time in prison", why: "A jury convicts the accused — and a convict serves the sentence.", d: 3 },
  { w: "DESERT", c1: "To abandon someone", c2: "A dry, sandy place", why: "You desert a friend — and a desert is dry sand.", d: 3 },
  { w: "LEAD", c1: "A heavy grey metal", c2: "To guide a group", why: "Lead is a heavy metal — and a leader leads the way.", d: 3 },
  { w: "OBJECT", c1: "A thing you can touch", c2: "To protest or disagree", why: "An object is a thing — and you object to the plan.", d: 3 },
  { w: "PRESENT", c1: "A gift", c2: "Right now, at this moment", why: "A present is a gift — and the present is right now.", d: 3 },
  { w: "PRODUCE", c1: "To make or create", c2: "Fresh fruit and vegetables", why: "A factory produces goods — and produce is fresh vegetables.", d: 3 },
  { w: "PROJECT", c1: "A planned piece of work", c2: "To throw an image on a screen", why: "A project is planned work — and a projector projects images.", d: 3 },
  { w: "RECORD", c1: "To write something down", c2: "The best result ever achieved", why: "You record a meeting — and a world record is the best ever.", d: 3 },
  { w: "REFUSE", c1: "Rubbish, garbage", c2: "To say no to something", why: "Refuse is rubbish — and you refuse an offer.", d: 3 },
  { w: "SECOND", c1: "One sixtieth of a minute", c2: "Coming after the first", why: "A second is a tick of the clock — and second place follows first.", d: 3 },
  { w: "SUBJECT", c1: "The topic of a lesson", c2: "To make someone go through something", why: "History is a school subject — and you subject someone to a test.", d: 3 },
  { w: "TEAR", c1: "A drop from your eye when you cry", c2: "To rip paper apart", why: "A tear rolls down a cheek — and you tear a page.", d: 3 },
  { w: "WOUND", c1: "An injury to the body", c2: "Past tense of wind, as in a clock", why: "A wound needs a bandage — and she wound the old clock.", d: 3 },
  { w: "CLOSE", c1: "Near, not far away", c2: "To shut a door", why: "A close friend is near — and you close the door.", d: 3 },
  { w: "LIVE", c1: "Alive, not dead", c2: "Happening right now on TV", why: "A live animal is alive — and a live show is on air now.", d: 3 },
  { w: "MINUTE", c1: "Sixty seconds", c2: "Extremely tiny", why: "A minute is sixty seconds — and a minute detail is tiny.", d: 3 },
  { w: "INVALID", c1: "Not legally valid", c2: "A person too ill to work", why: "An invalid ticket won't work — and an invalid is too ill to work.", d: 3 },
];

/** Words of one difficulty, in bank order. */
export function wordsOfDifficulty(d) {
  return WORDS.filter((entry) => entry.d === d);
}

/** True when the guess is a real answer in the bank (any difficulty). */
export function isBankWord(guess) {
  const upper = String(guess).toUpperCase();
  return WORDS.some((entry) => entry.w === upper);
}

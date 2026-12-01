import type { Arrow, Shape } from "../components/PantsIllustration";

export type Destination = "drawer" | "closet" | "suitcase" | "shelf";

export const DESTINATIONS: { id: Destination; label: string; blurb: string }[] = [
  { id: "drawer", label: "Drawer", blurb: "Everyday chinos, jeans and joggers" },
  { id: "closet", label: "Closet", blurb: "Dress pants and anything with a crease" },
  { id: "suitcase", label: "Suitcase", blurb: "Small, tight and wrinkle-resistant" },
  { id: "shelf", label: "Shelf", blurb: "Neat stacks you can see at a glance" },
];

export interface Step {
  title: string;
  body: string;
  shape: Shape;
  arrow?: Arrow;
  tip?: string;
}

export interface Method {
  id: string;
  name: string;
  tagline: string;
  destination: Destination;
  /** Other places this fold works just as well; it shows up under those filters too. */
  alsoGoes?: Destination[];
  time: string;
  difficulty: "Easy" | "Medium" | "Show-off";
  /** Matt's own fold: listed first and badged on the home page. */
  featured?: boolean;
  goodFor: string[];
  /** The pose shown on the method's card. */
  cover: Shape;
  steps: Step[];
}

// The first three moves are the same for almost every fold.
const layFlat: Step = {
  title: "Lay them flat",
  body: "Zip and button them, empty the pockets, and lay the pants face-up on a bed or table. Smooth out the wrinkles from the waistband down to the hems.",
  shape: "flat",
  arrow: "smooth",
  tip: "Fold straight out of the dryer while they're still warm and the wrinkles practically fall out.",
};

const legOverLeg: Step = {
  title: "Fold one leg over the other",
  body: "Pick up one leg and lay it on top of the other so the pants are folded in half lengthwise. Line up the hems, and the outside seams along the edge.",
  shape: "flat",
  arrow: "foldOver",
};

const tuckCrotch: Step = {
  title: "Tuck in the crotch",
  body: "There's now a triangle of fabric sticking out at the back. Fold it inward so that edge of the pants runs in one straight line.",
  shape: "halved",
  arrow: "tuck",
  tip: "Skip this and you get a lump in the middle of every fold. It takes two seconds.",
};

export const METHODS: Method[] = [
  {
    id: "matts-way",
    name: "Matt's Way",
    tagline: "The department-store table fold: crisp, uniform stacks with the back pockets showing.",
    destination: "shelf",
    alsoGoes: ["drawer"],
    time: "45 sec",
    difficulty: "Medium",
    featured: true,
    goodFor: ["Jeans", "Chinos", "Dress pants", "Shelves, tables and drawers"],
    cover: "stack",
    steps: [
      {
        title: "Close everything up",
        body: "Zip the fly, button the waistband and fasten any hooks, so the fabric lies completely flat.",
        shape: "flat",
        arrow: "smooth",
        tip: "This is how the folding tables at Dillard's do it. Every pair in the stack gets the same treatment, which is why the stacks look so even.",
      },
      {
        title: "Smooth the pockets",
        body: "Push the front pocket linings flat inside the pants so they don't make lumps once everything is folded on top of them.",
        shape: "flat",
      },
      {
        title: "Fold lengthwise, back facing out",
        body: "Hold the pants by the waistband and fold them in half lengthwise, so the front and back of the waistband match up and one leg lies right on top of the other. Keep the back pockets on the outside of the fold.",
        shape: "flat",
        arrow: "foldOver",
        tip: "Back pockets out is the store secret: the pocket stitching and the brand patch stay on show.",
      },
      {
        title: "Tuck the crotch point",
        body: "If the seat fabric sticks out past the straight edge of the leg, fold that triangle point in a little so the pants make a clean rectangle.",
        shape: "halved",
        arrow: "tuck",
        tip: "This is what I was trying to explain with the napkin at The Flamingo.",
      },
      {
        title: "Bring the cuffs to the pockets",
        body: "Take the hems and fold them straight up to just below the bottom edge of the back pockets. Smooth out any wrinkles with your hands.",
        shape: "tucked",
        arrow: "foldUp",
      },
      {
        title: "Fold up to the waistband",
        body: "Fold the bottom section up one more time so the folded edge lines up cleanly with the top of the waistband. You've folded them in thirds.",
        shape: "half",
        arrow: "foldThirds",
      },
      {
        title: "Stack it like the store",
        body: "Set it on the shelf or table with the crisp folded edge facing out toward the aisle, and the back pocket and size sticker facing up. Going in a drawer? Same idea: lay them flat with the folded edge toward the front of the drawer.",
        shape: "stack",
        tip: "Keep every pair in the stack folded to the same size, and line up the folded edges so they make one straight face.",
      },
    ],
  },
  {
    id: "classic",
    name: "The Classic",
    tagline: "Half, then half again. The fold everyone should know.",
    destination: "drawer",
    time: "30 sec",
    difficulty: "Easy",
    goodFor: ["Jeans", "Chinos", "Joggers", "Most everyday pants"],
    cover: "quarter",
    steps: [
      layFlat,
      legOverLeg,
      tuckCrotch,
      {
        title: "Fold in half",
        body: "Bring the hems up to meet the waistband. Keep the edges square and smooth any new wrinkles as you go.",
        shape: "tucked",
        arrow: "foldUp",
      },
      {
        title: "Fold in half again",
        body: "Fold the bottom edge up to the waistband one more time. You've got a neat rectangle about the size of a folded T-shirt.",
        shape: "half",
        arrow: "foldUpAgain",
      },
      {
        title: "Into the drawer",
        body: "Lay them flat in the drawer with the smooth folded edge facing out, so you can spot them without digging.",
        shape: "quarter",
      },
    ],
  },
  {
    id: "file-fold",
    name: "The File Fold",
    tagline: "Folded small enough to stand up, so every pair is visible.",
    destination: "drawer",
    time: "45 sec",
    difficulty: "Medium",
    goodFor: ["Jeans", "Chinos", "Shorts", "Crowded drawers"],
    cover: "standing",
    steps: [
      layFlat,
      legOverLeg,
      tuckCrotch,
      {
        title: "Fold in half",
        body: "Bring the hems up to just short of the waistband — leave about an inch of band showing.",
        shape: "tucked",
        arrow: "foldUp",
        tip: "Stopping short of the waistband makes the final package flatter and stops it from springing open.",
      },
      {
        title: "Fold in thirds",
        body: "Fold the bottom up again so the pants make a thick, firm rectangle. Press it down with your palm.",
        shape: "half",
        arrow: "foldThirds",
      },
      {
        title: "Stand it up",
        body: "Turn the rectangle on its edge and see if it stands on its own. If it flops, fold it once more or press it flatter.",
        shape: "thirds",
        arrow: "stand",
      },
      {
        title: "File them in the drawer",
        body: "Line them up front to back like files in a cabinet, folded edge on top. You can see every pair, and pulling one out doesn't wreck the rest.",
        shape: "standing",
      },
    ],
  },
  {
    id: "hanger",
    name: "The Closet Hang",
    tagline: "For dress pants that need to keep their crease.",
    destination: "closet",
    time: "20 sec",
    difficulty: "Easy",
    goodFor: ["Dress pants", "Suit trousers", "Linen", "Anything with a pressed crease"],
    cover: "hanger",
    steps: [
      {
        ...layFlat,
        tip: "Dress pants live longer on a hanger than in a drawer. Their creases stay sharp and the fabric gets to breathe.",
      },
      {
        title: "Match the creases",
        body: "Hold the pants upside down by the hems and let them hang. The pressed creases on the front and back should fall into a single line on each leg. Lay them down halved along that line.",
        shape: "halved",
        arrow: "crease",
        tip: "No pressed crease? Just line up the inside and outside seams instead.",
      },
      {
        title: "Drape them over the bar",
        body: "Slide the pants over the hanger bar so it sits around the knees, with the waist side hanging a little shorter than the legs. The extra weight on the leg side keeps them from sliding off.",
        shape: "hanger",
        arrow: "drape",
      },
      {
        title: "Hang with some room",
        body: "Give them an inch of space on the rail. Pants jammed between coats come out creased in all the wrong places.",
        shape: "hanger",
        tip: "Open-ended hangers make it easy to slide pants off without lifting the whole hanger off the rail.",
      },
    ],
  },
  {
    id: "ranger-roll",
    name: "The Ranger Roll",
    tagline: "A tight roll that locks itself shut. Made for backpacks.",
    destination: "suitcase",
    time: "1 min",
    difficulty: "Show-off",
    goodFor: ["Jeans", "Hiking pants", "Joggers", "Carry-on only trips"],
    cover: "pocketRoll",
    steps: [
      layFlat,
      legOverLeg,
      tuckCrotch,
      {
        title: "Make a pocket at the waist",
        body: "Turn the waistband inside out, folding about three inches of fabric down over the outside. That inside-out cuff is the pocket that will hold the roll together.",
        shape: "tucked",
        arrow: "flipBand",
      },
      {
        title: "Roll from the hems up",
        body: "Starting at the hems, roll the pants tightly toward the waist. Keep it snug and straight — tight rolls are small rolls.",
        shape: "pocket",
        arrow: "rollUp",
        tip: "Press down with your forearms as you roll to squeeze out the air.",
      },
      {
        title: "Roll all the way to the pocket",
        body: "Stop when you reach the inside-out cuff. You should have a firm cylinder with the pocket still sticking out.",
        shape: "rolling",
        arrow: "rollUp",
      },
      {
        title: "Lock it with the pocket",
        body: "Pull the inside-out cuff over the end of the roll, like a sock over a foot. Now it can't unroll in your bag.",
        shape: "rolled",
        arrow: "lock",
      },
      {
        title: "Pack it",
        body: "Stand the rolls up in your bag or slot them along the edges. They fill gaps nothing else can.",
        shape: "pocketRoll",
      },
    ],
  },
  {
    id: "travel-roll",
    name: "The Easy Roll",
    tagline: "Fewer wrinkles than folding, done in under a minute.",
    destination: "suitcase",
    time: "40 sec",
    difficulty: "Easy",
    goodFor: ["Jeans", "Chinos", "Sweatpants", "Weekend trips"],
    cover: "rolled",
    steps: [
      layFlat,
      legOverLeg,
      tuckCrotch,
      {
        title: "Roll from the hems",
        body: "Starting at the hems, roll the pants up toward the waist. Keep the roll tight and the edges even.",
        shape: "tucked",
        arrow: "rollUp",
      },
      {
        title: "Keep it tight",
        body: "Halfway up, give it a squeeze and re-straighten the edges if the roll is drifting to one side.",
        shape: "rolling",
        arrow: "rollUp",
      },
      {
        title: "Pack it",
        body: "Finish at the waistband and lay the roll in your suitcase seam-side down so it stays put.",
        shape: "rolled",
        tip: "Rolls go in first, along the bottom of the bag. Shoes and bulky things go on top.",
      },
    ],
  },
  {
    id: "shop-shelf",
    name: "The Shop Shelf",
    tagline: "The square, stackable fold from the jeans wall at the store.",
    destination: "shelf",
    time: "45 sec",
    difficulty: "Medium",
    goodFor: ["Jeans", "Corduroys", "Heavy cotton pants", "Open closet shelves"],
    cover: "stack",
    steps: [
      layFlat,
      legOverLeg,
      tuckCrotch,
      {
        title: "Fold in half",
        body: "Bring the hems up to the waistband and square up the corners.",
        shape: "tucked",
        arrow: "foldUp",
      },
      {
        title: "Fold in half again",
        body: "Fold once more so you have a compact square. Run your hand along the fold to make it crisp.",
        shape: "half",
        arrow: "foldUpAgain",
      },
      {
        title: "Stack them up",
        body: "Stack with the folded edge facing out and the heaviest pairs at the bottom. Keep stacks to five or six so they don't topple when you pull one.",
        shape: "stack",
        tip: "Sort stacks light to dark and the shelf looks like a store display.",
      },
    ],
  },
];

export function goesTo(method: Method, where: Destination): boolean {
  return method.destination === where || (method.alsoGoes ?? []).includes(where);
}

export function findMethod(id: string | undefined): Method | undefined {
  return METHODS.find((m) => m.id === id);
}

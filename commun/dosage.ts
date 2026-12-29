// All that is to be tuned by playing (conception of the villages, section 5.2). Points of energy; nowhere else in the code.
export const GAUGE = 100, PER_KM = 1, REST_PER_HOUR = 10, COFFEE = 10, FIND = 10;
// The collection (conception of the collection, section 5). Kilometres of all her bees, a chance, talks in a row, objects caught by the road for one player.
export const LEVEL_KM = [0, 100, 1500, 4000, 10_000], RARE = 1 / 10, SURE_AFTER = 12, OBJECTS_A_DAY = 1;
// Metres of weather read past the next halt, for a bee in flight: the first hour of her next stage, if she leaves again at once (choix de l'agent).
export const WEATHER_AHEAD = 25_000;
// The badges (section 5.10): what each of the three ranks asks. null: all there are, so the last step grows with the game.
export const BADGES = {
  gatherer: [5, 20, null], digger: [10, 25, 50], chatter: [10, 50, 200], regular: [10, 40, 100],
  nightowl: [100, 1000, 3000], soaked: [5, 25, 100], windswept: [20, 35, 50], tour: [3, 8, null],
} as const;

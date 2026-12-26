/** The weather of one place at one instant, in the units Open-Meteo gives (E4, section 3.4). */
export type Weather = {
  temperature: number;   // °C
  precipitation: number; // mm over the past hour, snow included
  snowfall: number;      // cm over the past hour
  snowDepth: number;     // cm, always 0 until lot 11
  cloudCover: number;    // %
  windSpeed: number;     // km/h
  windFrom: number;      // degrees from true north, where the wind comes from
  gusts: number;         // km/h
  code: number;          // WMO weather code
};

import type { LevelId } from './levels';

export const officeImage = `${import.meta.env.BASE_URL}office/emmy-noether-office.webp`;
export const officeSize = { width: 1280, height: 720 };
export const shieldCrop = { x: 419, y: 97, width: 187, height: 194 };

// Coordinates in the original illustration. Each closed path follows the visible object.
export const officeOutlines: Record<LevelId, number[]> = {
  tutorial: [225,468, 238,456, 264,452, 411,451, 574,453, 750,453, 849,456, 881,460, 897,471, 900,488, 894,499, 883,507, 881,690, 876,706, 241,708, 236,697, 235,513, 226,503],
  intro: [128,29, 139,36, 141,57, 153,72, 175,81, 197,94, 207,108, 204,257, 198,275, 199,286, 191,294, 191,540, 202,556, 208,578, 208,635, 210,661, 204,668, 55,668, 52,660, 56,636, 56,581, 61,562, 69,550, 69,292, 61,282, 56,269, 55,147, 52,135, 53,117, 60,105, 61,89, 76,79, 99,78, 117,68, 119,39],
  orbit: [1137,371, 1164,377, 1184,393, 1191,416, 1181,443, 1151,464, 1117,462, 1092,444, 1090,413, 1106,386],
  wallpaper: [419,98, 604,98, 606,289, 421,291],
};

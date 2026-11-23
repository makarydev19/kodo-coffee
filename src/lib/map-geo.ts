/**
 * Stylised dot-matrix world (DESIGN §4.4). Equirectangular 1000×560 projection,
 * displayed through viewBox "0 80 1000 330".
 */
export const MAP_VIEWBOX = "0 80 1000 330";

export function project(lon: number, lat: number): [number, number] {
  return [((lon + 180) / 360) * 1000, ((90 - lat) / 180) * 560];
}

const raw: Record<string, string> = {
  northAmerica: "33,75 111,62 236,56 292,87 347,118 317,143 278,202 231,224 258,233 283,255 208,212 175,180 156,156 153,128 125,103 78,100 42,93",
  greenland: "347,93 444,62 439,25 333,25 300,44",
  southAmerica: "283,255 333,249 361,280 403,299 389,348 367,367 339,398 319,451 300,436 303,373 289,324 275,296 283,274",
  europe: "472,168 475,146 494,131 486,100 514,87 542,62 583,59 611,75 625,131 583,140 578,156 542,162 514,146 494,168",
  uk: "483,124 506,121 494,100 483,103",
  africa: "453,215 472,187 486,168 528,165 589,184 597,193 619,243 642,246 611,289 611,327 592,361 556,389 542,367 533,327 525,283 522,268 478,268 453,240",
  madagascar: "622,320 639,327 631,358 619,348",
  asia: "578,156 625,131 611,75 667,62 778,40 889,56 972,68 1000,75 944,100 889,118 861,149 839,187 806,218 792,249 778,240 772,255 756,212 722,255 700,218 667,202 639,187 658,212 625,240 597,193 597,168",
  japan: "861,184 878,174 892,168 894,146 889,152",
  indonesia: "764,264 794,299 833,308 892,308 892,286 828,261 786,274",
  australia: "814,348 839,333 864,314 894,314 906,339 925,364 917,395 889,398 867,380 819,386",
};

type Pt = [number, number];

export const polygons: Pt[][] = Object.values(raw).map((s) =>
  s.split(" ").map((p) => p.split(",").map(Number) as Pt),
);

/** Ray-casting point-in-polygon. */
export function pointInPolygon([x, y]: Pt, poly: Pt[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

let cache: Pt[] | null = null;

/** Grid points (step 11) that fall on land. Pure + memoised. */
export function dotGrid(): Pt[] {
  if (cache) return cache;
  const pts: Pt[] = [];
  for (let x = 6; x <= 994; x += 11) {
    for (let y = 86; y <= 404; y += 11) {
      if (polygons.some((poly) => pointInPolygon([x, y], poly))) pts.push([x, y]);
    }
  }
  cache = pts;
  return pts;
}

/** All dots as one path of tiny circles (r = 2.1). */
export function dotGridPath(r = 2.1): string {
  return dotGrid()
    .map(([x, y]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`)
    .join("");
}

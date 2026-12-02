import * as fs from "node:fs";

const recipe = `Flour 1 lb/454 g, butter 1 lb/454 g, sugar 1 lb/454 g, eggs 1 lb/454 g (about 9 large), very ripe bananas 1 lb/454 g (about 4, black-spotted).
Heat oven to 180°C; butter and line a 23 cm round tin.
1. Cream butter and sugar until pale, 4 minutes.
2. Beat in eggs one at a time.
3. Mash bananas to a liquid; stir in.
4. Fold in flour until just combined.
5. Pour into tin; bake 55–60 minutes until golden and a skewer comes out clean.
Cool 10 minutes in the tin, then turn out. Soft, moist crumb, banana and browned-butter aroma, deep banana flavour in every bite.
VARIATIONS
Brown-butter pecan: brown the butter, add 100 g toasted pecans.
Banana chocolate: add 100 g dark chocolate chips, 1 tsp cinnamon.
TIPS
Moist crumb: black-spotted bananas; stop when flour disappears, or the crumb turns tough.
Even rise: room-temperature eggs and butter; keep the oven shut for 30 minutes.
Banana flavour: blacker bananas taste stronger; mash to a liquid so flavour spreads through the cake.

`;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", recipe, "utf8");

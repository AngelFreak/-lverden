/* ØLVERDEN data — styles batch 3: Sour & Wild, Strong & Historical, extras.
   Specs per BJCP 2021. Untappd ratings are curated static snapshots. */
(function () {
  "use strict";
  var S = window.OLVERDEN_DATA.styles;
  function add(list) { for (var i = 0; i < list.length; i++) S.push(list[i]); }
  function u(q) { return "https://untappd.com/search?q=" + encodeURIComponent(q); }

  add([
    /* ========================= SOUR & WILD ========================= */
    {
      id: "lambic", name: "Lambic", bjcp: "23D",
      family: "sour-wild", branch: ["Sour & Wild", "Lambic & Gueuze"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "Pajottenland", lat: 50.80, lng: 4.20, year: 1559 },
      abv: [5.0, 6.5], ibu: [0, 10], srm: [3, 7],
      flavor: { malt: 2, hop: 0, bitter: 1, sweet: 1, acid: 4, funk: 5 },
      glass: "tumbler", servingC: [8, 12],
      description: "Spontaneously fermented Belgian wheat ale: tart, earthy, and profoundly funky, with barnyard, citrus, and cellar notes. Still, dry, and wild.",
      history: "Brewed only in the Pajottenland valley near Brussels, lambic is cooled overnight in open coolships and fermented by wild yeast and bacteria drifting in the air. Aged in oak barrels for months to years — beer made almost the way it was 400 years ago.",
      pairings: ["Aged Gruyère", "Charcuterie", "Green olives"],
      related: ["gueuze", "fruit-lambic", "flanders-red"],
      untappd: { styleSearch: u("Lambic"), examples: [
        { name: "Cantillon Grand Cru Bruocsella", brewery: "Cantillon", rating: 4.12, url: u("Cantillon Bruocsella") },
        { name: "Boon Oude Lambik", brewery: "Boon", rating: 3.86, url: u("Boon Oude Lambik") }
      ] },
      tags: ["wild", "sour", "funky", "spontaneous", "oak"]
    },
    {
      id: "gueuze", name: "Gueuze", bjcp: "23E",
      family: "sour-wild", branch: ["Sour & Wild", "Lambic & Gueuze"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "Pajottenland", lat: 50.80, lng: 4.20, year: 1870 },
      abv: [5.0, 8.0], ibu: [0, 10], srm: [3, 7],
      flavor: { malt: 2, hop: 0, bitter: 1, sweet: 1, acid: 5, funk: 4 },
      glass: "flute", servingC: [8, 12],
      description: "A blend of young and old lambics refermented in the bottle: intensely tart, sparkling, complex, and dry, with a champagne-like effervescence. The 'Brussels champagne.'",
      history: "Blenders marry lambics of different ages so residual sugars in the young beer trigger bottle carbonation. The result is a bone-dry, wine-like sour that ages for decades. Traditional gueuze is a EU-protected specialty.",
      pairings: ["Oysters", "Aged cheese", "Rich pâté"],
      related: ["lambic", "fruit-lambic", "flanders-red"],
      untappd: { styleSearch: u("Gueuze"), examples: [
        { name: "3 Fonteinen Oude Geuze", brewery: "3 Fonteinen", rating: 4.15, url: u("3 Fonteinen Oude Geuze") },
        { name: "Cantillon Gueuze", brewery: "Cantillon", rating: 4.10, url: u("Cantillon Gueuze") },
        { name: "Boon Oude Geuze", brewery: "Boon", rating: 3.94, url: u("Boon Oude Geuze") }
      ] },
      tags: ["wild", "sour", "sparkling", "age-worthy", "iconic"]
    },
    {
      id: "fruit-lambic", name: "Fruit Lambic (Kriek / Framboise)", bjcp: "23F",
      family: "sour-wild", branch: ["Sour & Wild", "Lambic & Gueuze"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "Pajottenland", lat: 50.80, lng: 4.20, year: 1900 },
      abv: [5.0, 7.0], ibu: [0, 10], srm: [4, 15],
      flavor: { malt: 1, hop: 0, bitter: 1, sweet: 2, acid: 5, funk: 3 },
      glass: "flute", servingC: [8, 12],
      description: "Lambic macerated with whole fruit — sour cherries (kriek) or raspberries (framboise): tart, fruity, and funky, ranging from bone-dry to lightly sweet.",
      history: "Belgian brewers added local cherries and raspberries to lambic barrels, the fruit refermenting and lending colour and flavour. Traditional versions are dry and tart; commercial 'sweet' kriek is sweetened after fermentation.",
      pairings: ["Duck", "Chocolate desserts", "Soft cheeses"],
      related: ["lambic", "gueuze", "american-fruit-sour"],
      untappd: { styleSearch: u("Kriek Lambic"), examples: [
        { name: "Cantillon Kriek", brewery: "Cantillon", rating: 4.13, url: u("Cantillon Kriek") },
        { name: "Boon Kriek Mariage Parfait", brewery: "Boon", rating: 4.01, url: u("Boon Kriek Mariage Parfait") },
        { name: "Lindemans Framboise", brewery: "Lindemans", rating: 3.66, url: u("Lindemans Framboise") }
      ] },
      tags: ["wild", "sour", "fruit", "cherry", "funky"]
    },
    {
      id: "flanders-red", name: "Flanders Red Ale", bjcp: "23B",
      family: "sour-wild", branch: ["Sour & Wild", "Flanders"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "West Flanders", lat: 50.95, lng: 3.13, year: 1821 },
      abv: [4.6, 6.5], ibu: [10, 25], srm: [10, 16],
      flavor: { malt: 3, hop: 1, bitter: 2, sweet: 2, acid: 4, funk: 2 },
      glass: "tulip", servingC: [8, 11],
      description: "The 'Burgundy of Belgium': a reddish-brown sour ale aged in oak, with sharp cherry-vinegar tartness, dark fruit, and a vinous, balsamic complexity.",
      history: "Rodenbach in West Flanders pioneered blending young beer with sour ale aged for up to two years in massive oak foeders. The result is remarkably wine-like — tart, fruity, and elegantly acidic.",
      pairings: ["Duck à l'orange", "Aged cheese", "Beef carbonnade"],
      related: ["flanders-brown", "gueuze", "lambic"],
      untappd: { styleSearch: u("Flanders Red"), examples: [
        { name: "Rodenbach Grand Cru", brewery: "Rodenbach", rating: 3.94, url: u("Rodenbach Grand Cru") },
        { name: "Duchesse de Bourgogne", brewery: "Verhaeghe", rating: 3.71, url: u("Duchesse de Bourgogne") }
      ] },
      tags: ["sour", "oak", "vinous", "red", "iconic"]
    },
    {
      id: "flanders-brown", name: "Oud Bruin", bjcp: "23C",
      family: "sour-wild", branch: ["Sour & Wild", "Flanders"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "East Flanders", lat: 50.94, lng: 3.55, year: 1900 },
      abv: [4.0, 8.0], ibu: [20, 25], srm: [15, 22],
      flavor: { malt: 4, hop: 1, bitter: 2, sweet: 3, acid: 3, funk: 1 },
      glass: "tulip", servingC: [8, 11],
      description: "A malty brown sour from East Flanders: rich dark fruit — raisin, plum — balanced by a moderate lactic tartness. Sweeter and maltier than a Flanders red.",
      history: "The 'old brown' of Oudenaarde, blended from fresh and long-aged beers. Liefmans Goudenband is the classic — a warm, malt-driven sour with gentle acidity rather than the sharp edge of a Flanders red.",
      pairings: ["Beef stew", "Sweet-sour dishes", "Aged Gouda"],
      related: ["flanders-red", "belgian-dubbel", "gueuze"],
      untappd: { styleSearch: u("Oud Bruin"), examples: [
        { name: "Liefmans Goudenband", brewery: "Liefmans", rating: 3.70, url: u("Liefmans Goudenband") },
        { name: "Petrus Oud Bruin", brewery: "De Brabandere", rating: 3.55, url: u("Petrus Oud Bruin") }
      ] },
      tags: ["sour", "malty", "dark-fruit", "brown"]
    },
    {
      id: "berliner-weisse", name: "Berliner Weisse", bjcp: "23A",
      family: "sour-wild", branch: ["Sour & Wild", "American Wild"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Berlin", lat: 52.52, lng: 13.40, year: 1680 },
      abv: [2.8, 3.8], ibu: [3, 8], srm: [2, 3],
      flavor: { malt: 1, hop: 0, bitter: 1, sweet: 1, acid: 4, funk: 1 },
      glass: "tumbler", servingC: [4, 7],
      description: "A pale, low-alcohol, sharply tart wheat beer: clean lactic sourness, a spritzy body, and a bone-dry finish. Often served with fruit syrup.",
      history: "Napoleon's troops called it 'the champagne of the north.' This tart Berlin wheat beer was traditionally served in bowl-shaped glasses with a shot of raspberry or woodruff syrup to soften the acidity.",
      pairings: ["Fresh fruit", "Light salads", "Ceviche"],
      related: ["gose", "lambic", "american-fruit-sour"],
      untappd: { styleSearch: u("Berliner Weisse"), examples: [
        { name: "Professor Fritz Briem 1809", brewery: "Briem", rating: 3.62, url: u("Fritz Briem 1809 Berliner Weisse") },
        { name: "Dogfish Head Festina Pêche", brewery: "Dogfish Head", rating: 3.44, url: u("Festina Peche") }
      ] },
      tags: ["sour", "wheat", "low-abv", "tart", "refreshing"]
    },
    {
      id: "gose", name: "Gose", bjcp: "27",
      family: "sour-wild", branch: ["Sour & Wild", "American Wild"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Leipzig", lat: 51.34, lng: 12.37, year: 1738 },
      abv: [4.2, 4.8], ibu: [5, 12], srm: [3, 4],
      flavor: { malt: 2, hop: 0, bitter: 1, sweet: 1, acid: 3, funk: 1 },
      glass: "tumbler", servingC: [4, 7],
      description: "An unusual sour wheat beer brewed with salt and coriander: lightly tart, subtly salty, and herbal, with a refreshing minerality. Tangy and quenching.",
      history: "Named for the Gose river in Goslar, this saline sour thrived in Leipzig for centuries before nearly vanishing. Revived twice — most recently by American craft brewers who made it a summer sour staple.",
      pairings: ["Oysters", "Grilled shrimp", "Feta salad"],
      related: ["berliner-weisse", "witbier", "american-fruit-sour"],
      untappd: { styleSearch: u("Gose"), examples: [
        { name: "Anderson Valley Gose", brewery: "Anderson Valley", rating: 3.60, url: u("Anderson Valley Gose") },
        { name: "Westbrook Gose", brewery: "Westbrook", rating: 3.83, url: u("Westbrook Gose") },
        { name: "Ritterguts Gose", brewery: "Ritterguts", rating: 3.55, url: u("Ritterguts Gose") }
      ] },
      tags: ["sour", "salty", "coriander", "wheat", "refreshing"]
    },
    {
      id: "american-fruit-sour", name: "Fruited Kettle Sour", bjcp: "X",
      family: "sour-wild", branch: ["Sour & Wild", "American Wild"],
      origin: { country: "United States", flag: "🇺🇸", place: "United States", lat: 40.01, lng: -105.27, year: 2013 },
      abv: [4.0, 6.5], ibu: [5, 15], srm: [3, 12],
      flavor: { malt: 1, hop: 0, bitter: 1, sweet: 3, acid: 4, funk: 0 },
      glass: "teku", servingC: [4, 7],
      description: "A fast, clean sour soured in the kettle with lactobacillus, then loaded with fruit purée: bright, juicy, tart, and often vividly coloured. The 'smoothie' sour.",
      history: "Kettle souring lets craft brewers make tart beer in days rather than years. Piled high with fruit, these approachable sours became a taproom staple in the 2010s — sometimes so thick they're called 'slushy' or 'smoothie' sours.",
      pairings: ["Cheesecake", "Grilled fruit", "Spicy tacos"],
      related: ["berliner-weisse", "gose", "fruit-lambic", "pastry-sour"],
      untappd: { styleSearch: u("Fruited Sour"), examples: [
        { name: "The Bruery Sour in the Rye", brewery: "The Bruery", rating: 3.90, url: u("Bruery Sour in the Rye") },
        { name: "Prairie Funk Series", brewery: "Prairie Artisan", rating: 3.72, url: u("Prairie Funk") }
      ] },
      tags: ["sour", "fruit", "juicy", "kettle-sour", "colorful"]
    },
    {
      id: "pastry-sour", name: "Pastry Sour", bjcp: "X",
      family: "sour-wild", branch: ["Sour & Wild", "American Wild"],
      origin: { country: "United States", flag: "🇺🇸", place: "United States", lat: 40.71, lng: -73.99, year: 2018 },
      abv: [5.0, 9.0], ibu: [5, 15], srm: [5, 18],
      flavor: { malt: 2, hop: 0, bitter: 1, sweet: 5, acid: 4, funk: 1 },
      glass: "teku", servingC: [4, 8],
      description: "A thick, sweet-tart sour built like dessert: lactose, vanilla, fruit purée, cookies, chocolate, or cereal adjuncts create cake, pie, or candy-bar flavours in a brightly coloured, smoothie-like body.",
      history: "The 'pastry' treatment that exploded in stouts and hazy IPAs was applied to kettle and mixed-fermentation sours around 2018–2020. Breweries like 450 North, Mortalis, and Drekker popularized ultra-thick, adjunct-heavy 'smoothie' and 'slushy' pastry sours.",
      pairings: ["Dessert", "Breakfast cereal", "Ice cream"],
      related: ["american-fruit-sour", "pastry-stout", "milkshake-ipa"],
      untappd: { styleSearch: u("Pastry Sour"), examples: [
        { name: "450 North Slushy", brewery: "450 North", rating: 4.10, url: u("450 North Slushy") },
        { name: "Mortalis Hydra", brewery: "Mortalis", rating: 4.25, url: u("Mortalis Hydra") }
      ] },
      tags: ["sour", "pastry", "sweet", "dessert", "smoothie", "adjunct"]
    },
    {
      id: "american-wild-ale", name: "American Wild Ale", bjcp: "28C",
      family: "sour-wild", branch: ["Sour & Wild", "American Wild"],
      origin: { country: "United States", flag: "🇺🇸", place: "United States", lat: 38.44, lng: -122.71, year: 2001 },
      abv: [5.0, 9.0], ibu: [5, 30], srm: [4, 20],
      flavor: { malt: 2, hop: 1, bitter: 2, sweet: 2, acid: 4, funk: 4 },
      glass: "tulip", servingC: [8, 11],
      description: "American oak-aged beer fermented with Brettanomyces and wild bacteria: complex funk, tartness, and fruit, often barrel-aged for years. Unpredictable and expressive.",
      history: "Inspired by Belgian lambic and Flanders sours, American brewers like Russian River (Consecration, Supplication) and Jester King built entire programs around barrel-aged wild fermentation, blending New World creativity with old-world microbes.",
      pairings: ["Charcuterie", "Funky cheeses", "Roast game"],
      related: ["gueuze", "flanders-red", "brett-saison"],
      untappd: { styleSearch: u("American Wild Ale"), examples: [
        { name: "Russian River Supplication", brewery: "Russian River", rating: 4.10, url: u("Russian River Supplication") },
        { name: "Jester King Le Petit Prince", brewery: "Jester King", rating: 3.86, url: u("Jester King Le Petit Prince") }
      ] },
      tags: ["wild", "sour", "brett", "oak", "funky"]
    },
    {
      id: "brett-saison", name: "Brett Saison", bjcp: "25B",
      family: "sour-wild", branch: ["Sour & Wild", "American Wild"],
      origin: { country: "United States", flag: "🇺🇸", place: "Texas", lat: 30.10, lng: -98.05, year: 2010 },
      abv: [5.0, 7.5], ibu: [20, 35], srm: [4, 8],
      flavor: { malt: 2, hop: 3, bitter: 3, sweet: 1, acid: 2, funk: 4 },
      glass: "tulip", servingC: [7, 10],
      description: "A dry, peppery saison fermented or aged with Brettanomyces: farmhouse spice meets hay, leather, and tropical-fruit funk. Extremely dry and complex.",
      history: "Modern farmhouse brewers reintroduced Brettanomyces — the 'wild' yeast once common in aged beer — to the saison, chasing the earthy, funky character of pre-industrial farmhouse ales. Hill Farmstead and Jester King are champions.",
      pairings: ["Roast chicken", "Aged Comté", "Wild mushrooms"],
      related: ["saison", "american-wild-ale", "grisette"],
      untappd: { styleSearch: u("Brett Saison"), examples: [
        { name: "Hill Farmstead Arthur", brewery: "Hill Farmstead", rating: 3.98, url: u("Hill Farmstead Arthur") },
        { name: "Fantôme Saison", brewery: "Fantôme", rating: 3.72, url: u("Fantome") }
      ] },
      tags: ["farmhouse", "brett", "funky", "dry"]
    },

    /* ====================== STRONG & HISTORICAL ====================== */
    {
      id: "barleywine-english", name: "English Barleywine", bjcp: "17D",
      family: "strong", branch: ["Strong & Historical", "Barleywine & Old Ale"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "England", lat: 51.51, lng: -0.13, year: 1870 },
      abv: [8.0, 12.0], ibu: [35, 70], srm: [8, 22],
      flavor: { malt: 5, hop: 3, bitter: 3, sweet: 4, acid: 1, funk: 1 },
      glass: "snifter", servingC: [10, 14],
      description: "A rich, intense sipping ale as strong as wine: layers of caramel, toffee, dried fruit, marmalade, and nutty malt, mellowing beautifully with age.",
      history: "Brewed as the strongest ale a brewery produced, English barleywine was the aristocrat's ale, aged for years. Bass No. 1 and Thomas Hardy's Ale are legendary examples that reward long cellaring.",
      pairings: ["Stilton", "Christmas pudding", "Sipping by the fire"],
      related: ["barleywine-american", "old-ale", "quadrupel"],
      untappd: { styleSearch: u("English Barleywine"), examples: [
        { name: "J.W. Lees Harvest Ale", brewery: "J.W. Lees", rating: 3.86, url: u("JW Lees Harvest Ale") },
        { name: "Fuller's Vintage Ale", brewery: "Fuller's", rating: 3.93, url: u("Fullers Vintage Ale") }
      ] },
      tags: ["very-strong", "malty", "age-worthy", "sipping"]
    },
    {
      id: "barleywine-american", name: "American Barleywine", bjcp: "22C",
      family: "strong", branch: ["Strong & Historical", "Barleywine & Old Ale"],
      origin: { country: "United States", flag: "🇺🇸", place: "California", lat: 39.73, lng: -121.84, year: 1975 },
      abv: [8.0, 12.0], ibu: [50, 100], srm: [10, 19],
      flavor: { malt: 5, hop: 5, bitter: 4, sweet: 4, acid: 1, funk: 0 },
      glass: "snifter", servingC: [10, 14],
      description: "The hop-forward American barleywine: massive caramel malt met head-on by piney, citrusy hop bitterness. Bold, boozy, and built to age or drink fresh.",
      history: "Sierra Nevada's Bigfoot (1983) and Anchor's Old Foghorn set the American template — barleywine with a huge American hop kick. Fresh, it's a hop bomb; aged, the hops fade and rich malt takes over.",
      pairings: ["Aged cheddar", "Rich desserts", "Cigars"],
      related: ["barleywine-english", "double-ipa", "imperial-stout"],
      untappd: { styleSearch: u("American Barleywine"), examples: [
        { name: "Sierra Nevada Bigfoot", brewery: "Sierra Nevada", rating: 3.90, url: u("Sierra Nevada Bigfoot") },
        { name: "Firestone Walker Sucaba", brewery: "Firestone Walker", rating: 4.10, url: u("Firestone Walker Sucaba") }
      ] },
      tags: ["very-strong", "hoppy", "malty", "age-worthy"]
    },
    {
      id: "old-ale", name: "Old Ale", bjcp: "17C",
      family: "strong", branch: ["Strong & Historical", "Barleywine & Old Ale"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "England", lat: 51.51, lng: -0.13, year: 1850 },
      abv: [5.5, 9.0], ibu: [30, 60], srm: [10, 22],
      flavor: { malt: 4, hop: 2, bitter: 3, sweet: 3, acid: 2, funk: 2 },
      glass: "snifter", servingC: [10, 13],
      description: "A malty, aged English ale with dark fruit, nutty, and lightly oxidised 'old' character — sometimes a vinous or tart edge from long maturation. Warming and complex.",
      history: "Traditionally 'stock ales' aged for months or years, developing a mellow, sometimes lightly soured complexity. Blended with fresh beer, old ale was the working stock of English cellars before refrigeration.",
      pairings: ["Aged cheese", "Game", "Fruit cake"],
      related: ["barleywine-english", "wee-heavy", "flanders-brown"],
      untappd: { styleSearch: u("Old Ale"), examples: [
        { name: "Theakston Old Peculier", brewery: "Theakston", rating: 3.62, url: u("Theakston Old Peculier") },
        { name: "North Coast Old Stock Ale", brewery: "North Coast", rating: 3.83, url: u("Old Stock Ale") }
      ] },
      tags: ["strong", "malty", "aged", "dark-fruit"]
    },
    {
      id: "wee-heavy", name: "Wee Heavy / Scotch Ale", bjcp: "17A",
      family: "strong", branch: ["Strong & Historical", "Barleywine & Old Ale"],
      origin: { country: "United Kingdom", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", place: "Scotland", lat: 55.95, lng: -3.19, year: 1880 },
      abv: [6.5, 10.0], ibu: [17, 35], srm: [14, 25],
      flavor: { malt: 5, hop: 1, bitter: 2, sweet: 4, acid: 1, funk: 0 },
      glass: "thistle", servingC: [8, 12],
      description: "A rich, malty Scottish strong ale: intense caramel and toffee sweetness, dried fruit, and a warming body, sometimes with a faint kettle-caramelised roast.",
      history: "Scotland's cool climate favoured malt-forward beers with restrained hopping (hops were costly imports). The strongest, the 'wee heavy,' was a rich sipping ale sold in small 'nip' bottles.",
      pairings: ["Roast lamb", "Smoked salmon", "Sticky toffee pudding"],
      related: ["old-ale", "barleywine-english", "doppelbock"],
      untappd: { styleSearch: u("Scotch Ale Wee Heavy"), examples: [
        { name: "Founders Dirty Bastard", brewery: "Founders", rating: 3.78, url: u("Founders Dirty Bastard") },
        { name: "Traquair House Ale", brewery: "Traquair", rating: 3.80, url: u("Traquair House Ale") },
        { name: "Orkney Skull Splitter", brewery: "Orkney", rating: 3.83, url: u("Orkney Skull Splitter") }
      ] },
      tags: ["strong", "malty", "caramel", "scottish"]
    },
    {
      id: "scottish-export", name: "Scottish Export (80/-)", bjcp: "14C",
      family: "strong", branch: ["Strong & Historical", "Historical & Smoke"],
      origin: { country: "United Kingdom", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", place: "Edinburgh", lat: 55.95, lng: -3.19, year: 1850 },
      abv: [3.9, 6.0], ibu: [15, 30], srm: [13, 22],
      flavor: { malt: 4, hop: 2, bitter: 2, sweet: 3, acid: 1, funk: 0 },
      glass: "thistle", servingC: [10, 13],
      description: "A malt-focused Scottish session ale: caramel and light toast, gentle fruitiness, and low hop character. Smooth, balanced, and easy-drinking.",
      history: "Scottish ales were graded by the old 'shilling' system reflecting the price per barrel — 60/-, 70/-, 80/-. The 80-shilling 'export' is the fullest of the everyday Scottish ales.",
      pairings: ["Shepherd's pie", "Roast chicken", "Cheddar"],
      related: ["wee-heavy", "best-bitter", "english-brown"],
      untappd: { styleSearch: u("Scottish Export 80"), examples: [
        { name: "Belhaven Scottish Ale", brewery: "Belhaven", rating: 3.50, url: u("Belhaven Scottish Ale") },
        { name: "Caledonian Edinburgh Castle 80/-", brewery: "Caledonian", rating: 3.45, url: u("Caledonian 80") }
      ] },
      tags: ["malty", "session", "caramel", "scottish"]
    },
    {
      id: "classic-rauchbier", name: "Grätzer / Grodziskie", bjcp: "27",
      family: "strong", branch: ["Strong & Historical", "Historical & Smoke"],
      origin: { country: "Poland", flag: "🇵🇱", place: "Grodzisk Wielkopolski", lat: 52.22, lng: 16.36, year: 1600 },
      abv: [2.7, 3.7], ibu: [20, 35], srm: [3, 6],
      flavor: { malt: 2, hop: 3, bitter: 3, sweet: 1, acid: 1, funk: 1 },
      glass: "willi", servingC: [5, 8],
      description: "A pale, low-alcohol smoked wheat beer: light oak-smoke aroma, a crisp dry body, and a brisk hop bitterness. Delicate, spritzy, and unusual.",
      history: "Poland's 'Piwo z Grodziska' was made entirely from oak-smoked wheat malt and was hugely popular for centuries before the last brewery closed in 1993. Homebrewers and craft brewers have since revived this smoky lost style.",
      pairings: ["Smoked fish", "Grilled sausage", "Pierogi"],
      related: ["rauchbier", "berliner-weisse", "witbier"],
      untappd: { styleSearch: u("Grodziskie"), examples: [
        { name: "Grodzisk Piwo z Grodziska", brewery: "Browar Grodzisk", rating: 3.55, url: u("Piwo z Grodziska") },
        { name: "Live Oak Grodziskie", brewery: "Live Oak", rating: 3.62, url: u("Live Oak Grodziskie") }
      ] },
      tags: ["smoky", "wheat", "low-abv", "historical", "polish"]
    },
    {
      id: "sahti", name: "Sahti", bjcp: "27",
      family: "strong", branch: ["Strong & Historical", "Historical & Smoke"],
      origin: { country: "Finland", flag: "🇫🇮", place: "Häme", lat: 61.00, lng: 24.46, year: 1500 },
      abv: [7.0, 11.0], ibu: [7, 15], srm: [4, 20],
      flavor: { malt: 4, hop: 1, bitter: 1, sweet: 3, acid: 1, funk: 2 },
      glass: "tumbler", servingC: [8, 12],
      description: "An ancient Finnish farmhouse ale filtered through juniper branches and fermented with baking yeast: banana, clove, resinous juniper, and a thick, unhopped, hazy body.",
      history: "One of Europe's last living farmhouse ales, sahti has been brewed in rural Finland for at least 500 years. Traditionally strained through a juniper-lined wooden trough (kuurna) and unfiltered, it is drunk fresh and cloudy.",
      pairings: ["Cured meats", "Rye bread", "Smoked fish"],
      related: ["gotlandsdricke", "hefeweizen", "biere-de-garde"],
      untappd: { styleSearch: u("Sahti"), examples: [
        { name: "Lammin Sahti", brewery: "Lammin Sahti", rating: 3.62, url: u("Lammin Sahti") },
        { name: "Dogfish Head Sah'tea", brewery: "Dogfish Head", rating: 3.55, url: u("Dogfish Head Sahtea") }
      ] },
      tags: ["farmhouse", "juniper", "historical", "strong", "finnish"]
    },
    {
      id: "kellerbier", name: "Kellerbier / Zwickelbier", bjcp: "7C",
      family: "lager", branch: ["Lager", "Amber Lager"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Franconia", lat: 49.89, lng: 10.90, year: 1500 },
      abv: [4.8, 5.4], ibu: [25, 40], srm: [7, 17],
      flavor: { malt: 3, hop: 3, bitter: 3, sweet: 2, acid: 1, funk: 0 },
      glass: "willi", servingC: [6, 9],
      description: "An unfiltered, naturally-cloudy lager served young from the cellar: fresh, bready malt, a rounded hop bite, and soft, gentle carbonation. Rustic and lively.",
      history: "In Franconia, brewers traditionally tapped lager straight from cellar casks before filtering or full carbonation. 'Keller' (cellar) beer keeps its yeast haze and a fresh, slightly hoppy vitality prized locally.",
      pairings: ["Bratwurst", "Roast pork", "Franconian sausages"],
      related: ["marzen", "munich-helles", "czech-pilsner"],
      untappd: { styleSearch: u("Kellerbier"), examples: [
        { name: "Mahr's Bräu Ungespundet", brewery: "Mahr's Bräu", rating: 3.83, url: u("Mahrs Ungespundet") },
        { name: "St. Georgen Bräu Keller Bier", brewery: "St. Georgen Bräu", rating: 3.72, url: u("St Georgen Keller Bier") }
      ] },
      tags: ["unfiltered", "cloudy", "fresh", "franconian"]
    },
    {
      id: "smoked-porter", name: "Smoked Porter", bjcp: "32A",
      family: "stout-porter", branch: ["Stout & Porter", "Porter"],
      origin: { country: "United States", flag: "🇺🇸", place: "Alaska", lat: 58.30, lng: -134.42, year: 1988 },
      abv: [5.0, 7.0], ibu: [25, 45], srm: [25, 40],
      flavor: { malt: 4, hop: 2, bitter: 3, sweet: 3, acid: 1, funk: 1 },
      glass: "shaker", servingC: [8, 11],
      description: "A porter brewed with smoked malt: campfire and bacon smoke woven through dark chocolate and coffee roast. Rich, savoury, and warming.",
      history: "Alaskan Brewing's Smoked Porter (1988), made with alder-smoked malt echoing local salmon-smoking tradition, is a multiple award winner and the American benchmark for the style.",
      pairings: ["Smoked salmon", "Barbecue", "Grilled steak"],
      related: ["american-porter", "rauchbier", "imperial-stout"],
      untappd: { styleSearch: u("Smoked Porter"), examples: [
        { name: "Alaskan Smoked Porter", brewery: "Alaskan", rating: 3.94, url: u("Alaskan Smoked Porter") },
        { name: "Stone Smoked Porter", brewery: "Stone", rating: 3.68, url: u("Stone Smoked Porter") }
      ] },
      tags: ["smoky", "dark", "roasty", "chocolate"]
    },
    {
      id: "cream-ale", name: "Cream Ale", bjcp: "1C",
      family: "pale-ale", branch: ["Pale Ale", "Pale Ale"],
      origin: { country: "United States", flag: "🇺🇸", place: "Northeast US", lat: 42.89, lng: -78.88, year: 1900 },
      abv: [4.2, 5.6], ibu: [8, 20], srm: [2.5, 5],
      flavor: { malt: 2, hop: 2, bitter: 2, sweet: 2, acid: 1, funk: 0 },
      glass: "shaker", servingC: [4, 7],
      description: "A smooth, pale, easy-drinking hybrid ale brewed to imitate lager: light corn-sweet malt, clean fermentation, and a crisp, refreshing finish.",
      history: "American ale brewers created cream ale to compete with pilsners, using adjuncts and cold conditioning for a light, mild, crisp beer. Genesee Cream Ale is the enduring classic of the style.",
      pairings: ["Burgers", "Fried chicken", "Corn on the cob"],
      related: ["american-lager", "kolsch", "american-wheat"],
      untappd: { styleSearch: u("Cream Ale"), examples: [
        { name: "Genesee Cream Ale", brewery: "Genesee", rating: 3.20, url: u("Genesee Cream Ale") },
        { name: "New Glarus Spotted Cow", brewery: "New Glarus", rating: 3.83, url: u("Spotted Cow") }
      ] },
      tags: ["hybrid", "light", "crisp", "corn"]
    },
    {
      id: "tropical-stout", name: "Tropical Stout", bjcp: "16C",
      family: "stout-porter", branch: ["Stout & Porter", "Stout"],
      origin: { country: "Jamaica", flag: "🇯🇲", place: "Kingston", lat: 17.97, lng: -76.79, year: 1927 },
      abv: [5.5, 8.0], ibu: [30, 50], srm: [30, 40],
      flavor: { malt: 4, hop: 2, bitter: 3, sweet: 4, acid: 1, funk: 0 },
      glass: "pint", servingC: [10, 13],
      description: "A sweet, full-bodied dark stout for warm climates: rich molasses, dark fruit, and licorice with a rummy sweetness. Fuller and sweeter than a foreign extra stout.",
      history: "Foreign stouts brewed for or in tropical markets — the Caribbean, West Africa, Southeast Asia — evolved a sweeter, fruitier profile suited to local palates. Dragon Stout and Lion Stout are icons.",
      pairings: ["Jerk pork", "Grilled plantain", "Spicy stews"],
      related: ["irish-extra-stout", "sweet-stout", "imperial-stout"],
      untappd: { styleSearch: u("Tropical Stout"), examples: [
        { name: "Dragon Stout", brewery: "Desnoes & Geddes", rating: 3.44, url: u("Dragon Stout") },
        { name: "ABC Extra Stout", brewery: "Asia Pacific Breweries", rating: 3.40, url: u("ABC Extra Stout") }
      ] },
      tags: ["sweet", "dark", "tropical", "molasses"]
    },
    {
      id: "american-pale-lager", name: "International Pale Lager", bjcp: "2A",
      family: "lager", branch: ["Lager", "Pale Lager"],
      origin: { country: "Netherlands", flag: "🇳🇱", place: "Global", lat: 51.92, lng: 4.48, year: 1873 },
      abv: [4.6, 6.0], ibu: [18, 25], srm: [2, 6],
      flavor: { malt: 2, hop: 2, bitter: 2, sweet: 2, acid: 1, funk: 0 },
      glass: "pilsner", servingC: [3, 6],
      description: "The world's default beer: a pale, moderately-bitter golden lager, cleaner and hoppier than an American light lager. The globe-spanning 'green bottle' pilsner.",
      history: "International pale lagers — Heineken, Stella Artois, Corona — descend from the pilsner but were adapted for mass export and universal appeal, standardised, crisp, and consistent across the planet.",
      pairings: ["Pizza", "Grilled seafood", "Street food"],
      related: ["american-lager", "czech-pilsner", "german-pils"],
      untappd: { styleSearch: u("International Pale Lager"), examples: [
        { name: "Heineken", brewery: "Heineken", rating: 3.13, url: u("Heineken") },
        { name: "Stella Artois", brewery: "AB InBev", rating: 3.18, url: u("Stella Artois") }
      ] },
      tags: ["golden", "crisp", "international", "session"]
    },
    {
      id: "roggenbier", name: "Roggenbier", bjcp: "X",
      family: "wheat", branch: ["Wheat", "German Wheat"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Bavaria", lat: 49.02, lng: 12.10, year: 1500 },
      abv: [4.5, 6.0], ibu: [10, 20], srm: [14, 19],
      flavor: { malt: 4, hop: 1, bitter: 2, sweet: 2, acid: 2, funk: 0 },
      glass: "weizen", servingC: [5, 8],
      description: "A dark German rye beer: spicy, bready rye grain, weizen-yeast banana-clove, and a full, silky body. Earthy, distinctive, and quietly complex.",
      history: "Before the Reinheitsgebot restricted brewing grains, rye beer was common in Bavaria. Roggenbier revives the tradition, using a large proportion of rye malt for its characteristic spicy, grainy depth.",
      pairings: ["Rye bread", "Smoked ham", "Aged cheese"],
      related: ["dunkelweizen", "rye-ipa", "hefeweizen"],
      untappd: { styleSearch: u("Roggenbier"), examples: [
        { name: "Paulaner Roggen", brewery: "Paulaner", rating: 3.40, url: u("Paulaner Roggen") },
        { name: "Bürgerbräu Wolnzacher Roggenbier", brewery: "Bürgerbräu", rating: 3.55, url: u("Wolnzacher Roggenbier") }
      ] },
      tags: ["rye", "wheat", "spicy", "historical"]
    },
    {
      id: "rye-ipa", name: "Rye IPA", bjcp: "21B",
      family: "ipa", branch: ["IPA", "IPA"],
      origin: { country: "United States", flag: "🇺🇸", place: "United States", lat: 39.74, lng: -104.99, year: 2007 },
      abv: [5.5, 8.0], ibu: [45, 75], srm: [6, 14],
      flavor: { malt: 3, hop: 5, bitter: 4, sweet: 2, acid: 1, funk: 0 },
      glass: "ipa", servingC: [6, 9],
      description: "An IPA with a portion of rye malt for a spicy, peppery grain edge that complements citrusy American hops. Dry, crisp, and distinctively grainy.",
      history: "Craft brewers added rye to the IPA for its spicy bite and dry finish. Bear Republic Hop Rod Rye popularised the sub-style, showing how a specialty grain could sharpen a hop-forward beer.",
      pairings: ["Pastrami", "Spicy sausage", "Sharp cheese"],
      related: ["american-ipa", "roggenbier", "west-coast-ipa"],
      untappd: { styleSearch: u("Rye IPA"), examples: [
        { name: "Bear Republic Hop Rod Rye", brewery: "Bear Republic", rating: 3.78, url: u("Hop Rod Rye") },
        { name: "Founders Red's Rye IPA", brewery: "Founders", rating: 3.72, url: u("Founders Reds Rye") }
      ] },
      tags: ["rye", "hoppy", "spicy", "bitter"]
    },
    {
      id: "gotlandsdricke", name: "Gotlandsdricke", bjcp: "X",
      family: "strong", branch: ["Strong & Historical", "Historical & Smoke"],
      origin: { country: "Sweden", flag: "🇸🇪", place: "Gotland", lat: 57.47, lng: 18.49, year: 1400 },
      abv: [5.0, 8.0], ibu: [10, 20], srm: [8, 20],
      flavor: { malt: 4, hop: 1, bitter: 1, sweet: 3, acid: 1, funk: 2 },
      glass: "tumbler", servingC: [8, 12],
      description: "An ancient Swedish farmhouse ale from the island of Gotland: smoky birch-dried malt, resinous juniper, and a hazy, rustic sweetness. A living Viking-age beer.",
      history: "Brewed on Gotland since medieval times using birchwood-smoked malt and juniper infusion, gotlandsdricke is a close cousin of Finnish sahti and one of the last surviving Nordic farmhouse traditions.",
      pairings: ["Smoked lamb", "Cured fish", "Hard cheese"],
      related: ["sahti", "rauchbier", "biere-de-garde"],
      untappd: { styleSearch: u("Gotlandsdricke"), examples: [
        { name: "Gotlands Bryggeri Sleepy Bulldog", brewery: "Gotlands Bryggeri", rating: 3.30, url: u("Gotlands Bryggeri") }
      ] },
      tags: ["farmhouse", "smoky", "juniper", "historical", "nordic"]
    },
    {
      id: "juniper-farmhouse", name: "Norwegian Kveik Farmhouse", bjcp: "X",
      family: "strong", branch: ["Strong & Historical", "Historical & Smoke"],
      origin: { country: "Norway", flag: "🇳🇴", place: "Voss", lat: 60.63, lng: 6.42, year: 1500 },
      abv: [6.0, 9.0], ibu: [10, 25], srm: [5, 15],
      flavor: { malt: 3, hop: 2, bitter: 2, sweet: 3, acid: 1, funk: 1 },
      glass: "tumbler", servingC: [8, 12],
      description: "A Norwegian farmhouse ale fermented with kveik, a heirloom yeast that works fast and hot yet stays clean: warming, subtly fruity (orange, tropical), often juniper-infused.",
      history: "Kveik — landrace yeast passed down through Norwegian farm families for generations — ferments cleanly at extraordinary temperatures. Rediscovered by researcher Lars Marius Garshol, it has become a craft-brewing sensation worldwide.",
      pairings: ["Smoked meats", "Roast pork", "Aged brown cheese"],
      related: ["sahti", "gotlandsdricke", "saison"],
      untappd: { styleSearch: u("Kveik Farmhouse Ale"), examples: [
        { name: "Voss Kveik Ale", brewery: "Ægir", rating: 3.55, url: u("Aegir Kveik") },
        { name: "The Veil Kveik", brewery: "The Veil", rating: 3.72, url: u("The Veil Kveik") }
      ] },
      tags: ["farmhouse", "kveik", "norwegian", "juniper", "historical"]
    },
    {
      id: "dark-lager-intl", name: "International Dark Lager", bjcp: "2C",
      family: "lager", branch: ["Lager", "Dark Lager"],
      origin: { country: "Mexico", flag: "🇲🇽", place: "Mexico", lat: 19.43, lng: -99.13, year: 1925 },
      abv: [4.2, 6.0], ibu: [8, 20], srm: [14, 22],
      flavor: { malt: 3, hop: 1, bitter: 2, sweet: 3, acid: 1, funk: 0 },
      glass: "pilsner", servingC: [4, 7],
      description: "A smooth, easy dark lager with mild caramel and light roast: cleaner and less rich than a Munich Dunkel, built for wide appeal. The dark side of the global lager.",
      history: "Descended from Vienna lager carried to Mexico by 19th-century European brewers, international dark lagers like Negra Modelo and Dos Equis Amber became widely exported, everyday dark beers.",
      pairings: ["Tacos al pastor", "Mole", "Grilled meats"],
      related: ["vienna-lager", "munich-dunkel", "schwarzbier"],
      untappd: { styleSearch: u("International Dark Lager"), examples: [
        { name: "Dos Equis Amber", brewery: "Cuauhtémoc Moctezuma", rating: 3.28, url: u("Dos Equis Amber") },
        { name: "Modelo Negra", brewery: "Grupo Modelo", rating: 3.44, url: u("Negra Modelo") }
      ] },
      tags: ["dark", "smooth", "international", "session"]
    },
    {
      id: "winter-warmer", name: "Winter Warmer / Spiced Ale", bjcp: "X",
      family: "strong", branch: ["Strong & Historical", "Barleywine & Old Ale"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "England", lat: 51.51, lng: -0.13, year: 1850 },
      abv: [5.5, 8.0], ibu: [20, 35], srm: [15, 25],
      flavor: { malt: 4, hop: 2, bitter: 2, sweet: 4, acid: 1, funk: 0 },
      glass: "snifter", servingC: [9, 12],
      description: "A rich, malty holiday ale, sometimes spiced with cinnamon, nutmeg, or ginger: deep caramel, dark fruit, and warming alcohol. The fireside beer of winter.",
      history: "The English tradition of strong, warming 'Christmas ales' dates back centuries; American craft brewers embraced the seasonal spiced ale, with Anchor's Our Special Ale (Christmas Ale) changing its recipe every year since 1975.",
      pairings: ["Roast goose", "Mince pies", "Aged cheddar"],
      related: ["old-ale", "wee-heavy", "belgian-dubbel"],
      untappd: { styleSearch: u("Winter Warmer"), examples: [
        { name: "Anchor Christmas Ale", brewery: "Anchor", rating: 3.62, url: u("Anchor Christmas Ale") },
        { name: "Great Lakes Christmas Ale", brewery: "Great Lakes", rating: 3.94, url: u("Great Lakes Christmas Ale") }
      ] },
      tags: ["strong", "spiced", "malty", "seasonal", "winter"]
    }
  ]);
})();

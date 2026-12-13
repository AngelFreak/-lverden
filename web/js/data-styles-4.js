/* ØLVERDEN data — styles batch 4: filling out the atlas past 100.
   Specs per BJCP 2021. Untappd ratings are curated static snapshots. */
(function () {
  "use strict";
  var S = window.OLVERDEN_DATA.styles;
  function add(list) { for (var i = 0; i < list.length; i++) S.push(list[i]); }
  function u(q) { return "https://untappd.com/search?q=" + encodeURIComponent(q); }

  add([
    {
      id: "helles-exportbier", name: "Munich Helles Exportbier", bjcp: "5A",
      family: "lager", branch: ["Lager", "Pale Lager"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Munich", lat: 48.14, lng: 11.58, year: 1900 },
      abv: [4.7, 6.0], ibu: [18, 25], srm: [3, 6],
      flavor: { malt: 3, hop: 3, bitter: 3, sweet: 2, acid: 1, funk: 0 },
      glass: "willi", servingC: [4, 7],
      description: "A stronger, drier pale lager bridging Helles and Pils: rounded malt, a firm bitterness, and the mineral snap of hard water. Crisp and balanced.",
      history: "The pale export lager of southern Germany, brewed a touch stronger for travel and trade. Cleaner-finishing than a Helles, softer than a northern Pils.",
      pairings: ["Roast chicken", "Sausages", "Aged cheese"],
      related: ["munich-helles", "dortmunder-export", "german-pils"],
      untappd: { styleSearch: u("Helles Exportbier"), examples: [
        { name: "Augustiner Edelstoff", brewery: "Augustiner", rating: 3.79, url: u("Augustiner Edelstoff") }
      ] },
      tags: ["golden", "crisp", "balanced", "export"]
    },
    {
      id: "irish-red", name: "Irish Red Ale", bjcp: "15A",
      family: "pale-ale", branch: ["Pale Ale", "Amber & Brown Ale"],
      origin: { country: "Ireland", flag: "🇮🇪", place: "Kilkenny", lat: 52.65, lng: -7.25, year: 1710 },
      abv: [3.8, 5.0], ibu: [18, 28], srm: [9, 14],
      flavor: { malt: 3, hop: 2, bitter: 2, sweet: 3, acid: 1, funk: 0 },
      glass: "pint", servingC: [8, 11],
      description: "An easy-drinking amber-red ale: gentle caramel malt, a hint of roasted-grain dryness in the finish, and light hop character. Smooth and approachable.",
      history: "Ireland's answer to English bitter, coloured a distinctive red by a touch of roasted barley. Smithwick's, brewed in Kilkenny since the 18th century, is the archetype.",
      pairings: ["Irish stew", "Roast beef", "Cheddar"],
      related: ["english-brown", "american-amber", "scottish-export"],
      untappd: { styleSearch: u("Irish Red Ale"), examples: [
        { name: "Smithwick's", brewery: "Smithwick's", rating: 3.34, url: u("Smithwicks") },
        { name: "Kilkenny Irish Cream Ale", brewery: "Kilkenny", rating: 3.30, url: u("Kilkenny Irish Ale") }
      ] },
      tags: ["red", "malty", "session", "caramel"]
    },
    {
      id: "american-lager-premium", name: "American Amber Lager", bjcp: "2B",
      family: "lager", branch: ["Lager", "Amber Lager"],
      origin: { country: "United States", flag: "🇺🇸", place: "United States", lat: 43.04, lng: -87.91, year: 1980 },
      abv: [4.6, 6.0], ibu: [12, 25], srm: [7, 14],
      flavor: { malt: 3, hop: 2, bitter: 2, sweet: 3, acid: 1, funk: 0 },
      glass: "pilsner", servingC: [4, 7],
      description: "A smooth amber lager with caramel malt sweetness and a clean, easy finish. The maltier, deeper-coloured cousin of the mainstream pale lager.",
      history: "American 'amber' lagers like Yuengling and early craft ambers offered more malt character than mass-market pale lager while staying broadly approachable.",
      pairings: ["Burgers", "Barbecue", "Pizza"],
      related: ["vienna-lager", "american-amber", "dark-lager-intl"],
      untappd: { styleSearch: u("Amber Lager"), examples: [
        { name: "Yuengling Traditional Lager", brewery: "Yuengling", rating: 3.42, url: u("Yuengling Lager") }
      ] },
      tags: ["amber", "smooth", "caramel", "session"]
    },
    {
      id: "english-golden-ale", name: "English Golden Ale", bjcp: "12B",
      family: "pale-ale", branch: ["Pale Ale", "Pale Ale"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "England", lat: 51.20, lng: -1.50, year: 1986 },
      abv: [3.8, 5.0], ibu: [20, 45], srm: [3, 6],
      flavor: { malt: 2, hop: 3, bitter: 3, sweet: 1, acid: 1, funk: 0 },
      glass: "nonic", servingC: [8, 11],
      description: "A pale, refreshing British ale created to lure lager drinkers back to cask: light bready malt and bright, often citrusy hop character. A summer bitter.",
      history: "Emerging in 1980s Britain, golden ales like Hop Back Summer Lightning were designed to be paler and more refreshing than traditional bitter, competing with the surge of pale lager.",
      pairings: ["Fish & chips", "Salads", "Grilled chicken"],
      related: ["ordinary-bitter", "kolsch", "english-pale-ale"],
      untappd: { styleSearch: u("English Golden Ale"), examples: [
        { name: "Hop Back Summer Lightning", brewery: "Hop Back", rating: 3.55, url: u("Summer Lightning") }
      ] },
      tags: ["golden", "refreshing", "cask", "hoppy"]
    },
    {
      id: "cologne-adjacent-export", name: "Leichtbier / Session Lager", bjcp: "X",
      family: "lager", branch: ["Lager", "Pale Lager"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Germany", lat: 50.94, lng: 6.96, year: 1970 },
      abv: [2.5, 3.5], ibu: [15, 28], srm: [2, 5],
      flavor: { malt: 2, hop: 3, bitter: 3, sweet: 1, acid: 1, funk: 0 },
      glass: "pilsner", servingC: [3, 6],
      description: "A low-alcohol German lager keeping full Pils-like flavour: bready malt and a snappy hop bite at a fraction of the strength. Session drinking, German style.",
      history: "German 'Leicht' (light) beers trim the alcohol while preserving the noble-hop character, part of a long Continental tradition of low-strength everyday beer.",
      pairings: ["Pretzels", "Salads", "Light lunches"],
      related: ["german-pils", "american-lager", "grisette"],
      untappd: { styleSearch: u("Leichtbier"), examples: [
        { name: "Frankenheim Blue", brewery: "Frankenheim", rating: 3.10, url: u("Frankenheim Blue") }
      ] },
      tags: ["light", "session", "crisp", "noble-hops"]
    },
    {
      id: "coffee-stout", name: "Coffee Stout", bjcp: "30A",
      family: "stout-porter", branch: ["Stout & Porter", "Stout"],
      origin: { country: "United States", flag: "🇺🇸", place: "United States", lat: 45.52, lng: -122.68, year: 1995 },
      abv: [5.0, 8.0], ibu: [25, 45], srm: [30, 40],
      flavor: { malt: 4, hop: 2, bitter: 4, sweet: 3, acid: 1, funk: 0 },
      glass: "pint", servingC: [8, 11],
      description: "A stout brewed or conditioned with real coffee: intense espresso and roast layered over chocolate malt. Rich, dark, and bracingly aromatic.",
      history: "Craft brewers add cold-brewed or whole-bean coffee to stouts and porters, amplifying the roast character that dark malt already suggests. A natural, wildly popular pairing.",
      pairings: ["Chocolate cake", "Tiramisu", "Breakfast"],
      related: ["oatmeal-stout", "imperial-stout", "american-porter"],
      untappd: { styleSearch: u("Coffee Stout"), examples: [
        { name: "Founders Breakfast Stout", brewery: "Founders", rating: 4.14, url: u("Founders Breakfast Stout") },
        { name: "AleSmith Speedway Stout", brewery: "AleSmith", rating: 4.14, url: u("AleSmith Speedway Stout") }
      ] },
      tags: ["coffee", "roasty", "dark", "chocolate"]
    },
    {
      id: "pumpkin-ale", name: "Pumpkin / Autumn Seasonal", bjcp: "30B",
      family: "pale-ale", branch: ["Pale Ale", "Amber & Brown Ale"],
      origin: { country: "United States", flag: "🇺🇸", place: "United States", lat: 39.66, lng: -75.60, year: 1985 },
      abv: [4.5, 7.0], ibu: [15, 30], srm: [10, 20],
      flavor: { malt: 4, hop: 1, bitter: 2, sweet: 3, acid: 1, funk: 0 },
      glass: "shaker", servingC: [8, 11],
      description: "An amber ale brewed with pumpkin and 'pie spices' — cinnamon, nutmeg, clove, allspice: warming, dessert-like, and unmistakably autumnal.",
      history: "Colonial Americans brewed with pumpkin out of grain scarcity. Modern craft brewers revived it as a spiced seasonal, and Dogfish Head's Punkin Ale helped launch the fall pumpkin-beer craze.",
      pairings: ["Roast turkey", "Pumpkin pie", "Squash soup"],
      related: ["winter-warmer", "american-amber", "american-brown"],
      untappd: { styleSearch: u("Pumpkin Ale"), examples: [
        { name: "Dogfish Head Punkin Ale", brewery: "Dogfish Head", rating: 3.62, url: u("Dogfish Head Punkin") },
        { name: "Southern Tier Pumking", brewery: "Southern Tier", rating: 3.72, url: u("Southern Tier Pumking") }
      ] },
      tags: ["spiced", "seasonal", "autumn", "pumpkin"]
    },
    {
      id: "fruit-beer", name: "Fruit Beer", bjcp: "29A",
      family: "wheat", branch: ["Wheat", "Sour Wheat"],
      origin: { country: "United States", flag: "🇺🇸", place: "United States", lat: 37.77, lng: -122.42, year: 1990 },
      abv: [4.0, 6.0], ibu: [5, 20], srm: [3, 12],
      flavor: { malt: 2, hop: 1, bitter: 1, sweet: 3, acid: 2, funk: 0 },
      glass: "tumbler", servingC: [4, 7],
      description: "A pale ale or wheat base showcasing added fruit — cherry, apricot, blueberry, watermelon: fruity aroma and flavour over a light, refreshing body.",
      history: "Fruit has flavoured beer for centuries, but American craft brewers made the modern fruit beer a category of its own, from Bell's Cherry Stout to countless summer wheat ales.",
      pairings: ["Brunch", "Fruit tart", "Grilled chicken"],
      related: ["american-fruit-sour", "american-wheat", "fruit-lambic"],
      untappd: { styleSearch: u("Fruit Beer"), examples: [
        { name: "New Glarus Wisconsin Belgian Red", brewery: "New Glarus", rating: 4.11, url: u("Wisconsin Belgian Red") },
        { name: "Abita Purple Haze", brewery: "Abita", rating: 3.30, url: u("Abita Purple Haze") }
      ] },
      tags: ["fruit", "refreshing", "wheat", "light"]
    },
    {
      id: "honey-ale", name: "Braggot / Honey Ale", bjcp: "X",
      family: "strong", branch: ["Strong & Historical", "Historical & Smoke"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "Wales", lat: 52.13, lng: -3.78, year: 1400 },
      abv: [6.0, 11.0], ibu: [10, 30], srm: [5, 15],
      flavor: { malt: 3, hop: 2, bitter: 2, sweet: 4, acid: 1, funk: 0 },
      glass: "snifter", servingC: [8, 12],
      description: "An ancient hybrid of beer and mead: malt and honey fermented together, often lightly spiced. Warming, floral, and richly sweet with a mead-like depth.",
      history: "Braggot bridged beer and mead in medieval Britain and Ireland, blending malt with honey. It appears in Chaucer and old Welsh law, one of the oldest documented drink styles.",
      pairings: ["Roast pork", "Honey-glazed ham", "Blue cheese"],
      related: ["barleywine-english", "old-ale", "winter-warmer"],
      untappd: { styleSearch: u("Braggot"), examples: [
        { name: "Dogfish Head Ancient Ales", brewery: "Dogfish Head", rating: 3.60, url: u("Dogfish Head Braggot") }
      ] },
      tags: ["honey", "historical", "strong", "sweet"]
    },
    {
      id: "steinbier", name: "Steinbier", bjcp: "X",
      family: "lager", branch: ["Lager", "Amber Lager"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Bavaria", lat: 47.85, lng: 12.12, year: 1500 },
      abv: [4.9, 6.0], ibu: [20, 30], srm: [8, 18],
      flavor: { malt: 4, hop: 2, bitter: 2, sweet: 3, acid: 1, funk: 1 },
      glass: "willi", servingC: [6, 9],
      description: "A 'stone beer' brewed by dropping fire-heated rocks into the wort: caramelised, faintly smoky malt with a distinctive burnt-sugar sweetness. A curiosity from before metal kettles.",
      history: "Before heat-proof metal vessels, some brewers boiled wort with white-hot stones, caramelising sugar on the rocks. Revived in Germany as a novelty, Steinbier keeps this Iron-Age technique alive.",
      pairings: ["Grilled meats", "Smoked cheese", "Roast pork"],
      related: ["rauchbier", "marzen", "vienna-lager"],
      untappd: { styleSearch: u("Steinbier"), examples: [
        { name: "Rauchenfels Steinbier", brewery: "Rauchenfels", rating: 3.40, url: u("Rauchenfels Steinbier") }
      ] },
      tags: ["historical", "caramel", "smoky", "novelty"]
    },
    {
      id: "adambier", name: "Adambier", bjcp: "X",
      family: "strong", branch: ["Strong & Historical", "Historical & Smoke"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Dortmund", lat: 51.51, lng: 7.47, year: 1600 },
      abv: [7.0, 12.0], ibu: [30, 50], srm: [17, 30],
      flavor: { malt: 4, hop: 3, bitter: 3, sweet: 3, acid: 3, funk: 3 },
      glass: "snifter", servingC: [10, 13],
      description: "A revived Dortmund strong ale: dark, oak-aged, and lightly sour, with smoke, dark fruit, and a wine-like tang. A near-extinct style rescued by craft brewers.",
      history: "Adambier was Dortmund's historic strong, sour, oak-aged ale, all but lost by the 20th century. American and German craft brewers reconstructed it from old descriptions — a rare living resurrection.",
      pairings: ["Aged cheese", "Game", "Dark chocolate"],
      related: ["old-ale", "flanders-brown", "baltic-porter"],
      untappd: { styleSearch: u("Adambier"), examples: [
        { name: "Hair of the Dog Adam", brewery: "Hair of the Dog", rating: 3.86, url: u("Hair of the Dog Adam") }
      ] },
      tags: ["historical", "strong", "sour", "oak", "smoky"]
    },
    {
      id: "table-beer", name: "Belgian Table Beer", bjcp: "X",
      family: "belgian", branch: ["Belgian & French", "Farmhouse"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "Belgium", lat: 50.85, lng: 4.35, year: 1900 },
      abv: [1.0, 3.5], ibu: [10, 20], srm: [4, 20],
      flavor: { malt: 2, hop: 2, bitter: 2, sweet: 2, acid: 1, funk: 1 },
      glass: "tumbler", servingC: [5, 8],
      description: "A very low-alcohol everyday Belgian ale, historically served with meals — even to children. Light, characterful, and refreshing despite its modest strength.",
      history: "'Tafelbier' / 'bière de table' was the daily beer of Belgian households and school canteens well into the 20th century. Craft brewers have revived it as a flavourful low-alcohol option.",
      pairings: ["Everyday meals", "Sandwiches", "Salads"],
      related: ["grisette", "belgian-pale-ale", "saison"],
      untappd: { styleSearch: u("Belgian Table Beer"), examples: [
        { name: "Jester King Le Petit Prince", brewery: "Jester King", rating: 3.72, url: u("Jester King Le Petit Prince") }
      ] },
      tags: ["low-abv", "session", "belgian-yeast", "refreshing"]
    },
    {
      id: "cold-ipa", name: "Cold IPA", bjcp: "X",
      family: "ipa", branch: ["IPA", "IPA"],
      origin: { country: "United States", flag: "🇺🇸", place: "Portland, Oregon", lat: 45.52, lng: -122.68, year: 2018 },
      abv: [6.0, 7.5], ibu: [45, 70], srm: [4, 7],
      flavor: { malt: 1, hop: 5, bitter: 4, sweet: 1, acid: 1, funk: 0 },
      glass: "ipa", servingC: [5, 8],
      description: "A crisp, hyper-clean IPA: lager yeast and rice or corn adjuncts strip the malt to a whisper, letting bright American hops ring out over a bone-dry, snappy body.",
      history: "Kevin Davey at Wayfinder Beer coined the Cold IPA around 2018 — an IPA fermented cool with lager yeast and brewed with adjuncts for extreme crispness. A modern craft twist on the West Coast IPA.",
      pairings: ["Fish tacos", "Fried chicken", "Spicy noodles"],
      related: ["west-coast-ipa", "american-ipa", "brut-ipa"],
      untappd: { styleSearch: u("Cold IPA"), examples: [
        { name: "Wayfinder Relapse IPA", brewery: "Wayfinder", rating: 3.80, url: u("Wayfinder Relapse Cold IPA") }
      ] },
      tags: ["hoppy", "crisp", "dry", "lager-yeast"]
    },
    {
      id: "hazy-pale-ale", name: "Juicy / Hazy Pale Ale", bjcp: "X",
      family: "pale-ale", branch: ["Pale Ale", "Pale Ale"],
      origin: { country: "United States", flag: "🇺🇸", place: "New England", lat: 42.36, lng: -71.06, year: 2015 },
      abv: [4.5, 5.5], ibu: [20, 35], srm: [3, 6],
      flavor: { malt: 2, hop: 4, bitter: 2, sweet: 2, acid: 1, funk: 0 },
      glass: "shaker", servingC: [6, 9],
      description: "A hazy, soft, low-bitterness pale ale bursting with juicy citrus and tropical hop flavour at an easy strength. A sessionable little sibling of the hazy IPA.",
      history: "As hazy IPAs took over, brewers made lower-strength hazy pale ales to deliver the same juicy hop character with more drinkability. A taproom mainstay of the late 2010s.",
      pairings: ["Tacos", "Salads", "Grilled fish"],
      related: ["hazy-ipa", "session-ipa", "american-pale-ale"],
      untappd: { styleSearch: u("Hazy Pale Ale"), examples: [
        { name: "Tree House Haze", brewery: "Tree House", rating: 4.15, url: u("Tree House Haze") }
      ] },
      tags: ["hazy", "juicy", "session", "tropical"]
    },
    {
      id: "italian-pilsner", name: "Italian Pilsner", bjcp: "X",
      family: "lager", branch: ["Lager", "Pale Lager"],
      origin: { country: "Italy", flag: "🇮🇹", place: "Lombardy", lat: 45.46, lng: 9.19, year: 1996 },
      abv: [4.8, 5.6], ibu: [30, 45], srm: [2, 4],
      flavor: { malt: 2, hop: 5, bitter: 4, sweet: 1, acid: 1, funk: 0 },
      glass: "pilsner", servingC: [4, 7],
      description: "A German Pils dry-hopped with noble hops for an extra floral, herbal aromatic lift: crisp, bitter, and bright, with a perfumed hop nose. Elegant and modern.",
      history: "Agostino Arioli of Birrificio Italiano created Tipopils in 1996 — a dry-hopped Pilsner that inspired a whole modern craft-lager movement. The 'Italian Pils' is now brewed worldwide.",
      pairings: ["Pizza", "Fried seafood", "Prosciutto"],
      related: ["german-pils", "czech-pilsner", "kellerbier"],
      untappd: { styleSearch: u("Italian Pilsner"), examples: [
        { name: "Birrificio Italiano Tipopils", brewery: "Birrificio Italiano", rating: 3.86, url: u("Tipopils") },
        { name: "Firestone Walker Pivo Pils", brewery: "Firestone Walker", rating: 3.79, url: u("Pivo Pils") }
      ] },
      tags: ["golden", "dry-hopped", "floral", "crisp", "modern"]
    },
    {
      id: "japanese-rice-lager", name: "Japanese Rice Lager", bjcp: "2A",
      family: "lager", branch: ["Lager", "Pale Lager"],
      origin: { country: "Japan", flag: "🇯🇵", place: "Japan", lat: 35.68, lng: 139.69, year: 1900 },
      abv: [4.5, 5.5], ibu: [15, 25], srm: [2, 5],
      flavor: { malt: 2, hop: 2, bitter: 2, sweet: 1, acid: 1, funk: 0 },
      glass: "pilsner", servingC: [3, 6],
      description: "A crisp, ultra-clean pale lager brewed with rice for a dry, delicate finish: light-bodied, refreshing, and precisely balanced. 'Karakuchi' — sharp and dry.",
      history: "Japan built its brewing on German lager tradition, then refined it toward extreme crispness with rice adjuncts. Beers like Asahi Super Dry defined a whole 'dry beer' category in the 1980s.",
      pairings: ["Sushi", "Yakitori", "Tempura"],
      related: ["american-pale-lager", "czech-pilsner", "cold-ipa"],
      untappd: { styleSearch: u("Japanese Rice Lager"), examples: [
        { name: "Asahi Super Dry", brewery: "Asahi", rating: 3.30, url: u("Asahi Super Dry") },
        { name: "Sapporo Premium", brewery: "Sapporo", rating: 3.24, url: u("Sapporo Premium") }
      ] },
      tags: ["golden", "dry", "crisp", "rice", "international"]
    }
  ]);
})();

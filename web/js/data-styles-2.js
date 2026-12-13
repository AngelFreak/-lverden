/* ØLVERDEN data — styles batch 2: Stouts & Porters, Wheat, Belgian & French.
   Specs per BJCP 2021. Untappd ratings are curated static snapshots. */
(function () {
  "use strict";
  var S = window.OLVERDEN_DATA.styles;
  function add(list) { for (var i = 0; i < list.length; i++) S.push(list[i]); }
  function u(q) { return "https://untappd.com/search?q=" + encodeURIComponent(q); }

  add([
    /* ======================= STOUT & PORTER ======================= */
    {
      id: "english-porter", name: "English Porter", bjcp: "13C",
      family: "stout-porter", branch: ["Stout & Porter", "Porter"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "London", lat: 51.51, lng: -0.10, year: 1722 },
      abv: [4.0, 5.4], ibu: [18, 35], srm: [20, 30],
      flavor: { malt: 4, hop: 2, bitter: 3, sweet: 3, acid: 1, funk: 0 },
      glass: "nonic", servingC: [9, 12],
      description: "The original dark ale of London: moderate roast, chocolate and toffee malt, and a smooth, balanced body. Restrained where stout is bold.",
      history: "Porter emerged in early-1700s London and was named for the street and river porters who drank it. Brewed at industrial scale in vast vats, it was arguably the world's first mass-produced beer style.",
      pairings: ["Roast beef", "Oysters", "Chocolate desserts"],
      related: ["american-porter", "baltic-porter", "irish-stout"],
      untappd: { styleSearch: u("English Porter"), examples: [
        { name: "Fuller's London Porter", brewery: "Fuller's", rating: 3.83, url: u("Fullers London Porter") },
        { name: "Samuel Smith's Taddy Porter", brewery: "Samuel Smith", rating: 3.75, url: u("Samuel Smith Taddy Porter") }
      ] },
      tags: ["dark", "chocolate", "historic", "balanced"]
    },
    {
      id: "american-porter", name: "American Porter", bjcp: "20A",
      family: "stout-porter", branch: ["Stout & Porter", "Porter"],
      origin: { country: "United States", flag: "🇺🇸", place: "United States", lat: 40.44, lng: -79.99, year: 1985 },
      abv: [4.8, 6.5], ibu: [25, 50], srm: [22, 40],
      flavor: { malt: 4, hop: 3, bitter: 3, sweet: 3, acid: 1, funk: 0 },
      glass: "shaker", servingC: [8, 11],
      description: "A bolder, roastier take on porter: deep chocolate and coffee, a fuller body, and more American hop character than its English ancestor.",
      history: "American craft brewers revived porter in the 1980s with more roast, more malt, and more hops. It bridges the gap between English porter and American stout.",
      pairings: ["Smoked brisket", "Grilled portobello", "Chocolate cake"],
      related: ["english-porter", "american-stout", "baltic-porter"],
      untappd: { styleSearch: u("American Porter"), examples: [
        { name: "Founders Porter", brewery: "Founders", rating: 3.90, url: u("Founders Porter") },
        { name: "Great Lakes Edmund Fitzgerald", brewery: "Great Lakes", rating: 3.91, url: u("Edmund Fitzgerald Porter") },
        { name: "Deschutes Black Butte Porter", brewery: "Deschutes", rating: 3.76, url: u("Black Butte Porter") }
      ] },
      tags: ["dark", "roasty", "chocolate", "hoppy"]
    },
    {
      id: "baltic-porter", name: "Baltic Porter", bjcp: "9C",
      family: "stout-porter", branch: ["Stout & Porter", "Strong Stout"],
      origin: { country: "Poland", flag: "🇵🇱", place: "Baltic coast", lat: 54.35, lng: 18.65, year: 1820 },
      abv: [6.5, 9.5], ibu: [20, 40], srm: [17, 30],
      flavor: { malt: 5, hop: 2, bitter: 3, sweet: 4, acid: 1, funk: 0 },
      glass: "snifter", servingC: [8, 12],
      description: "A strong, smooth dark lager-porter: rich chocolate, dark fruit, and licorice with the clean fermentation of a lager. Warming yet elegant.",
      history: "When English porter was exported to the Baltic, local brewers in Poland, the Baltic states, and Scandinavia reproduced it strong to survive the journey — and fermented it cold with lager yeast, creating a unique hybrid.",
      pairings: ["Venison", "Smoked sausage", "Dark chocolate torte"],
      related: ["english-porter", "imperial-stout", "doppelbock"],
      untappd: { styleSearch: u("Baltic Porter"), examples: [
        { name: "Żywiec Porter", brewery: "Żywiec", rating: 3.79, url: u("Zywiec Porter") },
        { name: "Sinebrychoff Porter", brewery: "Sinebrychoff", rating: 3.98, url: u("Sinebrychoff Porter") },
        { name: "Okocim Porter", brewery: "Okocim", rating: 3.72, url: u("Okocim Porter") }
      ] },
      tags: ["strong", "dark", "smooth", "lager"]
    },
    {
      id: "irish-stout", name: "Irish Dry Stout", bjcp: "15B",
      family: "stout-porter", branch: ["Stout & Porter", "Stout"],
      origin: { country: "Ireland", flag: "🇮🇪", place: "Dublin", lat: 53.34, lng: -6.27, year: 1799 },
      abv: [4.0, 4.5], ibu: [25, 45], srm: [25, 40],
      flavor: { malt: 3, hop: 2, bitter: 4, sweet: 1, acid: 1, funk: 0 },
      glass: "pint", servingC: [7, 10],
      description: "The iconic black-and-tan-topped stout: dry, roasty, coffee-like bitterness with a light body and a signature creamy nitrogen head.",
      history: "Arthur Guinness began brewing porter in Dublin in 1759 and pivoted to a drier, roastier 'stout porter.' Guinness became a global icon and the definition of dry stout.",
      pairings: ["Oysters", "Irish stew", "Sharp cheddar"],
      related: ["irish-extra-stout", "sweet-stout", "oatmeal-stout", "english-porter"],
      untappd: { styleSearch: u("Irish Dry Stout"), examples: [
        { name: "Guinness Draught", brewery: "Guinness", rating: 3.60, url: u("Guinness Draught") },
        { name: "Murphy's Irish Stout", brewery: "Murphy's", rating: 3.42, url: u("Murphys Irish Stout") },
        { name: "O'Hara's Irish Stout", brewery: "O'Hara's", rating: 3.66, url: u("OHaras Irish Stout") }
      ] },
      tags: ["dry", "roasty", "session", "nitro", "iconic"]
    },
    {
      id: "sweet-stout", name: "Sweet / Milk Stout", bjcp: "16A",
      family: "stout-porter", branch: ["Stout & Porter", "Stout"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "London", lat: 51.51, lng: -0.13, year: 1907 },
      abv: [4.0, 6.0], ibu: [20, 40], srm: [30, 40],
      flavor: { malt: 4, hop: 2, bitter: 2, sweet: 4, acid: 1, funk: 0 },
      glass: "pint", servingC: [8, 11],
      description: "A smooth, full-bodied stout sweetened with unfermentable lactose (milk sugar): notes of coffee with cream, chocolate, and a rounded finish.",
      history: "Marketed in early-1900s Britain as a nourishing tonic — 'Mackeson's Milk Stout' even bore a milk-churn logo. The lactose gives residual sweetness and body that dry stout lacks.",
      pairings: ["Chocolate cake", "Vanilla ice cream", "Roasted nuts"],
      related: ["oatmeal-stout", "irish-stout", "pastry-stout"],
      untappd: { styleSearch: u("Milk Stout"), examples: [
        { name: "Left Hand Milk Stout Nitro", brewery: "Left Hand", rating: 3.87, url: u("Left Hand Milk Stout Nitro") },
        { name: "Mackeson Stout", brewery: "Mackeson", rating: 3.30, url: u("Mackeson Stout") }
      ] },
      tags: ["sweet", "creamy", "chocolate", "lactose"]
    },
    {
      id: "oatmeal-stout", name: "Oatmeal Stout", bjcp: "16B",
      family: "stout-porter", branch: ["Stout & Porter", "Stout"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "England", lat: 53.80, lng: -1.55, year: 1895 },
      abv: [4.2, 5.9], ibu: [25, 40], srm: [22, 40],
      flavor: { malt: 4, hop: 2, bitter: 3, sweet: 3, acid: 1, funk: 0 },
      glass: "pint", servingC: [8, 11],
      description: "A silky, full stout brewed with oats for a lush, velvety mouthfeel: chocolate and light coffee roast with a smooth, rounded body.",
      history: "Victorian brewers added oatmeal for a beer sold as healthful and sustaining. Revived by Samuel Smith's export version, oatmeal stout is prized for its extraordinarily smooth texture.",
      pairings: ["Breakfast fry-up", "Chocolate brownie", "Blue cheese"],
      related: ["sweet-stout", "irish-stout", "american-stout"],
      untappd: { styleSearch: u("Oatmeal Stout"), examples: [
        { name: "Samuel Smith's Oatmeal Stout", brewery: "Samuel Smith", rating: 3.83, url: u("Samuel Smith Oatmeal Stout") },
        { name: "Founders Breakfast Stout", brewery: "Founders", rating: 4.14, url: u("Founders Breakfast Stout") }
      ] },
      tags: ["smooth", "silky", "chocolate", "roasty"]
    },
    {
      id: "american-stout", name: "American Stout", bjcp: "20B",
      family: "stout-porter", branch: ["Stout & Porter", "Stout"],
      origin: { country: "United States", flag: "🇺🇸", place: "United States", lat: 45.52, lng: -122.68, year: 1985 },
      abv: [5.0, 7.0], ibu: [35, 75], srm: [30, 40],
      flavor: { malt: 4, hop: 4, bitter: 4, sweet: 2, acid: 1, funk: 0 },
      glass: "shaker", servingC: [8, 11],
      description: "A bold, roasty stout with pronounced American hop bitterness and aroma: dark chocolate, coffee, and burnt grain over citrus-pine hops.",
      history: "American craft brewers combined the roast of stout with the hop intensity of their pale ales, creating an assertively bitter, dark, and hoppy stout distinct from British versions.",
      pairings: ["Grilled steak", "Spicy chili", "Espresso desserts"],
      related: ["american-porter", "imperial-stout", "irish-stout"],
      untappd: { styleSearch: u("American Stout"), examples: [
        { name: "Sierra Nevada Stout", brewery: "Sierra Nevada", rating: 3.68, url: u("Sierra Nevada Stout") },
        { name: "Rogue Shakespeare Oatmeal Stout", brewery: "Rogue", rating: 3.74, url: u("Rogue Shakespeare Stout") }
      ] },
      tags: ["roasty", "hoppy", "bitter", "chocolate"]
    },
    {
      id: "imperial-stout", name: "Imperial Stout", bjcp: "20C",
      family: "stout-porter", branch: ["Stout & Porter", "Strong Stout"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "London", lat: 51.51, lng: -0.09, year: 1780 },
      abv: [8.0, 12.0], ibu: [50, 90], srm: [30, 40],
      flavor: { malt: 5, hop: 3, bitter: 4, sweet: 4, acid: 1, funk: 0 },
      glass: "snifter", servingC: [10, 14],
      description: "A colossal black stout: intense roast, dark chocolate, coffee, dark fruit, and warming alcohol. Opaque, viscous, and profound.",
      history: "Brewed in London for export to the court of Catherine the Great in Russia, 'Russian Imperial Stout' was made strong to survive the freezing Baltic voyage. Revived by American craft brewers as the ultimate big beer, often barrel-aged.",
      pairings: ["Dark chocolate", "Aged Stilton", "Sipping by the fire"],
      related: ["american-stout", "baltic-porter", "pastry-stout", "barleywine-american"],
      untappd: { styleSearch: u("Imperial Stout"), examples: [
        { name: "North Coast Old Rasputin", brewery: "North Coast", rating: 3.98, url: u("Old Rasputin") },
        { name: "Founders KBS", brewery: "Founders", rating: 4.28, url: u("Founders KBS") },
        { name: "Bell's Expedition Stout", brewery: "Bell's", rating: 4.16, url: u("Bells Expedition Stout") }
      ] },
      tags: ["very-strong", "roasty", "barrel-aged", "iconic"]
    },
    {
      id: "pastry-stout", name: "Pastry Stout", bjcp: "X",
      family: "stout-porter", branch: ["Stout & Porter", "Strong Stout"],
      origin: { country: "United States", flag: "🇺🇸", place: "United States", lat: 41.76, lng: -72.67, year: 2015 },
      abv: [8.0, 14.0], ibu: [20, 45], srm: [35, 45],
      flavor: { malt: 5, hop: 1, bitter: 2, sweet: 5, acid: 1, funk: 0 },
      glass: "snifter", servingC: [10, 14],
      description: "An imperial stout built as dessert: heavy additions of lactose, vanilla, cacao, coconut, or maple create a thick, sweet, adjunct-laden confection.",
      history: "A 2010s craft phenomenon, pastry stouts pile on dessert adjuncts to mimic cakes, candy bars, and pies. Divisive but hugely popular on the whale-hunting collector scene.",
      pairings: ["Nothing — it is dessert", "Pecan pie", "Cheesecake"],
      related: ["imperial-stout", "sweet-stout", "milkshake-ipa", "pastry-sour"],
      untappd: { styleSearch: u("Pastry Stout"), examples: [
        { name: "Omnipollo Noa Pecan Mud Cake", brewery: "Omnipollo", rating: 4.09, url: u("Omnipollo Noa") },
        { name: "The Bruery Chocolate Rain", brewery: "The Bruery", rating: 4.29, url: u("Bruery Chocolate Rain") }
      ] },
      tags: ["sweet", "dessert", "adjunct", "very-strong"]
    },
    {
      id: "irish-extra-stout", name: "Foreign Extra Stout", bjcp: "16D",
      family: "stout-porter", branch: ["Stout & Porter", "Stout"],
      origin: { country: "Ireland", flag: "🇮🇪", place: "Dublin", lat: 53.34, lng: -6.27, year: 1801 },
      abv: [6.3, 8.0], ibu: [50, 70], srm: [30, 40],
      flavor: { malt: 4, hop: 3, bitter: 4, sweet: 3, acid: 1, funk: 1 },
      glass: "pint", servingC: [9, 12],
      description: "A stronger, more intense stout brewed for export to tropical markets: bigger roast, more hops, and sometimes a slight tart edge.",
      history: "Guinness Foreign Extra Stout was brewed strong and hoppy to survive shipping to the Caribbean, Africa, and Asia, where it remains hugely popular — often brewed locally today.",
      pairings: ["Jerk chicken", "Grilled meats", "Spicy stews"],
      related: ["imperial-stout", "irish-stout", "tropical-stout"],
      untappd: { styleSearch: u("Foreign Extra Stout"), examples: [
        { name: "Guinness Foreign Extra Stout", brewery: "Guinness", rating: 3.83, url: u("Guinness Foreign Extra Stout") },
        { name: "Lion Stout", brewery: "Lion Brewery Ceylon", rating: 3.70, url: u("Lion Stout") }
      ] },
      tags: ["strong", "roasty", "export", "bitter"]
    },

    /* ============================ WHEAT ============================ */
    {
      id: "hefeweizen", name: "Weissbier / Hefeweizen", bjcp: "10A",
      family: "wheat", branch: ["Wheat", "German Wheat"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Bavaria", lat: 48.14, lng: 11.58, year: 1520 },
      abv: [4.3, 5.6], ibu: [8, 15], srm: [2, 6],
      flavor: { malt: 3, hop: 1, bitter: 1, sweet: 2, acid: 2, funk: 0 },
      glass: "weizen", servingC: [4, 7],
      description: "The magical Bavarian wheat beer: signature banana and clove yeast character, a fluffy body, low bitterness, and a towering foam. Cloudy and refreshing.",
      history: "For centuries only Bavarian royalty could brew wheat beer, a lucrative crown monopoly. The distinctive banana-clove flavour comes from a special weizen yeast producing isoamyl acetate and clove-like phenols.",
      pairings: ["Weisswurst", "Pretzels", "Fresh salads"],
      related: ["dunkelweizen", "kristallweizen", "witbier", "weizenbock"],
      untappd: { styleSearch: u("Hefeweizen"), examples: [
        { name: "Weihenstephaner Hefeweissbier", brewery: "Weihenstephan", rating: 3.90, url: u("Weihenstephaner Hefeweissbier") },
        { name: "Paulaner Hefe-Weißbier", brewery: "Paulaner", rating: 3.72, url: u("Paulaner Hefe Weissbier") },
        { name: "Schneider Weisse Original", brewery: "Schneider", rating: 3.79, url: u("Schneider Weisse Original") }
      ] },
      tags: ["wheat", "banana", "clove", "cloudy", "iconic"]
    },
    {
      id: "dunkelweizen", name: "Dunkelweizen", bjcp: "10B",
      family: "wheat", branch: ["Wheat", "German Wheat"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Bavaria", lat: 48.14, lng: 11.58, year: 1600 },
      abv: [4.3, 5.6], ibu: [10, 18], srm: [14, 23],
      flavor: { malt: 4, hop: 1, bitter: 1, sweet: 3, acid: 2, funk: 0 },
      glass: "weizen", servingC: [5, 8],
      description: "A dark wheat beer marrying the banana-clove weizen yeast with rich, bready Munich malt: notes of caramel, toast, and dark bread.",
      history: "The darker, older form of Bavarian wheat beer, made before pale malts were common. It combines the yeast expressiveness of Hefeweizen with the malt depth of a Dunkel.",
      pairings: ["Roast pork", "Dark bread", "Grilled sausage"],
      related: ["hefeweizen", "weizenbock", "munich-dunkel"],
      untappd: { styleSearch: u("Dunkelweizen"), examples: [
        { name: "Weihenstephaner Hefeweissbier Dunkel", brewery: "Weihenstephan", rating: 3.82, url: u("Weihenstephaner Dunkel Weissbier") },
        { name: "Franziskaner Hefe-Weisse Dunkel", brewery: "Franziskaner", rating: 3.62, url: u("Franziskaner Dunkel") }
      ] },
      tags: ["wheat", "dark", "banana", "malty"]
    },
    {
      id: "kristallweizen", name: "Kristallweizen", bjcp: "10A",
      family: "wheat", branch: ["Wheat", "German Wheat"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Bavaria", lat: 48.14, lng: 11.58, year: 1900 },
      abv: [4.3, 5.6], ibu: [8, 15], srm: [2, 6],
      flavor: { malt: 2, hop: 1, bitter: 1, sweet: 2, acid: 2, funk: 0 },
      glass: "weizen", servingC: [4, 7],
      description: "A filtered, sparkling-clear wheat beer: the same banana-clove yeast character as Hefeweizen but crisper, lighter, and brilliantly bright.",
      history: "The filtered version of Bavarian wheat beer, stripped of its yeast for a cleaner, more effervescent presentation. 'Kristall' for its crystal clarity.",
      pairings: ["Light seafood", "Salads", "Fresh cheeses"],
      related: ["hefeweizen", "dunkelweizen"],
      untappd: { styleSearch: u("Kristallweizen"), examples: [
        { name: "Erdinger Kristall", brewery: "Erdinger", rating: 3.44, url: u("Erdinger Kristall") },
        { name: "Weihenstephaner Kristallweissbier", brewery: "Weihenstephan", rating: 3.63, url: u("Weihenstephaner Kristall") }
      ] },
      tags: ["wheat", "clear", "crisp", "banana"]
    },
    {
      id: "weizenbock", name: "Weizenbock", bjcp: "10C",
      family: "wheat", branch: ["Wheat", "German Wheat"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Bavaria", lat: 48.94, lng: 12.58, year: 1907 },
      abv: [6.5, 9.0], ibu: [15, 30], srm: [6, 25],
      flavor: { malt: 5, hop: 1, bitter: 2, sweet: 4, acid: 2, funk: 0 },
      glass: "weizen", servingC: [7, 10],
      description: "A strong wheat beer combining weizen yeast with bock malt intensity: banana, clove, dark fruit, and rich bready malt. A wheat doppelbock.",
      history: "Schneider's Aventinus (1907) is the defining weizenbock — a wheat answer to the malty bock. Pale and dark versions exist, both warming and full of yeast-driven fruit.",
      pairings: ["Roast duck", "Aged cheese", "Banana bread"],
      related: ["hefeweizen", "dunkelweizen", "doppelbock", "eisbock"],
      untappd: { styleSearch: u("Weizenbock"), examples: [
        { name: "Schneider Aventinus", brewery: "Schneider", rating: 3.93, url: u("Schneider Aventinus") },
        { name: "Weihenstephaner Vitus", brewery: "Weihenstephan", rating: 3.89, url: u("Weihenstephaner Vitus") }
      ] },
      tags: ["wheat", "strong", "banana", "malty"]
    },
    {
      id: "witbier", name: "Witbier", bjcp: "24A",
      family: "wheat", branch: ["Wheat", "Belgian Wheat"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "Hoegaarden", lat: 50.78, lng: 4.88, year: 1445 },
      abv: [4.5, 5.5], ibu: [8, 20], srm: [2, 4],
      flavor: { malt: 2, hop: 1, bitter: 1, sweet: 2, acid: 2, funk: 1 },
      glass: "tumbler", servingC: [4, 7],
      description: "A pale, cloudy Belgian wheat beer spiced with coriander and orange peel: refreshing, zesty, lightly tart, and softly spiced. Summer in a glass.",
      history: "Brewed in Hoegaarden since the Middle Ages, witbier died out by 1957 until Pierre Celis revived it in 1966. His recipe — unmalted wheat, coriander, and Curaçao orange — became the template for Hoegaarden and Blue Moon.",
      pairings: ["Mussels", "Ceviche", "Goat cheese salad"],
      related: ["hefeweizen", "saison", "gose"],
      untappd: { styleSearch: u("Witbier"), examples: [
        { name: "Hoegaarden", brewery: "Hoegaarden", rating: 3.50, url: u("Hoegaarden") },
        { name: "Allagash White", brewery: "Allagash", rating: 3.87, url: u("Allagash White") },
        { name: "St. Bernardus Witbier", brewery: "St. Bernardus", rating: 3.72, url: u("St Bernardus Wit") }
      ] },
      tags: ["wheat", "spiced", "citrus", "cloudy", "refreshing"]
    },
    {
      id: "american-wheat", name: "American Wheat Beer", bjcp: "1D",
      family: "wheat", branch: ["Wheat", "German Wheat"],
      origin: { country: "United States", flag: "🇺🇸", place: "Portland, Oregon", lat: 45.52, lng: -122.68, year: 1984 },
      abv: [4.0, 5.5], ibu: [15, 30], srm: [3, 6],
      flavor: { malt: 2, hop: 2, bitter: 2, sweet: 2, acid: 1, funk: 0 },
      glass: "shaker", servingC: [4, 7],
      description: "A clean, refreshing wheat beer without the banana-clove yeast: bready wheat, a light hop presence, and easy drinkability. Often served with a citrus wedge.",
      history: "American craft brewers made wheat beer using neutral ale yeast, letting the grain and hops speak. Widmer Hefeweizen (1986) popularised this cloudy, approachable American take.",
      pairings: ["Grilled chicken", "Salads", "Light seafood"],
      related: ["hefeweizen", "witbier", "american-pale-ale"],
      untappd: { styleSearch: u("American Wheat"), examples: [
        { name: "Bell's Oberon", brewery: "Bell's", rating: 3.70, url: u("Bells Oberon") },
        { name: "Widmer Hefeweizen", brewery: "Widmer Brothers", rating: 3.40, url: u("Widmer Hefeweizen") }
      ] },
      tags: ["wheat", "clean", "refreshing", "session"]
    },

    /* ======================= BELGIAN & FRENCH ======================= */
    {
      id: "belgian-blonde", name: "Belgian Blonde Ale", bjcp: "25A",
      family: "belgian", branch: ["Belgian & French", "Abbey & Trappist"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "Flanders", lat: 50.85, lng: 4.35, year: 1950 },
      abv: [6.0, 7.5], ibu: [15, 30], srm: [4, 7],
      flavor: { malt: 3, hop: 2, bitter: 2, sweet: 3, acid: 1, funk: 1 },
      glass: "chalice", servingC: [5, 8],
      description: "A smooth, golden Belgian ale: gentle malt sweetness, subtle pear-and-spice yeast character, and a soft, rounded body. Approachable and elegant.",
      history: "Developed by Belgian breweries to compete with pale Pilsner lagers while keeping expressive ale yeast character. Leffe Blonde is the best-known example.",
      pairings: ["Roast chicken", "Mild cheeses", "Herb-roasted vegetables"],
      related: ["belgian-tripel", "belgian-pale-ale", "belgian-golden-strong"],
      untappd: { styleSearch: u("Belgian Blonde"), examples: [
        { name: "Leffe Blonde", brewery: "Leffe", rating: 3.44, url: u("Leffe Blonde") },
        { name: "Affligem Blond", brewery: "Affligem", rating: 3.55, url: u("Affligem Blond") }
      ] },
      tags: ["golden", "smooth", "belgian-yeast", "spicy"]
    },
    {
      id: "belgian-dubbel", name: "Belgian Dubbel", bjcp: "26B",
      family: "belgian", branch: ["Belgian & French", "Abbey & Trappist"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "Westmalle", lat: 51.30, lng: 4.68, year: 1926 },
      abv: [6.0, 7.6], ibu: [15, 25], srm: [10, 17],
      flavor: { malt: 4, hop: 1, bitter: 2, sweet: 3, acid: 1, funk: 1 },
      glass: "chalice", servingC: [7, 10],
      description: "A deep reddish-brown Trappist ale: rich dark fruit — raisin, plum, fig — with caramel, a dry finish, and warming spice from Belgian yeast.",
      history: "Westmalle Abbey formalised the modern Dubbel in 1926. The 'double' in name refers to its strength relative to a monastery's everyday table beer. Dark candi sugar gives its raisin-and-caramel depth.",
      pairings: ["Braised beef", "Aged Gouda", "Dark chocolate"],
      related: ["belgian-tripel", "quadrupel", "belgian-pale-ale"],
      untappd: { styleSearch: u("Belgian Dubbel"), examples: [
        { name: "Westmalle Dubbel", brewery: "Westmalle", rating: 3.83, url: u("Westmalle Dubbel") },
        { name: "St. Bernardus Prior 8", brewery: "St. Bernardus", rating: 3.85, url: u("St Bernardus Prior 8") },
        { name: "Chimay Première (Red)", brewery: "Chimay", rating: 3.71, url: u("Chimay Rouge") }
      ] },
      tags: ["dark-fruit", "trappist", "malty", "spicy"]
    },
    {
      id: "belgian-tripel", name: "Belgian Tripel", bjcp: "26C",
      family: "belgian", branch: ["Belgian & French", "Abbey & Trappist"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "Westmalle", lat: 51.30, lng: 4.68, year: 1934 },
      abv: [7.5, 9.5], ibu: [20, 40], srm: [4.5, 7],
      flavor: { malt: 3, hop: 2, bitter: 3, sweet: 3, acid: 1, funk: 1 },
      glass: "chalice", servingC: [6, 9],
      description: "A deceptively strong golden ale: spicy, fruity yeast character, a soft malt sweetness balanced by firm bitterness, and a dangerously smooth, dry finish.",
      history: "Westmalle's Tripel (1934) defined this deceptively drinkable strong golden style. Pale malt and Belgian candi sugar keep it light in colour and body despite 8%+ alcohol.",
      pairings: ["Moules-frites", "Roast chicken", "Brie"],
      related: ["belgian-golden-strong", "belgian-dubbel", "belgian-blonde"],
      untappd: { styleSearch: u("Belgian Tripel"), examples: [
        { name: "Westmalle Tripel", brewery: "Westmalle", rating: 3.98, url: u("Westmalle Tripel") },
        { name: "La Fin du Monde", brewery: "Unibroue", rating: 3.94, url: u("La Fin du Monde") },
        { name: "St. Bernardus Tripel", brewery: "St. Bernardus", rating: 3.79, url: u("St Bernardus Tripel") }
      ] },
      tags: ["golden", "strong", "spicy", "trappist", "iconic"]
    },
    {
      id: "quadrupel", name: "Belgian Dark Strong / Quadrupel", bjcp: "26D",
      family: "belgian", branch: ["Belgian & French", "Strong Belgian"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "Westvleteren", lat: 50.93, lng: 2.72, year: 1940 },
      abv: [8.0, 12.0], ibu: [20, 35], srm: [12, 22],
      flavor: { malt: 5, hop: 1, bitter: 2, sweet: 4, acid: 1, funk: 1 },
      glass: "chalice", servingC: [10, 13],
      description: "The pinnacle of Belgian strong ales: intense dark fruit, rum-raisin, toffee, and warming alcohol, wrapped in a smooth, complex, wine-like body.",
      history: "The strongest Trappist ales — Westvleteren 12, Rochefort 10, St. Bernardus Abt 12. The term 'quadrupel' was coined by La Trappe. These beers age gracefully for years, deepening into port-like richness.",
      pairings: ["Aged cheese", "Beef stew", "Dark chocolate"],
      related: ["belgian-dubbel", "belgian-golden-strong", "barleywine-english"],
      untappd: { styleSearch: u("Belgian Quadrupel"), examples: [
        { name: "Westvleteren 12", brewery: "Westvleteren", rating: 4.31, url: u("Westvleteren 12") },
        { name: "Rochefort 10", brewery: "Rochefort", rating: 4.19, url: u("Rochefort 10") },
        { name: "St. Bernardus Abt 12", brewery: "St. Bernardus", rating: 4.12, url: u("St Bernardus Abt 12") }
      ] },
      tags: ["very-strong", "dark-fruit", "trappist", "age-worthy"]
    },
    {
      id: "belgian-golden-strong", name: "Belgian Golden Strong Ale", bjcp: "25C",
      family: "belgian", branch: ["Belgian & French", "Strong Belgian"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "Breendonk", lat: 51.05, lng: 4.35, year: 1923 },
      abv: [7.5, 10.5], ibu: [22, 35], srm: [3, 6],
      flavor: { malt: 2, hop: 3, bitter: 3, sweet: 3, acid: 1, funk: 1 },
      glass: "chalice", servingC: [5, 8],
      description: "A pale, effervescent, deceptively strong ale: complex pear-and-pepper yeast character, a light body, and a bone-dry, sparkling, wine-like finish.",
      history: "Duvel ('devil') from Moortgat, refined in the 1970s, is the archetype — pale, deceptively strong, and famously dangerous. The style descends from strong golden ales brewed to rival imported Pilsners.",
      pairings: ["Grilled seafood", "Roast pork", "Triple-cream cheese"],
      related: ["belgian-tripel", "quadrupel", "belgian-blonde"],
      untappd: { styleSearch: u("Belgian Golden Strong"), examples: [
        { name: "Duvel", brewery: "Duvel Moortgat", rating: 3.90, url: u("Duvel") },
        { name: "Delirium Tremens", brewery: "Huyghe", rating: 3.78, url: u("Delirium Tremens") }
      ] },
      tags: ["golden", "very-strong", "spicy", "dry", "iconic"]
    },
    {
      id: "belgian-pale-ale", name: "Belgian Pale Ale", bjcp: "24B",
      family: "belgian", branch: ["Belgian & French", "Abbey & Trappist"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "Antwerp", lat: 51.22, lng: 4.40, year: 1930 },
      abv: [4.8, 5.5], ibu: [20, 30], srm: [8, 14],
      flavor: { malt: 3, hop: 2, bitter: 2, sweet: 2, acid: 1, funk: 1 },
      glass: "tumbler", servingC: [6, 9],
      description: "An everyday Belgian ale: toasty amber malt, light fruit-and-spice yeast, and a gentle hop balance. Less intense than the abbey ales, endlessly drinkable.",
      history: "The pub session beer of the Antwerp and Flanders region, developed to rival British pale ales while keeping Belgian yeast character. De Koninck is the classic.",
      pairings: ["Steak-frites", "Charcuterie", "Roast chicken"],
      related: ["belgian-blonde", "saison", "english-pale-ale"],
      untappd: { styleSearch: u("Belgian Pale Ale"), examples: [
        { name: "De Koninck", brewery: "De Koninck", rating: 3.55, url: u("De Koninck") },
        { name: "Palm Speciale", brewery: "Palm", rating: 3.33, url: u("Palm Speciale") }
      ] },
      tags: ["amber", "session", "belgian-yeast", "toasty"]
    },
    {
      id: "saison", name: "Saison", bjcp: "25B",
      family: "belgian", branch: ["Belgian & French", "Farmhouse"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "Wallonia", lat: 50.45, lng: 4.05, year: 1850 },
      abv: [5.0, 7.0], ibu: [20, 35], srm: [5, 14],
      flavor: { malt: 2, hop: 3, bitter: 3, sweet: 2, acid: 2, funk: 2 },
      glass: "tulip", servingC: [6, 9],
      description: "The classic farmhouse ale: dry, effervescent, and peppery, with fruity-spicy yeast, earthy hops, and a refreshing, quenching finish. Wildly variable by farm.",
      history: "Brewed in the farmhouses of French-speaking Wallonia to refresh seasonal 'saisonnier' field workers, saison was traditionally a low-strength provision beer. Dupont's revival made it a craft-brewing touchstone.",
      pairings: ["Mussels", "Grilled sausages", "Farmhouse cheeses"],
      related: ["biere-de-garde", "belgian-pale-ale", "grisette"],
      untappd: { styleSearch: u("Saison"), examples: [
        { name: "Saison Dupont", brewery: "Dupont", rating: 3.83, url: u("Saison Dupont") },
        { name: "Fantôme Saison", brewery: "Fantôme", rating: 3.72, url: u("Fantome Saison") },
        { name: "Boulevard Tank 7", brewery: "Boulevard", rating: 3.90, url: u("Boulevard Tank 7") }
      ] },
      tags: ["farmhouse", "dry", "peppery", "refreshing", "iconic"]
    },
    {
      id: "biere-de-garde", name: "Bière de Garde", bjcp: "24C",
      family: "belgian", branch: ["Belgian & French", "Farmhouse"],
      origin: { country: "France", flag: "🇫🇷", place: "Nord-Pas-de-Calais", lat: 50.63, lng: 3.06, year: 1900 },
      abv: [6.0, 8.5], ibu: [18, 28], srm: [6, 19],
      flavor: { malt: 4, hop: 2, bitter: 2, sweet: 3, acid: 1, funk: 1 },
      glass: "tulip", servingC: [7, 10],
      description: "The 'beer for keeping' of French Flanders: rich, malty, and smooth, with a toasty, slightly earthy character and a warming, rounded finish. Gold to brown.",
      history: "Brewed on farms in northern France to be cellared ('gardé') for later drinking, bière de garde is maltier and less spicy than its Belgian saison cousin. Often bottled in corked champagne bottles.",
      pairings: ["Roast pork", "Maroilles cheese", "Rustic tarts"],
      related: ["saison", "belgian-blonde", "marzen"],
      untappd: { styleSearch: u("Biere de Garde"), examples: [
        { name: "Jenlain Ambrée", brewery: "Duyck", rating: 3.55, url: u("Jenlain Ambree") },
        { name: "3 Monts", brewery: "Saint-Sylvestre", rating: 3.60, url: u("3 Monts") }
      ] },
      tags: ["malty", "farmhouse", "smooth", "french"]
    },
    {
      id: "grisette", name: "Grisette", bjcp: "X",
      family: "belgian", branch: ["Belgian & French", "Farmhouse"],
      origin: { country: "Belgium", flag: "🇧🇪", place: "Hainaut", lat: 50.41, lng: 4.44, year: 1900 },
      abv: [3.5, 5.0], ibu: [20, 30], srm: [3, 5],
      flavor: { malt: 2, hop: 3, bitter: 2, sweet: 2, acid: 2, funk: 2 },
      glass: "tulip", servingC: [5, 8],
      description: "A lighter, more sessionable cousin of saison: pale, dry, spritzy, and lightly funky, often brewed with wheat. Delicate and quenching.",
      history: "Historically brewed for the miners of Belgium's Hainaut region — 'grisette' referring to the grey-clad women who served the beer. Revived by American farmhouse brewers as a low-strength saison alternative.",
      pairings: ["Oysters", "Light salads", "Fresh cheeses"],
      related: ["saison", "witbier", "biere-de-garde"],
      untappd: { styleSearch: u("Grisette"), examples: [
        { name: "St. Feuillien Grisette", brewery: "St. Feuillien", rating: 3.44, url: u("St Feuillien Grisette") },
        { name: "Hill Farmstead Anna", brewery: "Hill Farmstead", rating: 4.03, url: u("Hill Farmstead Anna") }
      ] },
      tags: ["farmhouse", "light", "dry", "session"]
    }
  ]);
})();

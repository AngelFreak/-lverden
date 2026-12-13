/* ØLVERDEN data — styles batch 1: Lagers, Pale Ales, IPAs.
   Specs per BJCP 2021. Untappd ratings are curated static snapshots. */
(function () {
  "use strict";
  var S = window.OLVERDEN_DATA.styles;

  function add(list) { for (var i = 0; i < list.length; i++) S.push(list[i]); }

  /* Untappd search URL that never 404s. */
  function u(q) { return "https://untappd.com/search?q=" + encodeURIComponent(q); }

  add([
    /* ============================ LAGERS ============================ */
    {
      id: "german-pils", name: "German Pils", bjcp: "5D",
      family: "lager", branch: ["Lager", "Pale Lager"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Northern Germany", lat: 52.52, lng: 13.40, year: 1870 },
      abv: [4.4, 5.2], ibu: [22, 40], srm: [2, 5],
      flavor: { malt: 2, hop: 4, bitter: 4, sweet: 1, acid: 1, funk: 0 },
      glass: "pilsner", servingC: [4, 7],
      description: "Germany's take on Pilsner: paler, drier, and more bitter than its Bohemian cousin, with a snappy, lingering hop finish.",
      history: "After Josef Groll's golden lager conquered Bohemia in 1842, brewers across Germany adapted it to their softer water and local hops. Northern German versions leaned drier and hoppier, defining the crisp, brittle Pils that became the country's default beer.",
      pairings: ["Bratwurst", "Soft pretzels", "Roast chicken"],
      related: ["czech-pilsner", "munich-helles", "dortmunder-export"],
      untappd: { styleSearch: u("German Pils"), examples: [
        { name: "Bitburger Premium Pils", brewery: "Bitburger", rating: 3.42, url: u("Bitburger Premium Pils") },
        { name: "Trumer Pils", brewery: "Trumer", rating: 3.63, url: u("Trumer Pils") },
        { name: "Jever Pilsener", brewery: "Jever", rating: 3.55, url: u("Jever Pilsener") }
      ] },
      tags: ["crisp", "noble-hops", "bitter", "session"]
    },
    {
      id: "czech-pilsner", name: "Czech Premium Pale Lager", bjcp: "3B",
      family: "lager", branch: ["Lager", "Pale Lager"],
      origin: { country: "Czechia", flag: "🇨🇿", place: "Plzeň", lat: 49.75, lng: 13.38, year: 1842 },
      abv: [4.2, 5.8], ibu: [30, 45], srm: [3.5, 6],
      flavor: { malt: 3, hop: 4, bitter: 4, sweet: 2, acid: 1, funk: 0 },
      glass: "pilsner", servingC: [4, 7],
      description: "The original golden lager: rich, complex maltiness balanced by pronounced spicy Saaz hop bitterness and a clean, rounded finish.",
      history: "In 1842 Bavarian brewer Josef Groll produced the first pale lager in Plzeň, Bohemia, using local soft water, Saaz hops, and new pale malts. Pilsner Urquell — literally 'original source' — inspired virtually every pale lager brewed since.",
      pairings: ["Roast pork & dumplings", "Sausages", "Mild cheeses"],
      related: ["german-pils", "munich-helles", "vienna-lager"],
      untappd: { styleSearch: u("Czech Pilsner"), examples: [
        { name: "Pilsner Urquell", brewery: "Plzeňský Prazdroj", rating: 3.74, url: u("Pilsner Urquell") },
        { name: "Budweiser Budvar", brewery: "Budějovický Budvar", rating: 3.58, url: u("Budweiser Budvar B:Original") },
        { name: "Notch Session Pils", brewery: "Notch Brewing", rating: 3.79, url: u("Notch Session Pils") }
      ] },
      tags: ["crisp", "noble-hops", "golden", "iconic"]
    },
    {
      id: "munich-helles", name: "Munich Helles", bjcp: "4A",
      family: "lager", branch: ["Lager", "Pale Lager"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Munich", lat: 48.14, lng: 11.58, year: 1894 },
      abv: [4.7, 5.4], ibu: [16, 22], srm: [3, 5],
      flavor: { malt: 3, hop: 2, bitter: 2, sweet: 2, acid: 1, funk: 0 },
      glass: "willi", servingC: [4, 7],
      description: "Munich's answer to Pilsner: a soft, malty golden lager where grainy-sweet malt leads and hops merely balance. Endlessly drinkable.",
      history: "As pale Pilsners swept Europe, Munich's brewers feared losing drinkers to Bohemia. Spaten launched Helles ('bright') in 1894 — malt-forward to suit Bavarian taste, and now the quintessential everyday Munich beer.",
      pairings: ["Weisswurst", "Pretzels", "Roast chicken"],
      related: ["czech-pilsner", "german-pils", "dortmunder-export", "munich-dunkel"],
      untappd: { styleSearch: u("Munich Helles"), examples: [
        { name: "Augustiner Lagerbier Hell", brewery: "Augustiner", rating: 3.87, url: u("Augustiner Lagerbier Hell") },
        { name: "Weihenstephaner Original Helles", brewery: "Weihenstephan", rating: 3.71, url: u("Weihenstephaner Original") },
        { name: "Tegernseer Hell", brewery: "Tegernsee", rating: 3.80, url: u("Tegernseer Hell") }
      ] },
      tags: ["malty", "smooth", "golden", "session"]
    },
    {
      id: "dortmunder-export", name: "Dortmunder Export", bjcp: "5C",
      family: "lager", branch: ["Lager", "Pale Lager"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Dortmund", lat: 51.51, lng: 7.47, year: 1873 },
      abv: [4.8, 6.0], ibu: [20, 30], srm: [4, 7],
      flavor: { malt: 3, hop: 3, bitter: 3, sweet: 2, acid: 1, funk: 0 },
      glass: "willi", servingC: [4, 7],
      description: "A balanced golden lager: slightly stronger and fuller than Pils, less sweet than Helles, with mineral-tinged water character.",
      history: "Brewed for the thirsty coal and steel workers of the Ruhr, Dortmund's export lagers travelled well and grew hugely popular in the late 1800s. The hard, sulphate-rich local water gives the style its distinctive firm edge.",
      pairings: ["Grilled sausages", "Smoked ham", "Aged Gouda"],
      related: ["munich-helles", "german-pils"],
      untappd: { styleSearch: u("Dortmunder Export"), examples: [
        { name: "DAB Original", brewery: "Dortmunder Actien-Brauerei", rating: 3.30, url: u("DAB Original") },
        { name: "Great Lakes Dortmunder Gold", brewery: "Great Lakes", rating: 3.72, url: u("Great Lakes Dortmunder Gold") }
      ] },
      tags: ["balanced", "golden", "mineral"]
    },
    {
      id: "vienna-lager", name: "Vienna Lager", bjcp: "7A",
      family: "lager", branch: ["Lager", "Amber Lager"],
      origin: { country: "Austria", flag: "🇦🇹", place: "Vienna", lat: 48.21, lng: 16.37, year: 1841 },
      abv: [4.7, 5.5], ibu: [18, 30], srm: [9, 15],
      flavor: { malt: 3, hop: 2, bitter: 2, sweet: 2, acid: 1, funk: 0 },
      glass: "willi", servingC: [5, 8],
      description: "An elegant amber lager with soft, toasty Vienna-malt character, light sweetness, and a clean, crisp finish.",
      history: "Anton Dreher created Vienna lager in 1841 using kilned amber malt, a year before Groll's pale Pilsner. Nearly extinct in Austria, the style was carried to Mexico by emigrant brewers and lives on in beers like Negra Modelo.",
      pairings: ["Roast pork", "Mexican mole", "Grilled vegetables"],
      related: ["marzen", "munich-dunkel", "czech-pilsner"],
      untappd: { styleSearch: u("Vienna Lager"), examples: [
        { name: "Great Lakes Eliot Ness", brewery: "Great Lakes", rating: 3.72, url: u("Great Lakes Eliot Ness") },
        { name: "Negra Modelo", brewery: "Grupo Modelo", rating: 3.44, url: u("Negra Modelo") },
        { name: "Devils Backbone Vienna Lager", brewery: "Devils Backbone", rating: 3.62, url: u("Devils Backbone Vienna Lager") }
      ] },
      tags: ["amber", "toasty", "malty"]
    },
    {
      id: "marzen", name: "Märzen / Oktoberfest", bjcp: "6A",
      family: "lager", branch: ["Lager", "Amber Lager"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Munich", lat: 48.14, lng: 11.58, year: 1841 },
      abv: [5.6, 6.3], ibu: [18, 24], srm: [8, 17],
      flavor: { malt: 4, hop: 2, bitter: 2, sweet: 2, acid: 1, funk: 0 },
      glass: "willi", servingC: [5, 8],
      description: "The classic Oktoberfest beer: rich toasty-bread malt, a smooth medium body, and a clean, dry-ish finish that keeps the litres flowing.",
      history: "Before refrigeration, Bavarian law banned summer brewing, so strong 'March beers' were brewed and lagered in caves to last until autumn. Gabriel Sedlmayr's 1841 amber Märzen became the original Oktoberfest beer, later lightened to today's golden Festbier.",
      pairings: ["Roast pork knuckle", "Sausages", "Rotisserie chicken"],
      related: ["vienna-lager", "festbier", "munich-helles"],
      untappd: { styleSearch: u("Oktoberfest Marzen"), examples: [
        { name: "Ayinger Oktoberfest-Märzen", brewery: "Ayinger", rating: 3.83, url: u("Ayinger Oktoberfest") },
        { name: "Paulaner Oktoberfest Märzen", brewery: "Paulaner", rating: 3.58, url: u("Paulaner Oktoberfest") },
        { name: "Great Lakes Oktoberfest", brewery: "Great Lakes", rating: 3.71, url: u("Great Lakes Oktoberfest") }
      ] },
      tags: ["amber", "toasty", "festival", "malty"]
    },
    {
      id: "festbier", name: "Festbier", bjcp: "4B",
      family: "lager", branch: ["Lager", "Pale Lager"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Munich", lat: 48.14, lng: 11.58, year: 1953 },
      abv: [5.8, 6.3], ibu: [18, 25], srm: [4, 7],
      flavor: { malt: 3, hop: 2, bitter: 2, sweet: 2, acid: 1, funk: 0 },
      glass: "willi", servingC: [4, 7],
      description: "The modern Oktoberfest pour: a stronger, deep-golden Helles with a smooth malty backbone and a clean, moreish finish.",
      history: "By the 1950s and '60s Munich's festival tents shifted from amber Märzen to a paler, lighter-bodied gold beer that drinkers could enjoy by the litre. Today's Wiesn is served almost entirely as Festbier.",
      pairings: ["Roast chicken", "Pretzels", "Grilled sausage"],
      related: ["marzen", "munich-helles", "helles-bock"],
      untappd: { styleSearch: u("Festbier"), examples: [
        { name: "Weihenstephaner Festbier", brewery: "Weihenstephan", rating: 3.72, url: u("Weihenstephaner Festbier") },
        { name: "Hofbräu Oktoberfestbier", brewery: "Hofbräu München", rating: 3.55, url: u("Hofbrau Oktoberfestbier") }
      ] },
      tags: ["golden", "festival", "malty", "smooth"]
    },
    {
      id: "munich-dunkel", name: "Munich Dunkel", bjcp: "8A",
      family: "lager", branch: ["Lager", "Dark Lager"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Munich", lat: 48.14, lng: 11.58, year: 1500 },
      abv: [4.5, 5.6], ibu: [18, 28], srm: [14, 28],
      flavor: { malt: 4, hop: 2, bitter: 2, sweet: 3, acid: 1, funk: 0 },
      glass: "willi", servingC: [6, 9],
      description: "A deep copper-to-brown lager dominated by rich, bready Munich malt — think crust, chocolate, and toast — yet smooth and never heavy.",
      history: "Dunkel was the everyday beer of Bavaria for centuries before pale lagers arrived. Munich's dark, malty water and its namesake malt made brown lager the regional standard well into the 1800s.",
      pairings: ["Roast pork", "Dark bread", "Grilled bratwurst"],
      related: ["schwarzbier", "vienna-lager", "dunkles-bock"],
      untappd: { styleSearch: u("Munich Dunkel"), examples: [
        { name: "Ayinger Altbairisch Dunkel", brewery: "Ayinger", rating: 3.76, url: u("Ayinger Altbairisch Dunkel") },
        { name: "Weihenstephaner Original Dunkel", brewery: "Weihenstephan", rating: 3.68, url: u("Weihenstephaner Dunkel") }
      ] },
      tags: ["dark", "malty", "bready"]
    },
    {
      id: "schwarzbier", name: "Schwarzbier", bjcp: "8B",
      family: "lager", branch: ["Lager", "Dark Lager"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Thuringia", lat: 50.98, lng: 11.03, year: 1543 },
      abv: [4.4, 5.4], ibu: [20, 32], srm: [17, 30],
      flavor: { malt: 3, hop: 2, bitter: 3, sweet: 2, acid: 1, funk: 0 },
      glass: "willi", servingC: [5, 8],
      description: "A black lager that drinks light: gentle roast and chocolate notes over a crisp, dry lager body, without stout-like heaviness.",
      history: "The 'black beer' of eastern Germany — brewed in Thuringia and Saxony since at least the 1500s. Köstritzer, dating to 1543, is the archetype, once a favourite of Goethe.",
      pairings: ["Smoked meats", "Grilled sausage", "Dark chocolate"],
      related: ["munich-dunkel", "czech-dark-lager"],
      untappd: { styleSearch: u("Schwarzbier"), examples: [
        { name: "Köstritzer Schwarzbier", brewery: "Köstritzer", rating: 3.51, url: u("Kostritzer Schwarzbier") },
        { name: "Sam Adams Black Lager", brewery: "Boston Beer Co.", rating: 3.44, url: u("Samuel Adams Black Lager") }
      ] },
      tags: ["black", "roasty", "crisp"]
    },
    {
      id: "czech-dark-lager", name: "Czech Dark Lager", bjcp: "3D",
      family: "lager", branch: ["Lager", "Dark Lager"],
      origin: { country: "Czechia", flag: "🇨🇿", place: "Prague", lat: 50.09, lng: 14.42, year: 1499 },
      abv: [4.4, 5.8], ibu: [18, 34], srm: [14, 35],
      flavor: { malt: 4, hop: 2, bitter: 2, sweet: 3, acid: 1, funk: 0 },
      glass: "willi", servingC: [6, 9],
      description: "A dark Bohemian lager richer and sweeter than Schwarzbier, with notes of caramel, toast, licorice, and dark fruit under Saaz hops.",
      history: "Prague's U Fleků brewpub has served its dark lager since 1499. Bohemian dark lagers keep the soft-water, Saaz-hop signature of Czech brewing while adding layers of dark malt complexity.",
      pairings: ["Goulash", "Roast duck", "Gingerbread"],
      related: ["munich-dunkel", "schwarzbier", "czech-pilsner"],
      untappd: { styleSearch: u("Czech Dark Lager"), examples: [
        { name: "Kout na Šumavě Koutský Tmavý 14°", brewery: "Kout na Šumavě", rating: 3.90, url: u("Koutsky Tmavy 14") },
        { name: "Notch Cerný Pivo", brewery: "Notch Brewing", rating: 3.68, url: u("Notch Cerny") }
      ] },
      tags: ["dark", "malty", "saaz"]
    },
    {
      id: "helles-bock", name: "Helles Bock / Maibock", bjcp: "4C",
      family: "lager", branch: ["Lager", "Bock"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Munich", lat: 48.14, lng: 11.58, year: 1614 },
      abv: [6.3, 7.4], ibu: [23, 35], srm: [6, 11],
      flavor: { malt: 4, hop: 3, bitter: 2, sweet: 3, acid: 1, funk: 0 },
      glass: "willi", servingC: [6, 9],
      description: "A strong pale bock — golden, malty, and warming — traditionally brewed to welcome spring. Fuller and hoppier than a Helles.",
      history: "A paler, more hop-accented member of the bock family, Maibock ('May bock') celebrates the arrival of spring. It bridges the malty strength of bock with the brightness of pale lager.",
      pairings: ["Roast pork", "Aged cheese", "Grilled sausage"],
      related: ["dunkles-bock", "doppelbock", "festbier"],
      untappd: { styleSearch: u("Maibock Helles Bock"), examples: [
        { name: "Einbecker Mai-Ur-Bock", brewery: "Einbecker", rating: 3.60, url: u("Einbecker Mai Ur Bock") },
        { name: "Rogue Dead Guy Ale", brewery: "Rogue", rating: 3.66, url: u("Rogue Dead Guy") }
      ] },
      tags: ["strong", "golden", "malty", "spring"]
    },
    {
      id: "dunkles-bock", name: "Dunkles Bock", bjcp: "6C",
      family: "lager", branch: ["Lager", "Bock"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Einbeck", lat: 51.82, lng: 9.87, year: 1378 },
      abv: [6.3, 7.2], ibu: [20, 27], srm: [14, 22],
      flavor: { malt: 4, hop: 2, bitter: 2, sweet: 3, acid: 1, funk: 0 },
      glass: "willi", servingC: [7, 10],
      description: "A strong dark lager rich in melanoidin-laden Munich malt: notes of bread crust, toast, and light caramel, with a warming, smooth body.",
      history: "Bock originated in the medieval brewing town of Einbeck, whose beers were prized across the Hanseatic League. Bavarians adopted 'Einbeck' beer, and their dialect turned it into 'ein Bock' — a billy goat, now the style's mascot.",
      pairings: ["Roast game", "Smoked cheese", "Hearty stews"],
      related: ["doppelbock", "helles-bock", "munich-dunkel"],
      untappd: { styleSearch: u("Bock"), examples: [
        { name: "Einbecker Ur-Bock Dunkel", brewery: "Einbecker", rating: 3.62, url: u("Einbecker Ur-Bock Dunkel") },
        { name: "Aass Bock", brewery: "Aass Bryggeri", rating: 3.51, url: u("Aass Bock") }
      ] },
      tags: ["strong", "dark", "malty"]
    },
    {
      id: "doppelbock", name: "Doppelbock", bjcp: "9A",
      family: "lager", branch: ["Lager", "Strong Lager"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Munich", lat: 48.14, lng: 11.58, year: 1780 },
      abv: [7.0, 10.0], ibu: [16, 26], srm: [6, 25],
      flavor: { malt: 5, hop: 2, bitter: 2, sweet: 4, acid: 1, funk: 0 },
      glass: "snifter", servingC: [8, 12],
      description: "A very strong, intensely malty lager — 'liquid bread.' Rich melanoidin, dark fruit, and toast, ranging from deep gold to dark brown.",
      history: "Brewed by Munich's Paulaner monks as sustaining nourishment during Lenten fasts, the original was named Salvator ('Saviour'). By tradition most doppelbock names still end in '-ator.'",
      pairings: ["Roast venison", "Aged Gruyère", "Chocolate cake"],
      related: ["dunkles-bock", "eisbock", "weizenbock"],
      untappd: { styleSearch: u("Doppelbock"), examples: [
        { name: "Ayinger Celebrator", brewery: "Ayinger", rating: 3.91, url: u("Ayinger Celebrator") },
        { name: "Paulaner Salvator", brewery: "Paulaner", rating: 3.66, url: u("Paulaner Salvator") },
        { name: "Weihenstephaner Korbinian", brewery: "Weihenstephan", rating: 3.80, url: u("Weihenstephaner Korbinian") }
      ] },
      tags: ["strong", "malty", "liquid-bread"]
    },
    {
      id: "eisbock", name: "Eisbock", bjcp: "9B",
      family: "lager", branch: ["Lager", "Strong Lager"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Kulmbach", lat: 50.10, lng: 11.45, year: 1890 },
      abv: [9.0, 14.0], ibu: [25, 35], srm: [18, 30],
      flavor: { malt: 5, hop: 2, bitter: 2, sweet: 4, acid: 1, funk: 0 },
      glass: "snifter", servingC: [10, 14],
      description: "A doppelbock concentrated by freezing: intensely rich, warming, and viscous, with deep dark fruit, toffee, and a port-like heat.",
      history: "Legend says a Kulmbach brewer left barrels of bock outside in winter; the water froze and the leftover liquid was extraordinarily strong. Freeze-distillation now deliberately concentrates the malt and alcohol.",
      pairings: ["Blue cheese", "Dark chocolate", "Sipping alone"],
      related: ["doppelbock", "barleywine-english", "old-ale"],
      untappd: { styleSearch: u("Eisbock"), examples: [
        { name: "Kulmbacher Eisbock", brewery: "Kulmbacher", rating: 3.72, url: u("Kulmbacher Eisbock") },
        { name: "Schneider Aventinus Eisbock", brewery: "Schneider", rating: 4.02, url: u("Aventinus Eisbock") }
      ] },
      tags: ["very-strong", "warming", "concentrated"]
    },
    {
      id: "american-lager", name: "American Light Lager", bjcp: "1A",
      family: "lager", branch: ["Lager", "Pale Lager"],
      origin: { country: "United States", flag: "🇺🇸", place: "Midwest", lat: 41.88, lng: -87.63, year: 1967 },
      abv: [2.8, 4.2], ibu: [8, 12], srm: [2, 3],
      flavor: { malt: 1, hop: 1, bitter: 1, sweet: 1, acid: 1, funk: 0 },
      glass: "shaker", servingC: [2, 5],
      description: "Highly attenuated, very pale and light-bodied, with minimal malt and hop character. Designed to be refreshing, clean, and inoffensive.",
      history: "German immigrants brought lager to America in the 1800s; adjuncts like corn and rice, plus mid-20th-century marketing of 'light' beer, produced the crisp, low-calorie mass-market lager that still dominates U.S. sales.",
      pairings: ["Burgers", "Wings", "Ballpark food"],
      related: ["american-pale-lager", "munich-helles"],
      untappd: { styleSearch: u("American Light Lager"), examples: [
        { name: "Miller Lite", brewery: "Molson Coors", rating: 3.05, url: u("Miller Lite") },
        { name: "Coors Light", brewery: "Molson Coors", rating: 2.86, url: u("Coors Light") }
      ] },
      tags: ["light", "crisp", "adjunct", "session"]
    },
    {
      id: "carlsberg-lager", name: "Carlsberg Lager", bjcp: "X",
      family: "lager", branch: ["Lager", "Pale Lager"],
      origin: { country: "Denmark", flag: "🇩🇰", place: "Copenhagen", lat: 55.67, lng: 12.57, year: 1847 },
      abv: [4.6, 5.0], ibu: [10, 15], srm: [4, 6],
      flavor: { malt: 3, hop: 2, bitter: 2, sweet: 2, acid: 1, funk: 0 },
      glass: "pint", servingC: [4, 7],
      description: "The iconic Danish pale lager: clean malt sweetness balanced by noble hops, with a crisp, refreshing finish. The everyday beer that helped define Scandinavian drinking culture.",
      history: "J.C. Jacobsen founded Carlsberg in 1847 and turned brewing into science. His lab isolated pure lager yeast (Emil Hansen, 1883) and invented the pH scale — innovations that spread worldwide.",
      pairings: ["Smørrebrød", "Hot dogs", "Frikadeller meatballs"],
      related: ["czech-pilsner", "munich-helles", "american-lager"],
      untappd: { styleSearch: u("Carlsberg"), examples: [
        { name: "Carlsberg", brewery: "Carlsberg", rating: 2.85, url: u("Carlsberg") },
        { name: "Carlsberg Export", brewery: "Carlsberg", rating: 2.92, url: u("Carlsberg-Export") }
      ] },
      tags: ["lager", "classic", "danish", "session"]
    },
    {
      id: "rauchbier", name: "Rauchbier", bjcp: "6B",
      family: "lager", branch: ["Lager", "Amber Lager"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Bamberg", lat: 49.89, lng: 10.90, year: 1678 },
      abv: [4.8, 6.0], ibu: [20, 30], srm: [12, 22],
      flavor: { malt: 3, hop: 2, bitter: 2, sweet: 2, acid: 1, funk: 1 },
      glass: "willi", servingC: [6, 9],
      description: "A Märzen brewed with beechwood-smoked malt: intense campfire and smoked-ham aromas over a balanced, toasty amber lager base.",
      history: "Before modern kilning, all malt was dried over open fire and beer was smoky by default. Bamberg's Schlenkerla and Spezial preserve the tradition, malting their own beechwood-smoked grain.",
      pairings: ["Smoked meats", "Barbecue", "Aged cheddar"],
      related: ["marzen", "classic-rauchbier", "smoked-porter"],
      untappd: { styleSearch: u("Rauchbier"), examples: [
        { name: "Schlenkerla Märzen", brewery: "Aecht Schlenkerla", rating: 3.94, url: u("Schlenkerla Marzen") },
        { name: "Spezial Rauchbier Märzen", brewery: "Brauerei Spezial", rating: 3.79, url: u("Spezial Rauchbier") }
      ] },
      tags: ["smoky", "amber", "traditional"]
    },

    /* ========================== PALE ALES ========================== */
    {
      id: "ordinary-bitter", name: "Ordinary Bitter", bjcp: "11A",
      family: "pale-ale", branch: ["Pale Ale", "British Bitter"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "England", lat: 51.51, lng: -0.13, year: 1830 },
      abv: [3.2, 3.8], ibu: [25, 35], srm: [8, 14],
      flavor: { malt: 3, hop: 3, bitter: 3, sweet: 2, acid: 1, funk: 0 },
      glass: "nonic", servingC: [10, 13],
      description: "The classic low-strength English session ale: gentle biscuit malt, earthy-floral English hops, and a dry, bitter-ish finish. Built for the pub.",
      history: "As pale malts became affordable in the 1800s, English brewers made lighter 'bitters' to contrast with dark milds. Served on cask at cellar temperature, ordinary bitter is the beating heart of the British pub.",
      pairings: ["Fish & chips", "Ploughman's lunch", "Bangers & mash"],
      related: ["best-bitter", "esb", "english-pale-ale"],
      untappd: { styleSearch: u("Ordinary Bitter"), examples: [
        { name: "Fuller's Chiswick Bitter", brewery: "Fuller's", rating: 3.42, url: u("Fullers Chiswick Bitter") },
        { name: "Tetley's Bitter", brewery: "Tetley", rating: 3.10, url: u("Tetleys Bitter") }
      ] },
      tags: ["session", "cask", "english-hops", "bitter"]
    },
    {
      id: "best-bitter", name: "Best Bitter", bjcp: "11B",
      family: "pale-ale", branch: ["Pale Ale", "British Bitter"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "England", lat: 51.75, lng: -1.26, year: 1840 },
      abv: [3.8, 4.6], ibu: [25, 40], srm: [8, 16],
      flavor: { malt: 3, hop: 3, bitter: 3, sweet: 2, acid: 1, funk: 0 },
      glass: "nonic", servingC: [10, 13],
      description: "A step up from ordinary bitter in strength and flavour: more malt, more hop, still eminently drinkable and balanced.",
      history: "The 'best' tier of a brewery's bitter range, mid-strength and flavour-forward. Timothy Taylor's Landlord, a multiple champion beer, is the benchmark.",
      pairings: ["Roast beef", "Steak & ale pie", "Cheddar"],
      related: ["ordinary-bitter", "esb", "english-pale-ale"],
      untappd: { styleSearch: u("Best Bitter"), examples: [
        { name: "Timothy Taylor Landlord", brewery: "Timothy Taylor", rating: 3.66, url: u("Timothy Taylor Landlord") },
        { name: "Fuller's London Pride", brewery: "Fuller's", rating: 3.52, url: u("Fullers London Pride") }
      ] },
      tags: ["cask", "balanced", "english-hops"]
    },
    {
      id: "esb", name: "Strong Bitter / ESB", bjcp: "11C",
      family: "pale-ale", branch: ["Pale Ale", "British Bitter"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "London", lat: 51.51, lng: -0.13, year: 1971 },
      abv: [4.6, 6.2], ibu: [30, 50], srm: [8, 18],
      flavor: { malt: 4, hop: 3, bitter: 4, sweet: 3, acid: 1, funk: 0 },
      glass: "nonic", servingC: [10, 13],
      description: "The strongest of the bitters: rich caramel and biscuit malt, marmalade-and-earth English hops, and a firm, warming bitterness.",
      history: "Fuller's trademarked 'ESB' (Extra Special Bitter) in 1971, and it became a genre of its own. The style embodies English brewing at full strength before the interruption of hop bitterness.",
      pairings: ["Beef Wellington", "Aged Stilton", "Roast lamb"],
      related: ["best-bitter", "barleywine-english", "old-ale"],
      untappd: { styleSearch: u("Extra Special Bitter ESB"), examples: [
        { name: "Fuller's ESB", brewery: "Fuller's", rating: 3.73, url: u("Fullers ESB") },
        { name: "Redhook ESB", brewery: "Redhook", rating: 3.28, url: u("Redhook ESB") }
      ] },
      tags: ["strong", "malty", "english-hops"]
    },
    {
      id: "english-pale-ale", name: "English Pale Ale", bjcp: "12A",
      family: "pale-ale", branch: ["Pale Ale", "Pale Ale"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "Burton-on-Trent", lat: 52.80, lng: -1.63, year: 1822 },
      abv: [4.4, 5.3], ibu: [20, 40], srm: [5, 12],
      flavor: { malt: 3, hop: 3, bitter: 3, sweet: 2, acid: 1, funk: 0 },
      glass: "nonic", servingC: [8, 12],
      description: "The bottled, filtered cousin of bitter — crisp, sparkling, and hop-accented, with the mineral 'Burton snatch' of sulphate-rich water.",
      history: "Burton-on-Trent's gypsum-laden water proved ideal for pale ale, and the town's brewers dominated the 19th-century trade. 'Pale ale' bottled bright became a global export before lager overtook it.",
      pairings: ["Roast chicken", "Fish pie", "Cheddar"],
      related: ["american-pale-ale", "best-bitter", "ipa-english"],
      untappd: { styleSearch: u("English Pale Ale"), examples: [
        { name: "Bass Pale Ale", brewery: "Bass", rating: 3.30, url: u("Bass Pale Ale") },
        { name: "Marston's Pedigree", brewery: "Marston's", rating: 3.28, url: u("Marstons Pedigree") }
      ] },
      tags: ["mineral", "english-hops", "crisp"]
    },
    {
      id: "american-pale-ale", name: "American Pale Ale", bjcp: "18B",
      family: "pale-ale", branch: ["Pale Ale", "Pale Ale"],
      origin: { country: "United States", flag: "🇺🇸", place: "Chico, California", lat: 39.73, lng: -121.84, year: 1980 },
      abv: [4.5, 6.2], ibu: [30, 50], srm: [5, 10],
      flavor: { malt: 2, hop: 4, bitter: 3, sweet: 2, acid: 1, funk: 0 },
      glass: "shaker", servingC: [6, 9],
      description: "Clean pale malt as a canvas for citrusy, piney American hops. Bright, refreshing, and moderately bitter — the gateway to craft beer.",
      history: "Sierra Nevada Pale Ale (1980), showcasing whole-cone Cascade hops, defined the American craft palate. It taught a generation what 'hoppy' could taste like and launched the craft revolution.",
      pairings: ["Burgers", "Spicy tacos", "Sharp cheddar"],
      related: ["american-ipa", "english-pale-ale", "american-amber"],
      untappd: { styleSearch: u("American Pale Ale"), examples: [
        { name: "Sierra Nevada Pale Ale", brewery: "Sierra Nevada", rating: 3.71, url: u("Sierra Nevada Pale Ale") },
        { name: "Oskar Blues Dale's Pale Ale", brewery: "Oskar Blues", rating: 3.62, url: u("Dales Pale Ale") },
        { name: "Zombie Dust", brewery: "3 Floyds", rating: 4.19, url: u("Zombie Dust") }
      ] },
      tags: ["hoppy", "citrus", "cascade", "gateway"]
    },
    {
      id: "american-amber", name: "American Amber Ale", bjcp: "19A",
      family: "pale-ale", branch: ["Pale Ale", "Amber & Brown Ale"],
      origin: { country: "United States", flag: "🇺🇸", place: "California", lat: 37.77, lng: -122.42, year: 1983 },
      abv: [4.5, 6.2], ibu: [25, 40], srm: [10, 17],
      flavor: { malt: 3, hop: 3, bitter: 3, sweet: 3, acid: 1, funk: 0 },
      glass: "shaker", servingC: [7, 10],
      description: "A hop-forward amber ale balancing caramel malt sweetness against citrusy American hops. Fuller and maltier than a pale ale.",
      history: "West Coast brewers in the 1980s built on the pale-ale template with more crystal malt, creating a maltier, deeper-coloured 'red' ale that balances the hops without hiding them.",
      pairings: ["Grilled salmon", "BBQ", "Roasted vegetables"],
      related: ["american-pale-ale", "american-brown", "california-common"],
      untappd: { styleSearch: u("American Amber Ale"), examples: [
        { name: "Bell's Amber Ale", brewery: "Bell's", rating: 3.55, url: u("Bells Amber Ale") },
        { name: "New Belgium Fat Tire", brewery: "New Belgium", rating: 3.44, url: u("New Belgium Fat Tire") }
      ] },
      tags: ["amber", "caramel", "hoppy"]
    },
    {
      id: "american-brown", name: "American Brown Ale", bjcp: "19C",
      family: "pale-ale", branch: ["Pale Ale", "Amber & Brown Ale"],
      origin: { country: "United States", flag: "🇺🇸", place: "Texas", lat: 30.27, lng: -97.74, year: 1981 },
      abv: [4.3, 6.2], ibu: [20, 30], srm: [18, 35],
      flavor: { malt: 4, hop: 3, bitter: 3, sweet: 3, acid: 1, funk: 0 },
      glass: "shaker", servingC: [7, 10],
      description: "A malty brown ale with chocolate and caramel depth, lifted by more American hop character than its English forebear.",
      history: "American craft brewers reinvented the English brown ale with bolder malt and citrusy hopping. Texas homebrewers' 'Texas brown' added extra bitterness that helped define the style.",
      pairings: ["Roast pork", "Sausages", "Pecan pie"],
      related: ["english-brown", "american-amber", "american-porter"],
      untappd: { styleSearch: u("American Brown Ale"), examples: [
        { name: "Brooklyn Brown Ale", brewery: "Brooklyn", rating: 3.55, url: u("Brooklyn Brown Ale") },
        { name: "Cigar City Maduro Brown", brewery: "Cigar City", rating: 3.66, url: u("Cigar City Maduro") }
      ] },
      tags: ["brown", "chocolate", "malty"]
    },
    {
      id: "english-brown", name: "English Brown Ale", bjcp: "13B",
      family: "pale-ale", branch: ["Pale Ale", "Amber & Brown Ale"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "Newcastle", lat: 54.98, lng: -1.62, year: 1927 },
      abv: [4.2, 5.4], ibu: [20, 30], srm: [12, 22],
      flavor: { malt: 3, hop: 2, bitter: 2, sweet: 3, acid: 1, funk: 0 },
      glass: "nonic", servingC: [10, 13],
      description: "A gentle, nutty brown ale with caramel and toast, light hop bitterness, and an easy, malt-forward drinkability.",
      history: "Newcastle Brown Ale (1927) became the north's iconic bottled beer, while southern browns like Mann's ran sweeter. The style captures English malt character without the roast of a porter.",
      pairings: ["Cottage pie", "Roast chicken", "Nutty cheeses"],
      related: ["american-brown", "english-mild", "best-bitter"],
      untappd: { styleSearch: u("English Brown Ale"), examples: [
        { name: "Newcastle Brown Ale", brewery: "Newcastle", rating: 3.24, url: u("Newcastle Brown Ale") },
        { name: "Samuel Smith's Nut Brown Ale", brewery: "Samuel Smith", rating: 3.62, url: u("Samuel Smith Nut Brown") }
      ] },
      tags: ["brown", "nutty", "malty", "session"]
    },
    {
      id: "english-mild", name: "Dark Mild", bjcp: "13A",
      family: "pale-ale", branch: ["Pale Ale", "Amber & Brown Ale"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "West Midlands", lat: 52.48, lng: -1.90, year: 1900 },
      abv: [3.0, 3.8], ibu: [10, 25], srm: [14, 25],
      flavor: { malt: 3, hop: 1, bitter: 2, sweet: 3, acid: 1, funk: 0 },
      glass: "nonic", servingC: [11, 13],
      description: "A low-strength dark ale full of malt, caramel, and light roast character, with minimal hops. Gentle, sustaining, and quietly complex.",
      history: "Once the working man's everyday pint in industrial Britain, mild fell out of fashion after the World Wars but survives in the Midlands and among cask enthusiasts as a cherished session style.",
      pairings: ["Pork pie", "Welsh rarebit", "Faggots & peas"],
      related: ["english-brown", "ordinary-bitter", "english-porter"],
      untappd: { styleSearch: u("Dark Mild"), examples: [
        { name: "Banks's Mild", brewery: "Banks's", rating: 3.24, url: u("Bankss Mild") },
        { name: "Rudgate Ruby Mild", brewery: "Rudgate", rating: 3.40, url: u("Rudgate Ruby Mild") }
      ] },
      tags: ["session", "dark", "cask", "malty"]
    },
    {
      id: "california-common", name: "California Common", bjcp: "19B",
      family: "pale-ale", branch: ["Pale Ale", "Amber & Brown Ale"],
      origin: { country: "United States", flag: "🇺🇸", place: "San Francisco", lat: 37.77, lng: -122.42, year: 1896 },
      abv: [4.5, 5.5], ibu: [30, 45], srm: [10, 14],
      flavor: { malt: 3, hop: 3, bitter: 3, sweet: 2, acid: 1, funk: 0 },
      glass: "shaker", servingC: [8, 11],
      description: "A hybrid amber beer: lager yeast fermented warm, giving a lightly fruity, toasty, minty-hop character with a firm bitterness.",
      history: "Born in Gold Rush California, 'steam beer' was lager brewed without ice in shallow open coolships. Anchor Brewing revived and trademarked the style, keeping this uniquely American hybrid alive.",
      pairings: ["Grilled sausage", "Roast chicken", "Fish tacos"],
      related: ["vienna-lager", "american-amber", "altbier"],
      untappd: { styleSearch: u("California Common Steam"), examples: [
        { name: "Anchor Steam Beer", brewery: "Anchor", rating: 3.56, url: u("Anchor Steam") }
      ] },
      tags: ["hybrid", "amber", "toasty", "historic"]
    },
    {
      id: "kolsch", name: "Kölsch", bjcp: "5B",
      family: "pale-ale", branch: ["Pale Ale", "Pale Ale"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Cologne", lat: 50.94, lng: 6.96, year: 1918 },
      abv: [4.4, 5.2], ibu: [18, 30], srm: [3.5, 5],
      flavor: { malt: 2, hop: 3, bitter: 2, sweet: 2, acid: 1, funk: 0 },
      glass: "stange", servingC: [4, 7],
      description: "A pale, delicate hybrid: ale-fermented then cold-conditioned, giving a soft, subtly fruity, wine-like crispness with a dry finish.",
      history: "The protected regional specialty of Cologne, served in slim 0.2 L Stange glasses by white-aproned Köbes waiters. Only breweries in and around Cologne may legally call their beer Kölsch.",
      pairings: ["Bratwurst", "Salads", "Light seafood"],
      related: ["altbier", "munich-helles", "german-pils"],
      untappd: { styleSearch: u("Kölsch"), examples: [
        { name: "Reissdorf Kölsch", brewery: "Reissdorf", rating: 3.62, url: u("Reissdorf Kolsch") },
        { name: "Früh Kölsch", brewery: "Früh", rating: 3.51, url: u("Fruh Kolsch") }
      ] },
      tags: ["hybrid", "crisp", "golden", "delicate"]
    },
    {
      id: "altbier", name: "Altbier", bjcp: "7B",
      family: "pale-ale", branch: ["Pale Ale", "Amber & Brown Ale"],
      origin: { country: "Germany", flag: "🇩🇪", place: "Düsseldorf", lat: 51.23, lng: 6.78, year: 1838 },
      abv: [4.3, 5.5], ibu: [25, 50], srm: [11, 17],
      flavor: { malt: 3, hop: 3, bitter: 4, sweet: 2, acid: 1, funk: 0 },
      glass: "stange", servingC: [7, 10],
      description: "A copper-coloured German ale — the 'old' style before lager — clean and smooth like a lager but with assertive hop bitterness and toasty malt.",
      history: "Düsseldorf's answer to Cologne's Kölsch: 'alt' means old, referring to the pre-lager top-fermenting tradition. Cold-conditioned to lager-like smoothness, it's poured from wooden casks in the city's Altstadt bars.",
      pairings: ["Schnitzel", "Blood sausage", "Roast pork"],
      related: ["kolsch", "california-common", "esb"],
      untappd: { styleSearch: u("Altbier"), examples: [
        { name: "Uerige Alt", brewery: "Uerige", rating: 3.76, url: u("Uerige Alt") },
        { name: "Füchschen Alt", brewery: "Füchschen", rating: 3.60, url: u("Fuchschen Alt") }
      ] },
      tags: ["amber", "bitter", "toasty", "hybrid"]
    },

    /* ============================= IPAs ============================= */
    {
      id: "american-ipa", name: "American IPA", bjcp: "21A",
      family: "ipa", branch: ["IPA", "IPA"],
      origin: { country: "United States", flag: "🇺🇸", place: "West Coast", lat: 37.77, lng: -122.42, year: 1994 },
      abv: [5.5, 7.5], ibu: [40, 70], srm: [6, 14],
      flavor: { malt: 2, hop: 5, bitter: 4, sweet: 2, acid: 1, funk: 0 },
      glass: "ipa", servingC: [6, 9],
      description: "The flagship of craft: a golden-to-amber ale bursting with citrus, pine, and tropical American hops over a clean, dryish malt base.",
      history: "Craft brewers pushed the pale ale ever hoppier through the 1990s, and the 'West Coast' IPA — dry, bitter, resinous — became the defining American craft style, launching the global hop arms race.",
      pairings: ["Spicy curry", "Carne asada", "Blue cheese"],
      related: ["west-coast-ipa", "hazy-ipa", "double-ipa", "american-pale-ale"],
      untappd: { styleSearch: u("American IPA"), examples: [
        { name: "Bell's Two Hearted Ale", brewery: "Bell's", rating: 4.03, url: u("Bells Two Hearted") },
        { name: "Stone IPA", brewery: "Stone", rating: 3.79, url: u("Stone IPA") },
        { name: "Founders Centennial IPA", brewery: "Founders", rating: 3.80, url: u("Founders Centennial IPA") }
      ] },
      tags: ["hoppy", "citrus", "pine", "bitter", "iconic"]
    },
    {
      id: "west-coast-ipa", name: "West Coast IPA", bjcp: "21A",
      family: "ipa", branch: ["IPA", "IPA"],
      origin: { country: "United States", flag: "🇺🇸", place: "San Diego", lat: 32.72, lng: -117.16, year: 2004 },
      abv: [6.0, 7.5], ibu: [50, 75], srm: [5, 10],
      flavor: { malt: 1, hop: 5, bitter: 5, sweet: 1, acid: 1, funk: 0 },
      glass: "ipa", servingC: [6, 9],
      description: "The dry, bitter, crystal-clear archetype: aggressive pine and grapefruit hops, a lean malt body, and a bracing bitter finish.",
      history: "San Diego brewers stripped the malt back and pushed the hops forward, perfecting the transparent, resinous 'West Coast' IPA. Beers like Pizza Port's and Ballast Point's set the aggressive standard.",
      pairings: ["Fish tacos", "Spicy wings", "Sharp cheddar"],
      related: ["american-ipa", "double-ipa", "hazy-ipa"],
      untappd: { styleSearch: u("West Coast IPA"), examples: [
        { name: "Ballast Point Sculpin", brewery: "Ballast Point", rating: 3.86, url: u("Ballast Point Sculpin") },
        { name: "Green Flash West Coast IPA", brewery: "Green Flash", rating: 3.72, url: u("Green Flash West Coast IPA") },
        { name: "Alpine Duet", brewery: "Alpine", rating: 3.94, url: u("Alpine Duet") }
      ] },
      tags: ["hoppy", "dry", "pine", "bitter", "clear"]
    },
    {
      id: "hazy-ipa", name: "Hazy / New England IPA", bjcp: "21C",
      family: "ipa", branch: ["IPA", "IPA"],
      origin: { country: "United States", flag: "🇺🇸", place: "Vermont", lat: 44.48, lng: -73.21, year: 2011 },
      abv: [6.0, 9.0], ibu: [25, 60], srm: [3, 7],
      flavor: { malt: 2, hop: 5, bitter: 2, sweet: 3, acid: 2, funk: 0 },
      glass: "teku", servingC: [6, 9],
      description: "Opaque, juicy, and soft: massive tropical and citrus hop flavour with low bitterness and a pillowy, oat-smooth body. Beer that drinks like juice.",
      history: "The Alchemist's Heady Topper and Hill Farmstead in Vermont pioneered a soft, hazy, low-bitterness IPA in the early 2010s. Late and dry hopping plus oats and wheat created the juice-bomb that took over craft beer.",
      pairings: ["Mango salsa", "Fried chicken", "Thai food"],
      related: ["american-ipa", "double-ipa", "milkshake-ipa"],
      untappd: { styleSearch: u("New England IPA"), examples: [
        { name: "The Alchemist Heady Topper", brewery: "The Alchemist", rating: 4.19, url: u("Heady Topper") },
        { name: "Tree House Julius", brewery: "Tree House", rating: 4.28, url: u("Tree House Julius") },
        { name: "Other Half Green City", brewery: "Other Half", rating: 4.03, url: u("Other Half Green City") }
      ] },
      tags: ["hazy", "juicy", "tropical", "soft", "trendy"]
    },
    {
      id: "double-ipa", name: "Double IPA", bjcp: "22A",
      family: "ipa", branch: ["IPA", "IPA"],
      origin: { country: "United States", flag: "🇺🇸", place: "California", lat: 38.44, lng: -122.71, year: 1994 },
      abv: [7.5, 10.0], ibu: [60, 100], srm: [6, 14],
      flavor: { malt: 3, hop: 5, bitter: 5, sweet: 2, acid: 1, funk: 0 },
      glass: "snifter", servingC: [7, 10],
      description: "An intensified IPA: huge hop flavour and bitterness supported by enough malt to carry 8%+ alcohol, yet kept dangerously drinkable.",
      history: "Vinnie Cilurzo brewed the first documented Double IPA at Blind Pig in 1994; his later Pliny the Elder at Russian River became the style's holy grail. 'Imperial' hops taken to their logical extreme.",
      pairings: ["Aged gouda", "Spicy BBQ", "Carrot cake"],
      related: ["american-ipa", "west-coast-ipa", "triple-ipa"],
      untappd: { styleSearch: u("Double IPA"), examples: [
        { name: "Russian River Pliny the Elder", brewery: "Russian River", rating: 4.15, url: u("Pliny the Elder") },
        { name: "Bell's Hopslam", brewery: "Bell's", rating: 4.09, url: u("Bells Hopslam") },
        { name: "Tree House Very Green", brewery: "Tree House", rating: 4.31, url: u("Tree House Very Green") }
      ] },
      tags: ["strong", "hoppy", "bitter", "imperial"]
    },
    {
      id: "ipa-english", name: "English IPA", bjcp: "12C",
      family: "ipa", branch: ["IPA", "IPA"],
      origin: { country: "United Kingdom", flag: "🇬🇧", place: "Burton-on-Trent", lat: 52.80, lng: -1.63, year: 1790 },
      abv: [5.0, 7.5], ibu: [40, 60], srm: [6, 14],
      flavor: { malt: 3, hop: 3, bitter: 4, sweet: 2, acid: 1, funk: 0 },
      glass: "nonic", servingC: [9, 12],
      description: "The historical original: a pale ale brewed strong and heavily hopped, with earthy-floral English hops, biscuit malt, and firm bitterness.",
      history: "Legend credits London brewer George Hodgson with hopping and strengthening pale ale to survive the sea voyage to India in the late 1700s. Whether the story is exact or not, 'India Pale Ale' became a Victorian export sensation.",
      pairings: ["Curry", "Roast beef", "Cheddar"],
      related: ["american-ipa", "english-pale-ale", "esb"],
      untappd: { styleSearch: u("English IPA"), examples: [
        { name: "Meantime India Pale Ale", brewery: "Meantime", rating: 3.66, url: u("Meantime IPA") },
        { name: "Samuel Smith's India Ale", brewery: "Samuel Smith", rating: 3.52, url: u("Samuel Smith India Ale") }
      ] },
      tags: ["historic", "english-hops", "bitter", "malty"]
    },
    {
      id: "session-ipa", name: "Session IPA", bjcp: "21B",
      family: "ipa", branch: ["IPA", "IPA"],
      origin: { country: "United States", flag: "🇺🇸", place: "United States", lat: 40.01, lng: -105.27, year: 2010 },
      abv: [3.5, 5.0], ibu: [30, 50], srm: [4, 8],
      flavor: { malt: 1, hop: 4, bitter: 3, sweet: 1, acid: 1, funk: 0 },
      glass: "shaker", servingC: [5, 8],
      description: "All the citrus-and-pine hop character of an IPA at a sessionable strength: light-bodied, dry, and refreshingly drinkable.",
      history: "As IPAs grew stronger, brewers answered demand for hop flavour without the alcohol. Founders All Day IPA (2012) proved a sub-5% IPA could taste full and became a category-defining hit.",
      pairings: ["Tacos", "Salads", "Grilled fish"],
      related: ["american-ipa", "american-pale-ale"],
      untappd: { styleSearch: u("Session IPA"), examples: [
        { name: "Founders All Day IPA", brewery: "Founders", rating: 3.72, url: u("Founders All Day IPA") },
        { name: "Lagunitas DayTime", brewery: "Lagunitas", rating: 3.63, url: u("Lagunitas DayTime") }
      ] },
      tags: ["session", "hoppy", "light", "citrus"]
    },
    {
      id: "black-ipa", name: "Black IPA", bjcp: "21B",
      family: "ipa", branch: ["IPA", "IPA"],
      origin: { country: "United States", flag: "🇺🇸", place: "Vermont", lat: 44.48, lng: -73.21, year: 1990 },
      abv: [5.5, 9.0], ibu: [50, 90], srm: [25, 40],
      flavor: { malt: 3, hop: 5, bitter: 4, sweet: 2, acid: 1, funk: 0 },
      glass: "ipa", servingC: [7, 10],
      description: "An IPA with the colour and light roast of a dark beer: citrus and pine hops layered over restrained cocoa and coffee. Also called Cascadian Dark Ale.",
      history: "Greg Noonan at Vermont Pub & Brewery pioneered the 'black IPA' in the 1990s; Pacific Northwest brewers popularised it as Cascadian Dark Ale. A brief craft craze that showed hops and roast could coexist.",
      pairings: ["Grilled steak", "Smoked brisket", "Dark chocolate"],
      related: ["american-ipa", "american-porter", "double-ipa"],
      untappd: { styleSearch: u("Black IPA"), examples: [
        { name: "Stone Sublimely Self-Righteous", brewery: "Stone", rating: 3.71, url: u("Stone Sublimely Self Righteous") },
        { name: "Firestone Walker Wookey Jack", brewery: "Firestone Walker", rating: 3.86, url: u("Firestone Walker Wookey Jack") }
      ] },
      tags: ["black", "hoppy", "roasty"]
    },
    {
      id: "milkshake-ipa", name: "Milkshake IPA", bjcp: "X",
      family: "ipa", branch: ["IPA", "IPA"],
      origin: { country: "United States", flag: "🇺🇸", place: "Pennsylvania", lat: 39.95, lng: -75.16, year: 2015 },
      abv: [6.0, 8.0], ibu: [20, 40], srm: [4, 9],
      flavor: { malt: 2, hop: 4, bitter: 1, sweet: 4, acid: 2, funk: 0 },
      glass: "teku", servingC: [6, 9],
      description: "A hazy IPA loaded with lactose, fruit purée, and vanilla for a creamy, dessert-like, smoothie texture. Sweet, soft, and decadent.",
      history: "Tired Hands and Omnipollo popularised the milkshake IPA around 2015 by adding milk sugar and fruit to hazy IPAs. A polarising sub-style that pushed 'juicy' to its sweet, creamy extreme.",
      pairings: ["Cheesecake", "Fruit tart", "Vanilla ice cream"],
      related: ["hazy-ipa", "american-fruit-sour", "pastry-stout", "pastry-sour"],
      untappd: { styleSearch: u("Milkshake IPA"), examples: [
        { name: "Tired Hands Milkshake IPA", brewery: "Tired Hands", rating: 3.86, url: u("Tired Hands Milkshake IPA") },
        { name: "Omnipollo Original Pang", brewery: "Omnipollo", rating: 3.68, url: u("Omnipollo Pang") }
      ] },
      tags: ["hazy", "sweet", "fruity", "creamy", "dessert"]
    },
    {
      id: "brut-ipa", name: "Brut IPA", bjcp: "X",
      family: "ipa", branch: ["IPA", "IPA"],
      origin: { country: "United States", flag: "🇺🇸", place: "San Francisco", lat: 37.77, lng: -122.42, year: 2017 },
      abv: [6.0, 7.5], ibu: [20, 35], srm: [2, 4],
      flavor: { malt: 1, hop: 4, bitter: 2, sweet: 0, acid: 2, funk: 0 },
      glass: "flute", servingC: [5, 8],
      description: "Bone-dry and effervescent, like brut champagne: pale, sparkling, with bright hop aromatics and almost no residual sweetness.",
      history: "Kim Sturdavant at Social Kitchen & Brewery invented Brut IPA in 2017 by adding the enzyme amyloglucosidase to ferment the beer bone dry. A short-lived but memorable craft trend.",
      pairings: ["Oysters", "Sushi", "Fried appetizers"],
      related: ["west-coast-ipa", "brut-ipa", "hazy-ipa"],
      untappd: { styleSearch: u("Brut IPA"), examples: [
        { name: "Social Kitchen Hop Champagne", brewery: "Social Kitchen", rating: 3.60, url: u("Social Kitchen Brut IPA") }
      ] },
      tags: ["dry", "sparkling", "pale", "hoppy"]
    },
    {
      id: "triple-ipa", name: "Triple IPA", bjcp: "22A",
      family: "ipa", branch: ["IPA", "IPA"],
      origin: { country: "United States", flag: "🇺🇸", place: "California", lat: 38.44, lng: -122.71, year: 2005 },
      abv: [9.5, 13.0], ibu: [70, 120], srm: [6, 12],
      flavor: { malt: 3, hop: 5, bitter: 5, sweet: 3, acid: 1, funk: 0 },
      glass: "snifter", servingC: [8, 11],
      description: "An IPA taken to the brink: enormous hop saturation and alcoholic warmth, somehow kept balanced and shockingly smooth.",
      history: "Russian River's Pliny the Younger (2005), released once a year, is the legendary benchmark that draws pilgrims to Santa Rosa. Triple IPAs push hopping and strength past all reasonable limits.",
      pairings: ["Rich cheeses", "Spicy pad thai", "Sipping slowly"],
      related: ["double-ipa", "american-ipa", "barleywine-american"],
      untappd: { styleSearch: u("Triple IPA"), examples: [
        { name: "Russian River Pliny the Younger", brewery: "Russian River", rating: 4.42, url: u("Pliny the Younger") },
        { name: "The Alchemist Focal Banger", brewery: "The Alchemist", rating: 4.20, url: u("Focal Banger") }
      ] },
      tags: ["very-strong", "hoppy", "imperial", "rare"]
    }
  ]);
})();

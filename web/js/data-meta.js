/* ØLVERDEN data — metadata: regions, timeline, tours, articles.
   Regions summarize brewing cultures for the map + Beerpedia.
   Tours drive the explorer step-by-step (each step names a style id). */
(function () {
  "use strict";
  var D = window.OLVERDEN_DATA;

  /* ------------------------------------------------------------------ */
  /* REGIONS — brewing cultures. lat/lng center the map label.          */
  /* ------------------------------------------------------------------ */
  D.regions = [
    { id: "germany", country: "Germany", flag: "🇩🇪", lat: 51.0, lng: 10.0,
      title: "Germany — The Lager Homeland",
      blurb: "Bound by the 1516 Reinheitsgebot purity law, Germany perfected the clean lager — Pils, Helles, Dunkel, bock — alongside Bavaria's beloved wheat beers and Bamberg's smoky Rauchbier." },
    { id: "denmark", country: "Denmark", flag: "🇩🇰", lat: 55.68, lng: 12.57,
      title: "Denmark — Carlsberg & Craft Capital",
      blurb: "Copenhagen's Carlsberg (1847) isolated pure lager yeast and invented the pH scale. Today Mikkeller and a wave of bold experimental brewers make Denmark one of Europe's most exciting craft scenes." },
    { id: "netherlands", country: "Netherlands", flag: "🇳🇱", lat: 52.37, lng: 4.89,
      title: "Netherlands — Trappist & Craft",
      blurb: "Home of La Trappe and Koningshoeven. Amsterdam and Utrecht host a vibrant scene blending monastic tradition with bold IPAs, sours, and strong ales." },
    { id: "bamberg", country: "Germany", flag: "🇩🇪", lat: 49.89, lng: 10.89,
      title: "Bamberg — Rauchbier Capital",
      blurb: "Franconia's historic gem is the world capital of smoked beer. A dozen breweries still make traditional Rauchbier using malt dried over open beech fires in historic maltings." },
    { id: "czechia", country: "Czechia", flag: "🇨🇿", lat: 49.8, lng: 15.5,
      title: "Czechia — Birthplace of Pilsner",
      blurb: "In 1842 the golden lager was born in Plzeň. Soft water, Saaz hops, and Moravian malt give Czech lagers their uniquely rounded, hop-kissed character — and the highest beer consumption per head on Earth." },
    { id: "belgium", country: "Belgium", flag: "🇧🇪", lat: 50.6, lng: 4.6,
      title: "Belgium — The Great Anomaly",
      blurb: "No country brews with more imagination. Trappist monasteries, wild spontaneous lambics, farmhouse saisons, and expressive yeast make Belgium a UNESCO-recognised beer culture unto itself." },
    { id: "britain", country: "United Kingdom", flag: "🇬🇧", lat: 53.0, lng: -1.5,
      title: "United Kingdom — Cask & Character",
      blurb: "Home of the pub and the cask: bitters, milds, porters, and the historical IPA. British ale prizes balance, drinkability, and the living tradition of real ale served at cellar temperature." },
    { id: "ireland", country: "Ireland", flag: "🇮🇪", lat: 53.3, lng: -7.7,
      title: "Ireland — The Land of Stout",
      blurb: "Dublin's Guinness turned dry, roasty stout into a global icon. Ireland's brewing identity is inseparable from the black beer with the creamy, cascading nitrogen head." },
    { id: "usa", country: "United States", flag: "🇺🇸", lat: 39.5, lng: -98.35,
      title: "United States — The Craft Revolution",
      blurb: "From near-total consolidation to over 9,000 breweries, America reinvented beer: the hop-forward IPA, barrel-aged imperial stouts, hazy juice bombs, and fruited sours. Innovation without borders." },
    { id: "austria", country: "Austria", flag: "🇦🇹", lat: 47.5, lng: 14.5,
      title: "Austria — The Amber Original",
      blurb: "Anton Dreher's 1841 Vienna lager gave the world its first great amber lager. Though rare at home today, its toasty, elegant malt profile echoes across Mexico and the craft world." },
    { id: "france", country: "France", flag: "🇫🇷", lat: 48.9, lng: 2.6,
      title: "France — Farmhouse of the North",
      blurb: "In French Flanders and Nord-Pas-de-Calais, bière de garde carries the farmhouse tradition: malty, cellar-aged ales bottled like fine wine, distinct from their Belgian saison cousins." },
    { id: "poland", country: "Poland", flag: "🇵🇱", lat: 52.0, lng: 19.0,
      title: "Poland — Porter & Smoke",
      blurb: "Poland brews Europe's richest Baltic porters and once made the smoky wheat Grätzer. Strong, dark, and lager-clean, Polish porter is a proud regional icon." },
    { id: "norway", country: "Norway", flag: "🇳🇴", lat: 61.0, lng: 8.5,
      title: "Norway — Kveik Country",
      blurb: "Norwegian farms kept heirloom 'kveik' yeasts alive for centuries. Fast, hot-fermenting, and clean, kveik has become a craft-brewing revelation and a living link to the Viking age." },
    { id: "finland", country: "Finland", flag: "🇫🇮", lat: 62.0, lng: 26.0,
      title: "Finland — Juniper & Sahti",
      blurb: "Sahti, filtered through juniper branches and fermented with baking yeast, is one of Europe's last living farmhouse ales — thick, strong, and utterly unlike anything industrial." },
    { id: "mikkeller", country: "Denmark", flag: "🇩🇰", lat: 55.68, lng: 12.57,
      title: "Mikkeller — Copenhagen",
      blurb: "Mikkeller, the 'gypsy' brewery founded by Mikkel Borg Bjergsø, is famous worldwide for experimental IPAs, barrel-aged stouts, and creative collaborations. Its bars in Copenhagen are must-visits for craft enthusiasts." },
    { id: "funkyfluid", country: "Poland", flag: "🇵🇱", lat: 52.23, lng: 21.01,
      title: "Funky Fluid — Warsaw",
      blurb: "One of Poland's premier craft breweries, Funky Fluid excels in hazy IPAs, kettle sours, and bold innovations. Represents the vibrant Polish craft scene alongside traditional Baltic porters." },
    { id: "vaultcity", country: "United Kingdom", flag: "🇬🇧", lat: 55.95, lng: -3.19,
      title: "Vault City — Edinburgh",
      blurb: "Scottish brewery specializing in creative sour beers, pastry sours, and fruited wonders. A leader in pushing sour styles with intense, dessert-like flavors." },
    { id: "cantillon", country: "Belgium", flag: "🇧🇪", lat: 50.85, lng: 4.35,
      title: "Cantillon — Brussels",
      blurb: "The legendary Brussels lambic brewery producing authentic spontaneous-fermentation gueuzes, krieks, and pure lambics using traditional methods. A UNESCO-recognized piece of living brewing history." }
  ];

  /* ------------------------------------------------------------------ */
  /* TIMELINE — the story of beer, oldest first.                        */
  /* ------------------------------------------------------------------ */
  D.timeline = [
    { year: -11000, label: "Natufian ritual brewing", text: "Residue in stone mortars at Raqefet Cave, Israel, suggests the Natufians made a beer-like gruel for feasts — possibly before farming bread." },
    { year: -6000, label: "Sumerian beer", text: "Mesopotamians brew from bread and barley. Beer becomes daily nourishment, wages, and ritual across Sumer." },
    { year: -3400, label: "Hymn to Ninkasi", text: "A Sumerian hymn to Ninkasi, the goddess of beer, doubles as a brewing recipe — the oldest known." },
    { year: -3100, label: "Egyptian beer economy", text: "Pyramid workers are paid in bread and beer. Breweries operate at industrial scale along the Nile." },
    { year: -1750, label: "Code of Hammurabi", text: "Babylon's legal code sets rules for tavern-keepers and the price of beer — even prescribing death for watering it down." },
    { year: 500, label: "Monastic brewing begins", text: "European monasteries adopt brewing, refining technique and preserving it through the early Middle Ages." },
    { year: 822, label: "Hops recorded", text: "Abbot Adalhard of Corbie documents hop use. Hops slowly replace the herb mix 'gruit,' preserving beer and adding bitterness." },
    { year: 1040, label: "Weihenstephan licensed", text: "The Bavarian abbey brewery of Weihenstephan is granted brewing rights — often cited as the world's oldest operating brewery." },
    { year: 1366, label: "Einbeck bock", text: "The Hanseatic town of Einbeck exports its strong beer across Europe; Bavarians adopt it as 'Bock.'" },
    { year: 1516, label: "Reinheitsgebot", text: "Bavaria's Beer Purity Law limits ingredients to water, barley, and hops — a foundation of German brewing identity." },
    { year: 1600, label: "Age of porter dawns", text: "London brewing scales up. The dark, hoppy ales that become porter grow popular with the city's workers." },
    { year: 1722, label: "Porter named", text: "London's dark ale takes the name 'porter' from the market and river porters who favour it — arguably the first mass-produced beer." },
    { year: 1759, label: "Guinness founded", text: "Arthur Guinness signs a 9,000-year lease on St. James's Gate, Dublin, and later commits to stout porter." },
    { year: 1790, label: "IPA voyages to India", text: "Strong, heavily-hopped pale ale is shipped from London to India — the origin of the India Pale Ale legend." },
    { year: 1810, label: "First Oktoberfest", text: "Munich celebrates Crown Prince Ludwig's wedding with a festival that becomes the world's largest beer event." },
    { year: 1817, label: "Pale malt kiln", text: "Daniel Wheeler's drum roaster enables consistent pale malt — making bright, golden beer possible at scale." },
    { year: 1839, label: "Vienna lager", text: "Anton Dreher pioneers the amber Vienna lager using new kilned malts and cold lagering." },
    { year: 1842, label: "Pilsner is born", text: "In Plzeň, Bohemia, Josef Groll brews the first pale golden lager. Pilsner conquers the world." },
    { year: 1857, label: "Pasteur's yeast science", text: "Louis Pasteur explains fermentation and the role of yeast, transforming brewing from art to science." },
    { year: 1876, label: "Pure yeast culture", text: "Emil Christian Hansen at Carlsberg isolates single-cell lager yeast, enabling reliable, reproducible lager worldwide." },
    { year: 1919, label: "Prohibition (USA)", text: "The Volstead Act bans alcohol in the United States, devastating its brewing industry until repeal in 1933." },
    { year: 1965, label: "Fritz Maytag saves Anchor", text: "Fritz Maytag buys failing Anchor Brewing in San Francisco, reviving Steam Beer and seeding American craft." },
    { year: 1971, label: "CAMRA founded", text: "Britain's Campaign for Real Ale fights back against bland keg beer, saving traditional cask ale." },
    { year: 1980, label: "Sierra Nevada Pale Ale", text: "Sierra Nevada's Cascade-hopped pale ale defines the American craft palate and ignites the hop revolution." },
    { year: 2011, label: "The hazy era", text: "Vermont's Heady Topper popularises the soft, juicy New England IPA — hazy beer takes over craft." },
    { year: 2020, label: "9,000+ US breweries", text: "American craft brewing surpasses 9,000 breweries — more than at any point in the nation's history." }
  ];

  /* ------------------------------------------------------------------ */
  /* TOURS — guided walkthroughs. Each step selects a style + narrates.  */
  /* view: 'map' | 'detail' hints the explorer where to focus.           */
  /* family: the family key this tour belongs to (null = cross-cutting). */
  /* accent: chrome colour for the tour UI (a readable variant of the    */
  /*   family colour — dark families get a brighter accent for legible   */
  /*   text on the tour's dark panel).                                   */
  /* ------------------------------------------------------------------ */
  D.tours = [
    {
      id: "history", title: "13,000 Years of Beer", icon: "🏛️", family: null, accent: "#E9B84A",
      blurb: "Travel from the first traces of brewing to the rise of hazy IPA on an animated globe.",
      steps: [
        {"style": "sahti", "year": -11000, "point": [34.97, 32.67], "place": "Raqefet Cave", "title": "The first traces", "text": "Look inside a stone mortar near today’s Haifa. Traces of crushed grain suggest that people gathered here to drink a thick, fermented brew long before anyone wrote down a recipe."},
        {"style": "hefeweizen", "year": -3100, "point": [31.13, 29.98], "place": "Nile Valley", "title": "Beer as wages", "text": "On the banks of the Nile, grain fed people twice. Bakers turned it into bread, brewers into beer. Both could form part of a worker’s daily pay."},
        {"style": "doppelbock", "year": 1040, "point": [11.73, 48.4], "place": "Weihenstephan", "title": "Behind monastery walls", "text": "Follow the grain to a hill in Bavaria. Weihenstephan dates its brewing tradition to 1040. In the monastery, knowledge passed from one generation of brewers to the next."},
        {"style": "english-porter", "year": 1722, "point": [-0.1, 51.51], "place": "London", "title": "A city thirsty for porter", "text": "London’s porters carried goods through crowded streets. The dark ale that took their name became so popular that brewers built enormous wooden vats to keep up."},
        {"style": "irish-stout", "year": 1759, "point": [-6.28, 53.34], "place": "Dublin", "title": "A brewery at the gate", "text": "Arthur Guinness signs a lease at St James’s Gate. In the decades that follow, the brewery turns to porter. Its stronger, darker descendants will make Dublin famous for stout."},
        {"style": "ipa-english", "year": 1790, "point": [88.36, 22.57], "place": "Calcutta", "title": "A long voyage", "text": "A ship from Britain unloads barrels of pale ale in India. Hops help the beer keep on the long journey. The trade gives a name to a style still changing today."},
        {"style": "czech-pilsner", "year": 1842, "point": [13.38, 49.75], "place": "Plzeň", "title": "Gold in the glass", "text": "Josef Groll brings pale malt, soft water and local hops together in a lager. In a world of mostly darker beers, its clear golden colour catches the light."},
        {"style": "carlsberg-lager", "year": 1883, "point": [12.53, 55.66], "place": "Copenhagen", "title": "A single yeast cell", "text": "At the Carlsberg Laboratory, Emil Christian Hansen isolates a pure yeast culture. With a dependable yeast, brewers can reproduce the same lager from batch to batch."},
        {"style": "american-pale-ale", "year": 1980, "point": [-121.84, 39.73], "place": "Chico, California", "title": "A scent of grapefruit", "text": "Cross the Atlantic to a small California brewery. Sierra Nevada Pale Ale puts Cascade hops centre stage. That burst of citrus becomes a signature of American craft beer."},
        {"style": "hazy-ipa", "year": 2011, "point": [-73.21, 44.48], "place": "Vermont", "title": "A cloudy revolution", "text": "In New England, brewers embrace the haze. A soft texture and aromas of ripe fruit give IPA a new direction. Which of the beers along the way would you taste first?"}
      ]
    },
    {
      id: "lager", title: "The Lager Family", icon: "❄️", family: "lager", accent: "#F8A303",
      blurb: "Bottom-fermenting yeast and cold patience. From the golden Pilsner that conquered the world to malty bocks and black Schwarzbier.",
      steps: [
        { style: "czech-pilsner", view: "map", title: "The golden original", text: "1842, Plzeň: soft water, Saaz hops, and pale malt gave the world its first golden lager. Every pale lager since traces back to this glass." },
        { style: "german-pils", view: "detail", title: "Drier, hoppier north", text: "Germany adapted Pilsner to its own water and hops — paler, drier, and more bitter, with a snappy, brittle finish. The nation's default beer." },
        { style: "munich-helles", view: "detail", title: "Munich's soft gold", text: "Bavaria answered Pilsner with Helles: malt leads, hops merely balance. Endlessly drinkable — lager at its most gentle and honest." },
        { style: "marzen", view: "map", title: "Festival amber", text: "Brewed in March, lagered in caves, drunk in autumn: the toasty amber Märzen was the original Oktoberfest beer." },
        { style: "munich-dunkel", view: "detail", title: "The dark everyday", text: "Before pale malt, Bavaria drank brown. Munich Dunkel is all bready crust, chocolate, and toast — smooth, never heavy." },
        { style: "schwarzbier", view: "detail", title: "Black but light", text: "A black lager that drinks crisp and clean — gentle roast over a lean body. Proof that dark doesn't mean heavy." },
        { style: "doppelbock", view: "detail", title: "Liquid bread", text: "Munich's monks brewed doppelbock to sustain them through Lenten fasts. Intensely malty, warming, and rich — the strong end of the lager world." }
      ]
    },
    {
      id: "pale-ale", title: "Pale Ales & the Pub", icon: "🍺", family: "pale-ale", accent: "#F09A3E",
      blurb: "The bridge between British tradition and the American hop revolution — bitters, ambers, and the beer that started craft.",
      steps: [
        { style: "ordinary-bitter", view: "detail", title: "Heart of the pub", text: "Low in strength, served on cask at cellar temperature: ordinary bitter is the beating heart of the British pub — biscuit malt, earthy hops, built for the session." },
        { style: "esb", view: "detail", title: "Extra special", text: "The strongest of the bitters: rich caramel and biscuit malt, marmalade-and-earth English hops, a firm warming bitterness. Fuller's trademarked the name in 1971." },
        { style: "english-pale-ale", view: "map", title: "The Burton snatch", text: "Burton-on-Trent's gypsum-rich water made it the pale-ale capital of the 1800s — crisp, sparkling, with a distinctive mineral bite." },
        { style: "american-pale-ale", view: "detail", title: "The craft spark", text: "Sierra Nevada Pale Ale (1980) put whole-cone Cascade hops centre stage — grapefruit and pine. It defined the American palate and lit the craft fuse." },
        { style: "american-amber", view: "detail", title: "Malt meets hops", text: "West Coast brewers added crystal malt for a deeper, caramel-rich 'red' ale that balances the hops without hiding them." },
        { style: "kolsch", view: "map", title: "Cologne's hybrid", text: "Ale-fermented then lagered cold, served in slim Stange glasses by aproned Köbes: Kölsch is a delicate, wine-like specialty protected to the city of Cologne." }
      ]
    },
    {
      id: "ipa", title: "The IPA Revolution", icon: "🌿", family: "ipa", accent: "#E5A93C",
      blurb: "One style reshaped modern beer. Seven stops from a colonial export legend to the juice-bomb era.",
      steps: [
        { style: "ipa-english", view: "detail", title: "The origin story", text: "Strong, hoppy pale ale shipped to India in the 1790s. Hops preserved it on the long voyage — and a legend was born." },
        { style: "american-pale-ale", view: "detail", title: "The spark", text: "Sierra Nevada Pale Ale (1980) showcased American Cascade hops — grapefruit and pine. It taught a generation what hops could be." },
        { style: "american-ipa", view: "map", title: "The flagship", text: "Craft brewers pushed the pale ale hoppier and stronger. The American IPA became the defining style of the movement." },
        { style: "west-coast-ipa", view: "detail", title: "Dry and bitter", text: "San Diego perfected the crystal-clear, resinous, aggressively bitter West Coast IPA — hops with nothing to hide behind." },
        { style: "double-ipa", view: "detail", title: "More is more", text: "Vinnie Cilurzo's Double IPA — and its holy grail, Pliny the Elder — doubled down on hops and strength. The arms race was on." },
        { style: "hazy-ipa", view: "detail", title: "The juice era", text: "Vermont flipped the script: soft, hazy, low-bitterness IPAs that drink like tropical juice. Heady Topper started a global obsession." },
        { style: "session-ipa", view: "detail", title: "Full circle", text: "The pendulum swings back to drinkability — session IPAs keep the hop character at a strength you can enjoy all day. Now explore the whole IPA branch." }
      ]
    },
    {
      id: "stout-porter", title: "Into the Dark", icon: "🖤", family: "stout-porter", accent: "#B07A4E",
      blurb: "Roasted malt, coffee, and chocolate — from London's porters to Ireland's dry stout to barrel-aged imperial monsters.",
      steps: [
        { style: "english-porter", view: "map", title: "London's first icon", text: "Porter emerged in early-1700s London, named for the market porters who drank it. Brewed in vast vats, it was arguably the world's first mass-produced beer." },
        { style: "irish-stout", view: "detail", title: "Dry and roasty", text: "Guinness turned porter drier and roastier: coffee-like bitterness, a light body, and that signature creamy nitrogen head. The definition of dry stout." },
        { style: "oatmeal-stout", view: "detail", title: "Silk and smoothness", text: "A handful of oats transforms the texture — lush, velvety, and full, with chocolate and gentle roast. Once sold as a health tonic." },
        { style: "sweet-stout", view: "detail", title: "Milk and sugar", text: "Unfermentable lactose gives milk stout its rounded sweetness — coffee with cream, chocolate, and a soft finish." },
        { style: "baltic-porter", view: "map", title: "The Baltic detour", text: "When porter reached the Baltic, brewers made it strong to survive the voyage — and fermented it cold with lager yeast. Smooth, rich, and elegantly dark." },
        { style: "imperial-stout", view: "detail", title: "Fit for an empress", text: "Brewed strong in London for the court of Catherine the Great. Opaque, viscous, and profound — coffee, dark chocolate, and warming alcohol. Often barrel-aged." },
        { style: "pastry-stout", view: "detail", title: "Dessert in a glass", text: "The modern extreme: imperial stout loaded with vanilla, cacao, coconut, or maple until it's a liquid confection. Divisive, decadent, and hugely popular." }
      ]
    },
    {
      id: "wheat", title: "Cloudy & Refreshing", icon: "🌾", family: "wheat", accent: "#F5C542",
      blurb: "Beers built on wheat — spritzy, hazy, and quenching. Bavarian banana-clove, Belgian orange-coriander, tart Berlin.",
      steps: [
        { style: "hefeweizen", view: "detail", title: "Banana and clove", text: "Bavaria's magical wheat beer: a special yeast throws banana and clove, over a fluffy body with a towering foam. Cloudy, spritzy, unmistakable." },
        { style: "dunkelweizen", view: "detail", title: "The dark cousin", text: "The same banana-clove yeast married to rich, bready Munich malt — caramel, toast, and dark bread. The older, darker form of wheat beer." },
        { style: "weizenbock", view: "detail", title: "Wheat, amplified", text: "A strong wheat beer with bock intensity: banana, clove, dark fruit, and rich malt. Schneider's Aventinus (1907) is the benchmark." },
        { style: "witbier", view: "map", title: "Belgium's white beer", text: "Brewed in Hoegaarden since the Middle Ages and revived by Pierre Celis in 1966: pale, cloudy, and spiced with coriander and orange peel. Summer in a glass." },
        { style: "berliner-weisse", view: "map", title: "Champagne of the north", text: "Napoleon's troops named it: a pale, sharply tart Berlin wheat beer, traditionally served with a shot of raspberry or woodruff syrup." },
        { style: "american-wheat", view: "detail", title: "Clean and easy", text: "The American take drops the banana-clove yeast for a clean, refreshing wheat beer — bready grain, light hops, endlessly approachable." }
      ]
    },
    {
      id: "belgian", title: "The Belgian Anomaly", icon: "🍷", family: "belgian", accent: "#E08A3A",
      blurb: "No country brews like Belgium. Monks, wild yeast, and farmhouse creativity — seven stops through the strangest, richest beer culture on Earth.",
      steps: [
        { style: "belgian-blonde", view: "detail", title: "Yeast is everything", text: "Belgian brewing is defined by expressive yeast — pear, pepper, spice — from a modest blonde to the mightiest quad. The malt is a stage; the yeast is the star." },
        { style: "belgian-dubbel", view: "map", title: "The monastery", text: "Trappist monks brew to fund their abbeys. Westmalle's Dubbel — deep, raisiny, dry — set the template for abbey ales worldwide." },
        { style: "belgian-tripel", view: "detail", title: "Deceptive strength", text: "The Tripel is pale, elegant, and 8%+ — dangerously drinkable. Westmalle perfected it in 1934." },
        { style: "quadrupel", view: "detail", title: "The pinnacle", text: "Westvleteren 12, brewed by a handful of monks and sold only at the abbey gate, is regularly called the best beer in the world. The quadrupel is Belgian brewing at full power." },
        { style: "saison", view: "map", title: "The farmhouse", text: "In Wallonia's farms, saison refreshed seasonal workers — dry, peppery, quenching, and endlessly variable from farm to farm." },
        { style: "lambic", view: "map", title: "Beer made by the air", text: "In the Pajottenland valley, lambic is fermented by wild yeast drifting in on the night air — no added yeast at all. Beer as it was made centuries ago." },
        { style: "gueuze", view: "detail", title: "The Brussels champagne", text: "Blend young and old lambic, bottle it, and let it referment: gueuze — sparkling, bone-dry, and profound. Belgium's answer to champagne. Now roam the Belgian branch." }
      ]
    },
    {
      id: "sour-wild", title: "Sour & Wild", icon: "🍒", family: "sour-wild", accent: "#D8564A",
      blurb: "Fermented by wild yeast and bacteria — tart, funky, and alive. Lambic, gueuze, Flanders red, and the modern sour revival.",
      steps: [
        { style: "lambic", view: "map", title: "Made by the air", text: "In the Pajottenland near Brussels, wort is cooled overnight in open coolships and fermented by wild yeast drifting in on the night air. Beer as it was made 400 years ago." },
        { style: "gueuze", view: "detail", title: "The blender's art", text: "Marry young and old lambic, bottle it, and let it referment: gueuze — sparkling, bone-dry, and complex. It ages gracefully for decades." },
        { style: "fruit-lambic", view: "detail", title: "Cherries in the cask", text: "Whole sour cherries (kriek) or raspberries (framboise) macerated in lambic barrels — tart, fruity, and funky. Terroir you can taste." },
        { style: "flanders-red", view: "map", title: "The Burgundy of Belgium", text: "Rodenbach ages sour ale up to two years in giant oak foeders, then blends it — sharp cherry-vinegar tartness, dark fruit, a vinous, wine-like edge." },
        { style: "gose", view: "detail", title: "Salt of Leipzig", text: "An unusual sour wheat beer brewed with salt and coriander — lightly tart, subtly saline, herbal, and tangy. Revived by American craft brewers." },
        { style: "american-wild-ale", view: "detail", title: "The new world wild", text: "Inspired by lambic, American brewers built barrel programs around Brettanomyces and wild bacteria — complex funk, tartness, and fruit, aged for years." }
      ]
    },
    {
      id: "strong", title: "Strong & Historical", icon: "🔥", family: "strong", accent: "#D08A4A",
      blurb: "Big beers and living fossils — barleywines, smoke beers, and farmhouse ales that survived from a pre-industrial world.",
      steps: [
        { style: "sahti", view: "map", title: "A living fossil", text: "Brewed in rural Finland for 500 years: filtered through juniper branches, fermented with baking yeast, drunk fresh and cloudy. One of Europe's last farmhouse ales." },
        { style: "juniper-farmhouse", view: "map", title: "The kveik revival", text: "Norwegian farms kept heirloom 'kveik' yeasts alive for generations — fast, hot-fermenting, yet clean. Rediscovered, they became a craft-brewing sensation." },
        { style: "classic-rauchbier", view: "detail", title: "Smoke from the fire", text: "Before modern kilning, all malt was smoke-dried and all beer was smoky. Bamberg keeps the tradition alive — intense campfire and smoked-ham character." },
        { style: "wee-heavy", view: "detail", title: "Scotland's rich ale", text: "Cool Scotland favoured malt over costly hops. The 'wee heavy' is intense caramel and toffee, dried fruit, and a warming body — a rich sipping ale." },
        { style: "barleywine-english", view: "detail", title: "As strong as wine", text: "The strongest ale a brewery made, aged for years: caramel, toffee, dried fruit, and marmalade that mellows beautifully with time." },
        { style: "barleywine-american", view: "detail", title: "The hop-forward giant", text: "Sierra Nevada's Bigfoot (1983) set the American template — massive malt met head-on by piney, citrusy hops. Bold, boozy, built to age or drink fresh." }
      ]
    }
  ];

  /* ------------------------------------------------------------------ */
  /* ARTICLES — Beerpedia long-form. body is an array of paragraphs.    */
  /* ------------------------------------------------------------------ */
  D.articles = [
    {
      id: "history-of-beer", icon: "🏛️", title: "The History of Beer",
      dek: "From ritual gruel to the global craft renaissance — 13,000 years in one draught.",
      body: [
        "Beer may be older than bread, and older than history itself. At Raqefet Cave in modern Israel, archaeologists found stone mortars bearing residue of a fermented grain beverage made by the Natufians some 13,000 years ago — possibly for ritual feasts, and possibly before humans farmed grain deliberately at all.",
        "By 6,000 years ago, beer was woven into the fabric of Mesopotamian life. Sumerians brewed from barley and bread, paid workers in it, and praised Ninkasi, the goddess of beer, in a hymn that doubles as the world's oldest surviving recipe. In Egypt, the builders of the pyramids drew daily rations of bread and beer; the two were the twin pillars of the ancient diet.",
        "Through the Middle Ages, European monasteries became the guardians of brewing knowledge. Monks refined technique, and around 822 the abbot Adalhard of Corbie recorded the use of hops — the flower that would slowly replace the old herbal 'gruit,' preserving beer and lending it bitterness. In 1516 Bavaria enshrined its Reinheitsgebot, limiting beer to water, barley, and hops.",
        "The modern era arrived in a rush. Porter industrialised brewing in 1720s London. Pale malt kilning made bright beer possible. And in 1842, in the Bohemian town of Plzeň, Josef Groll brewed the first pale golden lager. Pilsner's crisp clarity, spread by refrigeration and Pasteur's yeast science, conquered the planet.",
        "The twentieth century nearly flattened beer into a single pale industrial lager. Then, from a garage in California and a pub in Vermont, the craft revolution reawakened it. Today more than 9,000 American breweries — and thousands more worldwide — brew in every conceivable style. Beer has never been more diverse, more delicious, or more alive."
      ]
    },
    {
      id: "lager-vs-ale", icon: "⚖️", title: "Lager vs Ale: The Great Divide",
      dek: "Every beer on Earth sits on one side of a single question: which yeast, at what temperature.",
      body: [
        "Strip away the thousands of styles and beer divides into two great families, defined not by colour or strength but by yeast. Ales use top-fermenting Saccharomyces cerevisiae, which works warm (15–24°C) and fast, throwing off fruity and spicy compounds. Lagers use bottom-fermenting Saccharomyces pastorianus, which works cool (7–13°C) and slow, then conditions cold for weeks — 'lagern' is German for 'to store.'",
        "The practical result is a difference in character. Ale yeast is expressive: the banana and clove of a Hefeweizen, the pepper and pear of a Belgian Tripel, the estery fruit beneath an English bitter all come from yeast working warm. Lager yeast is clean: it steps back and lets malt and hops speak with crystalline clarity, which is why any flaw shows so plainly in a great Pilsner.",
        "The divide is a spectrum, not a wall. Hybrid styles cross it deliberately. Kölsch and Altbier ferment with ale yeast, then lager cold for a smooth, delicate finish. California Common — 'steam beer' — does the reverse, fermenting lager yeast warm for a lightly fruity, toasty character. These hybrids prove that the line between the families is one a brewer can choose to walk.",
        "So the next time you raise a glass, ask the first question a brewer asks: ale or lager? Warm or cool? Expressive or clean? Everything else — the hops, the malt, the barrel, the fruit — is written on top of that one foundational choice."
      ]
    },
    {
      id: "srm-color", icon: "🎨", title: "Reading a Beer by its Colour",
      dek: "The SRM scale turns the colour of beer into a number — and a surprising amount of its story.",
      body: [
        "Beer colour is measured on the SRM scale — the Standard Reference Method — running from about 2 for the palest straw lager to 40 and beyond for an opaque imperial stout. It is measured by shining light through the beer and reading how much is absorbed. Ølverden uses each style's real SRM value to colour its swatch, its node in the tree, and its point on every chart.",
        "Colour comes almost entirely from malt. Pale malts, kilned gently, yield straw and gold. Crystal and caramel malts, stewed to caramelise their sugars, bring amber and copper. Roasted malts and roasted barley, kilned dark like coffee, deliver the deep browns and blacks of porters and stouts — along with their flavours of chocolate, coffee, and burnt toast.",
        "Colour is a clue, not a rule. A jet-black Schwarzbier can taste light and crisp, while a pale barleywine can be intensely rich. Roast and body don't always track with darkness. Still, the SRM scale gives you a first, honest read on a beer before you ever raise the glass — which is why we let it paint this whole atlas."
      ]
    },
    {
      id: "trappist", icon: "⛪", title: "The Trappist Tradition",
      dek: "Fewer than a dozen monasteries brew the world's most revered ales — and they'd rather you didn't fuss.",
      body: [
        "To bear the 'Authentic Trappist Product' hexagon, a beer must be brewed within the walls of a Trappist monastery, under the monks' control, with profits supporting the community and charitable works rather than private gain. Only a handful of breweries worldwide qualify — most famously six in Belgium: Westmalle, Westvleteren, Chimay, Orval, Rochefort, and Achel.",
        "The monks brew not for glory but to sustain their abbeys. Westvleteren, whose 'XII' quadrupel is routinely voted among the best beers in the world, sells it only at the abbey gate, by appointment, in strictly limited quantities, and asks buyers not to resell it. Scarcity is a by-product of restraint, not a marketing strategy.",
        "Orval deserves special mention as the great eccentric: a single complex, dry, hoppy amber ale fermented partly with Brettanomyces, evolving in the bottle over years. No two Trappist breweries brew alike, but all share a quiet philosophy — that beer is work, sustenance, and hospitality, made carefully and without fuss.",
        "Beyond the Trappist walls, hundreds of 'abbey' beers echo the style under licence or homage. They can be excellent. But the Trappist hexagon marks something rarer: beer made by monks, for the monastery, in a tradition that has outlasted empires."
      ]
    },
    {
      id: "wild-fermentation", icon: "🌾", title: "Beer Made by the Wild",
      dek: "In one Belgian valley, brewers still let the night air ferment their beer. It shouldn't work. It's sublime.",
      body: [
        "Most beer is fermented by carefully cultured yeast pitched by the brewer. Lambic is not. In the Pajottenland, a valley southwest of Brussels, brewers pump hot wort into a shallow open vessel called a coolship, high in the rafters, and leave it overnight. Wild yeasts and bacteria — Brettanomyces, Lactobacillus, Pediococcus, and dozens more — drift in on the air and begin the ferment.",
        "The young beer then ages in oak barrels for months or years, developing a profound complexity: tart, earthy, and funky, with notes of citrus, hay, barnyard, and cellar. Blenders marry lambics of different ages to make gueuze, whose residual sugars trigger a champagne-like refermentation in the bottle. The best gueuze ages gracefully for decades.",
        "It is a method that ought to be impossibly unreliable, and for centuries it was simply how beer was made everywhere. The Pajottenland kept the tradition alive when the industrial world abandoned it. Today, brewers from Vermont to Denmark build coolships of their own, chasing the wild — but the original valley, with its particular microflora, remains impossible to fully copy.",
        "To drink a traditional gueuze or a barrel-aged kriek is to taste terroir in beer: a specific place, a specific air, a specific slow patience. It is the oldest way to make beer, and still one of the most extraordinary."
      ]
    },
    {
      id: "hop-revolution", icon: "🌿", title: "The Hop Revolution",
      dek: "How one bitter flower — and a handful of American farmers — rewrote modern beer.",
      body: [
        "Hops entered brewing as a preservative and a bittering agent, a practical replacement for the herbal gruit of the Middle Ages. For most of history they played a supporting role: enough bitterness to balance the malt, a little floral or earthy aroma, nothing more. The English IPA pushed them further to survive the voyage to India, but hops remained the balance, not the point.",
        "That changed in California. When American brewers got hold of new hop varieties — Cascade above all, with its unmistakable grapefruit-and-pine punch — they made the hop the star. Sierra Nevada Pale Ale in 1980 was a revelation: a beer that smelled and tasted aggressively, joyfully of hops. The craft movement had found its signature.",
        "From there it became an arms race. The American IPA grew hoppier; the Double IPA doubled the dose; the Triple IPA pushed strength and bitterness past all reason. Then, around 2011, Vermont brewers flipped the script entirely — soft, hazy, low-bitterness IPAs bursting with tropical hop flavour that drank like juice. 'Hoppy' no longer meant 'bitter.'",
        "Today hop breeding is a global science, chasing ever more exotic flavours — mango, passionfruit, coconut, white wine. The bitter little flower that once merely preserved beer now defines the best-selling style in craft brewing. No ingredient has reshaped modern beer more."
      ]
    }
  ];
})();

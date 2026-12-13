(function () {
  "use strict";
  const {timeline, regions} = OL.data;
  const byId = id => document.getElementById(id);
  const da = document.documentElement.lang === "da";
  const tr = (danish, english) => da ? danish : english;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  function reveal(el) {
    if (motion.matches) return;
    el.getAnimations().forEach(animation => animation.cancel());
    el.animate([{opacity: .45, transform: "translateY(5px)"}, {opacity: 1, transform: "none"}],
      {duration: 300, easing: "ease-out"});
  }

  // Events are evenly spaced, so the oldest discoveries and modern brewing
  // milestones are equally easy to reach with the thumb or arrow keys.
  const slider = byId("eraSlider");
  slider.max = timeline.length - 1;
  slider.style.setProperty("--interval", 100 / (timeline.length - 1) + "%");
  const periods = [
    [-11000, tr("Oldtid", "Antiquity")], [500, tr("Middelalder", "Middle Ages")],
    [1516, tr("Tidlig industri", "Early industry")], [1810, tr("1800-tallet", "19th century")],
    [1919, tr("Moderne øl", "Modern beer")]
  ];
  const chapters = periods.map(([year, name]) => {
    const button = document.createElement("button");
    button.textContent = name;
    button.onclick = () => showEvent(timeline.findIndex(e => e.year >= year));
    byId("eraPeriods").append(button);
    return button;
  });
  function showEvent(index) {
    const event = timeline[index];
    const date = event.year < 0 ?
      Math.abs(event.year).toLocaleString(da ? "da-DK" : "en-US") + OLText(" BCE") : String(event.year);
    slider.value = index;
    slider.setAttribute("aria-valuetext", date + " · " + event.label);
    slider.style.setProperty("--passed", 100 * index / (timeline.length - 1) + "%");
    byId("eraYear").textContent = date;
    byId("eraTitle").textContent = event.label;
    byId("eraBody").textContent = event.text;
    byId("eraBack").disabled = index === 0;
    byId("eraNext").disabled = index === timeline.length - 1;
    chapters.forEach((button, i) => button.setAttribute("aria-pressed",
      event.year >= periods[i][0] && (!periods[i+1] || event.year < periods[i+1][0])));
    reveal(byId("eraTitle").parentNode);
  }
  slider.oninput = () => showEvent(slider.valueAsNumber);
  byId("eraBack").onclick = () => showEvent(slider.valueAsNumber - 1);
  byId("eraNext").onclick = () => showEvent(slider.valueAsNumber + 1);
  showEvent(0);

  // Tasting examples, not claims about the proprietary recipes of named breweries.
  const hops = {
    hallertau: ["Hallertauer Mittelfrüh", tr("Blomster, urter og et fint strejf af krydderi. I en lys lager kan du stadig smage den lyse malt bag humlen.", "Floral and herbal, with a delicate spicy edge. In a pale lager the light malt still comes through.")],
    saaz: ["Saaz", tr("Bløde urter og en pebret duft. Læg mærke til, hvordan krydderiet hænger ved efter den første sødme.", "Soft herbs and a peppery aroma. Notice how the spice lingers after the initial sweetness.")],
    tettnang: ["Tettnanger", tr("En let duft af blomster og krydderier giver modspil til ristet malt uden at overdøve den.", "A light floral, spicy aroma complements toasted malt without overpowering it.")],
    goldings: ["East Kent Goldings", tr("Blomster og honning i duften, efterfulgt af et jordet krydderi. En klassisk ledsager til britisk malt.", "Flowers and honey on the nose, followed by earthy spice. A classic partner for British malt.")],
    fuggle: ["Fuggle", tr("Jord, græs og et strejf af mynte. I mørke øl ligger de grønne toner bag den ristede smag.", "Earth, grass and a hint of mint. In darker beers those green notes sit behind the roast.")],
    cascade: ["Cascade", tr("Grapefrugtskal, blomster og fyrretræ. Duften er let at genkende i amerikansk pale ale.", "Grapefruit peel, flowers and pine. The aroma is particularly easy to pick out in American pale ale.")],
    citra: ["Citra", tr("Citrus og tropisk frugt i næsen. Duften kan minde om mango, også når øllet er brygget uden frugt.", "Citrus and tropical fruit aromas can suggest mango even in a beer brewed without fruit.")],
    aged: [tr("Lagret humle", "Aged hops"), tr("I lambic har humlen mistet meget af sin friske duft og bitterhed. Det giver plads til syre og fadpræg.", "In lambic the hops have lost much of their fresh aroma and bitterness, leaving space for acidity and oak.")],
    juniper: [tr("Enebærgrene", "Juniper branches"), tr("Enebær er ikke en humlesort. I nordiske gårdøl kan grenene give en harpiksagtig duft, selv når bryggeren bruger meget lidt humle.", "Juniper is not a hop. In Nordic farmhouse beers its branches can lend a resinous aroma even when very few hops are used.")],
    light: [tr("Diskret humle", "Restrained hops"), tr("Når frugten skal træde frem, kan bryggeren holde bitterheden lav. Smag efter forskellen på frugtens syre og humlens bitre eftersmag.", "When fruit takes the lead, bitterness can be kept low. Compare the acidity of the fruit with the bitter finish of hops.")]
  };
  const malts = {
    pils: ["#e6b964", tr("Pilsnermalt", "Pilsner malt"), tr("Den lyse malt dufter af korn og frisk brød. Den giver en strågul bund, hvor humlens aroma står tydeligt.", "This pale malt smells of grain and fresh bread. Its straw-coloured base lets hop aromas shine.")],
    pale: ["#dc9d47", tr("Pale ale-malt", "Pale ale malt"), tr("En gylden basismalt med let smag af kiks. Sammenlign brødtonerne med den friskere duft af humle.", "A golden base malt with a light biscuit flavour. Compare the bready notes with the fresher aroma of hops.")],
    vienna: ["#c27032", tr("Wienermalt", "Vienna malt"), tr("Den lidt mørkere tørring giver gylden kobberfarve og en blød smag af ristet brød.", "A slightly darker kilning brings a golden copper colour and the gentle flavour of toasted bread.")],
    munich: ["#ab5722", tr("Münchnermalt", "Munich malt"), tr("Fyldig malt med duft af brødskorpe. Selv en mindre andel kan give en lysere øl en dybere smag.", "Rich malt with a bread-crust aroma. Even a modest proportion can add depth to a pale beer.")],
    roasted: ["#61331e", tr("Ristet byg", "Roasted barley"), tr("Her er kornet ofte umaltet. Den kraftige ristning giver en næsten sort farve og en tør smag af kaffe.", "The grain here is often unmalted. A deep roast gives near-black colour and a dry coffee flavour.")],
    chocolate: ["#743b22", tr("Chokolademalt", "Chocolate malt"), tr("Mørkristet malt giver toner af kakao og nødder. Navnet kommer fra farven og smagen.", "Dark-roasted malt lends cocoa and nutty notes. The name comes from its colour and flavour.")],
    smoke: ["#b96c2d", tr("Røgmalt", "Smoked malt"), tr("Røgen sætter sig i kornet under tørringen. Bøgetræ kan give malt med duft af bål og røget skinke.", "Smoke settles into the grain during drying. Beechwood can bring aromas of a campfire and smoked ham.")],
    wheat: ["#efca84", tr("Hvede og bygmalt", "Wheat and barley malt"), tr("Hvede giver fylde og støtter skummet. I traditionel lambic supplerer umaltet hvede den lyse bygmalt.", "Wheat adds body and helps retain foam. In traditional lambic, unmalted wheat complements pale barley malt.")],
    rye: ["#bd8339", tr("Rugmalt", "Rye malt"), tr("Rug kan give krydrede brødtoner og en tæt, næsten fløjlsagtig mundfornemmelse.", "Rye can bring spicy bread notes and a dense, almost velvety texture.")]
  };
  // Each entry pairs an illustration, a representative style and two ingredient views.
  const cultures = {
    germany: ["cold", "munich-helles", "hallertau", "pils",
      tr("Kold lagring", "Cold maturation"),
      tr("I den kølige kælder falder partikler langsomt til bunds. I glasset får malt og humle en ren, tydelig smag.", "In a cool cellar suspended particles slowly settle. Malt and hops come through clearly in the glass.")],
    denmark: ["lens", "carlsberg-lager", "saaz", "pils",
      tr("Den danske pilsner", "Danish pilsner"),
      tr("I 1883 rendyrkede Emil Christian Hansen en gærkultur på Carlsberg. Det gjorde det lettere at ramme samme smag fra bryg til bryg.", "In 1883 Emil Christian Hansen isolated a pure yeast culture at Carlsberg, making consistent flavour easier to achieve across batches.")],
    netherlands: ["bottle", "quadrupel", "hallertau", "munich",
      tr("Eftergæring på flaske", "Bottle conditioning"),
      tr("Når øllet eftergærer i den lukkede flaske, bliver kulsyren i øllet. Små bobler løfter duften af mørk frugt.", "During secondary fermentation in the sealed bottle, carbon dioxide stays in the beer. Fine bubbles lift aromas of dark fruit.")],
    bamberg: ["kiln", "rauchbier", "tettnang", "smoke",
      tr("Malt over bøgerøg", "Malt over beech smoke"),
      tr("Se røgen bevæge sig gennem maltlaget. Øllets røgede karakter begynder allerede i det tørrede korn.", "Watch the smoke move through the bed of malt. The beer’s smoky character starts in the dried grain.")],
    czechia: ["mash", "czech-pilsner", "saaz", "pils",
      tr("Dekoktionsmæskning", "Decoction mashing"),
      tr("En del af mæsken varmes separat og føres tilbage til resten. Metoden er tæt forbundet med tjekkisk pilsner.", "A portion of the mash is heated separately and returned to the rest. The technique is closely associated with Czech pilsner.")],
    belgium: ["bottle", "belgian-tripel", "saaz", "pils",
      tr("Bobler i en tripel", "Bubbles in a tripel"),
      tr("Den livlige kulsyre i en flaskegæret tripel giver et højt skum og får en stærk øl til at føles let.", "The lively carbonation of a bottle-conditioned tripel builds a tall head and makes a strong beer feel light.")],
    britain: ["cask", "best-bitter", "goldings", "pale",
      tr("Modning på fad", "Cask conditioning"),
      tr("Øllet modner i det fad, det senere skænkes fra. En mild kulsyre giver plads til smagen af kiks og engelsk humle.", "The beer matures in the cask it is served from. Gentle carbonation leaves room for biscuit malt and English hops.")],
    ireland: ["tap", "irish-stout", "fuggle", "roasted",
      tr("Stout med kvælstof", "Nitrogen stout"),
      tr("Når øllet skænkes, danner små bobler en lys kaskade langs glasset. Øverst samler de sig i et tæt, cremet skum.", "As the stout pours, tiny bubbles form a pale cascade along the glass. They gather into a dense, creamy head.")],
    usa: ["hops", "american-pale-ale", "cascade", "pale",
      tr("Sen humletilsætning", "Late hopping"),
      tr("Humle sent i kogningen bevarer mere af de flygtige olier. I glasset træder citrus og fyrretræ frem.", "Hops added late in the boil retain more volatile oils. Citrus and pine come forward in the glass.")],
    austria: ["kiln", "vienna-lager", "tettnang", "vienna",
      tr("Den ravfarvede malt", "The amber malt"),
      tr("Kontrol over varmen i køllen gjorde det muligt at udvikle wienermaltens karakteristiske farve og ristede smag.", "Controlling the heat in the kiln helped develop Vienna malt’s distinctive colour and toasted character.")],
    france: ["cask", "biere-de-garde", "goldings", "munich",
      tr("Øl til lagring", "Beer for keeping"),
      tr("Bière de garde betyder øl til lagring. På de nordfranske gårde skulle øllet kunne holde sig til de varmere måneder.", "Bière de garde means beer for keeping. On northern French farms it had to last into the warmer months.")],
    poland: ["cold", "baltic-porter", "saaz", "chocolate",
      tr("Porter ved Østersøen", "Baltic porter"),
      tr("Den fyldige porter fik et lokalt udtryk med kølig lagring. Smag efter mørk frugt bag den ristede malt.", "Cool maturation gave rich porter a local character. Look for dark fruit behind the roasted malt.")],
    norway: ["juniper", "juniper-farmhouse", "juniper", "pale",
      tr("Kveik fra gården", "Farmhouse kveik"),
      tr("Kveik er lokale gærkulturer med forskellige smagsprofiler. I nogle gårdøl møder du både appelsinduft og harpiks fra enebær.", "Kveik refers to local yeasts with distinct flavour profiles. Some farmhouse ales combine orange aromas with resinous juniper.")],
    finland: ["filter", "sahti", "juniper", "rye",
      tr("Gennem enebærgrene", "Through juniper branches"),
      tr("I et traditionelt trækar, en kuurna, fungerer grenene som si. Den søde urt løber fra kornet og tager duft af skoven med sig.", "In a traditional wooden trough called a kuurna, branches act as a strainer. The sweet wort drains from the grain with a woodland aroma.")],
    mikkeller: ["coffee", "coffee-stout", "fuggle", "chocolate",
      tr("Kaffe møder stout", "Coffee meets stout"),
      tr("Kaffe og mørk malt har ristede aromaer til fælles. Smag efter, hvor kaffens syrlighed bryder igennem den søde malt.", "Coffee and dark malt share roasted aromas. Look for the point where coffee acidity cuts through the sweet malt.")],
    funkyfluid: ["fruit", "american-fruit-sour", "citra", "wheat",
      tr("Frugt i syrligt øl", "Fruit in sour beer"),
      tr("En syrlig grundøl kan få saftighed og fylde fra frugtpuré. Prøv at skelne mellem duften af moden frugt og syrligheden på tungen.", "Fruit purée can give a tart base beer juicy body. Try separating ripe fruit on the nose from acidity on the tongue.")],
    vaultcity: ["fruit", "pastry-sour", "light", "wheat",
      tr("Dessert i glasset", "Dessert in a glass"),
      tr("Syrlige bær, sødme og en blød mundfornemmelse kan tilsammen minde om en frugttærte.", "Tart berries, sweetness and a soft texture can combine to evoke a fruit tart.")],
    cantillon: ["coolship", "lambic", "aged", "wheat",
      tr("Det åbne kølekar", "The open coolship"),
      tr("I det lave kar møder urten luften i bryggeriet. Senere udvikler lambic sin dybe syrlighed under lang modning på træfade.", "In the shallow vessel the wort meets the air of the brewery. Lambic develops its deep acidity over a long maturation in wood.")]
  };

  const select = byId("cultureSelect");
  const art = byId("cultureArt");
  const tabs = document.querySelectorAll("[data-topic]");
  const toggle = byId("cultureMotion");
  let topic = "technique";
  let paused = motion.matches;
  regions.forEach((r, i) => select.add(new Option(r.title.split(" — ")[0], i)));
  function showCulture(index) {
    index = (index + regions.length) % regions.length;
    select.selectedIndex = index;
    const region = regions[index];
    const [mode, id, hop, malt, title, text] = cultures[region.id];
    const style = OL.byId[id];
    const [shade, grain, grainNotes] = malts[malt];
    const [plant, plantNotes] = hops[hop];
    const technique = topic === "technique";
    const hopMode = hop === "aged" ? "aged" : hop === "juniper" ? "sprig" : "hop";
    const illustration = technique ? mode : topic === "malt" ? "malt" : hopMode;
    tabs.forEach(b => b.setAttribute("aria-pressed", b.dataset.topic === topic));
    byId("culturePlace").textContent = String(index+1).padStart(2, "0") + " / " + regions.length + "  ·  " + select.options[index].text;
    byId("cultureSubject").textContent = technique ? title : topic === "malt" ? grain : plant;
    byId("cultureIntro").textContent = technique ? region.blurb :
      tr("Et eksempel fra øltypen ", "An example from the style ") + style.name + ".";
    byId("cultureNotes").textContent = technique ? text : topic === "malt" ? grainNotes : plantNotes;
    const beer = byId("cultureBeer");
    beer.textContent = OLText("Explore") + " " + style.name + " →";
    beer.onclick = () => OL.selectStyle(id, "culture");
    art.innerHTML = OLBrewingArt(illustration, shade, style);
    if (!paused) reveal(art);
    reveal(byId("cultureCopy"));
  }
  function updateMotion() {
    art.classList.toggle("paused", paused);
    toggle.textContent = paused ? "▶" : "Ⅱ";
    toggle.setAttribute("aria-label", OLText(paused ? "Play" : "Pause"));
  }
  toggle.onclick = () => { paused = !paused; updateMotion(); };
  motion.addEventListener("change", () => { paused = motion.matches; updateMotion(); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => art.classList.toggle("offscreen", !entry.isIntersecting)).observe(art);
  }
  select.onchange = () => showCulture(select.selectedIndex);
  byId("cultureBack").onclick = () => showCulture(select.selectedIndex - 1);
  byId("cultureNext").onclick = () => showCulture(select.selectedIndex + 1);
  tabs.forEach(button => button.onclick = () => {
    topic = button.dataset.topic;
    showCulture(select.selectedIndex);
  });
  updateMotion();
  showCulture(0);
})();

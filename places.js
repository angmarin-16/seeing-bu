// The places in the guide. The order here doesn't matter: at the bottom they're sorted by distance from
// Marsh Plaza and put into zones, which sets each place's lesson number and colour.
// Shared by the map (index.html) and every scrapbook page (places/*.html).
//
// To fill in a scrapbook page, put the files in media/<id>/ and list them here:
//   photos: [{ src: "media/bu-beach/sunset.jpg", caption: "October, 6pm", alt: "…" }, …]   the first is the big opening photo, the rest go in the collage
//   video:  { src: "media/bu-beach/walk.mp4", poster: "media/bu-beach/walk.jpg", caption: "Walking down to the water", loop: true }   loop: plays silently on repeat (for short clips)
//   audio:  { src: "media/olmsted-park/listen.mp3", kind: "voice", title: "Angelica reads from Dillard's \"Seeing\"" }
//           kind is "voice" (a reading), "sound" (recorded at the place) or "music"; null shows "coming soon"
//           credit: "…" who made it and its licence, shown under the player (needed for CC BY recordings)
//           add transcript: "…" for anything with words in it (a reading needs one for deaf and hard-of-hearing visitors)
//   lesson: the way of seeing this place teaches (the places run in order, nearest first, as lessons 1 to 11)
//   practice: one or two sentences on how to practise it there
//   look:   the one small thing to look for, finishing the sentence "Look for …"
//   t:      how to get there (T stop or walk); heads: an honest practical note (noise, crowds, daylight)
//   voices: student testimonies, [{ text: "…", who: "Name, CAS '27" }]; who can be left empty
window.PLACES = [
  { id: "public-garden", name: "Public Garden", kind: "park", where: "Back Bay / Beacon Hill", at: [42.3541, -71.0702],
    note: "The country's first public botanical garden (1837), with the lagoon and its Swan Boats.",
    look: "the ducks under the willows, minding their own business while the Swan Boats get all the attention.",
    lesson: "Look past the famous part",
    practice: "Everyone’s here for the Swan Boats. Find the thing nobody is taking a picture of. Bonus points if it’s a duck doing something weird.",
    t: "Arlington (Green Line)",
    heads: "Tourist central on weekends. Go early in the morning and it’s basically yours.",
    photos: [
      { src: "media/public-garden/willows-at-dusk.jpg", caption: "Willows over the lagoon", alt: "Weeping willows lit by low sun at the edge of the lagoon, people sitting on the grass beneath them" },
      { src: "media/public-garden/rainy-lagoon.jpg", caption: "A rainy afternoon", alt: "A wet, winding path past a shallow pool toward the lagoon, a person with an umbrella walking by the benches" },
      { src: "media/public-garden/squirrel.jpg", caption: "Making a friend", alt: "A friend bending down toward a squirrel on the lawn, brick buildings behind the bare trees" },
      { src: "media/public-garden/geese.jpg", caption: "Geese on the lawn", alt: "Dozens of Canada geese and ducks grazing on a sunny lawn under tall trees" },
    ],
    video: null, audio: { src: "media/public-garden/listen.mp3", kind: "sound", title: "Mallards being mallards (recorded in a Minneapolis park, but ducks are ducks)", credit: "Jonathon Jongsma, xeno-canto XC112828, CC BY-SA 3.0, via Wikimedia Commons" }, voices: [] },
  { id: "esplanade", name: "Esplanade", kind: "water", where: "Back Bay riverbank", at: [42.3549, -71.0830],
    note: "Three miles of riverbank park on the Boston side of the Charles, with docks, lagoons and the Hatch Shell.",
    look: "the willows along the lagoons, and how low their branches hang over the water.",
    lesson: "Look at the edges",
    practice: "Follow the line where the water meets the land. That’s where everything interesting hangs out, like the kitchen at a party.",
    t: "Walk east along the river from the BU Beach",
    heads: "Brutal wind in winter, packed on summer weekends and Hatch Shell nights. Pick your battle.",
    photos: [
      { src: "media/esplanade/sunset.jpg", caption: "Sunset up the river", alt: "Orange and pink sunset over the Charles River, with the BU skyline in silhouette" },
      { src: "media/esplanade/footbridge.jpg", caption: "Walking out by the Mass Ave bridge", alt: "Friends walking along a railed riverside path beside the Mass Ave bridge, MIT's dome across the water" },
      { src: "media/esplanade/willows.jpg", caption: "Under the willows", alt: "Sunlit weeping willows with a green lamppost underneath" },
    ],
    video: null,
    audio: { src: "media/esplanade/listen.mp3", kind: "sound", title: "Water against rocks at the shoreline", credit: "Dsw4, “Water on Rocks,” CC BY 3.0, via Wikimedia Commons" },
    voices: [{ text: "The Esplanade is BU's closest companion. Flowing parallel to Bay State Road and with an entrance attached to BU Beach, the Esplanade gives students a reprieve from the hustle of their week while still taking in the city's skyline. Home to runners, sailors, and sunbathers alike, the Esplanade is the perfect green outing for the busy student.", who: "" }] },
  { id: "bu-beach", name: "BU Beach", kind: "water", where: "Charles River Campus", at: [42.3508, -71.1048],
    note: "The sloping lawn behind Marsh Plaza that looks out over Storrow Drive to the Charles.",
    look: "the moment the lights come on across the river in Cambridge, just after the sun goes down.",
    lesson: "Watch the light",
    practice: "Come at dusk. Pick one window across the river and wait for it to turn on. Harder than it sounds, weirdly satisfying.",
    t: "Right behind Marsh Plaza",
    heads: "Storrow Drive is right below you, so it’s never quiet. On the first warm day of spring, neither is anyone else.",
    photos: [
      { src: "media/bu-beach/autumn-dusk.jpg", caption: "Autumn, just after sunset", alt: "A student sitting alone on the grassy slope among fallen leaves at dusk, with a pink and gold sky behind the trees" },
      { src: "media/bu-beach/chairs-by-the-river.jpg", caption: "Adirondack chairs, river view", alt: "Five friends in green and brown Adirondack chairs on the lawn, with the Charles and a boathouse behind them" },
      { src: "media/bu-beach/lawn-by-marsh-chapel.jpg", caption: "Sun on the lawn by Marsh Chapel", alt: "Three friends lying and sitting on a bright green lawn beside Marsh Chapel, with sun flare" },
      { src: "media/bu-beach/spring-crowd.jpg", caption: "The whole school came out", alt: "Two friends laughing in an Adirondack chair in front of a big crowd of students spread across the lawn" },
    ],
    video: { src: "media/bu-beach/clip.mp4", poster: "media/bu-beach/clip-poster.jpg", caption: "Snow through the arches", loop: true },
    audio: { src: "media/bu-beach/listen.mp3", kind: "music", title: "Debussy, “Clair de lune,” for the moment the lights come on", credit: "Claude Debussy, performed by Laurens Goedhart (2011), public domain, via Wikimedia Commons" },
    voices: [] },
  { id: "com-lawn", name: "Com Lawn", kind: "park", where: "Charles River Campus · Comm Ave", at: [42.3496, -71.1005],
    note: "A campus lawn off Commonwealth Avenue, with red picnic tables, flower beds and a fountain.",
    look: "the water in the stone fountain, and how it slides over each granite step.",
    lesson: "See what you walk past",
    practice: "You’ll walk past here about four hundred times this year. Stop once. Look at it like a very easily impressed tourist.",
    t: "On Comm Ave, a few minutes from Marsh Plaza",
    heads: "The Green Line and Comm Ave traffic are right there. Nature, but make it urban.",
    photos: [
      { src: "media/com-lawn/red-tables.jpg", caption: "Red tables, fall leaves", alt: "Red picnic tables on a leaf-strewn lawn in front of a mirrored glass building and a fountain" },
      { src: "media/com-lawn/fountain-in-fall.jpg", caption: "Reading by the fountain", alt: "A student in an Adirondack chair by the stone fountain, under maples turning orange, gold and red, with Comm Ave beyond" },
    ],
    video: null, audio: { src: "media/com-lawn/listen.mp3", kind: "sound", title: "A stone fountain doing its thing", credit: "aldor, “La Fontaine de la Trinité,” public domain (PDSounds), via Wikimedia Commons" }, voices: [] },
  { id: "amory-park", name: "Amory Park", kind: "square", where: "Brookline", at: [42.3462, -71.1170],
    note: "Brookline green off Amory Street, next to the Hall's Pond Sanctuary.",
    look: "the big willow over the picnic tables, then the boardwalk into Hall's Pond next door.",
    lesson: "Slow down",
    practice: "Walk the boardwalk at half your normal speed. People will pass you. Let them.",
    t: "St. Mary's Street (Green Line C)",
    heads: "Hall’s Pond Sanctuary is tiny and quiet. The boardwalk is the main event.",
    photos: [
      { src: "media/amory-park/painting-under-the-willow.jpg", caption: "Painting under the willow", alt: "Friends drawing with markers at a picnic table under a willow, fallen leaves on the grass and the Hall's Pond sign behind them" },
      { src: "media/amory-park/halls-pond.jpg", caption: "Hall's Pond, next door", alt: "A wooden railing looking out over Hall's Pond, framed by willows, reeds and red autumn leaves" },
      { src: "media/amory-park/boardwalk.jpg", caption: "The boardwalk through the sanctuary", alt: "A curving wooden boardwalk running through sunlit woods" },
      { src: "media/amory-park/boardwalk-to-the-pond.jpg", caption: "Down to the water", alt: "A shaded boardwalk leading to a railed lookout on the pond, with willows hanging overhead" },
      { src: "media/amory-park/snow-day.jpg", caption: "Snow day", alt: "A group of friends in winter coats standing knee-deep in snow on the field, sledders on the hill behind them" },
      { src: "media/amory-park/summer-dusk.jpg", caption: "Summer, at dusk", alt: "The open lawn at dusk under a pale blue sky, two people walking toward a dark line of trees and willows" },
    ],
    video: null, audio: { src: "media/amory-park/listen.mp3", kind: "music", title: "Satie, Gymnopédie No. 3. The tempo marking literally says slow", credit: "Erik Satie, performed by Teknopazzo, CC0, via Wikimedia Commons" }, voices: [] },
  { id: "knyvet-square", name: "Knyvet Square", kind: "square", where: "Brookline", at: [42.3418, -71.1122],
    note: "A small neighborhood square in Brookline.",
    look: "the wild turkeys. They’re around more often than you’d think, strutting down the sidewalk like they pay rent here.",
    lesson: "Expect surprises",
    practice: "Walk the block slowly and check the edges: hedges, curbs, under parked cars. The turkeys are out there. They are always out there.",
    t: "Longwood (Green Line D)",
    heads: "It’s a small residential square, not a destination. Pause, don’t picnic. And don’t chase the turkeys. They will win.",
    photos: [
      { src: "media/knyvet-square/spring-lawn.jpg", caption: "Lying in the grass, spring", alt: "Two friends lying on a blanket in the middle of a bright green lawn under tall trees, brick apartment buildings behind" },
      { src: "media/knyvet-square/lamplight.jpg", caption: "After dark", alt: "The square at night, a leaf-covered path lit gold by old lampposts under the trees" },
      { src: "media/knyvet-square/turkeys.jpg", caption: "The neighborhood turkeys", alt: "A flock of wild turkeys crossing the sidewalk at an intersection, under red and gold fall trees and a brick building" },
    ],
    video: null, audio: { src: "media/knyvet-square/listen.mp3", kind: "sound", title: "A wild turkey, mildly offended by a human", credit: "Jonathon Jongsma, xeno-canto XC134744, CC BY-SA 3.0, via Wikimedia Commons" }, voices: [] },
  { id: "winthrop-square", name: "Winthrop Square", kind: "square", where: "Brookline", at: [42.3378, -71.1230],
    note: "A small neighborhood square in Brookline.",
    look: "the big oak in the middle of the lawn. Stand under it and look straight up.",
    lesson: "Change your angle",
    practice: "Look straight up. Or lie on your back in the grass, if you’re feeling brave. Same tree, whole new place.",
    t: "St. Paul Street (Green Line C)",
    heads: "There’s a playground on one side, so after school it’s loud in the cheerful way.",
    photos: [
      { src: "media/winthrop-square/autumn-oak.jpg", caption: "The big oak in October", alt: "A huge old tree in full orange and gold fall color over a sunny lawn, with a playground and a green arched trellis behind" },
      { src: "media/winthrop-square/rose-arbor.jpg", caption: "Under the rose arbor", alt: "A family walking down a dirt path through a green metal arbor covered in pink and red climbing roses" },
      { src: "media/winthrop-square/cherry-blossoms.jpg", caption: "Cherry blossoms, April", alt: "Branches of a cherry tree thick with pink blossoms against a pale sky" },
      { src: "media/winthrop-square/dusk-corner.jpg", caption: "The corner at dusk", alt: "The square's red and orange trees behind an iron fence at dusk, a stop sign and power lines in the foreground" },
    ],
    video: null, audio: { src: "media/winthrop-square/listen.m4a", kind: "sound", title: "A cardinal singing from a lilac in a quiet neighborhood", credit: "Jonathon Jongsma, xeno-canto XC125284 (excerpt), CC BY-SA 3.0, via Wikimedia Commons" }, voices: [] },
  { id: "olmsted-park", name: "Olmsted Park", kind: "park", where: "Brookline / Jamaica Plain", at: [42.3285, -71.1138],
    note: "Leverett Pond, Ward's Pond and wooded paths along the Muddy River.",
    look: "the surface of Leverett Pond, and whatever breaks it. Fish? Turtle? Mystery?",
    lesson: "Watch one thing",
    practice: "Choose one small patch of water and watch only that. Your brain will suggest checking your phone. Your brain is wrong.",
    t: "Brookline Village (Green Line D)",
    heads: "The path hugs the Riverway in places, so it’s road noise until you’re past the pond. Push through.",
    photos: [
      { src: "media/olmsted-park/lily-pads.jpg", caption: "Lily pads at dusk", alt: "A white bike parked at the edge of a pond covered in lily pads, the wooded far bank turning gold in the evening light and reflected in the still water" },
      { src: "media/olmsted-park/spring-by-the-water.jpg", caption: "Spring, down to the water", alt: "A friend in a striped shirt walking across a sunny lawn under tall, newly leafing trees, the pond glinting through the trunks" },
      { src: "media/olmsted-park/footbridge.jpg", caption: "The little footbridge", alt: "A dirt path through thick green woods, a small red wooden footbridge crossing a shallow stream in the foreground" },
    ],
    video: null, audio: { src: "media/olmsted-park/listen.mp3", kind: "sound", title: "A pond at dusk: frogs, crickets, the occasional plop", credit: "Glaneur de sons, “Nature sounds ambience in a Dordogne pond,” CC BY 3.0, via Wikimedia Commons" }, voices: [] },
  { id: "arboretum", name: "Arnold Arboretum", kind: "park", where: "Jamaica Plain", at: [42.2995, -71.1225],
    note: "Harvard's 281-acre tree museum and the southern end of the Emerald Necklace walk from BU.",
    look: "the old oak on the hill. Sit against it for ten minutes and watch the edge of the meadow.",
    lesson: "Stay",
    practice: "The final exam. Sit for ten minutes and use everything: the light, the stillness, the edges, the one small thing. No phone. You’ve trained for this.",
    t: "Forest Hills (Orange Line)",
    heads: "It’s huge and hilly. Bring water and real shoes. Open sunrise to sunset.",
    photos: [
      { src: "media/arboretum/reading-under-the-oak.jpg", caption: "Reading under the old oak", alt: "A friend sitting against the trunk of a huge, sprawling oak on a grassy hill, reading, under a canopy of spring leaves" },
      { src: "media/arboretum/moon-over-the-meadow.jpg", caption: "Moonrise over the meadow", alt: "A tall-grass meadow ringed by trees under a blue evening sky, with pink clouds and a small full moon" },
      { src: "media/arboretum/grove-at-dusk.jpg", caption: "The grove at dusk", alt: "Big old trees spreading over a grassy slope, the sky behind them turning pink and lilac" },
      { src: "media/arboretum/balancing-act.jpg", caption: "Balancing act", alt: "A friend in a green fleece and jean shorts balancing on one foot on a low stone-and-rail fence beside tall pines and pink flowering shrubs" },
      { src: "media/arboretum/pine-seat.jpg", caption: "A seat in the pines", alt: "A smiling friend in a lilac cardigan sitting on the low, curving trunk of a pine tree, a meadow and woods behind" },
    ],
    video: { src: "media/arboretum/clip.mp4", poster: "media/arboretum/clip-poster.jpg", caption: "A deer at dusk", loop: true },
    audio: { src: "media/arboretum/listen.m4a", kind: "sound", title: "Three minutes of a dawn chorus. Stay for all of it", credit: "Robert EA Harvey, “Dawn Chorus 2020-05-06” (excerpt), CC BY-SA 4.0, via Wikimedia Commons" },
    voices: [] },
  { id: "back-bay-fens", name: "The Fens", kind: "park", where: "Fenway · Riverway", at: [42.3432, -71.0948],
    note: "Reedy marsh park along the Muddy River, with the Victory Gardens, the Kelleher Rose Garden, and bike paths following the river toward Jamaica Pond.",
    look: "the reeds along the Muddy River: how tall they get, and what moves in them if you stand still.",
    lesson: "Stand still",
    practice: "Pick a spot by the water and stay put for five minutes. Doing nothing in public is a skill. Practice it.",
    t: "Fenway (Green Line D)",
    heads: "Some paths through the reeds get pretty isolated. Go in daylight, or bring a friend.",
    photos: [
      { src: "media/back-bay-fens/green-line-tracks.jpg", caption: "Green Line tracks through the trees", alt: "Looking down from a bridge at two train tracks curving through woods in red, orange and yellow fall color" },
      { src: "media/back-bay-fens/fall-across-the-water.jpg", caption: "Fall, across the water", alt: "Orange and gold trees along the river under a clear blue sky, seen past a lamppost and parked cars" },
    ],
    video: { src: "media/back-bay-fens/clip.mp4", poster: "media/back-bay-fens/clip-poster.jpg", caption: "Driving past in the snow", loop: true },
    audio: { src: "media/back-bay-fens/listen.mp3", kind: "sound", title: "Red-winged blackbirds, who own every reed bed in Boston", credit: "Jonathon Jongsma, xeno-canto XC177729, CC BY-SA 4.0, via Wikimedia Commons" },
    voices: [] },
  { id: "mount-auburn", name: "Mount Auburn Cemetery", kind: "park", where: "Cambridge / Watertown", at: [42.3707, -71.1450],
    note: "America's first garden cemetery (1831): 175 acres of hills, ponds and specimen trees, and a favorite spot for spring birding.",
    look: "the pond where the trees reflect. Wait for the water to go still.",
    lesson: "Stop naming things",
    practice: "Don’t think “tree,” “water,” “sky.” Just colors and shapes. It feels silly for about a minute, and then it doesn’t.",
    t: "Harvard (Red Line), then the 71 or 73 bus",
    heads: "It’s a working cemetery, so keep it quiet and give funerals space. The gates close in the evening, and you want to be on the right side of them.",
    photos: [
      { src: "media/mount-auburn/by-the-pond.jpg", caption: "Standing by the pond", alt: "Two friends looking out over a still pond ringed with orange, red and yellow trees reflected in the water" },
      { src: "media/mount-auburn/iron-fence.jpg", caption: "Gold leaves and iron fences", alt: "A friend with curly hair seen from behind, walking past an ornate black iron fence under a bright yellow tree" },
      { src: "media/mount-auburn/maple-canopy.jpg", caption: "Looking up through the maples", alt: "Red, orange and gold maple leaves backlit against a pale blue sky" },
      { src: "media/mount-auburn/feet-in-the-leaves.jpg", caption: "Three pairs of boots", alt: "Looking down at three friends' boots and jeans on a carpet of red, orange and yellow maple leaves" },
    ],
    video: null, audio: { src: "media/mount-auburn/listen.mp3", kind: "music", title: "Satie, Gymnopédie No. 1, for waiting on still water", credit: "Erik Satie, performed by Teknopazzo, CC0, via Wikimedia Commons" }, voices: [] },
];

// Where the guide lives. The QR codes on the printed signs point here, so if the guide moves, change this and
// reprint the signs (signs.html).
window.SITE_URL = "https://angmarin-16.github.io/seeing-bu/"; // GitHub Pages (repo angmarin-16/seeing-bu); the Claude artifact copy is https://claude.ai/artifact/5zQEBjiPThJSdRZVxNCZWR
window.scanUrl = id => `${window.SITE_URL}#at-${id}`;

// Where visitors send their own photos: a Google Form with a file-upload question (photos land in Angelica's Drive,
// she picks the good ones, and they go into each place's collage and "What people noticed").
//   url:        the form's link (docs.google.com/forms/d/e/…/viewform)
//   placeEntry: the "entry.123456" id of the form's "Which place?" question, so the place comes pre-filled
//               (get it from the form's ⋮ menu > "Get pre-filled link"); leave "" to skip pre-filling
// Until url is set, the place pages say photo sharing is coming soon.
window.PHOTO_FORM = { url: "https://docs.google.com/forms/d/e/1FAIpQLSdN2Gaz_22_r1lovgd_aeHtye0U8-SHkvrDXsyLobltmBzTwQ/viewform", placeEntry: "entry.339723232" };
window.photoFormUrl = p => {
  const f = window.PHOTO_FORM;
  if (!f.url) return "";
  return f.placeEntry ? `${f.url}${f.url.includes("?") ? "&" : "?"}usp=pp_url&${f.placeEntry}=${encodeURIComponent(p.name)}` : f.url;
};

window.PLACE_KINDS = { water: "Along the water", park: "Park", square: "Neighborhood square" };

// Marsh Plaza, the reference point for distances.
window.MARSH_PLAZA = [42.3503, -71.1065];
window.distanceKm = (a, b) => {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b[0] - a[0]) * r, dLng = (b[1] - a[1]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

// Zones of influence, by straight-line distance from Marsh Plaza. Zone 3 takes everything past two miles.
// Each zone has its own page (zones/<slug>.html), named for the kind of student who'd go that far.
window.ZONES = {
  1: { slug: "campus-dweller", name: "Campus Dweller", range: "Within a mile", pace: "before you know where anything is",
       blurb: "You haven’t left the bubble yet. That’s fine. The bubble has trees, a river, and a surprising number of benches." },
  2: { slug: "green-line-survivor", name: "Green Line Survivor", range: "One to two miles", pace: "once you’ve figured out the T",
       blurb: "You’ve made peace with the Green Line, or at least stopped arguing with it. Ride somewhere on purpose for once." },
  3: { slug: "day-tripper", name: "Day Tripper", range: "Two miles and beyond", pace: "an actual outing. Bring a snack",
       blurb: "Far enough that it counts as an adventure. Pack a snack, bring a friend, wear shoes you can walk in." },
};
window.PLACES.forEach(p => {
  p.km = window.distanceKm(window.MARSH_PLAZA, p.at);
  p.mi = p.km * 0.621371;
  p.zone = p.mi <= 1 ? 1 : p.mi <= 2 ? 2 : 3;
});
window.PLACES.sort((a, b) => a.km - b.km);

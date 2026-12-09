// ===== Edit here: contact email and game links =====
// Put each game's real URL next to its platform. A platform left as "" shows as a plain label.
const CONTACT_EMAIL = "contact@pixelsnapstudio.com";

const GAMES = [
  {
    name: "Cricket Smash Heroes",
    icon: "img/icon-cricket.jpg",
    tag: "Sports",
    img: "img/cricket-smash-heroes.jpg",
    desc: "Step up to the crease and smash sixes! Time your shots, beat the bowlers and chase big targets in quick, action-packed matches.",
    links: { "Google Play": "https://play.google.com/store/apps/details?id=com.pixelsnapstudios.cricketsmashheroes" }
  },
  {
    name: "Puppy Ranch: Pet Breeder",
    icon: "img/icon-puppy.jpg",
    tag: "Casual",
    img: "img/puppy-ranch.jpg",
    desc: "Raise, care for and breed adorable puppies. Grow your ranch, discover new breeds and build the happiest dog farm around.",
    links: { "Playgama": "https://playgama.com/game/puppy-ranch--pet-breeder" }
  },
  {
    name: "Desert Gunship",
    icon: "img/icon-gunship.jpg",
    tag: "Action",
    img: "img/desert-gunship.jpg",
    desc: "Take the controls of an attack helicopter and strike enemy bases across the desert. Upgrade your gunship and survive every mission.",
    links: { "Playgama": "https://playgama.com/game/desert-gunship" }
  },
  {
    name: "Ace Squadron: Sky Shooter",
    icon: "img/icon-ace.jpg",
    tag: "Shooter",
    img: "img/ace-squadron.jpg",
    pos: "right center",
    desc: "Fly into battle as an ace pilot. Dodge bullets, blast enemy fighters and power up your jet in this fast arcade sky shooter.",
    links: { "Google Play": "https://play.google.com/store/apps/details?id=com.acesquadron.skyshooter", "Playgama": "https://playgama.com/game/ace-sqaudron--sky-shooter" }
  },
  {
    name: "Bubble Smash",
    icon: "img/icon-bubble.jpg",
    tag: "Puzzle",
    img: "img/bubble-smash.jpg",
    desc: "Merge, match and pop your way through colorful levels. Unlock power-ups and smash every bubble on the board.",
    links: { "Playgama": "https://playgama.com/game/bubble-smash" }
  }
];
// ===================================================

const skyCover = name => `
  <div class="sky">
    <div class="cloud" style="width:120px;height:34px;left:8%;top:18%"></div>
    <div class="cloud" style="width:80px;height:24px;left:58%;top:70%"></div>
    <div class="cloud" style="width:150px;height:40px;left:-4%;bottom:10%"></div>
    <svg viewBox="0 0 120 60" aria-hidden="true">
      <path d="M8 30 L70 22 L104 28 Q116 30 104 33 L70 38 Z" fill="#e9eef7"/>
      <path d="M48 25 L30 4 L42 4 L66 24 Z M48 35 L30 56 L42 56 L66 36 Z" fill="#9fb0c8"/>
      <path d="M10 30 L2 18 L12 18 L22 28 Z" fill="#9fb0c8"/>
      <path d="M82 25 Q92 24 98 28 L84 29 Z" fill="#3a8dde"/>
      <circle cx="4" cy="30" r="4" fill="#ffb02e"/>
    </svg>
    <div class="title">ACE SQUADRON<small>SKY SHOOTER</small></div>
  </div>`;

document.getElementById("game-grid").innerHTML = GAMES.map(g => {
  const thumb = g.img ? `<img src="${g.img}" alt="${g.name}" loading="lazy"${g.pos ? ` style="object-position:${g.pos}"` : ""}>` : skyCover(g.name);
  const plats = Object.entries(g.links).map(([p, url]) =>
    url ? `<a href="${url}" target="_blank" rel="noopener">▶ ${p}</a>` : `<span>${p}</span>`).join("");
  return `<article class="game reveal">
    <div class="thumb">${thumb}<span class="tag">${g.tag}</span></div>
    <div class="body"><div class="title-row"><img class="gicon" src="${g.icon}" alt="${g.name} icon" loading="lazy"><h3>${g.name}</h3></div><p>${g.desc}</p><div class="platforms">${plats}</div></div>
  </article>`;
}).join("");

document.getElementById("contact-email").textContent = CONTACT_EMAIL;
document.getElementById("contact-btn").href = "mailto:" + CONTACT_EMAIL;
document.getElementById("year").textContent = new Date().getFullYear();

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

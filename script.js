/* =====================================================
   PART 1: THE SCENE DATA
   A scene is just a list of steps. The engine (Part 2)
   reads the list and plays the steps one by one.
   To make a new scene, you only write a new list.
   ===================================================== */

/* Positions are % of the stage:
   x = how far from the left (center of the character)
   y = how far up from the bottom (feet)
   h = character height
   For "say": x = bubble center, y = bubble top.            */

const SCENE1 = [
  { do: "bg", img: "room.jpg" },

  // Kai relaxes on the bench
  { do: "show", id: "kai", img: "kai_relax", x: 30, y: 3, h: 62, from: "left" },
  { do: "wait", ms: 1600 },

  // The emergency alert pops up, Kai jumps
  { do: "alert" },
  { do: "swap", id: "kai", img: "kai_shock", y: 12, h: 52 },
  { do: "say", audio: "s1_kai1.mp3", text: "WAIT!! EMERGENCY! EMERGENCY!", x: 30, y: 6, style: "shout" },
  { do: "hideAlert" },

  // Mira runs in
  { do: "show", id: "mira", img: "mira_worried", x: 80, y: 3, h: 56, from: "right" },
  { do: "say", audio: "s1_mira1.mp3", text: "What happened?! Is the kingdom under attack?", x: 76, y: 10 },

  // Kai panics
  { do: "shake", id: "kai" },
  { do: "say", audio: "s1_kai2.mp3", text: "WORSE!! IT'S SHAHAD'S BIRTHDAY AND WE'RE NOT READY!", x: 30, y: 6, style: "shout", ms: 3200 },

  // Pip pops up with cake on his face
  { do: "show", id: "pip", img: "pip_cake", x: 56, y: 6, h: 30, from: "below" },
  { do: "zoom", to: 1.15, origin: "56% 70%" },
  { do: "say", audio: "s1_pip1.mp3", text: "WHAT?! WHERE'S THE CAKE?!", x: 56, y: 34, style: "shout" },
  { do: "wait", ms: 900 },
  { do: "cut" },
];

/* SCENE 2: the cake rush. The three run in from the right (that is the
   direction they face in the pictures) while a magic cake floats with them. */
const SCENE2 = [
  { do: "bg", img: "street.jpg" },

  // everyone starts off-screen (x above 100), then runs to their spot
  { do: "show", id: "kai",  img: "run_kai",  x: 118, y: 4, h: 55, hop: true },
  { do: "show", id: "cake", img: "cake_plain", x: 128, y: 34, h: 20, hop: true },
  { do: "show", id: "mira", img: "run_mira", x: 140, y: 4, h: 57, hop: true },
  { do: "show", id: "pip",  img: "run_pip",  x: 160, y: 4, h: 26, hop: true },
  { do: "move", id: "kai",  to: 24, ms: 2200 },
  { do: "move", id: "cake", to: 40, ms: 2200 },
  { do: "move", id: "mira", to: 54, ms: 2200 },
  { do: "move", id: "pip",  to: 78, ms: 2200 },
  { do: "wait", ms: 2300 },

  { do: "say", audio: "s2_mira1.mp3", text: "Careful! Don't drop the cake!", x: 54, y: 8 },
  { do: "say", audio: "s2_kai1.mp3", text: "Relax! I've got everything under control!", x: 24, y: 8 },

  // the cake almost falls, Pip makes a jump for it
  { do: "wobble", id: "cake" },
  { do: "jump", id: "pip" },
  { do: "say", audio: "s2_pip1.mp3", text: "I saved the strawberry! You're welcome!", x: 76, y: 38 },
  { do: "say", audio: "s2_mira2.mp3", text: "YOU'RE NOT HELPING!", x: 54, y: 8, style: "shout" },
  { do: "wait", ms: 600 },
  { do: "cut" },
];

/* SCENE 3: the birthday reveal, the wishes, and the cheer */
const SCENE3 = [
  { do: "bg", img: "garden.jpg" },
  { do: "wait", ms: 900 },
  { do: "glow", x: 46, y: 68 },
  { do: "show", id: "cake", img: "cake_candles", x: 46, y: 16, h: 30, from: "below" },
  { do: "particles", kind: "sparkle", n: 60, ms: 5000 },
  { do: "wait", ms: 1100 },
  { do: "show", id: "kai",  img: "greet_kai",  x: 22, y: 2,  k: 0.65, from: "left" },
  { do: "show", id: "mira", img: "greet_mira", x: 78, y: -2, k: 0.65, from: "right" },
  { do: "show", id: "pip",  img: "greet_pip",  x: 63, y: 2,  k: 0.52, from: "below" },
  { do: "say", audio: "s3_kai1.mp3", text: "HEY, SHAHAD! THIS IS FOR YOU!", x: 22, y: 6, style: "shout" },
  { do: "say", audio: "s3_mira1.mp3", text: "Happy birthday, Shahad!", ar: "عيد ميلاد سعيد يا شهد!", x: 78, y: 14 },
  { do: "say", audio: "s3_pip1.mp3", text: "Make a wish! Make a BIG one!", x: 63, y: 34, style: "shout" },
  { do: "say", audio: "s3_kai2.mp3", text: "And don't tell us what it is! That's cheating!", x: 22, y: 6 },

  // close-up on the cake
  { do: "zoom", to: 1.5, origin: "46% 70%", ms: 900 },
  { do: "particles", kind: "sparkle", n: 80, ms: 3500 },
  { do: "wait", ms: 2400 },
  { do: "zoom", to: 1, origin: "46% 70%", ms: 900 },
  { do: "wait", ms: 700 },

  // the three wishes
  { do: "say", audio: "s3_mira2.mp3", text: "I wish you happiness, success and all your dreams coming true.",
    ar: "أتمنى لكِ السعادة والنجاح وتحقيق كل أحلامكِ.", x: 78, y: 14, ms: 4200 },
  { do: "say", audio: "s3_kai3.mp3", text: "May your life be full of laughter, adventure and beautiful memories!", x: 22, y: 6, ms: 4200 },
  { do: "say", audio: "s3_pip2.mp3", text: "And unlimited cake! VERY IMPORTANT!", x: 63, y: 34, style: "shout" },

  // everyone jumps and cheers
  { do: "swap", id: "kai",  img: "cheer_kai",  k: 0.7,  y: 7 },
  { do: "swap", id: "mira", img: "cheer_mira", k: 0.7,  y: 5 },
  { do: "swap", id: "pip",  img: "cheer_pip",  k: 0.62, y: 6 },
  { do: "particles", kind: "confetti", n: 150, ms: 5000 },
  { do: "say", audio: "s3_all.mp3", text: "HAPPY BIRTHDAY, SHAHAD!", x: 50, y: 6, style: "shout", ms: 3200 },
  { do: "wait", ms: 900 },
  { do: "cut" },
];

/* SCENE 4: the funny chase. Everyone runs left, the way they face. */
const SCENE4 = [
  { do: "bg", img: "street.jpg" },
  { do: "show", id: "pip",  img: "chase_pip",  x: 118, y: 5, k: 0.33, hop: true },
  { do: "show", id: "cake", img: "cake_plain", x: 114, y: 9, h: 17,   hop: true }, // drawn after Pip = in front of his arms
  { do: "show", id: "kai",  img: "chase_kai",  x: 140, y: 3, k: 0.54, hop: true },
  { do: "show", id: "mira", img: "chase_mira", x: 168, y: 3, k: 0.65, hop: true },
  { do: "move", id: "pip",  to: 30, ms: 2200 },
  { do: "move", id: "cake", to: 26, ms: 2200 },
  { do: "move", id: "kai",  to: 54, ms: 2400 },
  { do: "move", id: "mira", to: 80, ms: 2600 },
  { do: "wait", ms: 2000 },
  { do: "say", audio: "s4_kai1.mp3", text: "HEY! THAT CAKE IS FOR SHAHAD!", x: 54, y: 4, style: "shout" },
  { do: "say", audio: "s4_pip1.mp3", text: "I'M JUST CHECKING IF IT'S DELICIOUS!", x: 24, y: 42, style: "shout" },
  { do: "say", audio: "s4_mira1.mp3", text: "SOMEONE STOP HIM!", x: 76, y: 4, style: "shout" },
  { do: "move", id: "pip",  to: -45, ms: 2400, easing: "ease-in" },
  { do: "move", id: "cake", to: -49, ms: 2400, easing: "ease-in" },
  { do: "move", id: "kai",  to: -20, ms: 2400, easing: "ease-in" },
  { do: "move", id: "mira", to: -10, ms: 2400, easing: "ease-in" },
  { do: "wait", ms: 2300 },
  { do: "cut" },
];

/* SCENE 5: the emotional ending, in golden light */
const SCENE5 = [
  { do: "bg", img: "garden.jpg" },
  { do: "tint" },
  { do: "particles", kind: "sparkle", n: 70, ms: 16000 },
  { do: "show", id: "kai",  img: "sincere_kai",  x: 24, y: 2,  k: 0.65 },
  { do: "show", id: "mira", img: "sincere_mira", x: 50, y: -2, k: 0.65 },
  { do: "show", id: "pip",  img: "sincere_pip",  x: 76, y: 2,  k: 0.62, from: "below" },
  { do: "wait", ms: 1200 },
  { do: "say", audio: "s5_kai1.mp3", text: "Seriously, Shahad... we're really happy you exist. Keep smiling, keep being amazing, and never stop dreaming.",
    x: 32, y: 5, style: "wide", ms: 7000 },
  { do: "say", audio: "s5_all.mp3", text: "Many happy returns, Shahad!", ar: "كل عام وأنتِ بخير يا شهد!", x: 50, y: 6, style: "wide", ms: 3600 },
  { do: "wait", ms: 800 },
];

/* =====================================================
   PART 2: THE ENGINE
   ===================================================== */

const IMG = "images/";
const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const world = $("world"), fx = $("fx"), ui = $("ui"), caption = $("caption");

const sizes = {};    // natural height of every loaded image
const hOf = (s) => s.h ?? (sizes[src(s)] / 768) * 100 * s.k; // k = how big the picture is drawn
let camScale = 1;    // current camera zoom
const actors = {};   // remembers each character: id -> { el, img }
let alertEl = null;  // the emergency alert, so we can remove it later

// Backgrounds are .jpg (name includes the extension), characters are .png
const src = (s) => (s.do === "bg" ? IMG + s.img : IMG + s.img + ".png");

// Load every image first, so nothing pops in late during the scene
function preload(scene) {
  return Promise.all(
    scene.filter((s) => s.img).map(
      (s) => new Promise((done) => {
        const im = new Image();
        im.onload = () => { sizes[im.getAttribute('src')] = im.naturalHeight; done(); };
        im.onerror = done;
        im.src = src(s);
      })
    )
  );
}

/* Each step type is one small function.
   The Web Animations API (element.animate) is the tool for movement:
   you give it keyframes (start, middle, end) and a duration. */
// Plays audio/<file>. Gives back "played" when it ends, or "missing" if the file isn't there.
function playVoice(s) {
  return new Promise((done) => {
    const a = new Audio("audio/" + s.audio);
    if (s.rate) { a.preservesPitch = false; a.playbackRate = s.rate; } // rate: 1.3 = higher, faster voice
    a.onended = () => done("played");
    a.onerror = () => done("missing");
    a.play().catch(() => done("missing"));
    setTimeout(() => done("missing"), 30000); // safety net
  });
}

const STEPS = {

  bg(s) {
    const img = document.createElement("img");
    img.className = "bg";
    img.src = src(s);
    world.appendChild(img);
    // very slow zoom on the background: makes the still image feel alive
    img.animate([{ transform: "scale(1)" }, { transform: "scale(1.05)" }],
      { duration: 20000, fill: "forwards", easing: "linear" });
  },

  show(s) {
    const el = document.createElement("div");
    el.className = "actor";
    el.style.cssText = `left:${s.x}%; bottom:${s.y}%; height:${hOf(s)}%`;
    el.innerHTML = `<div class="bob"><img src="${src(s)}" alt=""></div>`;
    world.appendChild(el);
    actors[s.id] = { el, img: el.querySelector("img") };

    // idle: slow breathing. hop: true = fast bouncing, for running characters
    const lift = s.hop ? "-5%" : "-1.2%";
    el.querySelector(".bob").animate(
      [{ transform: "translateY(0)" }, { transform: `translateY(${lift})` }],
      { duration: s.hop ? 260 + Math.random() * 80 : 1500 + Math.random() * 500,
        iterations: Infinity, direction: "alternate", easing: "ease-in-out" });

    // entrance: slide in from a side, or pop up from below
    const start = {
      left: "translateX(-60vw)",
      right: "translateX(60vw)",
      below: "translateY(70%) scale(.6)",
    }[s.from] || "scale(.8)";
    el.animate([{ transform: start, opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 650, easing: "cubic-bezier(.2,1.4,.4,1)", fill: "both" });
  },

  // change the picture (a new pose) with a squash-and-stretch pop
  swap(s) {
    const a = actors[s.id];
    a.img.src = src(s);
    if (s.h !== undefined || s.k) a.el.style.height = hOf(s) + "%";
    if (s.y !== undefined) a.el.style.bottom = s.y + "%";
    a.el.animate(
      [{ transform: "scale(.85,1.15)" }, { transform: "scale(1.12,.9)" }, { transform: "none" }],
      { duration: 420, easing: "ease-out" });
  },

  shake(s) {
    const u = $("stage").clientWidth / 100; // 1% of the stage width, in pixels
    actors[s.id].el.animate(
      [{ transform: "none" }, { transform: `translateX(${-u}px)` },
       { transform: `translateX(${u}px)` }, { transform: `translateX(${-u * 0.6}px)` },
       { transform: "none" }],
      { duration: 380 });
  },

  // warm pulsing light behind the cake (x, y = center of the glow, in % of the stage)
  glow(s) {
    const g = document.createElement("div");
    g.className = "glow";
    g.style.cssText = `left:${s.x}%; top:${s.y}%`;
    world.appendChild(g);
    g.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 0.8 },
               { transform: "translate(-50%,-50%) scale(1.15)", opacity: 1 }],
      { duration: 900, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
  },

  // golden color wash over the whole picture (for the emotional ending)
  tint() {
    const t = document.createElement("div");
    t.className = "tint";
    fx.appendChild(t);
    t.animate([{ opacity: 0 }, { opacity: 0.8 }], { duration: 2000, fill: "forwards" });
  },

  // falling confetti or rising golden sparkles, drawn on a canvas. Does not wait.
  particles(s) {
    const st = $("stage"), W = st.clientWidth, H = st.clientHeight, u = W / 100;
    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    cv.style.cssText = "position:absolute; inset:0; width:100%; height:100%";
    fx.appendChild(cv);
    const c = cv.getContext("2d"), confetti = s.kind === "confetti";
    const colors = confetti ? ["#ff5b8a", "#ffcf5a", "#5bd1ff", "#9b7bff", "#7bf08a"]
                            : ["#fff1b8", "#ffe08a", "#ffd166"];
    const ps = Array.from({ length: s.n || 80 }, () => ({
      x: Math.random() * W,
      y: confetti ? -Math.random() * H : H * (0.3 + Math.random() * 0.7),
      vy: confetti ? u * (0.2 + Math.random() * 0.25) : -u * (0.05 + Math.random() * 0.12),
      r: u * (0.35 + Math.random() * 0.5),
      ph: Math.random() * 6,
      col: colors[Math.floor(Math.random() * colors.length)],
    }));
    const t0 = performance.now();
    (function frame(t) {
      const e = t - t0;
      c.clearRect(0, 0, W, H);
      c.globalAlpha = Math.max(0, Math.min(1, (s.ms - e) / 700));
      for (const p of ps) {
        p.y += p.vy;
        p.x += Math.sin(e / 450 + p.ph) * u * 0.06;
        c.fillStyle = p.col;
        if (confetti) c.fillRect(p.x, p.y, p.r * 2, p.r * 1.1);
        else { c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); }
      }
      if (e < s.ms) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  },

  // slide a character to a new x. It does NOT wait, so several can move at once
  move(s) {
    const el = actors[s.id].el;
    const from = el.style.left;
    el.style.left = s.to + "%";
    el.animate([{ left: from }, { left: s.to + "%" }],
      { duration: s.ms, easing: s.easing || "ease-out", fill: "forwards" });
  },

  jump(s) {
    actors[s.id].el.animate(
      [{ transform: "none" }, { transform: "translateY(-20%)" }, { transform: "none" }],
      { duration: 450, easing: "ease-out" });
  },

  // tilt, droop and recover (rotates around the bottom of the image)
  wobble(s) {
    actors[s.id].el.animate(
      [{ transform: "rotate(0) translateY(0)" },
       { transform: "rotate(-14deg) translateY(0)" },
       { transform: "rotate(12deg) translateY(9%)" },
       { transform: "rotate(-6deg) translateY(3%)" },
       { transform: "rotate(0) translateY(0)" }],
      { duration: 900, easing: "ease-in-out" });
  },

  // fade to black, wipe the stage, and fade back in on the next scene
  async cut() {
    const black = document.createElement("div");
    black.className = "fade";
    fx.appendChild(black);
    await black.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: "forwards" }).finished;
    world.getAnimations().forEach((a) => a.cancel());
    world.innerHTML = "";
    world.style.transformOrigin = "50% 60%";
    camScale = 1;
    fx.querySelectorAll("canvas, .tint, .alert").forEach((e) => e.remove());
    for (const k in actors) delete actors[k];
    ui.innerHTML = "";
    black.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: "forwards" })
      .onfinish = () => black.remove(); // no await: the next scene starts while it fades in
  },

  alert() {
    // white flash
    const flash = document.createElement("div");
    flash.className = "flash";
    fx.appendChild(flash);
    flash.animate([{ opacity: 0.85 }, { opacity: 0 }], { duration: 450 }).onfinish = () => flash.remove();

    // the glowing "!" pops in, then pulses
    alertEl = document.createElement("div");
    alertEl.className = "alert";
    alertEl.innerHTML = "<b>!</b>";
    fx.appendChild(alertEl);
    alertEl.animate(
      [{ transform: "translateX(-50%) scale(0) rotate(-40deg)" },
       { transform: "translateX(-50%) scale(1.15) rotate(8deg)" },
       { transform: "translateX(-50%) scale(1) rotate(0)" }],
      { duration: 500, easing: "ease-out", fill: "forwards" });
    alertEl.animate([{ filter: "brightness(1)" }, { filter: "brightness(1.6)" }],
      { duration: 300, iterations: Infinity, direction: "alternate", delay: 500 });
  },

  hideAlert() {
    if (!alertEl) return;
    const el = alertEl;
    alertEl = null;
    el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" })
      .onfinish = () => el.remove();
  },

  // camera punch-in
  zoom(s) {
    world.style.transformOrigin = s.origin;
    world.animate([{ transform: `scale(${camScale})` }, { transform: `scale(${s.to})` }],
      { duration: s.ms || 550, easing: "cubic-bezier(.2,1.2,.4,1)", fill: "forwards" });
    camScale = s.to;
  },

  async say(s) {
    ui.innerHTML = ""; // one bubble at a time
    const b = document.createElement("div");
    b.className = "bubble " + (s.style || "");
    b.textContent = s.text;
    b.style.left = s.x + "%";
    b.style.top = s.y + "%";
    ui.appendChild(b);
    b.animate(
      [{ transform: "translateX(-50%) scale(.2)", opacity: 0 },
       { transform: "translateX(-50%) scale(1.08)", opacity: 1 },
       { transform: "translateX(-50%) scale(1)" }],
      { duration: 320, easing: "ease-out" });

    // optional Arabic caption (add  ar: "..."  to a say step)
    caption.hidden = !s.ar;
    caption.textContent = s.ar || "";

    // voice: if audio/<file> exists, the line lasts exactly as long as the voice
    if (s.audio && (await playVoice(s)) === "played") { await sleep(250); return; }

    // how long to keep the line on screen: set  ms  yourself, or it is guessed from the text length
    await sleep(s.ms ?? Math.max(1700, s.text.length * 70));
  },

  wait: (s) => sleep(s.ms),
};

// Play a scene: run each step and wait for it to finish
async function play(scene) {
  for (const step of scene) {
    while (matchMedia("(orientation: portrait)").matches) await sleep(300); // paused until the phone is sideways
    await STEPS[step.do](step);
  }
  ui.innerHTML = "";
  caption.hidden = true;
}

/* =====================================================
   PART 3: START AND REPLAY
   ===================================================== */

$("startBtn").onclick = async () => {
  const btn = $("startBtn");
  try { await document.documentElement.requestFullscreen(); await screen.orientation.lock("landscape"); } catch (e) {}
  btn.textContent = "Loading...";
  btn.disabled = true;
  await preload([...SCENE1, ...SCENE2, ...SCENE3, ...SCENE4, ...SCENE5]);
  $("start").classList.add("hidden");

  const music = $("music");
  music.volume = 0.5;
  music.play().catch(() => {}); // fine if audio/music.mp3 doesn't exist yet

  for (const scene of [SCENE1, SCENE2, SCENE3, SCENE4, SCENE5]) await play(scene);
  $("end").classList.remove("hidden");
  $("end").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1600 });
};

$("replayBtn").onclick = () => location.reload();

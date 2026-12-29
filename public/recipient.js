// This function is embedded verbatim into downloaded gifts and studio previews.
// Keep any runtime helpers inside it so that gifts need no network connection.
function player(d, initial = 0) {
  const root = document.querySelector("main");
  const el = (id) => document.getElementById(id);
  const body = document.body;
  const colors = themes[d.theme] || themes[0];
  const motion =
    d.motion !== false &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tempo = Math.min(2, Math.max(0.5, +d.speed || 1));
  const accent = /^#[0-9a-f]{6}$/i.test(d.color) ? d.color : colors[3];
  const font =
    [
      "Georgia,serif",
      "dm-sans,system-ui,sans-serif",
      "monospace",
      "caveat,cursive",
    ][d.font] || "Georgia,serif";
  body.style.setProperty("--accent", accent);
  body.style.setProperty("--gold", colors[3]);
  body.style.setProperty("--speed", tempo + "s");
  body.style.setProperty("--reading", font);
  body.classList.toggle("hand", d.font === 3);
  body.classList.toggle("still", !motion);
  document.title = "For " + (d.name || "you") + " · Dearly";
  const paths = {
    expand: "M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",
    shrink: "M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5",
    next: "M3 12h17m-7-7 7 7-7 7",
    prev: "M21 12H4m7-7-7 7 7 7",
    replay: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
    music:
      "M9 17V6l11-2v11M9 17c0 4-7 4-7 .6 0-2 4-3.8 7-1.6M20 15c0 4-7 4-7 .6 0-2 4-3.8 7-1.6",
    speaker: "M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 5q6 7 0 14",
    mute: "M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",
    pause: "M8 5v14m8-14v14",
    heart:
      "M12 21C7 16 2 13 2 8.3 2 2 9 1.5 12 7c3-5.5 10-5 10 1.3C22 13 17 16 12 21Z",
    star: "M12 1Q12 12 22 12Q12 12 12 23Q12 12 2 12Q12 12 12 1Z",
    letter: "M3 5h18v14H3zM3 6l9 7 9-7M3 18l6.5-7M21 18l-6.5-7",
  };
  function icon(k) {
    return `<svg class="icon ${k}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.65"><path d="${paths[k]}"/></svg>`;
  }
  const backdrop = d.bg
    ? `<img src="${esc(d.bg)}" alt="">`
    : d.theme === 0
      ? ""
      : art(d.theme);
  const glints = Array.from(
    { length: 20 },
    (_, i) =>
      `<i style="left:${(17 + 37 * i) % 98}%;top:${(7 + 27 * i) % 93}%;animation-delay:-${i * 0.63}s">${icon("star")}</i>`,
  ).join("");
  const ornament = `<div class="ornament" aria-hidden="true">${icon("heart")}</div>`;
  const canExpand = !!(
    document.fullscreenEnabled && document.documentElement.requestFullscreen
  );
  const locked =
    Number.isFinite(d.opens) &&
    d.opens > Date.now() &&
    d.opens < 8640000000000000;
  root.innerHTML = `<div aria-hidden="true" class="sky ${backdrop ? "art" : "lake"}">${backdrop}${motion ? '<div class="fireflies">' + glints + "</div>" : ""}</div>
  <header><span class="wordmark">dearly<span>.</span></span><div class="tools">
  ${!locked ? '<button id="effects" class="circle" aria-label="Sound effects"></button>' : ""}
  ${d.song && !locked ? '<button id="sound" class="circle" aria-label="Play music">' + icon("music") + "</button>" : ""}
  ${canExpand ? '<button id="expand" class="circle" aria-label="Enter fullscreen">' + icon("expand") + "</button>" : ""}
  </div></header><div id="pages"></div><div id="feedback" role="status"></div>`;
  const pages = el("pages");
  let dismiss;
  function feedback(s) {
    el("feedback").textContent = s;
    clearTimeout(dismiss);
    dismiss = setTimeout(() => (el("feedback").textContent = ""), 2800);
  }
  if (canExpand) {
    el("expand").onclick = async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {
        feedback("Full screen is unavailable in this window.");
      }
    };
    document.onfullscreenchange = () => {
      const full = !!document.fullscreenElement;
      el("expand").innerHTML = icon(full ? "shrink" : "expand");
      el("expand").setAttribute(
        "aria-label",
        full ? "Exit fullscreen" : "Enter fullscreen",
      );
    };
    document.onfullscreenchange();
  }
  if (locked) {
    pages.innerHTML = `<section class="locked"><div class="story">${ornament}<h1>For <em>${esc(d.name)}</em></h1><p>Open on ${esc(new Date(d.opens).toLocaleString(undefined, { dateStyle: "long", timeStyle: "short" }))}</p><h2 id="countdown"></h2></div></section>`;
    function tick() {
      let t = Math.ceil((d.opens - Date.now()) / 1000);
      if (t <= 0) {
        clearInterval(timer);
        player(d);
        return;
      }
      el("countdown").textContent =
        Math.floor(t / 86400) +
        "d " +
        (Math.floor(t / 3600) % 24) +
        "h " +
        (Math.floor(t / 60) % 60) +
        "m " +
        (t % 60) +
        "s";
    }
    let timer = setInterval(tick, 1000);
    tick();
    return;
  }
  let n = initial,
    interval,
    opened = false,
    playing = false,
    moving = false,
    reply = "",
    visited = false;
  const playEffect = giftSoundKit(el("effects"), d.effects !== false, icon, feedback);
  const memories = new Map();
  const audio = new Audio();
  const volume = Math.min(1, Math.max(0, Number(d.volume ?? 80) / 100));
  audio.loop = true;
  if (d.song) {
    audio.src = d.song;
    audio.volume = volume;
  }
  function soundButton() {
    playing = !audio.paused;
    const b = el("sound");
    if (b) {
      b.innerHTML = icon(playing ? "pause" : "music");
      b.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    }
  }
  function sound() {
    if (!d.song) return;
    opened = true;
    if (!audio.paused) audio.pause();
    else
      audio
        .play()
        .catch(() => feedback("This device couldn’t play the music."));
  }
  audio.onplay = audio.onpause = soundButton;
  if (el("sound")) el("sound").onclick = sound;
  const envelope = `<div class="keepsake" aria-hidden="true">
 <div class="mailbox"><div class="lining"></div><div class="paper">${ornament}</div><div class="pocket"></div><div class="flap"></div><div class="seal"></div></div>
 ${icon("star").repeat(4)}</div>`;
  const emblem =
    d.theme === 8
      ? '<div class="disk" aria-hidden="true"></div>'
      : d.theme === 2
        ? '<div class="book" aria-hidden="true"><div>❦</div></div>'
        : envelope;
  const cakeArt = `<div class="dessert" aria-hidden="true">
    ${[0, 1, 2].map(i => `<i class="candle" style="--i:${i}">
      <i class="flame"></i>
      <svg viewBox="0 0 32 90" class="smoke" fill="none">
        <path d="M5 89C41 61 -10 52 14 32S28 8 28 1" stroke="currentColor" stroke-width="2.2" />
      </svg>
    </i>`).join("")}
  </div>`;
  const keepsake = (type) => `<i aria-hidden="true" class="treasure ${type}"></i>`;
  function burst(target, count = 16) {
    if (!motion || !target.animate) return;
    const r = target.getBoundingClientRect();
    const x = r.x + r.width / 2, y = r.y + r.height / 2;
    for (let j = 0; j < count; j++) {
      const bit = document.createElement("i");
      bit.className = "ribbon";
      bit.setAttribute("aria-hidden", "true");
      bit.style.left = x + "px";
      bit.style.top = y + "px";
      bit.style.background = ["#ff9191", "#ffcf71", "#fff2cb", "#b9b9ff"][j % 4];
      if (j % 3 === 0) bit.style.borderRadius = "50%";
      pages.append(bit);
      const angle = j / count * Math.PI * 2;
      const speed = (45 + Math.random() * 85) * (count > 10 ? 1 : .6);
      const dx = speed * Math.cos(angle), dy = speed * Math.sin(angle) - 50;
      const frames = Array.from({ length: 10 }, (_, k) => {
        const t = k / 9;
        return {
          transform: `translate(${dx*t*(2-t)}px,${dy*t*(2-t) + 150*t*t}px) rotate(${t * (270 + j*26)}deg) scale(${1-t*.6})`,
          opacity: Math.min(1, (1-t)*3),
        };
      });
      bit.animate(frames, 510 + Math.random() * 360).onfinish = () => bit.remove();
    }
  }
  function view() {
    clearInterval(interval);
    audio.volume = volume;
    let restoring = false;
    const fx = (name, index) => {
      if (!restoring && !moving && story.isConnected) playEffect(name, index);
    };
    const p = d.pages[n],
      kind = p.kind,
      first = n === 0,
      last = n === d.pages.length - 1;
    const cover = first && kind === "cover";
    const state = memories.get(n) || {};
    memories.set(n, state);
    const title = p.title || "";
    const headline =
      cover && title.startsWith("For ")
        ? "For <em>" + esc(title.slice(4)) + "</em>"
        : esc(title);
    const sub =
      p.text ||
      (/^\d+(st|nd|rd|th) birthday$/i.test(d.occasion)
        ? "On your " + d.occasion
        : d.occasion);
    const total = d.pages.length;
    const visual =
      p.photo &&
      kind !== "slides" &&
      kind !== "album" &&
      !(kind === "compare" && p.second)
        ? `<img class="photo" alt="" src="${esc(p.photo)}">`
        : "";
    let action = [
      "Open your letter",
      "Play the movie",
      "Turn the page",
      "Bloom",
      "Develop the photo",
      "Break the seal",
      "Clear the rain",
      "Celebrate",
      "Drop the needle",
      "Say hello",
      "Read the story",
      "Watch the sunset",
    ][d.theme];
    const next =
      (!first && p.button) ||
      (last ? "Replay" : first ? d.open || action : "Continue");
    const writing = ["letter", "memory", "final"].includes(kind);
    let extra = "";
    if (kind === "memory" && p.illustration === "earbuds" && !p.photo)
      extra =
        '<svg aria-hidden="true" viewBox="0 0 320 146" class="earbuds">\n<g stroke="#8e533f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="none">\n<path d="M47 52C41 81 41 122 86 121C134 120 181 35 201 58C217 76 189 96 160 114C136 98 105 70 125 57C151 40 178 122 237 121Q280 120 270 52"/>\n<g transform="translate(53 40) rotate(20)"><rect x="-7" y="-13" width="12" height="41" rx="5" fill="#ffe2ac"/><path d="M15-20C-23-23-22 12 14 8Z" fill="#ffebca"/><ellipse cx="15" cy="-6" rx="7" ry="14" fill="#9c5944"/><path d="M14-13V2" stroke="#ffedce"/><path d="M-7 19H5"/></g>\n<g transform="translate(264 40) rotate(-20) scale(-1 1)"><rect x="-7" y="-13" width="12" height="41" rx="5" fill="#ffe2ac"/><path d="M15-20C-23-23-22 12 14 8Z" fill="#ffebca"/><ellipse cx="15" cy="-6" rx="7" ry="14" fill="#9c5944"/><path d="M14-13V2" stroke="#ffedce"/><path d="M-7 19H5"/></g>\n<path d="M160 95C130 75 154 65 160 80C166 65 190 75 160 95" fill="#bc4e4d" stroke="#ae4540"/>\n<path d="M151 39V17L174 11V33" stroke-width="3"/><ellipse cx="145" cy="39" rx="6" ry="4" fill="#8e533f"/><ellipse cx="168" cy="33" rx="6" ry="4" fill="#8e533f"/>\n<path d="M98 46Q98 63 109 63Q98 63 98 80Q98 63 87 63Q98 63 98 46M224 46Q224 63 235 63Q224 63 224 80Q224 63 213 63Q224 63 224 46" fill="#eab26e" stroke="#d49a56"/>\n</g></svg>';
    if (kind === "stars" || kind === "balloons") {
      const balloons = kind === "balloons";
      const tokens = balloons ? [1, 2, 3] : [1, 2, 3, 4, 5];
      const balloon = `<i class="helium">${icon("heart")}
        <svg class="thread" viewBox="0 0 36 125" fill="none" aria-hidden="true">
          <path d="M18 0Q-2 26 18 57T14 124M18 4Q-3 -7 6 7T18 4Q38 -7 31 6T18 4" stroke="currentColor" stroke-width="1.5"/>
        </svg></i>`;
      extra = `<div class="collect ${balloons ? "bunch" : "constellation"}">
        ${tokens.map(x => `<button aria-label="${balloons ? "Pop balloon " + x : "Star " + x}">${balloons ? balloon : icon("star")}</button>`).join("")}
      </div>${keepsake(balloons ? "parcel" : "posy")}<p id="hint" role="status">${balloons ? "Pop all three balloons" : "Collect all five stars"}</p>`;
    }
    if (kind === "quiz") extra = '<button id="reveal">Reveal the answer</button>';
    if (kind === "clock") extra = ornament + '<h2 id="clock"></h2>';
    if (kind === "cake")
      extra = '<button id="cake">' + cakeArt + "<span>Blow out the candles</span></button>";
    if (kind === "wheel") extra = '<button id="wheel">Spin for a wish ↻</button>';
    if (kind === "openwhen")
      extra = envelope + '<button id="reveal">Open the envelope</button>';
    if (kind === "final" && !p.photo) extra = keepsake("posy");
    const hide = [
      "quiz",
      "stars",
      "scratch",
      "cake",
      "wheel",
      "balloons",
      "openwhen",
      "match",
    ].includes(kind);
    const heading = `<h1 tabindex="-1" dir="auto">${headline}</h1>`;
    const noteText = cover ? sub : p.text;
    const message = `<p id="note" dir="auto" ${hide ? "hidden" : ""}>${esc(noteText)}</p>`;
    let content = cover
      ? heading + message + emblem + visual
      : (writing ? ornament : "") + heading + visual + extra + message;
    if (p.voice && kind !== "movie")
      content += `<div class="voiceStrip" ${hide ? "hidden" : ""}>
        <div><i></i><i></i><i></i><i></i><i></i></div>Voice note
        <audio controls preload="metadata" aria-label="Voice note" src="${esc(p.voice)}"></audio>
      </div>`;
    if (last && d.from)
      content += `<div class="signature" dir="auto">${esc(d.from)}</div>`;
    pages.innerHTML = `<section class="s${d.theme} ${esc(kind)} ${writing ? "writing" : ""}" aria-label="Page ${n + 1} of ${total}">
    <div class="scene"><div class="story">${content}</div></div>
    <div class="nav">${first ? "" : '<button class="circle" id="prev" aria-label="Previous page">' + icon("prev") + "</button>"}
    <button id="next">${esc(next)} ${icon(last ? "replay" : "next")}</button></div></section>
    <footer aria-label="Page ${n + 1} of ${total}">${total > 12 ? `${n + 1} / ${total}` : d.pages.map((_, i) => `<span class="${i === n ? "here" : i < n ? "past" : ""}">${i === n ? icon("star") : ""}</span>`).join("")}</footer>`;
    const scene = pages.querySelector(".scene"),
      story = pages.querySelector(".story"),
      note = el("note");
    const lines = (p.text || "")
      .split("\n")
      .map((x) => x.trim())
      .filter(Boolean);
    const place = (html) => note.insertAdjacentHTML("beforebegin", html);
    if (el("prev")) el("prev").onclick = () => go(n - 1);
    el("next").onclick = () => {
      if (last) memories.clear();
      if (first && !opened) {
        opened = true;
        if (d.song && !playing) sound();
      }
      go(last ? 0 : n + 1);
    };
    const forward = el("next");
    function pending(yes) {
      if (first || last || p.button) return;
      forward.classList.toggle("skip", yes);
      forward.innerHTML = esc(yes ? "Skip" : next) + icon("next");
    }
    if (hide || (["jar", "wrapped"].includes(kind) && lines.length))
      pending(true);
    if (cover)
      scene.querySelector(".keepsake,.disk,.book").onclick = () =>
        el("next").click();
    // Keep the heading and controls anchored while the revealed note settles.
    function captureLayout() {
      if (!motion || restoring || !story.animate) return null;
      return [story, el("next").parentElement].map(node => [node, node.getBoundingClientRect().top]);
    }
    function settle(layout) {
      if (!layout) return;
      for (const [node, top] of layout) {
        const shift = top - node.getBoundingClientRect().top;
        if (Math.abs(shift) < 2) continue;
        node.animate([{ translate: "0 " + shift + "px" }, { translate: "0 0" }],
          { duration: 480, easing: "cubic-bezier(.22,.8,.26,1)" });
      }
    }
    function reveal(layout) {
      if (!story.isConnected) return;
      pending(false);
      state.solved = true;
      state.text = note.textContent;
      note.hidden = false;
      note.classList.add("revealed");
      story.classList.add("unsealed");
      const voice = story.querySelector(".voiceStrip");
      if (voice) voice.hidden = false;
      if (visited || kind !== "final") fx("success");
      settle(layout);
      note.setAttribute("role", "status");
      if (!restoring && note.getBoundingClientRect().bottom > innerHeight)
        note.scrollIntoView({
          block: "center",
          behavior: motion ? "smooth" : "auto",
        });
      if (!motion || restoring) return;
      for (let j = 0; j < 24; j++) {
        const bit = document.createElement("b");
        bit.setAttribute("aria-hidden", "true");
        bit.className = "spark";
        bit.innerHTML = icon(j % 3 ? "star" : "heart");
        bit.style.cssText = `left:${Math.random() * 98}%;animation-delay:${Math.random() * 0.6}s;--drift:${Math.random() * 110 - 55}px`;
        pages.append(bit);
        setTimeout(() => bit.remove(), 3400);
      }
    }
    if (el("reveal"))
      el("reveal").onclick = () => {
        const trigger = el("reveal");
        trigger.disabled = true;
        fx("open");
        const openNote = () => {
          if (!trigger.isConnected) return;
          const layout = captureLayout();
          trigger.hidden = true;
          reveal(layout);
        };
        if (kind === "openwhen" && motion) {
          story.querySelector(".keepsake").classList.add("opening");
          setTimeout(openNote, 920 * tempo);
        } else openNote();
      };
    if (kind === "openwhen") {
      story.querySelector(".keepsake").onclick = () => {
        if (!state.solved) el("reveal").click();
      };
    }
    if (el("clock")) {
      function update() {
        let t = new Date(p.date).getTime() - Date.now(),
          s = Math.floor(Math.abs(t) / 1000);
        el("clock").textContent = isFinite(s)
          ? `${Math.floor(s / 86400)}d ${Math.floor(s / 3600) % 24}h ${Math.floor(s / 60) % 60}m ${s % 60}s ${t > 0 ? "to go" : "since"}`
          : "";
      }
      update();
      interval = setInterval(update, 1000);
    }
    const stars = story.querySelectorAll(".collect button");
    stars.forEach((b, i) => {
      const balloons = kind === "balloons";
      const collected = state.collected ??= [];
      function updateCount() {
        const left = stars.length - collected.length;
        const item = balloons ? "balloon" : "star";
        el("hint").textContent = left + " " + item + (left > 1 ? "s" : "") + " left";
      }
      if (collected.includes(i)) {
        b.disabled = true;
        updateCount();
      }
      b.onclick = () => {
        fx(balloons ? "pop" : "clink", i);
        burst(b.firstElementChild, balloons ? 23 : 10);
        b.disabled = true;
        collected.push(i);
        if (collected.length === stars.length) {
          const layout = captureLayout();
          el("hint").hidden = true;
          b.parentNode.hidden = true;
          reveal(layout);
        } else updateCount();
      };
    });
    if (kind === "match") {
      note.hidden = true;
      let pairs = (p.pairs || "🌙,🌷,🪐,🦋")
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean)
        .slice(0, 6);
      if (pairs.length < 2) pairs = ["♡", "❀", "☀", "☾"];
      const deck = [...pairs, ...pairs];
      for (let j = deck.length - 1; j > 0; j--) {
        let k = Math.floor(Math.random() * (j + 1));
        [deck[j], deck[k]] = [deck[k], deck[j]];
      }
      place(
        '<div class="deck"></div><p class="score" role="status">Find the matching pairs</p>',
      );
      let prev,
        lock = false,
        score = 0;
      deck.forEach((face, j) => {
        const b = document.createElement("button");
        b.textContent = "✦";
        b.setAttribute("aria-label", "Card " + (j + 1));
        story.querySelector(".deck").append(b);
        b.onclick = () => {
          if (lock || prev === b || b.disabled) return;
          fx("flip");
          b.textContent = face;
          b.classList.add("up");
          b.setAttribute("aria-label", face);
          if (!prev) {
            prev = b;
            return;
          }
          if (prev.textContent === face) {
            burst(b, 8);
            burst(prev, 8);
            if (score + 1 < pairs.length) fx("clink", score);
            prev.disabled = b.disabled = true;
            prev = null;
            score++;
            story.querySelector(".score").textContent =
              score === pairs.length
                ? "You found all " + score + " pairs!"
                : score + " of " + pairs.length + " pairs found";
            if (score === pairs.length) reveal();
          } else {
            lock = true;
            setTimeout(() => {
              for (let u of [prev, b]) {
                u.textContent = "✦";
                u.classList.remove("up");
                u.setAttribute("aria-label", "Hidden card");
              }
              prev = null;
              lock = false;
            }, 900);
          }
        };
      });
    }
    if (kind === "scratch") {
      place(
        '<div class="foil"><canvas width="540" height="220" aria-label="Scratch to reveal"></canvas></div><button id="skip">Reveal without scratching</button>',
      );
      let c = story.querySelector("canvas"),
        ctx = c.getContext("2d"),
        foil = c.parentNode;
      foil.prepend(note);
      note.hidden = false;
      note.setAttribute("aria-hidden", "true");
      let grad = ctx.createLinearGradient(0, 0, 540, 220);
      ["#d19b58", "#ffe6ac", "#eeb878", "#fff0c7"].forEach((s, i) =>
        grad.addColorStop(i / 3, s),
      );
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 540, 220);
      for (let j = 0; j < 12000; j++) {
        ctx.fillStyle = j % 2 ? "#fffae642" : "#753d281c";
        ctx.fillRect(Math.random() * 540, Math.random() * 220, 2, 2);
      }
      ctx.strokeStyle = "#985727";
      ctx.lineWidth = 1;
      ctx.strokeRect(12, 12, 516, 196);
      ctx.strokeRect(19, 19, 502, 182);
      ctx.fillStyle = "#855932";
      ctx.textAlign = "center";
      ctx.font = "26px Georgia";
      for (let y of [60, 178]) ctx.fillText("·   ✦   ·", 270, y);
      ctx.fillStyle = "#5b362a";
      ctx.font = "italic 38px Georgia";
      ctx.textAlign = "center";
      ctx.fillText("Scratch here  ♡", 270, 125);
      ctx.globalCompositeOperation = "destination-out";
      const cells = new Set();
      c.onpointerdown = (e) => {
        lastPoint = null;
        c.setPointerCapture(e.pointerId);
        rub(e);
      };
      c.onpointermove = (e) => {
        if (c.hasPointerCapture(e.pointerId)) rub(e);
      };
      let lastPoint;
      function rub(e) {
        let r = c.getBoundingClientRect(),
          x = ((e.clientX - r.left) * 540) / r.width,
          y = ((e.clientY - r.top) * 220) / r.height;
        if (x < 0 || x > 540 || y < 0 || y > 220) return;
        fx("scratch");
        const [fromX, fromY] = lastPoint || [x,y];
        ctx.lineWidth = 85;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(fromX, fromY);
        ctx.lineTo(x + .01, y);
        ctx.stroke();
        lastPoint = [x,y];
        const steps = Math.ceil(Math.hypot(x-fromX, y-fromY) / 20) || 1;
        for (let j=1; j<=steps; j++) {
          const col = Math.floor((fromX + (x-fromX)*j/steps) / 54);
          const row = Math.floor((fromY + (y-fromY)*j/steps) / 44);
          cells.add(col + row*10);
        }
        if (cells.size > 13) el("skip").click();
      }
      el("skip").onclick = () => {
        const layout = captureLayout();
        if (motion && !restoring) {
          c.style.pointerEvents = "none";
          c.style.opacity = "0";
          setTimeout(() => c.remove(), 420);
        } else c.remove();
        note.removeAttribute("aria-hidden");
        el("skip").hidden = true;
        reveal(layout);
      };
    }
    if (kind === "jar" || kind === "wrapped" || kind === "timeline") {
      note.hidden = true;
      if (kind === "timeline")
        place(
          '<div class="timeline">' +
            lines
              .map(
                (line, j) =>
                  `<div><b>${String(j + 1).padStart(2, "0")}</b>${esc(line)}</div>`,
              )
              .join("") +
            "</div>",
        );
      else {
        place(
          `<div class="stack" aria-live="polite"></div><button id="pick">${kind === "jar" ? "Pick a little note" : "Show our first highlight"}</button>`,
        );
        story.querySelector(".stack").innerHTML = keepsake(kind === "jar" ? "letters" : "parcel");
        if (!lines.length) el("pick").hidden = true;
        let index = state.lastNote ?? 0;
        el("pick").onclick = () => {
          if (!lines.length) return;
          state.lastNote = index;
          pending(false);
          const item = story.querySelector(".stack");
          const layout = captureLayout();
          fx("paper");
          if (!restoring) burst(item, 10);
          item.innerHTML =
            "<div><small>" +
            (index + 1) +
            " / " +
            lines.length +
            "</small><p>" +
            esc(lines[index]) +
            "</p></div>";
          settle(layout);
          index = (index + 1) % lines.length;
          el("pick").textContent = index ? "Another one →" : "Read again ↻";
        };
      }
    }
    if (kind === "album") {
      const photos = [p.photo, p.second, p.third].filter(Boolean);
      const board = document.createElement("div");
      board.className = "board";
      scene.prepend(board);
      board.innerHTML =
        photos
          .map(
            (pic, j) =>
              `<figure><img alt="" src="${esc(pic)}"><figcaption>${esc(lines[j] || "")}</figcaption></figure>`,
          )
          .join("") +
        `<span class="decal" style="left:${Number(p.x ?? 68)}%;top:${Number(p.y ?? 45)}%">${esc(p.sticker || "♡")}</span>`;
      if (photos.length) note.hidden = true;
      else board.remove();
    }
    if (kind === "compare" && p.photo && p.second) {
      place(
        `<div class="compare"><img alt="After" src="${esc(p.second)}"><img alt="Before" src="${esc(p.photo)}"></div><label>Before <input aria-label="Compare photos" type="range" value="50"> After</label>`,
      );
      const slider = story.querySelector("input");
      slider.oninput = () =>
        story
          .querySelector(".compare")
          .style.setProperty("--split", slider.value + "%");
    }
    if (kind === "movie" && p.movie)
      place(`<video controls playsinline src="${esc(p.movie)}"></video>`);
    if (kind === "cake") {
      const cake = el("cake");
      const label = cake.querySelector("span");
      cake.onclick = () => {
        if (cake.classList.contains("out")) {
          fx("tap");
          cake.classList.remove("out", "settled");
          label.textContent = "Blow out the candles";
          return;
        }
        fx("blow");
        cake.classList.add("out");
        cake.disabled = true;
        if (restoring) cake.classList.add("settled");
        const finish = () => {
          if (!cake.isConnected) return;
          const layout = captureLayout();
          label.textContent = "Light them again";
          cake.disabled = false;
          if (!state.solved || restoring) reveal(layout);
          else fx("success");
        };
        if (!motion || restoring) finish();
        else setTimeout(finish, 500);
      };
    }
    if (kind === "wheel") {
      place('<div class="dial" aria-hidden="true"><div class="spinner">' +
        Array.from({length:8}, (_,i) => '<i style="--sector:' + i + '">' + icon(i%2 ? "heart" : "star") + '</i>').join("") +
        '</div><b>' + icon("heart") + '</b></div>');
      let turn = 0;
      el("wheel").onclick = () => {
        let b = el("wheel");
        b.disabled = true;
        note.hidden = true;
        fx(motion ? "spin" : "flip");
        turn += 1080 + Math.random() * 360;
        story.querySelector(".spinner").style.transform =
          "rotate(" + turn + "deg)";
        setTimeout(
          () => {
            if (!b.isConnected) return;
            const layout = captureLayout();
            note.textContent =
              lines[Math.floor(Math.random() * lines.length)] || "♡";
            b.disabled = false;
            b.textContent = "Spin again";
            reveal(layout);
          },
          motion ? 1150 : 0,
        );
      };
    }
    if (kind === "distance") {
      const rad = Math.PI / 180,
        A = p.origin,
        B = p.destination;
      const valid = (a) =>
        Array.isArray(a) &&
        a.length === 3 &&
        typeof a[0] === "string" &&
        Number.isFinite(a[1]) &&
        Number.isFinite(a[2]) &&
        Math.abs(a[1]) <= 90 &&
        Math.abs(a[2]) <= 180;
      if (!valid(A) || !valid(B)) place(ornament);
      else {
        const lon = ((B[2] - A[2] + 540) % 360) - 180,
          lat = B[1] - A[1],
          h =
            Math.sin((lat * rad) / 2) ** 2 +
            Math.cos(A[1] * rad) *
              Math.cos(B[1] * rad) *
              Math.sin((lon * rad) / 2) ** 2;
        const km = Math.round(12742 * Math.asin(Math.min(1, Math.sqrt(h))));
        place(
          `<div class="map"><div class="cities">${esc(A[0])} <span>♡</span> ${esc(B[0])}</div><canvas width="1200" height="640" aria-label="Map from ${esc(A[0])} to ${esc(B[0])}"></canvas><div class="controls"><button aria-label="Zoom out">−</button><button id="units">${km.toLocaleString()} km</button><button aria-label="Zoom in">+</button></div><small>Approximate distance · Natural Earth</small></div>`,
        );
        let area = story.querySelector(".map canvas"),
          c = area.getContext("2d"),
          coast = new Path2D(world),
          scale = Math.min(
            22,
            Math.max(
              0.38,
              Math.min(
                86 / (Math.abs(lon) || 0.1),
                39 / (Math.abs(lat) || 0.1),
              ),
            ),
          ),
          offX = 0,
          offY = 0;
        let longitude = A[2] + lon / 2,
          latitude = (A[1] + B[1]) / 2;
        function paint(t = 1) {
          c.setTransform(1, 0, 0, 1, 0, 0);
          c.fillStyle = "#122740";
          c.fillRect(0, 0, 1200, 640);
          let sc = scale,
            centerX = 600 + offX,
            centerY = 320 + offY;
          c.save();
          c.translate(
            centerX - (longitude + 180) * 10 * sc,
            centerY - (90 - latitude) * 10 * sc,
          );
          c.scale(sc, sc);
          for (let k = -1; k <= 1; k++) {
            c.save();
            c.translate(3600 * k, 0);
            c.fillStyle = "#445978";
            c.strokeStyle = "#92a3bc";
            c.lineWidth = 1 / sc;
            c.fill(coast);
            c.stroke(coast);
            c.restore();
          }
          c.restore();
          c.strokeStyle = "#ffe6ca18";
          c.lineWidth = 1;
          for (let j = 0; j <= 1200; j += 64) {
            c.beginPath();
            c.moveTo(j, 0);
            c.lineTo(j, 640);
            c.moveTo(0, j);
            c.lineTo(1200, j);
            c.stroke();
          }
          let x = centerX - lon * 5 * sc,
            y = centerY + lat * 5 * sc,
            u = centerX + lon * 5 * sc,
            v = centerY - lat * 5 * sc;
          c.beginPath();
          c.moveTo(x, y);
          c.quadraticCurveTo(centerX, centerY - 200, u, v);
          c.setLineDash([11, 12]);
          c.strokeStyle = "#ffe7c7";
          c.lineWidth = 4;
          c.stroke();
          c.setLineDash([]);
          for (let [px, py] of [
            [x, y],
            [u, v],
          ]) {
            c.fillStyle = "#ffa5ad44";
            c.beginPath();
            c.arc(px, py, 30, 0, 7);
            c.fill();
            c.fillStyle = "#ffc2b1";
            c.beginPath();
            c.arc(px, py, 13, 0, 7);
            c.fill();
          }
          c.fillStyle = "#ffadb6";
          c.font = "52px Georgia";
          c.textAlign = "center";
          c.fillText(
            "♥",
            x + (u - x) * t,
            y + (v - y) * t - 400 * t * (1 - t) + 15,
          );
        }
        let controls = story.querySelectorAll(".controls button");
        controls.forEach(b => b.addEventListener("click", () => fx("tap")));
        controls[0].onclick = () => {
          scale = Math.max(0.36, scale / 1.5);
          offX = offY = 0;
          paint();
        };
        controls[2].onclick = () => {
          scale = Math.min(60, scale * 1.5);
          offX = offY = 0;
          paint();
        };
        let mi = false;
        el("units").title = "Switch between kilometres and miles";
        el("units").onclick = () => {
          mi = !mi;
          el("units").textContent = mi
            ? Math.round(km * 0.621371).toLocaleString() + " mi"
            : km.toLocaleString() + " km";
        };
        let px, py;
        area.onpointerdown = (e) => {
          area.setPointerCapture(e.pointerId);
          px = e.clientX;
          py = e.clientY;
        };
        area.onpointermove = (e) => {
          if (!area.hasPointerCapture(e.pointerId)) return;
          offX = Math.min(
            1100,
            Math.max(
              -1100,
              offX + ((e.clientX - px) * 1200) / area.clientWidth,
            ),
          );
          offY = Math.min(
            580,
            Math.max(-580, offY + ((e.clientY - py) * 640) / area.clientHeight),
          );
          px = e.clientX;
          py = e.clientY;
          paint();
        };
        area.ondblclick = () => {
          offX = offY = 0;
          paint();
        };
        let start = performance.now();
        function animate(now) {
          if (!area.isConnected) return;
          let t = motion ? Math.min(1, (now - start) / 2300) : 1;
          paint(t);
          if (t < 1) requestAnimationFrame(animate);
        }
        animate(start);
      }
    }

    if (kind === "slides") {
      const slides = p.slides || [],
        count = Math.max(slides.length, lines.length);
      note.hidden = true;
      if (count) {
        place(
          '<div class="cinema"><div class="stillFrame"></div><div class="controlBar"><button aria-label="Previous slide">‹</button><button id="roll">Play slideshow</button><button aria-label="Next slide">›</button></div><small id="position"></small></div>',
        );
        let slide = state.slide || 0,
          running = false,
          sync = false,
          base = 0;
        const duration = Math.max(2, Math.min(20, Number(p.duration) || 5)),
          cue = Math.max(0, Number(p.cue) || 0);
        const target = story.querySelector(".stillFrame"),
          buttons = story.querySelectorAll(".controlBar button");
        function drawFrame() {
          state.slide = slide;
          target.innerHTML = `<div>${slides[slide] ? `<img alt="" src="${esc(slides[slide])}">` : art((d.theme + slide) % themes.length)}<p>${esc(lines[slide] || "")}</p></div>`;
          el("position").textContent = slide + 1 + " / " + count;
        }
        function stop() {
          clearInterval(interval);
          running = false;
          el("roll").textContent = "Play slideshow";
        }
        function jump(j) {
          fx("paper");
          slide = (j + count) % count;
          drawFrame();
          if (running) {
            base = performance.now() - slide * duration * 1000;
            if (sync) audio.currentTime = cue + slide * duration;
          }
        }
        buttons[0].onclick = () => jump(slide - 1);
        buttons[2].onclick = () => jump(slide + 1);
        el("roll").onclick = async () => {
          if (running) {
            stop();
            if (sync && !audio.paused) sound();
            return;
          }
          if (slide === count - 1) jump(0);
          sync = false;
          if (d.song) {
            try {
              await audio.play();
              if (!target.isConnected) return;
              soundButton();
              if (audio.duration >= cue + count * duration) {
                audio.currentTime = cue + slide * duration;
                sync = true;
              }
            } catch {}
          }
          if (!target.isConnected) return;
          running = true;
          base = performance.now() - slide * duration * 1000;
          el("roll").textContent = "Pause";
          interval = setInterval(() => {
            let sec = sync
              ? audio.currentTime - cue
              : (performance.now() - base) / 1000;
            if (sync && audio.paused) {
              stop();
              return;
            }
            if (sec >= duration * count || sec < -0.2) {
              stop();
              return;
            }
            let j = Math.max(0, Math.floor(sec / duration));
            if (j !== slide) {
              slide = j;
              drawFrame();
            }
          }, 100);
        };
        drawFrame();
      } else place(ornament);
    }
    if (last && d.reply !== false) {
      const response = document.createElement("details");
      response.className = "response";
      response.innerHTML =
        '<summary>Write a reply</summary><p>Choose a reaction or write your own. You decide when to send it.</p><div><button>Made my day ♡</button> <button>Happy tears 🥹</button> <button>Big hug 🫂</button></div><textarea maxlength="1200" placeholder="Your reply…" aria-label="Your reply"></textarea><button class="send">Share reply</button> <button class="copy">Copy</button><p role="status"></p>';
      story.append(response);
      const msg = response.querySelector("textarea"),
        output = response.querySelector("[role=status]");
      msg.value = reply;
      msg.oninput = () => {
        reply = msg.value;
        output.textContent = "";
      };
      if (typeof navigator.share !== "function")
        response.querySelector(".send").hidden = true;
      response.querySelector(".copy").textContent = navigator.share
        ? "Copy"
        : "Copy reply";
      response.ontoggle = () => {
        if (
          response.open &&
          response.getBoundingClientRect().bottom > innerHeight
        )
          response.scrollIntoView({
            block: "center",
            behavior: motion ? "smooth" : "auto",
          });
      };
      for (let b of response.querySelectorAll("div button"))
        b.onclick = () => {
          fx("tap");
          msg.value = (msg.value + " " + b.textContent).trim().slice(0, 1200);
          msg.oninput();
          msg.focus();
        };
      const copy = async () => {
        if (!msg.value.trim()) {
          msg.focus();
          output.textContent = "Write a reply or choose a reaction first.";
          return;
        }
        try {
          await navigator.clipboard.writeText(msg.value);
          output.textContent = "Copied. Paste it into your chat.";
        } catch {
          msg.focus();
          msg.select();
          output.textContent = "Copy the selected reply into your chat.";
        }
      };
      response.querySelector(".copy").onclick = copy;
      response.querySelector(".send").onclick = async () => {
        if (!msg.value.trim()) {
          msg.focus();
          output.textContent = "Write a reply or choose a reaction first.";
          return;
        }
        if (!navigator.share) return copy();
        try {
          await navigator.share({ text: msg.value.trim() });
        } catch (e) {
          if (e.name !== "AbortError") copy();
        }
      };
    }
    // Going back preserves the surprise. A replay starts a new journey.
    if (state.solved && hide) {
      restoring = true;
      if (kind === "scratch") el("skip").click();
      else if (kind === "cake") el("cake").click();
      else {
        if (kind === "match") {
          story.querySelector(".deck").remove();
          story.querySelector(".score").textContent = "You found every pair!";
        }
        if (el("reveal")) el("reveal").hidden = true;
        if (el("wheel")) el("wheel").textContent = "Spin again";
        if (stars.length) {
          story.querySelector(".collect").hidden = true;
          el("hint").hidden = true;
        }
        note.textContent = state.text;
        reveal();
      }
      restoring = false;
    }
    if (state.lastNote != null && el("pick")) {
      restoring = true;
      el("pick").click();
      restoring = false;
    }
    if (last && kind === "final" && !first && !state.solved) reveal();
    const media = story.querySelector("audio,video");
    if (media) {
      media.onplay = () => {
        audio.volume = Math.min(0.1, volume);
        media.parentNode.classList.add("listening");
      };
      media.onpause = () => {
        if (media.isConnected) {
          media.parentNode.classList.remove("listening");
          audio.volume = volume;
        }
      };
    }
    if (visited) story.querySelector("h1").focus({ preventScroll: true });
    visited = true;
    window.scrollTo(0, 0);
  }
  function go(i) {
    if (moving || i < 0 || i >= d.pages.length) return;
    const opening = n === 0 && i === 1 && d.pages[n].kind === "cover";
    playEffect(opening ? "open" : "paper");
    moving = true;
    const section = pages.querySelector("section");
    const media = section.querySelector("audio,video");
    if (media) media.pause();
    const swap = () => {
      n = i;
      moving = false;
      view();
    };
    if (!motion) return swap();
    section.classList.add(opening ? "opening" : "leaving");
    setTimeout(swap, (opening ? 990 : 170) * tempo);
  }
  let startX, startY;
  pages.ontouchstart = (e) => {
    startX = null;
    if (
      e.touches.length !== 1 ||
      e.target.closest("button,input,textarea,details,canvas,video,audio,a")
    )
      return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  };
  pages.ontouchcancel = () => (startX = null);
  pages.ontouchend = (e) => {
    if (startX == null) return;
    const dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (
      Math.abs(dx) > 70 &&
      Math.abs(e.changedTouches[0].clientY - startY) < 45
    ) {
      if (dx > 0) go(n - 1);
      else if (n < d.pages.length - 1) el("next").click();
    }
  };
  document.onkeydown = (e) => {
    if (
      e.repeat ||
      e.defaultPrevented ||
      e.altKey ||
      e.metaKey ||
      e.ctrlKey ||
      e.target.closest?.("audio,video,textarea,input,select,[contenteditable]")
    )
      return;
    if (e.key === "ArrowRight" && n < d.pages.length - 1) el("next").click();
    if (e.key === "ArrowLeft" && n > 0) go(n - 1);
  };
  view();
}

// Serialized alongside the player for offline gifts. Start only on a gesture.
function giftSoundKit(button, enabled, icon, feedback) {
  const Context = window.AudioContext || window.webkitAudioContext;
  const buffers = new Map();
  let context, output, lastRub = -1;
  function render() {
    button.setAttribute("aria-pressed", String(enabled));
    button.title = enabled ? "Mute sound effects" : "Turn on sound effects";
    button.innerHTML = icon(enabled ? "speaker" : "mute");
  }
  function unavailable() {
    if (!enabled) return;
    enabled = false;
    render();
    feedback("Sound effects are unavailable in this browser.");
  }
  function prepare() {
    if (!context) context = new Context();
    if (context.state !== "running") context.resume().catch(unavailable);
    if (!output) {
      output = context.createGain();
      output.gain.value = 0.85;
      output.connect(context.destination);
    }
  }
  function sample(name) {
    if (buffers.has(name)) return buffers.get(name);
    const data = giftSamples[name] && atob(giftSamples[name]);
    const buffer = context.createBuffer(1, data ? data.length / 2 : 12000, 24000);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < channel.length; i++) {
      if (!data) channel[i] = Math.random() * 2 - 1;
      else {
        const v = data.charCodeAt(i * 2) + 256 * data.charCodeAt(i * 2 + 1);
        channel[i] = (v > 32767 ? v - 65536 : v) / 32768;
      }
    }
    buffers.set(name, buffer);
    return buffer;
  }
  function effect(name, index = 0) {
    if (!enabled) return;
    try {
      prepare();
      const now = context.currentTime;
      function shape(node, level, duration, delay = 0, attack = .005) {
        const gain = context.createGain(), t = now + delay;
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(level, t + attack);
        gain.gain.exponentialRampToValueAtTime(.0001, t + duration);
        node.connect(gain);
        gain.connect(output);
        return t;
      }
      function knock(freq, level, duration, delay = 0, end = freq) {
        const osc = context.createOscillator();
        const t = shape(osc, level, duration, delay, .002);
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(end, t + duration);
        osc.start(t);
        osc.stop(t + duration);
      }
      function rustle(freq, level, duration, delay = 0) {
        const noise = context.createBufferSource(), filter = context.createBiquadFilter();
        noise.buffer = sample("noise");
        noise.connect(filter);
        filter.type = "bandpass";
        filter.frequency.value = freq;
        filter.Q.value = .9;
        const t = shape(filter, level, duration, delay, duration * .16);
        noise.start(t, Math.random() * .12, duration);
      }
      if (name === "blow" || name === "pop") {
        const src = context.createBufferSource();
        src.buffer = sample(name);
        src.playbackRate.value = name === "pop" ? [.90, 1.06, 1.19][index % 3] : 1;
        src.connect(output);
        src.start();
      } else if (name === "scratch") {
        if (now - lastRub < .048) return;
        lastRub = now;
        rustle(2100 + Math.random() * 1900, .13, .13);
      } else if (name === "open" || name === "paper") {
        rustle(1100, name === "open" ? .18 : .095, .27);
        rustle(2800, .045, .16, .045);
        if (name === "open") rustle(1500, .14, .35, .23);
      } else if (name === "spin") {
        for (let i = 0; i < 15; i++)
          knock(1160, .085, .048, .03 * i + .0033 * i * i, 280);
      } else if (name === "flip" || name === "tap") {
        knock(600, .12, .09, 0, 155);
        if (name === "flip") rustle(2300, .09, .12);
      } else {
        // A glass clink with short, inharmonic overtones.
        const hz = name === "success" ? 1140 : 890 + 85 * index;
        const delay = name === "success" ? .15 : .015;
        knock(hz, .085, .68, delay);
        knock(hz * 2.63, .024, .31, delay);
        knock(hz * 1.009, .036, .45, delay);
      }
    } catch {
      unavailable();
    }
  }
  button.hidden = !Context;
  render();
  button.onclick = () => {
    enabled = !enabled;
    if (!enabled && output) {
      const old = output;
      old.gain.setTargetAtTime(0, context.currentTime, .005);
      setTimeout(() => old.disconnect(), 45);
      output = null;
    }
    render();
    feedback(enabled ? "Sound effects on" : "Sound effects off");
    if (enabled) effect("clink");
  };
  return effect;
}

/* Sets by Claire: Showstopper Magic Suite (magic.js)
   1. Playable 40s Pixar Cinema Trailer ("Who Did Your Nails?") + WebAudio Soundtrack + Live Family Voice-Dub Booth
   2. Real 24.26mm US Quarter Optical Millimeter Nail Sizer (100% On-Device)
   3. 1-Tap Christmas Gift Pass & Stocking-Stuffer Certificate Generator */
(function () {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const BASE = window.CLAIRE_ASSET_BASE || "../";

  const css = document.createElement("style");
  css.textContent = `
    /* ---------- 40s Pixar Cinema Player + Dub Booth ---------- */
    .cinema-card{background:#1B1017;color:#fff;border:3px solid var(--ink);border-radius:26px;padding:16px;margin-top:18px;box-shadow:8px 8px 0 var(--lilac)}
    .cinema-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}
    .cinema-badge{display:inline-flex;align-items:center;gap:7px;background:rgba(255,226,122,.16);border:1.5px solid var(--butter);color:var(--butter);border-radius:999px;padding:4px 12px;font-size:13px;font-weight:800}
    .cinema-scripts{display:flex;flex-wrap:wrap;gap:6px}
    .cscript-btn{background:rgba(255,255,255,.1);color:#fff;border:1.5px solid rgba(255,255,255,.26);border-radius:999px;padding:6px 12px;font-size:13px;font-weight:700;cursor:pointer;min-height:38px}
    .cscript-btn[aria-pressed="true"]{background:var(--gum);border-color:#fff;color:#fff}
    .cinema-screen{position:relative;aspect-ratio:16/9;width:100%;border-radius:18px;overflow:hidden;background:#0f080c;border:2.5px solid rgba(255,255,255,.18)}
    .cinema-slide{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 550ms ease,transform 8200ms cubic-bezier(.22,.6,.35,1);will-change:transform,opacity}
    .cinema-slide.active{opacity:1}
    .cinema-slide.kb-0.active{transform:scale(1.08) translate(-1.5%,-1%)}
    .cinema-slide.kb-1.active{transform:scale(1.09) translate(1.8%,-1.2%)}
    .cinema-slide.kb-2.active{transform:scale(1.1) translate(0,-2%)}
    .cinema-slide.kb-3.active{transform:scale(1.07) translate(-1.2%,1%)}
    .cinema-slide.kb-4.active{transform:scale(1.09) translate(1.2%,-1%)}
    @media (prefers-reduced-motion:reduce){.cinema-slide{transition:opacity 250ms ease!important;transform:none!important}}
    .cinema-fx{position:absolute;inset:0;pointer-events:none;overflow:hidden}
    .imsg-pop{position:absolute;max-width:74%;padding:8px 13px;border-radius:16px;font-size:clamp(12.5px,2.5vw,15.5px);font-weight:700;line-height:1.28;box-shadow:0 8px 22px rgba(0,0,0,.35);opacity:0;transform:translateY(10px) scale(.95);transition:opacity 280ms ease-out,transform 280ms cubic-bezier(.23,1,.32,1)}
    .imsg-pop.on{opacity:1;transform:none}
    .imsg-pop.maya{top:10%;left:5%;background:#F2EDF7;color:#22172B;border-bottom-left-radius:4px}
    .imsg-pop.claire{top:34%;right:5%;background:#FF4F9A;color:#fff;border-bottom-right-radius:4px}
    .sparkle-dot{position:absolute;width:8px;height:8px;border-radius:50%;background:#FFE27A;box-shadow:0 0 12px #FFE27A,0 0 22px #FF6FAE;animation:flt 2.2s ease-in-out infinite}
    @keyframes flt{0%,100%{transform:translateY(0) scale(.85);opacity:.45}50%{transform:translateY(-16px) scale(1.25);opacity:1}}
    .cinema-play-big{position:absolute;inset:0;margin:auto;width:min(260px,78%);height:64px;border-radius:999px;background:rgba(27,16,23,.84);backdrop-filter:blur(8px);color:#fff;border:3px solid var(--butter);font-weight:800;font-size:18px;display:flex;align-items:center;justify-content:center;gap:10px;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,.45);transition:transform 160ms ease-out,opacity 220ms ease}
    .cinema-play-big:active{transform:scale(.96)}
    .cinema-play-big[hidden]{display:none!important}
    .cinema-sub{position:absolute;left:4%;right:4%;bottom:10px;background:rgba(18,10,15,.82);backdrop-filter:blur(6px);border:1.5px solid rgba(255,255,255,.22);border-radius:14px;padding:8px 14px;text-align:center;font-size:clamp(14px,2.8vw,18.5px);font-weight:700;line-height:1.32;pointer-events:none}
    .cinema-sub b{color:var(--butter);margin-right:5px}
    .cinema-endcard{position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,rgba(42,26,34,.82),rgba(18,10,15,.94));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:18px;opacity:0;pointer-events:none;transition:opacity 400ms ease}
    .cinema-endcard.on{opacity:1;pointer-events:auto}
    .cinema-endcard img{width:140px;height:auto;transform:rotate(-3deg)}
    .cinema-controls{display:flex;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap}
    .cbtn{background:#fff;color:var(--ink);border:2px solid #fff;border-radius:13px;padding:9px 15px;font-weight:800;font-size:14.5px;cursor:pointer;min-height:44px;display:inline-flex;align-items:center;gap:6px}
    .cbtn.ghost-dk{background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.28)}
    .cbtn.dub{background:var(--butter);color:var(--ink);border-color:var(--butter)}
    .cinema-prog{flex:1;min-width:140px;height:12px;background:rgba(255,255,255,.16);border-radius:999px;overflow:hidden;cursor:pointer;position:relative}
    .cinema-prog i{display:block;height:100%;width:0%;background:linear-gradient(90deg,var(--gum),var(--butter))}
    .cinema-time{font-size:13.5px;font-weight:700;font-variant-numeric:tabular-nums;color:#e5d2dc;min-width:74px;text-align:right}
    .scene-pills{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:10px}
    .spill{background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.16);color:#ebd9e3;border-radius:11px;padding:7px 4px;font-size:12.5px;font-weight:700;cursor:pointer;min-height:44px;text-align:center;line-height:1.15}
    .spill.active{background:rgba(255,111,174,.25);border-color:var(--gum);color:#fff}
    .dub-booth{background:#281822;border:2px solid var(--butter);border-radius:18px;padding:14px;margin-top:12px}
    .dub-booth[hidden]{display:none!important}
    .dub-lines{background:#160c12;border-radius:13px;padding:11px 13px;margin:10px 0;font-size:15.5px;line-height:1.45;max-height:180px;overflow:auto}
    .dub-lines p+p{margin-top:6px}
    .dub-lines .who{color:var(--butter);font-weight:800}

    /* ---------- Quarter Sizer & Christmas Gift Pass Modals ---------- */
    .sizer-stage{position:relative;border:3px solid var(--ink);border-radius:18px;overflow:hidden;background:#22161d;touch-action:none;margin-top:10px}
    .sizer-stage canvas{display:block;width:100%;height:auto}
    .finger-tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin-top:10px}
    .ftab{background:var(--paper);border:2px solid var(--ink);border-radius:11px;padding:7px 3px;font-size:12.5px;font-weight:800;cursor:pointer;min-height:46px;text-align:center;line-height:1.15}
    .ftab[aria-pressed="true"]{background:var(--butter);box-shadow:2px 2px 0 var(--ink)}
    .ftab small{display:block;font-weight:700;color:var(--gum-dk);font-size:12px;margin-top:2px}
    .sizer-readout{background:var(--butter);border:2.5px solid var(--ink);border-radius:15px;padding:11px 13px;margin-top:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
    .gift-grid{display:grid;gap:10px;margin-top:10px}
    @media (min-width:500px){.gift-grid.two{grid-template-columns:1fr 1fr}}
    .gift-preview{width:100%;border:2.5px solid var(--ink);border-radius:16px;margin-top:12px;background:#fff}
  `;
  document.head.appendChild(css);

  /* ======================================================================
     1. PLAYABLE 40-SECOND PIXAR TRAILER + SYNTH SOUNDTRACK + VOICE-DUB BOOTH
     ====================================================================== */
  const MOVIE_SCENES = [
    { img: "c-scene-01-plain-nails.jpg", title: "1. Plain nails", start: 0, end: 8 },
    { img: "c-scene-02-the-text.jpg",    title: "2. The text",    start: 8, end: 16 },
    { img: "c-scene-03-the-making.jpg",  title: "3. The making",  start: 16, end: 24 },
    { img: "c-scene-04-the-handoff.jpg", title: "4. The handoff", start: 24, end: 32 },
    { img: "c-scene-05-the-dance.jpg",   title: "5. The dance",   start: 32, end: 40 }
  ];

  const TRAILER_SCRIPTS = [
    {
      id: "dad",
      label: 'Script A: "My favorite part"',
      cues: [
        [0.4, 4.0, "Claire", "Maya's dress was ready for the dance."],
        [4.0, 7.9, "Claire", "Her nails had other plans. Apparently, they were staying home."],
        [8.3, 11.0, "Claire", "She asked if I could make her press-ons."],
        [11.0, 13.2, "Claire", "I typed 'sure.'"],
        [13.2, 15.8, "Claire", "With eleven exclamation points."],
        [18.5, 22.5, "Claire", "(softly) Last one."],
        [24.2, 26.4, "Maya", "Claire. These are SO cute."],
        [26.4, 29.0, "Claire", "My favorite part? Watching her face when she sees them."],
        [29.0, 30.6, "Dad", "So... do you do dads?"],
        [30.6, 31.9, "Claire", "Nope."],
        [32.4, 34.4, "Everyone", "Who did your nails?!"],
        [34.4, 35.6, "Maya", "Her!"],
        [35.6, 37.2, "Claire", "That was me."],
        [37.2, 39.8, "Claire", "Want some? Just ask me for a set."]
      ]
    }
  ];

  /* Gentle Studio-Ghibli / Pixar Music-Box & Harp WebAudio Synthesizer */
  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }
  function playNote(freq, dur = 0.7, vol = 0.055, type = "triangle", delay = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.04);
  }
  function playPopDing() {
    playNote(660, 0.12, 0.08, "sine", 0);
    playNote(990, 0.28, 0.09, "sine", 0.09);
  }
  function playSparkleChime() {
    [1046.5, 1174.7, 1318.5, 1568.0, 1760.0, 2093.0].forEach((f, idx) => {
      playNote(f, 0.45, 0.045, "sine", idx * 0.075);
    });
  }
  // Warm music-box arpeggio loop notes (Fmaj7 -> Dm7 -> Bbmaj7 -> C6)
  const MELODY = [
    349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
    293.66, 349.23, 440.0, 587.33, 440.0, 349.23,
    233.08, 349.23, 440.0, 523.25, 440.0, 349.23,
    261.63, 392.0, 440.0, 523.25, 659.25, 523.25
  ];

  function mountClaireMovie(hostEl) {
    if (!hostEl) return;
    hostEl.innerHTML = `
      <div class="cinema-card">
        <div class="cinema-top">
          <span class="cinema-badge">🎬 40-SEC ANIMATED SHORT · "WHO DID YOUR NAILS?"</span>
          <div class="cinema-scripts" role="group" aria-label="Choose movie script">
            ${TRAILER_SCRIPTS.map((s, i) => `<button type="button" class="cscript-btn" data-sc="${i}" aria-pressed="${i === 0}">${s.label}</button>`).join("")}
          </div>
        </div>
        <div class="cinema-screen" id="c-screen">
          ${MOVIE_SCENES.map((s, i) => `<img class="cinema-slide kb-${i}${i === 0 ? " active" : ""}" data-si="${i}" src="${BASE}cartoon/${s.img}" alt="${s.title}" loading="${i === 0 ? "eager" : "lazy"}">`).join("")}
          <div class="cinema-fx">
            <div class="imsg-pop maya" id="fx-msg1">Maya: Claire!! My dress is lilac — can you save my plain nails?! 😭💜</div>
            <div class="imsg-pop claire" id="fx-msg2">Claire: sure!!!!!!!!!!! ✨🐄</div>
            <div id="fx-sparkles" hidden>
              <span class="sparkle-dot" style="left:28%;top:58%;animation-delay:0s"></span>
              <span class="sparkle-dot" style="left:46%;top:44%;animation-delay:.4s"></span>
              <span class="sparkle-dot" style="left:58%;top:62%;animation-delay:.8s"></span>
              <span class="sparkle-dot" style="left:68%;top:48%;animation-delay:1.1s"></span>
            </div>
          </div>
          <div class="cinema-sub" id="c-sub"><b>Claire:</b> Tap Play to watch the 40-second trailer with music!</div>
          <div class="cinema-endcard" id="c-end">
            <img src="${BASE}brand/logo-cherry-gloss.png" alt="Sets by Claire">
            <b style="font-size:clamp(20px,4vw,28px)">Hand-painted custom sets from $20</b>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:4px">
              <button type="button" class="cbtn" id="c-replay">↺ Watch again</button>
              <a href="#ask" class="cbtn dub" id="c-order-cta" style="text-decoration:none">Ask for a set →</a>
            </div>
          </div>
          <button type="button" class="cinema-play-big" id="c-bigplay">▶ Watch 40s Trailer</button>
        </div>
        <div class="cinema-controls">
          <button type="button" class="cbtn" id="c-play">▶ Play</button>
          <div class="cinema-prog" id="c-prog" role="slider" aria-label="Movie timeline" tabindex="0"><i id="c-bar"></i></div>
          <span class="cinema-time" id="c-time">0:00 / 0:40</span>
          <button type="button" class="cbtn ghost-dk" id="c-mute" aria-pressed="false">🔊 Music</button>
          <button type="button" class="cbtn dub" id="c-dub-toggle">🎙️ Dub Our Voices!</button>
        </div>
        <div class="scene-pills">
          ${MOVIE_SCENES.map((s, i) => `<button type="button" class="spill${i === 0 ? " active" : ""}" data-jump="${s.start}">${s.title}</button>`).join("")}
        </div>
        <div class="dub-booth" id="c-dub" hidden>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <b style="font-size:17px;color:var(--butter)">🎙️ Family Living-Room Voice-Dub Booth</b>
            <span id="dub-status" style="font-size:13.5px;color:#ebd9e3">Read the lines below together as the 40s movie plays!</span>
          </div>
          <div class="dub-lines" id="dub-lines"></div>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            <button type="button" class="cbtn dub" id="dub-rec">● Record 40s Family Take</button>
            <button type="button" class="cbtn" id="dub-play-voice" hidden>▶ Play Movie With Our Voices!</button>
            <a class="cbtn ghost-dk" id="dub-dl" hidden download="sets-by-claire-family-voiceover.webm" style="text-decoration:none">⬇ Save Recording</a>
          </div>
          <audio id="dub-audio" hidden></audio>
        </div>
      </div>
    `;

    let playing = false, muted = false, scriptIdx = 0, elapsed = 0, lastTs = 0, rafId = null;
    let noteStep = 0, nextNoteAt = 0, firedDing = false, firedSparkle = false;
    let usingCustomVoice = false, mediaRec = null, recChunks = [];

    const slides = $$(".cinema-slide", hostEl);
    const pills = $$(".spill", hostEl);
    const subEl = $("#c-sub", hostEl);
    const barEl = $("#c-bar", hostEl);
    const timeEl = $("#c-time", hostEl);
    const playBtn = $("#c-play", hostEl);
    const bigPlay = $("#c-bigplay", hostEl);
    const endCard = $("#c-end", hostEl);
    const dubAudio = $("#dub-audio", hostEl);

    function renderDubScript() {
      const sc = TRAILER_SCRIPTS[scriptIdx];
      $("#dub-lines", hostEl).innerHTML = sc.cues.map(([st, , who, line]) =>
        `<p><span class="who">[0:${String(Math.floor(st)).padStart(2, "0")}] ${who}:</span> "${line}"</p>`
      ).join("");
    }
    renderDubScript();

    function updateVisuals(t) {
      const sIdx = Math.min(4, Math.floor(t / 8));
      slides.forEach((sl, i) => sl.classList.toggle("active", i === sIdx));
      pills.forEach((pl, i) => pl.classList.toggle("active", i === sIdx));

      // Overlays
      $("#fx-msg1", hostEl).classList.toggle("on", t >= 8.4 && t < 15.8);
      $("#fx-msg2", hostEl).classList.toggle("on", t >= 12.0 && t < 15.8);
      $("#fx-sparkles", hostEl).hidden = !(t >= 16.0 && t < 24.0);

      // Subtitles
      const sc = TRAILER_SCRIPTS[scriptIdx];
      const cue = sc.cues.find(([st, en]) => t >= st && t <= en);
      if (cue) {
        subEl.innerHTML = `<b>${cue[2]}:</b> "${cue[3]}"`;
      } else if (t >= 39.8) {
        subEl.innerHTML = `<b>Sets by Claire:</b> Custom nails for friends &amp; family!`;
      }

      // Sound effects triggers
      if (playing && !muted) {
        if (t >= 8.35 && !firedDing) { firedDing = true; playPopDing(); }
        if (t >= 16.35 && !firedSparkle) { firedSparkle = true; playSparkleChime(); }
        if (t >= nextNoteAt && t < 39.5) {
          const vol = usingCustomVoice ? 0.022 : 0.052;
          const f = MELODY[noteStep % MELODY.length];
          playNote(f, 0.65, vol, "triangle", 0);
          if (noteStep % 3 === 0) playNote(f * 0.5, 1.1, vol * 0.7, "sine", 0);
          noteStep++;
          nextNoteAt = t + 0.42;
        }
      }

      barEl.style.width = `${Math.min(100, (t / 40) * 100).toFixed(1)}%`;
      const secs = Math.min(40, Math.floor(t));
      timeEl.textContent = `0:${String(secs).padStart(2, "0")} / 0:40`;
    }

    function tick(ts) {
      if (!playing) return;
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.1, (ts - lastTs) / 1000);
      lastTs = ts;
      elapsed += dt;
      if (elapsed >= 40) {
        elapsed = 40;
        updateVisuals(40);
        pauseMovie(true);
        return;
      }
      updateVisuals(elapsed);
      rafId = requestAnimationFrame(tick);
    }

    function startMovie(fromTime = null, withVoice = false) {
      ensureAudio();
      if (fromTime !== null) {
        elapsed = fromTime;
        nextNoteAt = fromTime;
        firedDing = fromTime > 8.4;
        firedSparkle = fromTime > 16.4;
      } else if (elapsed >= 39.9) {
        elapsed = 0; nextNoteAt = 0; firedDing = false; firedSparkle = false;
      }
      usingCustomVoice = withVoice && !!dubAudio.src;
      if (usingCustomVoice) {
        dubAudio.currentTime = elapsed;
        dubAudio.play().catch(() => {});
      }
      endCard.classList.remove("on");
      bigPlay.hidden = true;
      playing = true;
      lastTs = 0;
      playBtn.textContent = "⏸ Pause";
      updateVisuals(elapsed);
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(tick);
    }

    function pauseMovie(ended = false) {
      playing = false;
      cancelAnimationFrame(rafId);
      if (!dubAudio.paused) dubAudio.pause();
      if (mediaRec && mediaRec.state === "recording") mediaRec.stop();
      playBtn.textContent = ended ? "↺ Replay" : "▶ Play";
      if (ended) endCard.classList.add("on");
    }

    bigPlay.onclick = () => startMovie(0, false);
    $("#c-replay", hostEl).onclick = () => startMovie(0, usingCustomVoice);
    playBtn.onclick = () => (playing ? pauseMovie(false) : startMovie(null, usingCustomVoice));

    $("#c-mute", hostEl).onclick = (e) => {
      muted = !muted;
      e.currentTarget.setAttribute("aria-pressed", String(muted));
      e.currentTarget.textContent = muted ? "🔇 Muted" : "🔊 Music";
    };

    $("#c-prog", hostEl).onclick = (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      const targetT = pct * 40;
      elapsed = targetT;
      nextNoteAt = targetT;
      firedDing = targetT > 8.4;
      firedSparkle = targetT > 16.4;
      endCard.classList.remove("on");
      if (usingCustomVoice && dubAudio.src) dubAudio.currentTime = targetT;
      updateVisuals(targetT);
    };

    pills.forEach((p) => {
      p.onclick = () => startMovie(+p.dataset.jump, usingCustomVoice);
    });

    $$(".cscript-btn", hostEl).forEach((b) => {
      b.onclick = () => {
        scriptIdx = +b.dataset.sc;
        $$(".cscript-btn", hostEl).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        renderDubScript();
        updateVisuals(elapsed);
      };
    });

    /* Live Family Voice-Dub Booth */
    $("#c-dub-toggle", hostEl).onclick = () => {
      const box = $("#c-dub", hostEl);
      box.hidden = !box.hidden;
    };

    $("#dub-rec", hostEl).onclick = async () => {
      const stEl = $("#dub-status", hostEl);
      const recBtn = $("#dub-rec", hostEl);
      if (mediaRec && mediaRec.state === "recording") {
        mediaRec.stop();
        pauseMovie(false);
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        stEl.textContent = "Microphone requires HTTPS or localhost in Safari/Chrome.";
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        recChunks = [];
        mediaRec = new MediaRecorder(stream);
        mediaRec.ondataavailable = (ev) => { if (ev.data.size > 0) recChunks.push(ev.data); };
        mediaRec.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          const blob = new Blob(recChunks, { type: mediaRec.mimeType || "audio/webm" });
          const url = URL.createObjectURL(blob);
          dubAudio.src = url;
          $("#dub-dl", hostEl).href = url;
          $("#dub-dl", hostEl).hidden = false;
          $("#dub-play-voice", hostEl).hidden = false;
          recBtn.textContent = "● Record Another Take";
          stEl.textContent = "🎉 Awesome take! Tap 'Play Movie With Our Voices!' below!";
        };
        recBtn.textContent = "■ Stop Recording";
        stEl.textContent = "🔴 RECORDING LIVE — read the subtitles on screen together!";
        muted = true; // keep mic clean from speaker bleed during recording
        $("#c-mute", hostEl).textContent = "🔇 Muted for mic";
        mediaRec.start();
        startMovie(0, false);
      } catch {
        stEl.textContent = "Allow microphone access in your browser bar to dub voices live!";
      }
    };

    $("#dub-play-voice", hostEl).onclick = () => {
      muted = false;
      $("#c-mute", hostEl).textContent = "🔊 Music";
      startMovie(0, true);
    };
  }
  window.mountClaireMovie = mountClaireMovie;

  /* ======================================================================
     2. REAL 24.26mm US QUARTER OPTICAL NAIL SIZER
     ====================================================================== */
  const QUARTER_MM = 24.26;
  const FINGER_LABELS = ["Thumb", "Pointer", "Middle", "Ring", "Pinky"];
  const sizerDlg = document.createElement("dialog");
  sizerDlg.className = "magic-dlg";
  sizerDlg.id = "sizer-dlg";
  sizerDlg.setAttribute("aria-label", "20-second US Quarter press-on nail sizer");
  sizerDlg.innerHTML = `
    <div class="dlg-head">
      <h3>🪙 20-Sec Quarter Nail Sizer</h3>
      <button type="button" class="outfit-close" id="sz-close">Close</button>
    </div>
    <p style="font-size:14.5px;color:var(--muted);line-height:1.36">A US Quarter is <b>24.26 mm</b> wide. Fit the <b>gold circle</b> over the quarter, then drag the <b>pink lines</b> across your nail! (100% private on your phone.)</p>
    <div class="tryon-bar">
      <label class="outfit-upload" for="sz-file" style="margin:0">📷 Snap Fingers + Quarter</label>
      <input type="file" id="sz-file" accept="image/*" hidden>
      <button type="button" class="odemo" id="sz-demo">🪙 Try Demo Photo</button>
    </div>
    <div class="sizer-stage"><canvas id="sz-cv" width="720" height="540"></canvas></div>
    <div class="finger-tabs" id="sz-tabs"></div>
    <div class="sizer-readout">
      <div>
        <b id="sz-fit" style="font-size:17px;display:block">Recommended fit: Medium (M)</b>
        <small id="sz-detail" style="color:#5a4a20;font-size:13px"></small>
      </div>
      <button type="button" class="btn pink" id="sz-attach" style="min-height:46px;padding:10px 16px;font-size:15px">✓ Add Sizes to Request</button>
    </div>
  `;
  document.body.appendChild(sizerDlg);

  let szImg = null;
  let coin = { x: 555, y: 285, r: 78 }; // 2*78 = 156px => 24.26mm (~6.43 px/mm)
  let activeFinger = 1; // Pointer
  let fingerCalipers = [
    { x1: 88,  x2: 188, y: 310 }, // Thumb ~15.5mm
    { x1: 198, x2: 276, y: 225 }, // Pointer ~12.1mm
    { x1: 288, x2: 371, y: 202 }, // Middle ~12.9mm
    { x1: 382, x2: 456, y: 228 }, // Ring ~11.5mm
    { x1: 466, x2: 526, y: 278 }  // Pinky ~9.3mm
  ];
  let szDrag = null;

  function calcMM(idx) {
    const c = fingerCalipers[idx];
    const pxWidth = Math.abs(c.x2 - c.x1);
    const coinDiamPx = Math.max(24, coin.r * 2);
    return (pxWidth / coinDiamPx) * QUARTER_MM;
  }

  function classifyPressOnSize() {
    const ptr = calcMM(1), mid = calcMM(2);
    const avg = (ptr + mid) / 2;
    if (avg < 11.2) return "Small (XS / S)";
    if (avg <= 13.4) return "Medium (Standard M)";
    return "Large (L)";
  }

  function renderSizerTabs() {
    $("#sz-tabs").innerHTML = FINGER_LABELS.map((nm, i) =>
      `<button type="button" class="ftab" data-fi="${i}" aria-pressed="${i === activeFinger}">${nm}<small>${calcMM(i).toFixed(1)} mm</small></button>`
    ).join("");
    $$("#sz-tabs .ftab").forEach((b) => {
      b.onclick = () => {
        activeFinger = +b.dataset.fi;
        renderSizer();
      };
    });
    const fit = classifyPressOnSize();
    const recipe = FINGER_LABELS.map((nm, i) => `${nm} ${calcMM(i).toFixed(1)}mm`).join(" · ");
    $("#sz-fit").textContent = `Exact Press-On Fit: ${fit}`;
    $("#sz-detail").textContent = recipe;
  }

  function renderSizer() {
    const cv = $("#sz-cv");
    const ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);

    if (szImg) {
      const ir = szImg.width / szImg.height, cr = W / H;
      let dw = W, dh = H, dx = 0, dy = 0;
      if (ir > cr) { dw = H * ir; dx = (W - dw) / 2; }
      else { dh = W / ir; dy = (H - dh) / 2; }
      ctx.drawImage(szImg, dx, dy, dw, dh);
    } else {
      // Crisp tabletop demo illustration with 5 fingers + US Quarter
      ctx.fillStyle = "#F6EFEA";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(42,26,34,0.04)";
      for (let x = 0; x < W; x += 36) ctx.fillRect(x, 0, 1, H);

      // Demo fingers flat on table
      const demoF = [
        { cx: 138, top: 270, w: 112, nw: 100 },
        { cx: 237, top: 182, w: 88,  nw: 78 },
        { cx: 330, top: 158, w: 94,  nw: 83 },
        { cx: 419, top: 186, w: 86,  nw: 74 },
        { cx: 496, top: 238, w: 72,  nw: 60 }
      ];
      demoF.forEach((f) => {
        ctx.fillStyle = "#EBC3A2";
        ctx.strokeStyle = "rgba(68,34,22,0.28)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(f.cx - f.w / 2, f.top, f.w, H - f.top + 30, [f.w / 2, f.w / 2, 0, 0]);
        ctx.fill(); ctx.stroke();
        // Natural nail bed
        ctx.fillStyle = "#FADADD";
        ctx.beginPath();
        ctx.roundRect(f.cx - f.nw / 2, f.top + 14, f.nw, f.nw * 1.15, [f.nw * 0.44, f.nw * 0.44, 10, 10]);
        ctx.fill(); ctx.stroke();
      });

      // Demo US Quarter next to hand
      ctx.save();
      ctx.fillStyle = "#D1D5DB";
      ctx.strokeStyle = "#6B7280";
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(555, 285, 78, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#4B5563";
      ctx.font = "800 17px 'Bricolage Grotesque', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("US QUARTER", 555, 279);
      ctx.font = "700 14px 'Bricolage Grotesque', sans-serif";
      ctx.fillText("24.26 mm", 555, 301);
      ctx.restore();
    }

    // 1. Gold Quarter Calibration Ring
    ctx.save();
    ctx.strokeStyle = "#FFD23F";
    ctx.fillStyle = "rgba(255,210,63,0.16)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(coin.x, coin.y, coin.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Resize knob on right edge of quarter ring
    ctx.fillStyle = "#FFD23F";
    ctx.strokeStyle = "#2A1A22";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(coin.x + coin.r, coin.y, 12, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#2A1A22";
    ctx.font = "800 13px 'Bricolage Grotesque', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🪙 Quarter (24.26mm)", coin.x, coin.y - coin.r - 10);
    ctx.restore();

    // 2. Active Finger Pink Caliper Pins
    const cal = fingerCalipers[activeFinger];
    ctx.save();
    ctx.strokeStyle = "#FF2E88";
    ctx.lineWidth = 3.5;
    [cal.x1, cal.x2].forEach((px) => {
      ctx.beginPath(); ctx.moveTo(px, cal.y - 46); ctx.lineTo(px, cal.y + 46); ctx.stroke();
      ctx.fillStyle = "#FF2E88";
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(px, cal.y, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // Crossbar + live mm pill
    ctx.strokeStyle = "#FF2E88";
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cal.x1, cal.y); ctx.lineTo(cal.x2, cal.y); ctx.stroke();
    const midX = (cal.x1 + cal.x2) / 2;
    const mmTxt = `${FINGER_LABELS[activeFinger]}: ${calcMM(activeFinger).toFixed(1)} mm`;
    ctx.fillStyle = "#2A1A22";
    ctx.beginPath(); ctx.roundRect(midX - 78, cal.y - 76, 156, 30, 15); ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 14px 'Bricolage Grotesque', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(mmTxt, midX, cal.y - 56);
    ctx.restore();

    renderSizerTabs();
  }

  const szCv = $("#sz-cv");
  function szPt(e) {
    const r = szCv.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * szCv.width, y: ((e.clientY - r.top) / r.height) * szCv.height };
  }
  szCv.addEventListener("pointerdown", (e) => {
    const p = szPt(e);
    const cal = fingerCalipers[activeFinger];
    if (Math.hypot(p.x - cal.x1, p.y - cal.y) < 28) szDrag = "x1";
    else if (Math.hypot(p.x - cal.x2, p.y - cal.y) < 28) szDrag = "x2";
    else if (Math.abs(p.x - ( cal.x1 + cal.x2 ) / 2) < 40 && Math.abs(p.y - cal.y) < 30) szDrag = "calMove";
    else if (Math.hypot(p.x - (coin.x + coin.r), p.y - coin.y) < 28) szDrag = "coinR";
    else if (Math.hypot(p.x - coin.x, p.y - coin.y) < coin.r) szDrag = { type: "coinMove", dx: p.x - coin.x, dy: p.y - coin.y };
    if (szDrag) szCv.setPointerCapture(e.pointerId);
  });
  szCv.addEventListener("pointermove", (e) => {
    if (!szDrag) return;
    const p = szPt(e);
    const cal = fingerCalipers[activeFinger];
    if (szDrag === "x1") { cal.x1 = Math.max(12, Math.min(szCv.width - 12, p.x)); cal.y = Math.max(55, Math.min(szCv.height - 40, p.y)); }
    else if (szDrag === "x2") { cal.x2 = Math.max(12, Math.min(szCv.width - 12, p.x)); cal.y = Math.max(55, Math.min(szCv.height - 40, p.y)); }
    else if (szDrag === "calMove") {
      const half = (cal.x2 - cal.x1) / 2;
      cal.x1 = p.x - half; cal.x2 = p.x + half; cal.y = Math.max(55, Math.min(szCv.height - 40, p.y));
    } else if (szDrag === "coinR") {
      coin.r = Math.max(22, Math.min(200, Math.hypot(p.x - coin.x, p.y - coin.y)));
    } else if (szDrag.type === "coinMove") {
      coin.x = Math.max(40, Math.min(szCv.width - 40, p.x - szDrag.dx));
      coin.y = Math.max(40, Math.min(szCv.height - 40, p.y - szDrag.dy));
    }
    renderSizer();
  });
  szCv.addEventListener("pointerup", () => { szDrag = null; });

  $("#sz-file").addEventListener("change", (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    const im = new Image();
    im.onload = () => { szImg = im; renderSizer(); };
    im.src = url;
  });
  $("#sz-demo").onclick = () => {
    szImg = null;
    coin = { x: 555, y: 285, r: 78 };
    renderSizer();
  };
  $("#sz-close").onclick = () => sizerDlg.close();
  sizerDlg.addEventListener("click", (e) => { if (e.target === sizerDlg) sizerDlg.close(); });

  $("#sz-attach").onclick = () => {
    const fit = classifyPressOnSize();
    const mmList = FINGER_LABELS.map((nm, i) => `${nm}: ${calcMM(i).toFixed(1)}mm`).join(", ");
    const idea = $("#f-idea");
    if (idea) {
      const curTxt = idea.value.trim();
      const sizeLine = `[Quarter-measured sizes → ${fit}: ${mmList}]`;
      idea.value = curTxt ? `${curTxt}\n${sizeLine}` : sizeLine;
    }
    if ($("#f-set")) {
      $("#f-set").value = "press";
      if (window.syncClaireSetPills) window.syncClaireSetPills("press");
    }
    if (window.pinClaireThumb) {
      window.pinClaireThumb(`${BASE}brand/quarter-sizing-sticker.png`, `Exact Nail Sizes Attached (${fit})`, mmList);
    }
    sizerDlg.close();
    const ask = $("#ask");
    if (ask) ask.scrollIntoView({ behavior: "smooth" });
  };

  window.openQuarterSizer = () => {
    sizerDlg.showModal();
    renderSizer();
  };

  /* ======================================================================
     3. CHRISTMAS GIFT PASS & STOCKING-STUFFER CERTIFICATE GENERATOR
     ====================================================================== */
  const giftDlg = document.createElement("dialog");
  giftDlg.className = "magic-dlg";
  giftDlg.id = "gift-dlg";
  giftDlg.setAttribute("aria-label", "Create a Sets by Claire Christmas Gift Pass");
  giftDlg.innerHTML = `
    <div class="dlg-head">
      <h3>🎁 Holiday Gift Pass</h3>
      <button type="button" class="outfit-close" id="gf-close">Close</button>
    </div>
    <canvas class="gift-preview" id="gf-cv" width="1200" height="780" style="margin-top:2px"></canvas>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
      <div><label for="gf-to" style="margin:0 0 4px;font-size:13.5px">For</label><input id="gf-to" placeholder="Maya" value="Maya" style="padding:9px 11px;min-height:44px"></div>
      <div><label for="gf-from" style="margin:0 0 4px;font-size:13.5px">From</label><input id="gf-from" placeholder="Aunt Kris" value="Your Family" style="padding:9px 11px;min-height:44px"></div>
    </div>
    <div style="margin-top:8px">
      <div class="chips" id="gf-tiers">
        <button type="button" class="chip sm" data-gt="Custom Press-On Set|$25" aria-pressed="true" style="padding:6px 11px;font-size:13.5px;min-height:40px">Press-Ons ($25)</button>
        <button type="button" class="chip sm" data-gt="Gel X Nail Set|$30" aria-pressed="false" style="padding:6px 11px;font-size:13.5px;min-height:40px">Gel X ($30)</button>
        <button type="button" class="chip sm" data-gt="Deluxe Any-Style Set|$35" aria-pressed="false" style="padding:6px 11px;font-size:13.5px;min-height:40px">Any Set ($35)</button>
      </div>
    </div>
    <div style="margin-top:8px"><input id="gf-note" maxlength="64" value="Merry Christmas! Design your dream set on Claire's site!" aria-label="Short holiday note" style="padding:9px 11px;min-height:44px;font-size:15px"></div>
    <div class="row2" style="margin-top:10px">
      <button type="button" class="btn pink" id="gf-share" style="min-height:50px;padding:10px 14px;font-size:15.5px">📲 Text / Save Card</button>
      <button type="button" class="ghost" id="gf-reserve" style="min-height:50px;padding:10px 12px;font-size:14.5px">✓ Reserve Set</button>
    </div>
    <p class="toast-msg" id="gf-msg" role="status"></p>
  `;
  document.body.appendChild(giftDlg);

  let gfTier = ["Custom Press-On Set", "$25"];
  const gfLogo = new Image(); gfLogo.src = `${BASE}brand/logo-cherry-gloss.png`;
  const gfBox = new Image();  gfBox.src = `${BASE}brand/giftbox-sticker.png`;

  function drawGiftPass() {
    const cv = $("#gf-cv");
    const x = cv.getContext("2d");
    const W = cv.width, H = cv.height;
    const toTxt = ($("#gf-to").value || "Someone Special").trim();
    const fromTxt = ($("#gf-from").value || "With Love").trim();
    const noteTxt = ($("#gf-note").value || "Pick any set or paint your own!").trim();

    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#FFF7FB");
    g.addColorStop(0.5, "#F6F0FF");
    g.addColorStop(1, "#FFE8F2");
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);

    // Festive ribbon border
    x.strokeStyle = "#2A1A22";
    x.lineWidth = 8;
    x.beginPath(); x.roundRect(30, 30, W - 60, H - 60, 38); x.stroke();
    x.strokeStyle = "#D2143A";
    x.setLineDash([14, 10]);
    x.lineWidth = 3.5;
    x.beginPath(); x.roundRect(50, 50, W - 100, H - 100, 28); x.stroke();
    x.setLineDash([]);

    // Top Holiday Pill
    x.fillStyle = "#FFE27A";
    x.strokeStyle = "#2A1A22";
    x.lineWidth = 4;
    x.beginPath(); x.roundRect(84, 84, 410, 52, 26); x.fill(); x.stroke();
    x.fillStyle = "#2A1A22";
    x.font = "800 22px 'Bricolage Grotesque', system-ui, sans-serif";
    x.textAlign = "center";
    x.fillText("🎁 HOLIDAY GIFT CERTIFICATE", 289, 118);

    if (gfLogo.complete && gfLogo.naturalWidth) {
      x.drawImage(gfLogo, W - 290, 70, 200, 122);
    }
    if (gfBox.complete && gfBox.naturalWidth) {
      x.drawImage(gfBox, W - 365, 255, 275, 298);
    }

    x.textAlign = "left";
    x.fillStyle = "#2A1A22";
    x.font = "800 54px 'Bricolage Grotesque', system-ui, sans-serif";
    x.fillText(`One ${gfTier[0]}`, 86, 224);

    x.fillStyle = "#C92E74";
    x.font = "700 34px 'Shantell Sans', cursive, sans-serif";
    x.fillText("Hand-painted & custom-sized by Claire", 86, 274);

    // To / From plaque
    x.fillStyle = "#FFFFFF";
    x.strokeStyle = "#2A1A22";
    x.lineWidth = 4.5;
    x.beginPath(); x.roundRect(86, 316, 700, 230, 26); x.fill(); x.stroke();

    x.fillStyle = "#6B5560";
    x.font = "700 22px 'Bricolage Grotesque', system-ui, sans-serif";
    x.fillText("FOR:", 118, 372);
    x.fillText("FROM:", 118, 434);
    x.fillStyle = "#2A1A22";
    x.font = "800 34px 'Bricolage Grotesque', system-ui, sans-serif";
    x.fillText(toTxt, 210, 374);
    x.font = "700 29px 'Bricolage Grotesque', system-ui, sans-serif";
    x.fillText(fromTxt, 210, 434);

    x.fillStyle = "#7B5CD6";
    x.font = "700 24px 'Shantell Sans', cursive, sans-serif";
    x.fillText(`"${noteTxt}"`, 118, 504);

    // Footer bar
    x.fillStyle = "#2A1A22";
    x.font = "800 24px 'Bricolage Grotesque', system-ui, sans-serif";
    x.fillText(`Gift Value: ${gfTier[1]} · Confirmed by Claire's dad · Venmo @setsbyclaire`, 86, 634);
    x.fillStyle = "#6B5560";
    x.font = "600 21px 'Bricolage Grotesque', system-ui, sans-serif";
    x.fillText("To redeem: open setsbyclaire.com, design your nails, and ask for your set!", 86, 676);
  }

  ["#gf-to", "#gf-from", "#gf-note"].forEach((sel) => $(sel, giftDlg).addEventListener("input", drawGiftPass));
  $$("#gf-tiers .chip", giftDlg).forEach((b) => {
    b.onclick = () => {
      $$("#gf-tiers .chip", giftDlg).forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
      gfTier = b.dataset.gt.split("|");
      drawGiftPass();
    };
  });
  $("#gf-close").onclick = () => giftDlg.close();
  giftDlg.addEventListener("click", (e) => { if (e.target === giftDlg) giftDlg.close(); });

  $("#gf-share").onclick = async () => {
    drawGiftPass();
    const dataUrl = $("#gf-cv").toDataURL("image/png");
    const b64 = dataUrl.split(",")[1], bin = atob(b64), arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    const blob = new Blob([arr], { type: "image/png" });
    const file = new File([arr], "sets-by-claire-gift-pass.png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: "Sets by Claire Gift Pass", text: "A custom hand-painted nail set by Claire!" });
        return;
      } catch (err) { if (err.name === "AbortError") return; }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "sets-by-claire-gift-pass.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
    $("#gf-msg").textContent = "Saved Gift Certificate PNG — ready to print or text!";
  };

  $("#gf-reserve").onclick = () => {
    const toTxt = ($("#gf-to").value || "Recipient").trim();
    const fromTxt = ($("#gf-from").value || "Family").trim();
    if ($("#f-name") && !$("#f-name").value.trim()) $("#f-name").value = fromTxt;
    if ($("#f-set")) {
      $("#f-set").value = "gift";
      if (window.syncClaireSetPills) window.syncClaireSetPills("gift");
    }
    if ($("#f-when")) $("#f-when").value = "Christmas Gift Pass";
    if ($("#f-idea")) {
      $("#f-idea").value = `🎁 Christmas Gift Pass (${gfTier[0]} · ${gfTier[1]}) for ${toTxt}, from ${fromTxt}.`;
    }
    if (window.pinClaireThumb) {
      window.pinClaireThumb($("#gf-cv").toDataURL("image/png"), `🎁 Gift Pass for ${toTxt} (${gfTier[1]})`, `From ${fromTxt} · settle up on Venmo @setsbyclaire once confirmed`);
    }
    giftDlg.close();
    const ask = $("#ask");
    if (ask) ask.scrollIntoView({ behavior: "smooth" });
  };

  window.openGiftPassModal = () => {
    giftDlg.showModal();
    drawGiftPass();
  };
})();

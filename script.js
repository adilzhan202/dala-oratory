/* ==========================================================================
   DALA ORATORY — Interactive Platform Logic, AI Debate Engine & Gamification
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "dala_oratory_state_v1";

  const defaultState = {
    studentName: "Young Orator",
    xp: 0,
    streak: 1,
    lastVisit: new Date().toDateString(),
    unlockedAchievements: [],
    completedLessons: [],
    quizAttempts: 0,
    quizCorrect: 0,
    debateHistory: [],
    recentActivity: [],
    flashcardsMastered: [],
    theme: "dark",
    soundEnabled: true,
    apiConfig: { endpoint: "", model: "gpt-4o-mini", apiKey: "" }
  };

  let state = loadState();
  let currentOratorId = "tole_bi";
  let currentPosition = "FOR";
  let debateSession = {
    round: 1,
    messages: [],
    studentInputs: [],
    active: false
  };
  let quizState = {
    category: "all",
    questions: [],
    index: 0,
    score: 0,
    answered: false
  };
  let flashcardIdx = 0;
  let practiceTimer = null;
  let practiceSeconds = 60;

  // -------------------- Persistence & Audio --------------------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return { ...defaultState, ...parsed };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function playTone(type = "chime") {
    if (!state.soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      const now = ctx.currentTime;
      if (type === "success") {
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        osc.start(now);
        osc.stop(now + 0.34);
      } else if (type === "error") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(220, now);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.26);
      } else {
        osc.frequency.setValueAtTime(587.33, now);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.24);
      }
    } catch {
      // AudioContext not available
    }
  }

  function showToast(title, body) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<strong>${title}</strong><span>${body}</span>`;
    container.appendChild(el);
    setTimeout(() => el.remove(), 4200);
  }

  function getLevelInfo(xp) {
    const levels = PLATFORM_DATA.levels;
    let current = levels[0];
    let next = levels[1] || null;
    for (let i = 0; i < levels.length; i++) {
      if (xp >= levels[i].minXP) {
        current = levels[i];
        next = levels[i + 1] || null;
      }
    }
    return { current, next };
  }

  function awardXP(amount, reason) {
    const prevLevel = getLevelInfo(state.xp).current.name;
    state.xp += amount;
    const nextLevel = getLevelInfo(state.xp).current.name;
    state.recentActivity.unshift({
      text: `${reason} (+${amount} XP)`,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });
    state.recentActivity = state.recentActivity.slice(0, 12);
    saveState();
    updateDashboardUI();
    playTone("chime");
    if (prevLevel !== nextLevel) {
      showToast("Level Up!", `You reached the rank of ${nextLevel}!`);
    }
  }

  function unlockAchievement(id) {
    if (state.unlockedAchievements.includes(id)) return;
    const ach = PLATFORM_DATA.achievements.find(a => a.id === id);
    if (!ach) return;
    state.unlockedAchievements.push(id);
    saveState();
    awardXP(ach.xp, `Achievement: ${ach.title}`);
    showToast(`${ach.icon} Achievement Unlocked!`, `${ach.title} (+${ach.xp} XP)`);
    playTone("success");
    updateDashboardUI();
  }

  function markLessonComplete(lessonId) {
    if (!state.completedLessons.includes(lessonId)) {
      state.completedLessons.push(lessonId);
      saveState();
      updateDashboardUI();
    }
  }

  // -------------------- SVG Portrait Generator --------------------
  function createOratorSVG(orator) {
    const c = orator.accentColor || "#D4AF37";
    const hat =
      orator.hatStyle === "saukele_biy"
        ? `<path d="M22 30 Q40 10 58 30 L56 36 L24 36 Z" fill="${c}" opacity="0.9"/><rect x="22" y="32" width="36" height="5" rx="2" fill="#FAF8F5" opacity="0.85"/>`
        : orator.hatStyle === "kalpak_biy"
        ? `<path d="M24 34 L32 14 L48 14 L56 34 Z" fill="#FAF8F5" stroke="${c}" stroke-width="2"/><path d="M22 34 Q40 28 58 34" fill="none" stroke="${c}" stroke-width="3"/>`
        : `<path d="M22 34 Q40 16 58 34 Z" fill="${c}"/><ellipse cx="40" cy="34" rx="20" ry="5" fill="#0B1D3A" stroke="${c}" stroke-width="2"/>`;

    return `
      <svg viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true">
        <defs>
          <radialGradient id="bg_${orator.id}" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stop-color="${c}" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#071426" stop-opacity="1"/>
          </radialGradient>
        </defs>
        <rect width="80" height="80" fill="url(#bg_${orator.id})"/>
        <path d="M16 78 C18 58, 62 58, 64 78 Z" fill="#0F2547" stroke="${c}" stroke-width="1.8"/>
        <circle cx="40" cy="43" r="13" fill="#E8C6A8"/>
        <path d="M31 48 Q40 58 49 48" fill="#1F2937" opacity="0.78"/>
        <circle cx="35.5" cy="41" r="1.5" fill="#0B1D3A"/>
        <circle cx="44.5" cy="41" r="1.5" fill="#0B1D3A"/>
        ${hat}
      </svg>`;
  }

  // -------------------- Render Three Biys & Timeline --------------------
  function renderThreeBiys() {
    const grid = document.getElementById("threeBiysGrid");
    if (!grid) return;
    const three = PLATFORM_DATA.orators.filter(o => o.isThreeGreat);
    grid.innerHTML = three
      .map(
        biy => `
      <article class="biy-card glass-card" data-biy-id="${biy.id}">
        <div class="biy-card-top">
          <div class="biy-portrait-box">${createOratorSVG(biy)}</div>
          <div>
            <h3>${biy.nameEn}</h3>
            <p class="muted">${biy.nameKz} &bull; ${biy.period}</p>
            <span class="badge-note">${biy.zhuz}</span>
          </div>
        </div>
        <div class="biy-tabs">
          <button class="biy-tab-btn active" data-btab="bg">Background</button>
          <button class="biy-tab-btn" data-btab="contrib">Contributions</button>
          <button class="biy-tab-btn" data-btab="wisdom">Oratory</button>
          <button class="biy-tab-btn" data-btab="modern">For Debaters</button>
        </div>
        <div class="biy-tab-content" id="btab_${biy.id}">
          <p>${biy.background}</p>
        </div>
        <div class="biy-lesson-box">
          <strong>What Can Modern Debaters Learn From Him?</strong><br/>
          ${biy.modernDebateLesson}
        </div>
        <div class="orator-card-actions">
          <button class="btn btn-primary btn-sm start-orator-debate" data-id="${biy.id}">Debate ${biy.nameEn}</button>
          <button class="btn btn-outline btn-sm view-orator-modal" data-id="${biy.id}">Full Profile</button>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll(".biy-card").forEach(card => {
      const id = card.dataset.biyId;
      const biy = three.find(b => b.id === id);
      const content = card.querySelector(`#btab_${id}`);
      card.querySelectorAll(".biy-tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          card.querySelectorAll(".biy-tab-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          const tab = btn.dataset.btab;
          if (tab === "bg") content.innerHTML = `<p>${biy.background}</p>`;
          if (tab === "contrib") content.innerHTML = `<p>${biy.contributions}</p><p class="muted"><strong>Significance:</strong> ${biy.significance}</p>`;
          if (tab === "wisdom") content.innerHTML = `<p>${biy.oratoryStyle}</p><ul>${biy.keyLessons.map(l => `<li>${l}</li>`).join("")}</ul>`;
          if (tab === "modern") content.innerHTML = `<p>${biy.modernDebateLesson}</p><ul>${biy.facts.map(f => `<li>${f}</li>`).join("")}</ul>`;
          unlockAchievement("history_explorer");
        });
      });
    });

    const timeline = document.getElementById("biysTimeline");
    if (timeline) {
      timeline.innerHTML = PLATFORM_DATA.timeline
        .map(
          item => `
        <div class="timeline-node">
          <div class="timeline-year">${item.year}</div>
          <h4>${item.title}</h4>
          <p class="muted">${item.desc}</p>
        </div>`
        )
        .join("");
    }
  }

  // -------------------- Render 10 Great Orators Gallery --------------------
  function renderOratorsGallery(filter = "all") {
    const grid = document.getElementById("oratorsGalleryGrid");
    if (!grid) return;
    const list =
      filter === "all"
        ? PLATFORM_DATA.orators
        : PLATFORM_DATA.orators.filter(o => o.category === filter);

    grid.innerHTML = list
      .map(
        o => `
      <article class="orator-card glass-card">
        <div>
          <div class="orator-head">
            <div class="orator-avatar">${createOratorSVG(o)}</div>
            <div>
              <h4>${o.nameEn}</h4>
              <div class="muted" style="font-size:0.82rem">${o.nameKz}</div>
              <div class="orator-period">${o.period}</div>
            </div>
          </div>
          <p class="muted" style="margin:10px 0">${o.shortBio}</p>
          <div class="orator-themes">
            ${o.themes.map(t => `<span class="theme-chip">${t}</span>`).join("")}
          </div>
        </div>
        <div class="orator-card-actions">
          <button class="btn btn-primary btn-sm start-orator-debate" data-id="${o.id}">START DEBATE</button>
          <button class="btn btn-ghost btn-sm view-orator-modal" data-id="${o.id}">Details</button>
        </div>
      </article>`
      )
      .join("");
  }

  function openOratorModal(id) {
    const o = PLATFORM_DATA.orators.find(item => item.id === id);
    if (!o) return;
    const modal = document.getElementById("oratorModal");
    const body = document.getElementById("oratorModalBody");
    body.innerHTML = `
      <div class="modal-header">
        <h3 id="oratorModalTitle">${o.nameEn} (${o.nameKz})</h3>
        <button class="icon-btn" data-close-modal="oratorModal" aria-label="Close">&times;</button>
      </div>
      <div class="biy-card-top" style="margin-bottom:14px">
        <div class="biy-portrait-box">${createOratorSVG(o)}</div>
        <div>
          <span class="badge-note">${o.period} &bull; ${o.zhuz}</span>
          <p class="muted" style="margin-top:6px">${o.shortBio}</p>
        </div>
      </div>
      <p><strong>Historical Context:</strong> ${o.background}</p>
      <p><strong>Contributions:</strong> ${o.contributions}</p>
      <p><strong>Oratory Style:</strong> ${o.oratoryStyle}</p>
      <p><strong>Modern Debate Lesson:</strong> ${o.modernDebateLesson}</p>
      <div class="tool-actions">
        <button class="btn btn-primary start-orator-debate" data-id="${o.id}" data-close-modal="oratorModal">START DEBATE WITH ${o.nameEn.toUpperCase()}</button>
      </div>`;
    modal.classList.remove("hidden");
    unlockAchievement("history_explorer");
  }

  // -------------------- AREL Academy --------------------
  function renderArelPillar(letter = "A") {
    const p = PLATFORM_DATA.arelPillars[letter];
    const detail = document.getElementById("arelPillarDetail");
    if (!p || !detail) return;
    detail.innerHTML = `
      <h3>${p.letter} — ${p.name}</h3>
      <p><strong>${p.tagline}</strong></p>
      <p>${p.explanation}</p>
      <div class="compare-grid">
        <div class="weak-box">
          <strong>Weak Example</strong>
          <p>${p.weak}</p>
        </div>
        <div class="strong-box">
          <strong>Strong English Example</strong>
          <p>${p.strong}</p>
        </div>
      </div>
      <p class="muted"><strong>Sample AREL Line:</strong> ${p.sampleFull}</p>
      <div class="exercise-box">
        <strong>Interactive Check:</strong> ${p.exercise.prompt}
        <div class="exercise-options">
          ${p.exercise.options
            .map(
              (opt, i) =>
                `<button class="btn btn-outline btn-sm arel-ex-opt" data-idx="${i}">${opt.text}</button>`
            )
            .join("")}
        </div>
        <p id="arelExFeedback" class="muted" style="margin-top:10px"></p>
      </div>`;

    detail.querySelectorAll(".arel-ex-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        const opt = p.exercise.options[Number(btn.dataset.idx)];
        const fb = document.getElementById("arelExFeedback");
        if (opt.correct) {
          fb.innerHTML = `<span style="color:#5EEAD4">Correct! ${opt.why} (+15 XP)</span>`;
          markLessonComplete(`arel_${letter}`);
          awardXP(15, `AREL ${p.name} Exercise`);
        } else {
          fb.innerHTML = `<span style="color:#FCA5A5">Not quite: ${opt.why}</span>`;
          playTone("error");
        }
      });
    });
  }

  function renderBiysArelBridge() {
    const grid = document.getElementById("biysArelBridgeGrid");
    if (!grid) return;
    grid.innerHTML = PLATFORM_DATA.biysArelBridge
      .map(
        b => `
      <div class="bridge-card">
        <h4>${b.title}</h4>
        <p class="muted">${b.desc}</p>
      </div>`
      )
      .join("");
  }

  function setupArelBuilder() {
    const fillBtn = document.getElementById("fillSampleArelBtn");
    const evalBtn = document.getElementById("evaluateBuilderBtn");
    if (fillBtn) {
      fillBtn.addEventListener("click", () => {
        document.getElementById("builderA").value =
          "AI debate trainers significantly improve students' English argumentation skills.";
        document.getElementById("builderR").value =
          "This happens because students receive immediate, structured feedback on logical gaps and grammar without fear of judgment.";
        document.getElementById("builderE").value =
          "For example, learners who practice weekly AREL drills show faster improvement in essay clarity and rebuttal precision.";
        document.getElementById("builderL").value =
          "Therefore, integrating AI trainers into secondary schools directly achieves stronger English communication and critical thinking.";
      });
    }
    if (evalBtn) {
      evalBtn.addEventListener("click", () => {
        const a = document.getElementById("builderA").value.trim();
        const r = document.getElementById("builderR").value.trim();
        const e = document.getElementById("builderE").value.trim();
        const l = document.getElementById("builderL").value.trim();
        const out = document.getElementById("builderOutput");
        const fb = document.getElementById("builderFeedback");
        if (!a || !r || !e || !l) {
          fb.innerHTML = `<p style="color:#FCA5A5">Please complete all 4 AREL fields before compiling.</p>`;
          playTone("error");
          return;
        }
        out.innerHTML = `<p><strong>[A]</strong> ${escapeHtml(a)}</p><p><strong>[R]</strong> ${escapeHtml(r)}</p><p><strong>[E]</strong> ${escapeHtml(e)}</p><p><strong>[L]</strong> ${escapeHtml(l)}</p>`;
        const hasReasoningWord = /\b(because|since|therefore|thus|leads to|due to)\b/i.test(r);
        const hasEvidenceWord = /\b(for example|for instance|study|research|data|history|percent|%)\b/i.test(e);
        fb.innerHTML = `
          <div class="strong-box">
            <strong>AREL Structural Check:</strong>
            <ul>
              <li>Assertion: ${a.length > 20 ? "Clear and complete" : "Try expanding into a fuller claim"}.</li>
              <li>Reasoning: ${hasReasoningWord ? "Strong causal connector detected!" : "Add 'because' or 'since' to sharpen cause-and-effect."}</li>
              <li>Evidence: ${hasEvidenceWord ? "Concrete evidence marker detected!" : "Include 'For example...' or a specific fact."}</li>
              <li>Link Back: ${l.length > 20 ? "Solid synthesis back to the motion." : "Make your Link Back more explicit."}</li>
            </ul>
          </div>`;
        markLessonComplete("arel_builder");
        awardXP(20, "Compiled 4-Step AREL Argument");
        unlockAchievement("arel_master");
      });
    }
  }

  // -------------------- AI Debate Arena & Debate with the Biys --------------------
  function renderDebateSetupUI() {
    const featured = document.getElementById("featuredDebateBiys");
    const three = PLATFORM_DATA.orators.filter(o => o.isThreeGreat);
    if (featured) {
      featured.innerHTML = three
        .map(
          b => `
        <div class="debate-biy-hero-card glass-card ${b.id === currentOratorId ? "selected" : ""}" data-id="${b.id}">
          ${b.id === currentOratorId ? '<span class="selected-pill">Selected</span>' : ""}
          <div class="biy-card-top">
            <div class="biy-portrait-box">${createOratorSVG(b)}</div>
            <div>
              <h3>${b.nameEn}</h3>
              <span class="muted">${b.nameKz}</span>
            </div>
          </div>
          <p class="muted" style="margin:10px 0 6px">${b.debatePersonality.roleLabel}</p>
          <p style="font-size:0.86rem;margin:0">${b.oratoryStyle}</p>
        </div>`
        )
        .join("");

      featured.querySelectorAll(".debate-biy-hero-card").forEach(card => {
        card.addEventListener("click", () => selectDebateOrator(card.dataset.id, true));
      });
    }

    const oppSelect = document.getElementById("debateOpponentSelect");
    if (oppSelect && oppSelect.options.length === 0) {
      oppSelect.innerHTML = PLATFORM_DATA.orators
        .map(o => `<option value="${o.id}">${o.nameEn} (${o.nameKz})</option>`)
        .join("");
      oppSelect.addEventListener("change", () => selectDebateOrator(oppSelect.value, true));
    }

    const topicSelect = document.getElementById("debateTopicSelect");
    if (topicSelect && topicSelect.options.length === 0) {
      topicSelect.innerHTML = PLATFORM_DATA.debateTopics
        .map(t => `<option value="${escapeHtml(t.title)}">[${t.category}] ${t.title}</option>`)
        .join("");
    }
    updateSelectedOpponentCard();
  }

  function selectDebateOrator(id, resetChat = false) {
    currentOratorId = id;
    const oppSelect = document.getElementById("debateOpponentSelect");
    if (oppSelect) oppSelect.value = id;
    renderDebateSetupUI();
    updateSelectedOpponentCard();
    if (resetChat) startDebateSession();
  }

  function updateSelectedOpponentCard() {
    const o = PLATFORM_DATA.orators.find(item => item.id === currentOratorId) || PLATFORM_DATA.orators[0];
    const mini = document.getElementById("selectedOpponentCard");
    if (mini) {
      mini.innerHTML = `<strong>Style:</strong> ${o.debatePersonality.roleLabel}<br/><strong>Focus:</strong> ${o.debatePersonality.focus}`;
    }
    const avatar = document.getElementById("roomOpponentAvatar");
    const nameEl = document.getElementById("roomOpponentName");
    const styleEl = document.getElementById("roomOpponentStyle");
    if (avatar) avatar.innerHTML = createOratorSVG(o);
    if (nameEl) nameEl.textContent = `${o.nameEn} (${o.nameKz})`;
    if (styleEl) styleEl.textContent = `Educational Simulation • ${o.debatePersonality.roleLabel}`;
  }

  function startDebateSession() {
    const o = PLATFORM_DATA.orators.find(item => item.id === currentOratorId) || PLATFORM_DATA.orators[0];
    const mode = document.getElementById("debateModeSelect").value;
    const topic = document.getElementById("debateTopicSelect").value;
    debateSession = { round: 1, messages: [], studentInputs: [], active: true };
    document.getElementById("debateRoundNum").textContent = "1";
    document.getElementById("debateReportContainer").classList.add("hidden");
    const log = document.getElementById("debateChatLog");
    log.innerHTML = "";

    let opening = "";
    if (mode === "mentor") {
      opening = `[AI Biys Mentor — Inspired by ${o.nameEn}] Welcome! Let us practice the motion: "${topic}" (Your position: ${currentPosition}). Begin with a clear Assertion and Reasoning. Remember: strong oratory balances logic with fairness.`;
    } else if (mode === "standard") {
      opening = `[AI Opponent] Motion: "${topic}". You are arguing ${currentPosition}. Present your opening AREL argument, and I will challenge your weakest assumption.`;
    } else {
      opening = `[Educational Simulation inspired by ${o.nameEn}] ${o.debatePersonality.challengePrompt} (Motion: "${topic}" — Your stance: ${currentPosition})`;
    }
    appendChatBubble("ai", o.nameEn, opening);
  }

  function appendChatBubble(role, sender, text) {
    const log = document.getElementById("debateChatLog");
    const div = document.createElement("div");
    div.className = `chat-bubble ${role}`;
    div.innerHTML = `<div class="chat-sender">${escapeHtml(sender)}</div><div>${escapeHtml(text)}</div>`;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    debateSession.messages.push({ role, sender, text });
  }

  function analyzeStudentArgument(text) {
    const words = text.trim().split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const hasAssertion = /\b(believe|argue|claim|should|must|essential|vital|disagree|agree|propose)\b/i.test(text) || wordCount >= 8;
    const hasReasoning = /\b(because|since|therefore|thus|as a result|leads to|causes|so that)\b/i.test(text);
    const hasEvidence = /\b(for example|for instance|such as|study|research|data|history|percent|%|\d{2,}|kazakh|school|society)\b/i.test(text);
    const hasLinkBack = /\b(therefore|thus|consequently|this proves|in conclusion|overall|this shows)\b/i.test(text);

    const grammarIssues = [];
    if (!/^[A-Z]/.test(text.trim())) grammarIssues.push("Start your argument with a capital letter.");
    if (!/[.!?]$/.test(text.trim())) grammarIssues.push("End your sentences with proper punctuation (., !, or ?).");
    if (/\bi\b/.test(text)) grammarIssues.push("Capitalize the pronoun 'I' in formal English.");
    if (/\b(very good|very bad|a lot of things|stuff|kind of)\b/i.test(text)) {
      grammarIssues.push("Replace informal phrasing ('very good', 'stuff', 'kind of') with academic terms ('beneficial', 'factors', 'partially').");
    }

    const argStrength = Math.min(98, 45 + (hasAssertion ? 20 : 5) + Math.min(25, wordCount * 0.7));
    const reasoning = Math.min(98, 40 + (hasReasoning ? 35 : 8) + Math.min(18, wordCount * 0.4));
    const evidence = Math.min(98, 35 + (hasEvidence ? 42 : 10) + (wordCount > 25 ? 10 : 0));
    const grammar = Math.max(55, 94 - grammarIssues.length * 9);
    const uniqueWords = new Set(words.map(w => w.toLowerCase().replace(/[^a-z]/g, ""))).size;
    const vocab = Math.min(96, 50 + Math.min(40, uniqueWords * 1.3));
    const arelScore = Math.round(((hasAssertion ? 25 : 8) + (hasReasoning ? 25 : 8) + (hasEvidence ? 25 : 8) + (hasLinkBack ? 25 : 8)));
    const persuasiveness = Math.round((argStrength + reasoning + arelScore) / 3);

    return {
      wordCount, hasAssertion, hasReasoning, hasEvidence, hasLinkBack, grammarIssues,
      scores: {
        argStrength: Math.round(argStrength),
        reasoning: Math.round(reasoning),
        evidence: Math.round(evidence),
        grammar: Math.round(grammar),
        vocab: Math.round(vocab),
        persuasiveness,
        arelScore
      }
    };
  }

  function generateSimulatedReply(studentText, analysis) {
    const o = PLATFORM_DATA.orators.find(item => item.id === currentOratorId) || PLATFORM_DATA.orators[0];
    const mode = document.getElementById("debateModeSelect").value;
    const diff = document.getElementById("debateDifficultySelect").value;

    const missing = [];
    if (!analysis.hasReasoning) missing.push("causal reasoning (explain WHY using 'because' or 'since')");
    if (!analysis.hasEvidence) missing.push("specific evidence or a concrete real-world example");
    if (!analysis.hasLinkBack) missing.push("a clear Link Back connecting your proof to the motion");

    const followUps = o.debatePersonality.followUpQuestions;
    const roundIdx = (debateSession.round - 1) % followUps.length;
    const challenge = followUps[roundIdx];

    if (mode === "mentor") {
      const tip = missing.length
        ? `To elevate this like ${o.nameEn}'s tradition, strengthen your ${missing.join(" and ")}.`
        : `Strong AREL structure! Your Assertion, Reasoning, Evidence, and Link Back are all visible.`;
      return `[AI Mentor] ${tip} Now try countering this objection: ${challenge}`;
    }

    const pressurePrefix =
      diff === "expert" || diff === "advanced"
        ? `Let us examine your claim rigorously. `
        : `I hear your point. `;

    if (analysis.wordCount < 10) {
      return `${pressurePrefix}Your response is too brief to persuade a council. State a full Assertion, explain your Reasoning, and give Evidence. ${challenge}`;
    }
    if (!analysis.hasEvidence) {
      return `${pressurePrefix}Your reasoning is developing, yet an argument without concrete evidence remains unproven. Support your stance with a specific example: ${challenge}`;
    }
    if (!analysis.hasReasoning) {
      return `${pressurePrefix}You stated a claim, but you did not explain the logical mechanism behind it. Why does your point hold true under scrutiny? ${challenge}`;
    }
    return `${pressurePrefix}You offered structured reasoning, but a skilled opponent would test its limits. ${challenge}`;
  }

  async function handleSendDebateMessage() {
    const input = document.getElementById("debateUserInput");
    const text = input.value.trim();
    if (!text) return;

    const o = PLATFORM_DATA.orators.find(item => item.id === currentOratorId) || PLATFORM_DATA.orators[0];
    appendChatBubble("student", state.studentName, text);
    debateSession.studentInputs.push(text);
    input.value = "";
    unlockAchievement("first_argument");
    awardXP(10, `Debate Round ${debateSession.round}`);

    const log = document.getElementById("debateChatLog");
    const typing = document.createElement("div");
    typing.className = "chat-bubble ai";
    typing.innerHTML = `<div class="chat-sender">${o.nameEn}</div><div class="typing-dots"><span></span><span></span><span></span></div>`;
    log.appendChild(typing);
    log.scrollTop = log.scrollHeight;

    const analysis = analyzeStudentArgument(text);
    let reply = "";

    if (state.apiConfig.endpoint && state.apiConfig.apiKey) {
      try {
        const res = await fetch(state.apiConfig.endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${state.apiConfig.apiKey}`
          },
          body: JSON.stringify({
            model: state.apiConfig.model || "gpt-4o-mini",
            messages: [
              {
                role: "system",
                content: `You are an educational AI debate simulator inspired by ${o.nameEn} (${o.debatePersonality.focus}). Never invent historical quotes. Challenge the student's English AREL argument concisely and ask a sharp follow-up question.`
              },
              ...debateSession.messages.slice(-6).map(m => ({
                role: m.role === "ai" ? "assistant" : "user",
                content: m.text
              }))
            ]
          })
        });
        const data = await res.json();
        reply = data?.choices?.[0]?.message?.content || generateSimulatedReply(text, analysis);
      } catch {
        reply = generateSimulatedReply(text, analysis);
      }
    } else {
      await new Promise(r => setTimeout(r, 650));
      reply = generateSimulatedReply(text, analysis);
    }

    typing.remove();
    debateSession.round += 1;
    document.getElementById("debateRoundNum").textContent = String(debateSession.round);
    appendChatBubble("ai", o.nameEn, reply);
  }

  function finishAndEvaluateDebate() {
    if (debateSession.studentInputs.length === 0) {
      showToast("Write an Argument First", "Send at least one English argument before generating your evaluation report.");
      return;
    }
    const combined = debateSession.studentInputs.join(" ");
    const analysis = analyzeStudentArgument(combined);
    const s = analysis.scores;
    const overall = Math.round(
      (s.argStrength + s.reasoning + s.evidence + s.grammar + s.vocab + s.persuasiveness + s.arelScore) / 7
    );
    const o = PLATFORM_DATA.orators.find(item => item.id === currentOratorId) || PLATFORM_DATA.orators[0];
    const topic = document.getElementById("debateTopicSelect").value;

    const entries = [
      ["Argument Strength", s.argStrength],
      ["Reasoning Quality", s.reasoning],
      ["Evidence Usage", s.evidence],
      ["English Grammar", s.grammar],
      ["Vocabulary", s.vocab],
      ["Persuasiveness", s.persuasiveness],
      ["AREL Structure", s.arelScore]
    ];
    const sorted = [...entries].sort((a, b) => b[1] - a[1]);
    const strongest = sorted[0];
    const weakest = sorted[sorted.length - 1];

    const xpEarned = Math.max(20, Math.round(overall * 0.6));
    awardXP(xpEarned, `Completed Debate vs ${o.nameEn} (${overall}/100)`);
    if (overall >= 75) unlockAchievement("debate_champion");

    state.debateHistory.unshift({
      opponent: o.nameEn,
      topic,
      position: currentPosition,
      overall,
      date: new Date().toLocaleDateString()
    });
    state.debateHistory = state.debateHistory.slice(0, 10);
    saveState();
    renderDebateHistory();
    updateDashboardUI();

    const reportEl = document.getElementById("debateReportContainer");
    reportEl.classList.remove("hidden");
    reportEl.innerHTML = `
      <div class="panel-header-row">
        <h3>Live Performance Evaluation Report</h3>
        <span class="badge-note">Overall Score: ${overall}/100 (+${xpEarned} XP)</span>
      </div>
      <div class="report-scores-grid">
        ${entries.map(([label, val]) => `<div class="score-metric"><span>${label}</span><strong>${val}/100</strong></div>`).join("")}
      </div>
      <div class="report-details-grid">
        <div class="report-box">
          <h4>Strengths &amp; Gaps</h4>
          <p><strong>Strongest Area:</strong> ${strongest[0]} (${strongest[1]}/100)</p>
          <p><strong>Needs Most Work:</strong> ${weakest[0]} (${weakest[1]}/100)</p>
          <p><strong>Grammar &amp; Style Notes:</strong> ${analysis.grammarIssues.length ? analysis.grammarIssues.join(" ") : "Clean sentence mechanics and formal tone!"}</p>
        </div>
        <div class="report-box">
          <h4>Model AREL Version for Your Motion</h4>
          <p><strong>Assertion:</strong> I firmly argue ${currentPosition === "FOR" ? "in favor of" : "against"} the motion that ${topic.toLowerCase()}</p>
          <p><strong>Reasoning:</strong> This is vital because balanced public policy requires both logical accountability and long-term fairness.</p>
          <p><strong>Evidence:</strong> For example, structured educational and civic programs demonstrate measurable gains when principles are backed by clear rules.</p>
          <p><strong>Link Back:</strong> Therefore, adopting this stance directly fulfills the core ethical and practical goal of the debate.</p>
        </div>
      </div>`;
    reportEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function renderDebateHistory() {
    const el = document.getElementById("debateHistoryList");
    if (!el) return;
    if (!state.debateHistory.length) {
      el.innerHTML = `<p class="muted">Complete a debate session to record your performance history here.</p>`;
      return;
    }
    el.innerHTML = state.debateHistory
      .map(
        h => `
      <div class="history-item">
        <div><strong>vs ${escapeHtml(h.opponent)}</strong> (${h.position}) &bull; <span class="muted">${escapeHtml(h.topic)}</span></div>
        <div><span class="badge-note">${h.overall}/100</span> <span class="muted">${h.date}</span></div>
      </div>`
      )
      .join("");
  }

  // -------------------- Quizzes --------------------
  function startQuiz(cat = "all") {
    quizState.category = cat;
    quizState.questions =
      cat === "all"
        ? [...PLATFORM_DATA.quizQuestions]
        : PLATFORM_DATA.quizQuestions.filter(q => q.cat === cat);
    quizState.index = 0;
    quizState.score = 0;
    quizState.answered = false;
    document.getElementById("quizActiveArea").classList.remove("hidden");
    document.getElementById("quizResultScreen").classList.add("hidden");
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const q = quizState.questions[quizState.index];
    if (!q) return;
    const total = quizState.questions.length;
    document.getElementById("quizQuestionCounter").textContent = `Question ${quizState.index + 1} of ${total}`;
    document.getElementById("quizScoreLive").textContent = `Score: ${quizState.score}`;
    document.getElementById("quizProgressBar").style.width = `${(quizState.index / total) * 100}%`;
    document.getElementById("quizQuestionBox").innerHTML = `<h3>${q.q}</h3>`;
    const grid = document.getElementById("quizOptionsGrid");
    grid.innerHTML = q.options
      .map((opt, idx) => `<button class="quiz-option-btn" data-idx="${idx}">${opt}</button>`)
      .join("");
    document.getElementById("quizExplanationBox").classList.add("hidden");
    document.getElementById("quizNextBtn").classList.add("hidden");
    quizState.answered = false;

    grid.querySelectorAll(".quiz-option-btn").forEach(btn => {
      btn.addEventListener("click", () => handleQuizAnswer(Number(btn.dataset.idx)));
    });
  }

  function handleQuizAnswer(idx) {
    if (quizState.answered) return;
    quizState.answered = true;
    const q = quizState.questions[quizState.index];
    const buttons = document.querySelectorAll("#quizOptionsGrid .quiz-option-btn");
    buttons.forEach(b => (b.disabled = true));
    state.quizAttempts += 1;

    if (idx === q.ans) {
      buttons[idx].classList.add("correct");
      quizState.score += 1;
      state.quizCorrect += 1;
      playTone("success");
    } else {
      buttons[idx].classList.add("wrong");
      buttons[q.ans].classList.add("correct");
      playTone("error");
    }
    saveState();

    const expBox = document.getElementById("quizExplanationBox");
    expBox.textContent = q.exp;
    expBox.classList.remove("hidden");
    document.getElementById("quizScoreLive").textContent = `Score: ${quizState.score}`;
    document.getElementById("quizNextBtn").classList.remove("hidden");
  }

  function showQuizResults() {
    const total = quizState.questions.length;
    const pct = Math.round((quizState.score / total) * 100);
    const xp = quizState.score * 10;
    awardXP(xp, `Quiz Completed (${pct}%)`);
    if (pct >= 80) unlockAchievement("critical_thinker");
    document.getElementById("quizActiveArea").classList.add("hidden");
    const res = document.getElementById("quizResultScreen");
    res.classList.remove("hidden");
    res.innerHTML = `
      <h3>Quiz Complete!</h3>
      <div class="stat-number">${pct}%</div>
      <p>You answered <strong>${quizState.score}</strong> out of <strong>${total}</strong> questions correctly and earned <strong>+${xp} XP</strong>.</p>
      <button class="btn btn-primary" id="retryQuizBtn">Retry Quiz</button>`;
    document.getElementById("retryQuizBtn").addEventListener("click", () => startQuiz(quizState.category));
  }

  // -------------------- Toolkit (Writing, Generators, Flashcards, Dictionary, Practice, FAQ) --------------------
  function setupToolkit() {
    // Writing Assistant
    document.getElementById("sampleWritingBtn")?.addEventListener("click", () => {
      document.getElementById("writingAssistantInput").value =
        "i think maybe AI is very good for debate students because it helps them practice english. For example students can write arguments at home";
    });
    document.getElementById("analyzeWritingBtn")?.addEventListener("click", () => {
      const text = document.getElementById("writingAssistantInput").value.trim();
      const out = document.getElementById("writingAssistantOutput");
      if (!text) return;
      const analysis = analyzeStudentArgument(text);
      const upgraded = text
        .replace(/\bi think maybe\b/gi, "I firmly argue that")
        .replace(/\bvery good\b/gi, "highly effective")
        .replace(/\bvery bad\b/gi, "counterproductive")
        .replace(/\bi\b/g, "I");
      out.innerHTML = `
        <div class="strong-box">
          <strong>AI English Feedback:</strong>
          <p>Word Count: ${analysis.wordCount} | Grammar Score: ${analysis.scores.grammar}/100 | AREL Score: ${analysis.scores.arelScore}/100</p>
          <p><strong>Notes:</strong> ${analysis.grammarIssues.length ? analysis.grammarIssues.join(" ") : "Strong academic mechanics!"}</p>
          <p><strong>Suggested Academic Polish:</strong> "${escapeHtml(upgraded)}"</p>
        </div>`;
      awardXP(15, "Used AI English Writing Assistant");
      unlockAchievement("english_speaker");
    });

    // Generators
    let lastGenTopic = PLATFORM_DATA.debateTopics[0].title;
    document.getElementById("genTopicBtn")?.addEventListener("click", () => {
      const t = PLATFORM_DATA.debateTopics[Math.floor(Math.random() * PLATFORM_DATA.debateTopics.length)];
      lastGenTopic = t.title;
      document.getElementById("generatedTopicBox").innerHTML = `<span class="badge-note">${t.category}</span><p style="margin-top:8px"><strong>${t.title}</strong></p>`;
    });
    document.getElementById("sendTopicToDebateBtn")?.addEventListener("click", () => {
      const sel = document.getElementById("debateTopicSelect");
      for (const opt of sel.options) {
        if (opt.value === lastGenTopic) sel.value = lastGenTopic;
      }
      document.getElementById("debate-arena").scrollIntoView({ behavior: "smooth" });
      startDebateSession();
    });
    document.getElementById("genArgBtn")?.addEventListener("click", () => {
      const arg = PLATFORM_DATA.randomArguments[Math.floor(Math.random() * PLATFORM_DATA.randomArguments.length)];
      document.getElementById("generatedArgBox").textContent = arg;
    });
    document.getElementById("claimDailyChallengeBtn")?.addEventListener("click", () => {
      document.getElementById("debate-arena").scrollIntoView({ behavior: "smooth" });
      awardXP(40, "Accepted Daily Debate Challenge");
    });

    // Flashcards & Vocab
    renderFlashcard();
    const vocabList = document.getElementById("vocabBuilderList");
    if (vocabList) {
      vocabList.innerHTML = PLATFORM_DATA.flashcards
        .map(f => `<div class="vocab-item"><strong>${f.word}</strong> (${f.kz}) — <span class="muted">${f.def}</span></div>`)
        .join("");
    }
    document.getElementById("flashcardScene")?.addEventListener("click", () => {
      document.getElementById("flashcardCard").classList.toggle("flipped");
    });
    document.getElementById("prevFlashcardBtn")?.addEventListener("click", () => {
      flashcardIdx = (flashcardIdx - 1 + PLATFORM_DATA.flashcards.length) % PLATFORM_DATA.flashcards.length;
      renderFlashcard();
    });
    document.getElementById("nextFlashcardBtn")?.addEventListener("click", () => {
      flashcardIdx = (flashcardIdx + 1) % PLATFORM_DATA.flashcards.length;
      renderFlashcard();
    });
    document.getElementById("masterFlashcardBtn")?.addEventListener("click", () => {
      const word = PLATFORM_DATA.flashcards[flashcardIdx].word;
      if (!state.flashcardsMastered.includes(word)) {
        state.flashcardsMastered.push(word);
        saveState();
        awardXP(5, `Mastered Vocab: ${word}`);
        if (state.flashcardsMastered.length >= 3) unlockAchievement("english_speaker");
      } else {
        showToast("Already Mastered", `"${word}" is already in your mastered deck.`);
      }
    });

    // Dictionary
    renderDictionary("");
    document.getElementById("dictionarySearchInput")?.addEventListener("input", e => {
      renderDictionary(e.target.value);
    });

    // Practice Arena
    let pIdx = 0;
    const pBox = document.getElementById("practicePromptBox");
    if (pBox) pBox.textContent = PLATFORM_DATA.practicePrompts[0];
    document.getElementById("newPracticePromptBtn")?.addEventListener("click", () => {
      pIdx = (pIdx + 1) % PLATFORM_DATA.practicePrompts.length;
      pBox.textContent = PLATFORM_DATA.practicePrompts[pIdx];
    });
    document.getElementById("startPracticeTimerBtn")?.addEventListener("click", () => {
      clearInterval(practiceTimer);
      practiceSeconds = 60;
      document.getElementById("practiceTimerDisplay").textContent = "60s";
      practiceTimer = setInterval(() => {
        practiceSeconds -= 1;
        document.getElementById("practiceTimerDisplay").textContent = `${practiceSeconds}s`;
        if (practiceSeconds <= 0) {
          clearInterval(practiceTimer);
          showToast("Time's Up!", "Submit your rapid AREL drill to see your score!");
        }
      }, 1000);
    });
    document.getElementById("submitPracticeBtn")?.addEventListener("click", () => {
      clearInterval(practiceTimer);
      const val = document.getElementById("practiceArenaInput").value.trim();
      if (!val) return;
      const a = analyzeStudentArgument(val);
      document.getElementById("practiceFeedbackOutput").innerHTML = `
        <div class="strong-box">
          <strong>Rapid Drill Score: ${a.scores.arelScore}/100</strong> &bull; Words: ${a.wordCount}<br/>
          Assertion: ${a.hasAssertion ? "Yes" : "Missing"} | Reasoning: ${a.hasReasoning ? "Yes" : "Missing"} | Evidence: ${a.hasEvidence ? "Yes" : "Missing"} | Link Back: ${a.hasLinkBack ? "Yes" : "Missing"}
        </div>`;
      awardXP(15, "Completed Rapid Practice Drill");
    });

    // FAQ
    const faqList = document.getElementById("faqList");
    if (faqList) {
      faqList.innerHTML = PLATFORM_DATA.faqs
        .map(
          f => `
        <div class="faq-item">
          <button class="faq-q"><span>${f.q}</span><span>+</span></button>
          <div class="faq-a">${f.a}</div>
        </div>`
        )
        .join("");
      faqList.querySelectorAll(".faq-q").forEach(btn => {
        btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"));
      });
    }
  }

  function renderFlashcard() {
    const f = PLATFORM_DATA.flashcards[flashcardIdx];
    document.getElementById("flashcardCard")?.classList.remove("flipped");
    document.getElementById("fcCategory").textContent = f.cat;
    document.getElementById("fcWord").textContent = f.word;
    document.getElementById("fcKazakh").textContent = f.kz;
    document.getElementById("fcDefinition").textContent = f.def;
    document.getElementById("fcExample").textContent = f.ex;
    document.getElementById("flashcardCounter").textContent = `${flashcardIdx + 1} / ${PLATFORM_DATA.flashcards.length}`;
  }

  function renderDictionary(query) {
    const grid = document.getElementById("dictionaryGrid");
    if (!grid) return;
    const q = query.trim().toLowerCase();
    const items = PLATFORM_DATA.flashcards.filter(
      f => f.word.toLowerCase().includes(q) || f.def.toLowerCase().includes(q) || f.kz.toLowerCase().includes(q)
    );
    grid.innerHTML = items
      .map(f => `<div class="dict-card"><strong>${f.word}</strong> <span class="badge-note">${f.cat}</span><p class="muted">${f.def}</p></div>`)
      .join("");
  }

  // -------------------- Dashboard & Certificate --------------------
  function updateDashboardUI() {
    const { current, next } = getLevelInfo(state.xp);
    document.getElementById("headerLevel").textContent = current.name;
    document.getElementById("headerXP").textContent = state.xp;
    document.getElementById("dashStudentName").textContent = state.studentName;
    document.getElementById("dashLevelTitle").textContent = current.name;
    document.getElementById("dashTotalXP").textContent = state.xp;

    if (next) {
      const pct = Math.min(100, Math.round(((state.xp - current.minXP) / (next.minXP - current.minXP)) * 100));
      document.getElementById("dashNextLevelText").textContent = `Next: ${next.name} (${next.minXP} XP)`;
      document.getElementById("dashXPBar").style.width = `${pct}%`;
    } else {
      document.getElementById("dashNextLevelText").textContent = "Maximum Rank Achieved!";
      document.getElementById("dashXPBar").style.width = "100%";
    }

    const quizAcc = state.quizAttempts ? Math.round((state.quizCorrect / state.quizAttempts) * 100) : 0;
    const debateAvg = state.debateHistory.length
      ? Math.round(state.debateHistory.reduce((acc, d) => acc + d.overall, 0) / state.debateHistory.length)
      : 0;

    document.getElementById("dashStreak").textContent = state.streak;
    document.getElementById("dashLessonsCount").textContent = state.completedLessons.length;
    document.getElementById("dashQuizAcc").textContent = `${quizAcc}%`;
    document.getElementById("dashDebateAvg").textContent = debateAvg;

    // Skill bars
    const barsEl = document.getElementById("dashProgressBars");
    if (barsEl) {
      const skills = [
        ["AREL Academy Mastery", Math.min(100, state.completedLessons.length * 20)],
        ["Quiz Accuracy", quizAcc],
        ["AI Debate Performance", debateAvg],
        ["English Vocabulary", Math.min(100, state.flashcardsMastered.length * 15)]
      ];
      barsEl.innerHTML = skills
        .map(
          ([name, pct]) => `
        <div class="skill-bar-item">
          <div class="skill-bar-head"><span>${name}</span><span>${pct}%</span></div>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
        </div>`
        )
        .join("");
    }

    // Achievements
    const achGrid = document.getElementById("achievementsGrid");
    if (achGrid) {
      document.getElementById("achievementCountText").textContent = `${state.unlockedAchievements.length} / ${PLATFORM_DATA.achievements.length} Unlocked`;
      achGrid.innerHTML = PLATFORM_DATA.achievements
        .map(a => {
          const unlocked = state.unlockedAchievements.includes(a.id);
          return `
          <div class="ach-badge ${unlocked ? "unlocked" : ""}">
            <div style="font-size:1.5rem">${a.icon}</div>
            <strong>${a.title}</strong>
            <p class="muted" style="font-size:0.8rem;margin:4px 0 0">${a.desc}</p>
          </div>`;
        })
        .join("");
    }

    // Leaderboard
    const lbEl = document.getElementById("leaderboardList");
    if (lbEl) {
      const combined = [...PLATFORM_DATA.leaderboard, { name: `${state.studentName} (You)`, level: current.name, xp: state.xp }]
        .sort((a, b) => b.xp - a.xp);
      lbEl.innerHTML = combined
        .map((row, idx) => `<div class="leaderboard-item"><span>#${idx + 1} ${escapeHtml(row.name)} <em class="muted">(${row.level})</em></span><strong>${row.xp} XP</strong></div>`)
        .join("");
    }

    // Recent Activity
    const actEl = document.getElementById("recentActivityList");
    if (actEl) {
      actEl.innerHTML = state.recentActivity.length
        ? state.recentActivity.map(a => `<li><span>${escapeHtml(a.text)}</span><span class="muted">${a.time}</span></li>`).join("")
        : `<li class="muted">Start a lesson, quiz, or debate to track your activity.</li>`;
    }

    // Certificate Sync
    document.getElementById("certDisplayName").textContent = state.studentName;
    document.getElementById("certLevel").textContent = current.name;
    document.getElementById("certXP").textContent = state.xp;
    document.getElementById("certScore").textContent = `${debateAvg || quizAcc || 85}/100`;
    document.getElementById("certDate").textContent = new Date().toLocaleDateString();
  }

  // -------------------- Global Search, Particles, Counters, Reveal --------------------
  function setupGlobalSearch() {
    const modal = document.getElementById("searchModal");
    const input = document.getElementById("globalSearchInput");
    const results = document.getElementById("globalSearchResults");
    document.getElementById("searchModalBtn")?.addEventListener("click", () => {
      modal.classList.remove("hidden");
      input.focus();
    });
    input?.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        results.innerHTML = "";
        return;
      }
      const matches = [];
      PLATFORM_DATA.orators.forEach(o => {
        if (o.nameEn.toLowerCase().includes(q) || o.nameKz.toLowerCase().includes(q) || o.shortBio.toLowerCase().includes(q)) {
          matches.push({ title: `${o.nameEn} (${o.nameKz})`, sub: o.period, action: () => openOratorModal(o.id) });
        }
      });
      PLATFORM_DATA.flashcards.forEach(f => {
        if (f.word.toLowerCase().includes(q) || f.def.toLowerCase().includes(q)) {
          matches.push({ title: `Term: ${f.word}`, sub: f.def, action: () => document.getElementById("toolkit").scrollIntoView({ behavior: "smooth" }) });
        }
      });
      results.innerHTML = matches.length
        ? matches.slice(0, 7).map((m, i) => `<div class="search-result-item" data-idx="${i}"><strong>${escapeHtml(m.title)}</strong><div class="muted">${escapeHtml(m.sub)}</div></div>`).join("")
        : `<p class="muted">No results found.</p>`;
      results.querySelectorAll(".search-result-item").forEach(el => {
        el.addEventListener("click", () => {
          modal.classList.add("hidden");
          matches[Number(el.dataset.idx)].action();
        });
      });
    });
  }

  function initParticles() {
    const canvas = document.getElementById("particlesCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
    const dots = Array.from({ length: 34 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2 + 0.8,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      color: Math.random() > 0.5 ? "rgba(212,175,55,0.45)" : "rgba(20,184,166,0.4)"
    }));
    function tick() {
      ctx.clearRect(0, 0, w, h);
      dots.forEach(d => {
        d.x = (d.x + d.vx + w) % w;
        d.y = (d.y + d.vy + h) % h;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }
    tick();
  }

  function initScrollRevealAndCounters() {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            entry.target.querySelectorAll(".stat-number[data-target]").forEach(el => {
              if (el.dataset.counted) return;
              el.dataset.counted = "1";
              const target = Number(el.dataset.target);
              let cur = 0;
              const step = Math.max(1, Math.ceil(target / 30));
              const iv = setInterval(() => {
                cur = Math.min(target, cur + step);
                el.textContent = cur;
                if (cur >= target) clearInterval(iv);
              }, 28);
            });
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // -------------------- Initialization & Event Wiring --------------------
  document.addEventListener("DOMContentLoaded", () => {
    // Preloader
    setTimeout(() => document.getElementById("preloader")?.classList.add("fade-out"), 450);

    // Apply saved theme
    document.documentElement.setAttribute("data-theme", state.theme);
    if (state.theme === "light") {
      document.getElementById("themeIconSun")?.classList.add("hidden");
      document.getElementById("themeIconMoon")?.classList.remove("hidden");
    }

    // Daily Wisdom
    const dw = PLATFORM_DATA.dailyWisdoms[new Date().getDate() % PLATFORM_DATA.dailyWisdoms.length];
    const dwEl = document.getElementById("dailyWisdomText");
    if (dwEl) dwEl.textContent = dw;

    // Render Sections
    renderThreeBiys();
    renderOratorsGallery("all");
    renderArelPillar("A");
    renderBiysArelBridge();
    setupArelBuilder();
    renderDebateSetupUI();
    startDebateSession();
    renderDebateHistory();
    startQuiz("all");
    setupToolkit();
    setupGlobalSearch();
    updateDashboardUI();
    initParticles();
    initScrollRevealAndCounters();

    // Mobile nav
    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
      document.getElementById("mainNav")?.classList.toggle("open");
    });
    document.querySelectorAll(".main-nav .nav-link").forEach(link => {
      link.addEventListener("click", () => document.getElementById("mainNav")?.classList.remove("open"));
    });

    // Hero AI chips
    document.querySelectorAll(".chip-btn[data-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelector(btn.dataset.jump)?.scrollIntoView({ behavior: "smooth" });
      });
    });

    // Theme & Sound Toggles
    document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      document.getElementById("themeIconSun")?.classList.toggle("hidden");
      document.getElementById("themeIconMoon")?.classList.toggle("hidden");
      saveState();
    });
    document.getElementById("soundToggleBtn")?.addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      document.getElementById("soundIconOn")?.classList.toggle("hidden");
      document.getElementById("soundIconOff")?.classList.toggle("hidden");
      saveState();
    });

    // Orator Filters & Delegated Clicks
    document.querySelectorAll("[data-orator-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-orator-filter]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderOratorsGallery(btn.dataset.oratorFilter);
      });
    });

    document.body.addEventListener("click", e => {
      const debateBtn = e.target.closest(".start-orator-debate");
      if (debateBtn) {
        selectDebateOrator(debateBtn.dataset.id, true);
        document.getElementById("oratorModal")?.classList.add("hidden");
        document.getElementById("debate-arena")?.scrollIntoView({ behavior: "smooth" });
      }
      const modalBtn = e.target.closest(".view-orator-modal");
      if (modalBtn) openOratorModal(modalBtn.dataset.id);

      const closeTarget = e.target.closest("[data-close-modal]");
      if (closeTarget) {
        document.getElementById(closeTarget.dataset.closeModal)?.classList.add("hidden");
      }
    });

    // Academy & Toolkit Tabs
    document.querySelectorAll("[data-academy-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-academy-tab]").forEach(b => b.classList.remove("active"));
        document.querySelectorAll(".academy-panel").forEach(p => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(`academy-${btn.dataset.academyTab}`)?.classList.add("active");
      });
    });
    document.querySelectorAll("#arelPillarSelector .pillar-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#arelPillarSelector .pillar-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderArelPillar(btn.dataset.pillar);
      });
    });
    document.querySelectorAll("[data-tool-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-tool-tab]").forEach(b => b.classList.remove("active"));
        document.querySelectorAll(".tool-panel").forEach(p => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(`tool-${btn.dataset.toolTab}`)?.classList.add("active");
      });
    });

    // Debate Controls
    document.querySelectorAll(".pos-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".pos-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentPosition = btn.dataset.pos;
        document.getElementById("roomPositionBadge").textContent = currentPosition;
      });
    });
    document.getElementById("startDebateSessionBtn")?.addEventListener("click", startDebateSession);
    document.getElementById("finishDebateBtn")?.addEventListener("click", finishAndEvaluateDebate);
    document.getElementById("sendDebateMsgBtn")?.addEventListener("click", handleSendDebateMessage);
    document.getElementById("debateUserInput")?.addEventListener("keydown", e => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendDebateMessage();
      }
    });
    document.getElementById("insertArelStarterBtn")?.addEventListener("click", () => {
      const inp = document.getElementById("debateUserInput");
      inp.value =
        "I argue that [Assertion] because [Reasoning]. For example, [Evidence]. Therefore, [Link Back].";
      inp.focus();
    });
    document.getElementById("clearDebateHistoryBtn")?.addEventListener("click", () => {
      state.debateHistory = [];
      saveState();
      renderDebateHistory();
    });

    // API Config Modal
    document.getElementById("apiConfigBtn")?.addEventListener("click", () => {
      document.getElementById("apiEndpointInput").value = state.apiConfig.endpoint || "";
      document.getElementById("apiModelInput").value = state.apiConfig.model || "gpt-4o-mini";
      document.getElementById("apiKeyInput").value = state.apiConfig.apiKey || "";
      document.getElementById("apiConfigModal").classList.remove("hidden");
    });
    document.getElementById("saveApiConfigBtn")?.addEventListener("click", () => {
      state.apiConfig = {
        endpoint: document.getElementById("apiEndpointInput").value.trim(),
        model: document.getElementById("apiModelInput").value.trim() || "gpt-4o-mini",
        apiKey: document.getElementById("apiKeyInput").value.trim()
      };
      saveState();
      document.getElementById("aiEngineModeBadge").textContent =
        state.apiConfig.endpoint && state.apiConfig.apiKey ? "Live AI API" : "Simulated AI";
      document.getElementById("apiConfigModal").classList.add("hidden");
      showToast("Settings Saved", "AI Debate Engine configuration updated.");
    });
    document.getElementById("resetApiConfigBtn")?.addEventListener("click", () => {
      state.apiConfig = { endpoint: "", model: "gpt-4o-mini", apiKey: "" };
      saveState();
      document.getElementById("aiEngineModeBadge").textContent = "Simulated AI";
      document.getElementById("apiConfigModal").classList.add("hidden");
    });

    // Quiz Controls
    document.querySelectorAll("[data-quiz-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-quiz-cat]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        startQuiz(btn.dataset.quizCat);
      });
    });
    document.getElementById("quizNextBtn")?.addEventListener("click", () => {
      quizState.index += 1;
      if (quizState.index >= quizState.questions.length) {
        showQuizResults();
      } else {
        renderQuizQuestion();
      }
    });

    // Dashboard Name & Certificate
    document.getElementById("editNameBtn")?.addEventListener("click", () => {
      const name = prompt("Enter your student name:", state.studentName);
      if (name && name.trim()) {
        state.studentName = name.trim();
        saveState();
        updateDashboardUI();
      }
    });
    document.getElementById("generateCertBtn")?.addEventListener("click", () => {
      const customName = document.getElementById("certNameInput").value.trim();
      if (customName) {
        state.studentName = customName;
        saveState();
        updateDashboardUI();
      }
      window.print();
    });
  });
})();

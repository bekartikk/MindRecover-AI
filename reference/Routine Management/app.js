const STORAGE_KEY = "northstar-routine-studio-v1";

const goalBlueprints = {
  clarity: {
    label: "Find direction",
    focusBlockLabel: "Direction Sprint",
    primaryOutcome: "clarity",
    phaseThree: "Build a repeatable pattern",
    phaseThreeTarget: "Choose one skill lane and make it part of your weekly rhythm.",
    phaseFour: "Make direction visible",
    phaseFourTarget: "Share one output, reflection, or proof of progress publicly or with a mentor."
  },
  productivity: {
    label: "Build a stable routine",
    focusBlockLabel: "Deep Focus Window",
    primaryOutcome: "consistency",
    phaseThree: "Tighten the system",
    phaseThreeTarget: "Turn your best daily anchors into a simple repeatable template.",
    phaseFour: "Protect momentum",
    phaseFourTarget: "Remove one major friction point and lock in a weekly reset ritual."
  },
  career: {
    label: "Grow professionally",
    focusBlockLabel: "Career Accelerator",
    primaryOutcome: "career progress",
    phaseThree: "Create visible proof",
    phaseThreeTarget: "Build a portfolio piece, case study, or applied project tied to your strongest skill.",
    phaseFour: "Position yourself",
    phaseFourTarget: "Reach out, apply, or present your growth through a polished professional artifact."
  },
  learning: {
    label: "Learn faster",
    focusBlockLabel: "Learning Lab",
    primaryOutcome: "faster learning",
    phaseThree: "Convert learning into output",
    phaseThreeTarget: "Teach, summarize, or build something small from what you studied.",
    phaseFour: "Lock retention",
    phaseFourTarget: "Create a system that turns curiosity into a weekly learning pipeline."
  },
  wellbeing: {
    label: "Improve wellbeing",
    focusBlockLabel: "Wellbeing Anchor",
    primaryOutcome: "calm and energy",
    phaseThree: "Rebuild resilience",
    phaseThreeTarget: "Protect recovery windows and make one nourishing habit automatic.",
    phaseFour: "Sustain the baseline",
    phaseFourTarget: "Keep the plan gentle, consistent, and emotionally realistic for the next month."
  },
  sidehustle: {
    label: "Turn passion into income",
    focusBlockLabel: "Offer Builder",
    primaryOutcome: "a monetizable path",
    phaseThree: "Prototype the offer",
    phaseThreeTarget: "Create a tiny paid, public, or testable version of your strongest skill.",
    phaseFour: "Validate and iterate",
    phaseFourTarget: "Collect feedback, refine the offer, and define the next revenue experiment."
  }
};

const discoveryRules = [
  {
    keywords: ["design", "ui", "ux", "visual", "art", "branding", "illustration"],
    category: "Creative",
    skills: ["Visual storytelling", "Experience design", "Creative direction"],
    action: "Publish one visual case study or critique."
  },
  {
    keywords: ["code", "coding", "developer", "software", "python", "javascript", "tech", "app"],
    category: "Technical",
    skills: ["Systems thinking", "Workflow automation", "Product logic"],
    action: "Ship one tiny feature, prototype, or automation."
  },
  {
    keywords: ["writing", "story", "blog", "content", "journal", "copy"],
    category: "Communication",
    skills: ["Narrative framing", "Content strategy", "Reflective thinking"],
    action: "Create a weekly writing cadence with one polished output."
  },
  {
    keywords: ["fitness", "health", "wellness", "yoga", "running", "sports", "gym"],
    category: "Lifestyle",
    skills: ["Habit design", "Energy management", "Self-regulation"],
    action: "Build a recovery ritual that stabilizes your energy."
  },
  {
    keywords: ["business", "startup", "marketing", "sales", "money", "entrepreneur", "freelance"],
    category: "Professional",
    skills: ["Opportunity sensing", "Audience mapping", "Offer design"],
    action: "Test a public-facing micro-offer or portfolio page."
  },
  {
    keywords: ["teach", "teaching", "mentor", "help", "lead", "community", "guide"],
    category: "Relational",
    skills: ["Coaching", "Empathy-led leadership", "Facilitation"],
    action: "Lead one support session, review, or peer conversation."
  },
  {
    keywords: ["research", "science", "math", "reading", "analysis", "study"],
    category: "Academic",
    skills: ["Pattern recognition", "Structured learning", "Critical analysis"],
    action: "Create a focused study stack with spaced review."
  },
  {
    keywords: ["music", "dance", "photo", "film", "video", "editing"],
    category: "Expressive",
    skills: ["Performance confidence", "Aesthetic judgment", "Rhythm awareness"],
    action: "Produce one small shareable piece every week."
  }
];

const emotionalDescriptors = {
  curious: "You have enough spark to explore, but the next move needs structure.",
  steady: "You can handle moderate challenge, especially if the plan stays balanced.",
  overwhelmed: "The system should remove friction first, then add growth with care.",
  burned: "Recovery needs to be a core feature of the routine, not an afterthought.",
  ambitious: "You have strong upward energy, so the plan should channel it without burnout.",
  isolated: "The routine should include connection and low-pressure progress to rebuild momentum."
};

const demoProfile = {
  name: "Aarav",
  goal: "career",
  interests: "design, writing, coding, fitness",
  currentSkills: "communication, Python basics, presentation",
  wakeTime: "06:30",
  sleepTime: "23:00",
  availableHours: 4,
  routineStyle: "morning",
  emotionalState: "overwhelmed",
  budget: "lean",
  motivation: 6,
  stress: 7,
  responsibilities: ["Study", "Family", "Health"],
  constraints: "Low energy after classes, wants low-cost learning, needs quiet evening recovery.",
  thirtyDayWin: "Build a polished project piece and feel less scattered day to day."
};

const starterProfile = {
  name: "",
  goal: "clarity",
  interests: "",
  currentSkills: "",
  wakeTime: "07:00",
  sleepTime: "23:00",
  availableHours: 3,
  routineStyle: "steady",
  emotionalState: "curious",
  budget: "balanced",
  motivation: 6,
  stress: 5,
  responsibilities: ["Study"],
  constraints: "",
  thirtyDayWin: ""
};

const appState = {
  profile: null,
  plan: null,
  history: []
};

const elements = {
  plannerForm: document.getElementById("planner-form"),
  feedbackForm: document.getElementById("feedback-form"),
  loadDemoHero: document.getElementById("load-demo-hero"),
  loadDemoForm: document.getElementById("load-demo-form"),
  exportPlan: document.getElementById("export-plan"),
  resetApp: document.getElementById("reset-app"),
  motivation: document.getElementById("motivation"),
  stress: document.getElementById("stress"),
  completion: document.getElementById("completion"),
  motivationOutput: document.getElementById("motivation-output"),
  stressOutput: document.getElementById("stress-output"),
  completionOutput: document.getElementById("completion-output"),
  overviewTitle: document.getElementById("overview-title"),
  overviewCopy: document.getElementById("overview-copy"),
  overviewIntensity: document.getElementById("overview-intensity"),
  metricGrid: document.getElementById("metric-grid"),
  skillCopy: document.getElementById("skill-copy"),
  skillClusters: document.getElementById("skill-clusters"),
  gaugeList: document.getElementById("gauge-list"),
  routineList: document.getElementById("routine-list"),
  roadmapList: document.getElementById("roadmap-list"),
  recommendationList: document.getElementById("recommendation-list"),
  feedbackSummary: document.getElementById("feedback-summary"),
  historyList: document.getElementById("history-list"),
  heroState: document.getElementById("hero-state"),
  heroTrack: document.getElementById("hero-track"),
  heroSkill: document.getElementById("hero-skill"),
  generatedAt: document.getElementById("generated-at"),
  heroNote: document.getElementById("hero-note")
};

initialize();

function initialize() {
  bindEvents();

  try {
    const savedState = loadState();
    if (savedState) {
      appState.profile = normalizeProfile(savedState.profile);
      appState.plan = buildPlan(appState.profile, savedState.history || []);
      appState.history = savedState.history || [];
      fillForm(appState.profile);
      renderApp();
      return;
    }

    appState.profile = normalizeProfile(cloneData(demoProfile));
    appState.history = [];
    appState.plan = buildPlan(appState.profile, appState.history);
    fillForm(appState.profile);
    saveState();
    renderApp();
  } catch (error) {
    console.error("Northstar failed to initialize saved state. Resetting to safe defaults.", error);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (storageError) {
      console.error("Could not clear saved state", storageError);
    }

    appState.profile = normalizeProfile(cloneData(demoProfile));
    appState.history = [];
    appState.plan = buildPlan(appState.profile, appState.history);
    fillForm(appState.profile);
    saveState();
    renderApp();
  }
}

function bindEvents() {
  elements.plannerForm.addEventListener("submit", handlePlannerSubmit);
  elements.feedbackForm.addEventListener("submit", handleFeedbackSubmit);
  elements.loadDemoHero.addEventListener("click", loadDemoProfile);
  elements.loadDemoForm.addEventListener("click", loadDemoProfile);
  elements.exportPlan.addEventListener("click", exportState);
  elements.resetApp.addEventListener("click", startFresh);

  elements.motivation.addEventListener("input", () => {
    elements.motivationOutput.textContent = elements.motivation.value;
  });

  elements.stress.addEventListener("input", () => {
    elements.stressOutput.textContent = elements.stress.value;
  });

  elements.completion.addEventListener("input", () => {
    elements.completionOutput.textContent = elements.completion.value;
  });
}

function handlePlannerSubmit(event) {
  event.preventDefault();
  appState.profile = normalizeProfile(collectProfile());
  appState.plan = buildPlan(appState.profile, appState.history);
  saveState();
  renderApp();
}

function handleFeedbackSubmit(event) {
  event.preventDefault();
  if (!appState.profile) {
    return;
  }

  const formData = new FormData(elements.feedbackForm);
  const completion = Number(formData.get("completion"));
  const moodShift = Number(formData.get("moodShift"));
  const pressureSignal = Number(formData.get("pressureSignal"));
  const checkInNote = String(formData.get("checkInNote") || "").trim();

  appState.profile = refineProfileFromFeedback(appState.profile, {
    completion,
    moodShift,
    pressureSignal,
    checkInNote
  });

  appState.history = [
    createHistoryEntry(completion, moodShift, pressureSignal, checkInNote, appState.profile),
    ...appState.history
  ].slice(0, 6);

  fillForm(appState.profile);
  document.getElementById("check-in-note").value = "";
  appState.plan = buildPlan(appState.profile, appState.history);
  saveState();
  renderApp();
}

function loadDemoProfile() {
  appState.profile = normalizeProfile(cloneData(demoProfile));
  appState.history = [];
  appState.plan = buildPlan(appState.profile, appState.history);
  fillForm(appState.profile);
  saveState();
  renderApp();
}

function startFresh() {
  if (!window.confirm("Start fresh and replace the saved browser plan?")) {
    return;
  }

  appState.profile = normalizeProfile(cloneData(starterProfile));
  appState.history = [];
  appState.plan = buildPlan(appState.profile, appState.history);
  fillForm(appState.profile);
  saveState();
  renderApp();
}

function collectProfile() {
  const formData = new FormData(elements.plannerForm);
  const responsibilities = Array.from(
    document.querySelectorAll('input[name="responsibilities"]:checked'),
    (input) => input.value
  );

  return {
    name: String(formData.get("name") || "").trim(),
    goal: String(formData.get("goal") || "clarity"),
    interests: String(formData.get("interests") || "").trim(),
    currentSkills: String(formData.get("currentSkills") || "").trim(),
    wakeTime: String(formData.get("wakeTime") || "07:00"),
    sleepTime: String(formData.get("sleepTime") || "23:00"),
    availableHours: clamp(Number(formData.get("availableHours") || 3), 1, 12),
    routineStyle: String(formData.get("routineStyle") || "steady"),
    emotionalState: String(formData.get("emotionalState") || "curious"),
    budget: String(formData.get("budget") || "balanced"),
    motivation: clamp(Number(formData.get("motivation") || 6), 1, 10),
    stress: clamp(Number(formData.get("stress") || 5), 1, 10),
    responsibilities: responsibilities.length ? responsibilities : ["Study"],
    constraints: String(formData.get("constraints") || "").trim(),
    thirtyDayWin: String(formData.get("thirtyDayWin") || "").trim()
  };
}

function fillForm(profile) {
  const safeProfile = normalizeProfile(profile);
  document.getElementById("name").value = safeProfile.name || "";
  document.getElementById("goal").value = safeProfile.goal;
  document.getElementById("interests").value = safeProfile.interests || "";
  document.getElementById("current-skills").value = safeProfile.currentSkills || "";
  document.getElementById("wake-time").value = safeProfile.wakeTime;
  document.getElementById("sleep-time").value = safeProfile.sleepTime;
  document.getElementById("available-hours").value = String(safeProfile.availableHours);
  document.getElementById("routine-style").value = safeProfile.routineStyle;
  document.getElementById("emotional-state").value = safeProfile.emotionalState;
  document.getElementById("budget").value = safeProfile.budget;
  elements.motivation.value = String(safeProfile.motivation);
  elements.stress.value = String(safeProfile.stress);
  document.getElementById("constraints").value = safeProfile.constraints || "";
  document.getElementById("thirty-day-win").value = safeProfile.thirtyDayWin || "";
  elements.motivationOutput.textContent = String(safeProfile.motivation);
  elements.stressOutput.textContent = String(safeProfile.stress);

  const checkedSet = new Set(safeProfile.responsibilities || []);
  document.querySelectorAll('input[name="responsibilities"]').forEach((input) => {
    input.checked = checkedSet.has(input.value);
  });
}

function refineProfileFromFeedback(profile, feedback) {
  const next = cloneData(profile);
  const completionShift = feedback.completion >= 75 ? 1 : feedback.completion <= 35 ? -1 : 0;
  const moodDelta = feedback.moodShift;
  const pressureDelta = feedback.pressureSignal;
  const noteSignals = inferConstraintSignals(feedback.checkInNote);
  const noteText = feedback.checkInNote.toLowerCase();

  next.motivation = clamp(next.motivation + completionShift + moodDelta, 1, 10);
  next.stress = clamp(next.stress - moodDelta + pressureDelta + (feedback.completion < 40 ? 1 : 0), 1, 10);

  if (feedback.moodShift === 1 && next.stress <= 4) {
    next.emotionalState = "steady";
  } else if (feedback.moodShift === -1 && next.stress >= 8) {
    next.emotionalState = "overwhelmed";
  } else if (next.motivation >= 8 && next.stress <= 5) {
    next.emotionalState = "ambitious";
  }

  if (feedback.completion < 35 && next.availableHours > 2) {
    next.availableHours -= 1;
  } else if (feedback.completion > 80 && next.availableHours < 6) {
    next.availableHours += 1;
  }

  if (noteSignals.includes("energy")) {
    next.stress = clamp(next.stress + 1, 1, 10);
  }

  if (noteSignals.includes("time") || noteSignals.includes("schedule")) {
    next.availableHours = clamp(next.availableHours - 1, 1, 12);
  }

  if (noteSignals.includes("money")) {
    next.budget = "lean";
  }

  if (noteSignals.includes("family") && !next.responsibilities.includes("Family")) {
    next.responsibilities.push("Family");
  }

  if (noteSignals.includes("study") && !next.responsibilities.includes("Study")) {
    next.responsibilities.push("Study");
  }

  if (noteSignals.includes("work") && !next.responsibilities.includes("Work")) {
    next.responsibilities.push("Work");
  }

  if (noteText.includes("better sleep") || noteText.includes("calmer") || noteText.includes("more settled")) {
    next.emotionalState = "steady";
  }

  return next;
}

function createHistoryEntry(completion, moodShift, pressureSignal, checkInNote, profile) {
  const moodLabel = moodShift === 1 ? "Mood improved" : moodShift === -1 ? "Mood dipped" : "Mood steady";
  const pressureLabel = pressureSignal === 1 ? "pressure rising" : pressureSignal === -1 ? "pressure easing" : "pressure steady";
  const adjustmentText = summarizeFeedbackAdjustments(profile, {
    completion,
    moodShift,
    pressureSignal,
    note: checkInNote
  });

  return {
    title: `${completion}% completion, ${moodLabel.toLowerCase()}`,
    meta: `${moodLabel} / ${pressureLabel}`,
    detail: `Plan recalibrated for ${profile.availableHours} flexible hrs/day with ${profile.motivation}/10 motivation and ${profile.stress}/10 stress. ${adjustmentText}`,
    completion,
    moodShift,
    pressureSignal,
    note: checkInNote,
    timestamp: formatNow()
  };
}

function buildPlan(profile, history = []) {
  const goal = goalBlueprints[profile.goal] || goalBlueprints.clarity;
  const lifeState = deriveLifeState(profile);
  const skills = discoverSkills(profile);
  const latestFeedback = history[0] || null;
  const context = buildPersonalContext(profile, goal, skills, lifeState, latestFeedback);
  const routine = buildRoutine(profile, goal, skills, lifeState);
  const roadmap = buildRoadmap(profile, goal, skills, lifeState, context);
  const gauges = buildGauges(profile, goal, skills, lifeState);
  const recommendations = buildRecommendations(profile, goal, skills, lifeState, context);
  const feedbackGuide = buildFeedbackGuide(profile, goal, skills, lifeState, context, latestFeedback);

  return {
    generatedAt: formatNow(),
    lifeState,
    skills,
    context,
    routine,
    roadmap,
    gauges,
    recommendations,
    feedbackGuide,
    profileSummary: `${profile.name || "This user"} is in ${lifeState.name.toLowerCase()} mode, aiming for ${goal.primaryOutcome} through ${context.interestFocus.toLowerCase()} while balancing ${context.responsibilitiesLabel.toLowerCase()}. ${emotionalDescriptors[profile.emotionalState]}`
  };
}

function buildPersonalContext(profile, goal, skills, lifeState, latestFeedback) {
  const interests = splitList(profile.interests);
  const knownSkills = splitList(profile.currentSkills);
  const combinedSignals = inferConstraintSignals([
    profile.constraints,
    latestFeedback && latestFeedback.note ? latestFeedback.note : ""
  ].join(" "));
  const focusWindow = inferFocusWindow(profile);
  const interestFocus = interests[0] || skills.primaryTrack;
  const secondaryFocus = interests[1] || skills.hiddenSkills[1] || knownSkills[0] || goal.label;
  const responsibilitiesLabel = formatList(profile.responsibilities);
  const budgetGuidance = getBudgetGuidance(profile.budget);
  const proofAsset = inferProofAsset(profile.goal, interestFocus, skills.highlightSkill);
  const deliveryStyle = profile.availableHours <= 2
    ? "micro-sprints with only one meaningful outcome per day"
    : profile.availableHours <= 4
      ? "one primary block plus one support block"
      : "a deeper build rhythm with room for review";
  const supportStyle = getSupportStyle(profile, lifeState, combinedSignals);

  return {
    interestFocus,
    secondaryFocus,
    responsibilitiesLabel,
    combinedSignals,
    focusWindow,
    budgetGuidance,
    proofAsset,
    deliveryStyle,
    supportStyle,
    latestFeedbackNote: latestFeedback && latestFeedback.note ? latestFeedback.note : ""
  };
}

function inferConstraintSignals(text) {
  const normalized = String(text || "").toLowerCase();
  const signals = new Set();

  if (/(low energy|tired|fatigue|burnout|drained|sleep)/.test(normalized)) {
    signals.add("energy");
  }
  if (/(busy|no time|lack of time|time|schedule|packed|deadline)/.test(normalized)) {
    signals.add("time");
    signals.add("schedule");
  }
  if (/(money|budget|cost|expensive|finance|financial)/.test(normalized)) {
    signals.add("money");
  }
  if (/(family|home|parent|sibling|household)/.test(normalized)) {
    signals.add("family");
  }
  if (/(study|class|exam|college|assignment|semester)/.test(normalized)) {
    signals.add("study");
  }
  if (/(work|job|office|client|shift|meeting)/.test(normalized)) {
    signals.add("work");
  }
  if (/(quiet|noise|noisy|distraction|focus|interrupt)/.test(normalized)) {
    signals.add("focus");
  }
  if (/(commute|travel|bus|train|traffic)/.test(normalized)) {
    signals.add("commute");
  }

  return Array.from(signals);
}

function inferFocusWindow(profile) {
  const startBase = timeToMinutes(profile.wakeTime);
  const sleepBase = timeToMinutes(profile.sleepTime);
  const duration = clamp(40 + profile.availableHours * 12, 55, 110);
  let start;
  let rationale;

  if (profile.routineStyle === "morning") {
    start = startBase + 45;
    rationale = "You selected a morning-first rhythm, so the main plan lands before the day gets crowded.";
  } else if (profile.routineStyle === "night") {
    start = sleepBase - duration - 90;
    rationale = "You selected a night rhythm, so the main build block sits after daytime obligations.";
  } else {
    start = startBase + 180;
    rationale = "You selected a steady rhythm, so the main build block sits after your day is fully underway.";
  }

  return {
    start,
    end: start + duration,
    duration,
    label: `${formatTime(start)} - ${formatTime(start + duration)}`,
    rationale
  };
}

function getBudgetGuidance(budget) {
  if (budget === "lean") {
    return "Use free tools, project-based learning, and peer feedback before paying for anything.";
  }
  if (budget === "expansive") {
    return "You can mix self-study with a high-quality course, coach, or premium tool if it saves time.";
  }
  return "Use a balanced stack: mostly low-cost systems, with occasional paid support when it clearly accelerates progress.";
}

function getSupportStyle(profile, lifeState, signals) {
  if (profile.emotionalState === "overwhelmed" || profile.emotionalState === "burned") {
    return "Keep the plan gentle, specific, and low-friction until consistency returns.";
  }
  if (signals.includes("time") || signals.includes("schedule")) {
    return "Deliver guidance in compact blocks with clear fallback options for busy days.";
  }
  if (profile.motivation >= 8 && profile.stress <= 5) {
    return "Push toward visible proof while protecting one recovery buffer.";
  }
  return `${lifeState.support} Keep instructions concrete and easy to resume after interruptions.`;
}

function inferProofAsset(goalKey, interestFocus, highlightSkill) {
  switch (goalKey) {
    case "career":
      return `${highlightSkill} portfolio case study tied to ${interestFocus}`;
    case "learning":
      return `${interestFocus} study summary or mini-teachback`;
    case "sidehustle":
      return `${interestFocus} micro-offer or landing page`;
    case "wellbeing":
      return "habit tracker with a short reflection log";
    case "productivity":
      return "weekly operating template with one measured improvement";
    default:
      return `${interestFocus} direction map with one public or shareable artifact`;
  }
}

function summarizeFeedbackAdjustments(profile, feedback) {
  const adjustments = deriveFeedbackAdjustments(profile, feedback);
  if (!adjustments.length) {
    return "The next cycle keeps the same overall shape.";
  }

  return `Next cycle changes: ${formatList(adjustments)}.`;
}

function deriveFeedbackAdjustments(profile, feedback) {
  const adjustments = [];
  const signals = inferConstraintSignals(feedback.note);

  if (feedback.completion < 40) {
    adjustments.push("reduced scope to make completion easier");
  } else if (feedback.completion > 80) {
    adjustments.push("opened room for a slightly bigger challenge");
  }

  if (feedback.moodShift === -1 || profile.stress >= 7) {
    adjustments.push("added more recovery emphasis");
  }

  if (feedback.pressureSignal === 1) {
    adjustments.push("protected your highest-value block from rising pressure");
  }

  if (signals.includes("money")) {
    adjustments.push("shifted recommendations toward free or low-cost options");
  }

  if (signals.includes("time") || signals.includes("schedule") || signals.includes("commute")) {
    adjustments.push("compressed the plan into smaller workable blocks");
  }

  if (signals.includes("focus")) {
    adjustments.push("moved toward distraction-resistant work formats");
  }

  return adjustments.slice(0, 4);
}

function formatList(items) {
  const filtered = items.filter(Boolean);
  if (!filtered.length) {
    return "";
  }
  if (filtered.length === 1) {
    return filtered[0];
  }
  if (filtered.length === 2) {
    return `${filtered[0]} and ${filtered[1]}`;
  }
  return `${filtered.slice(0, -1).join(", ")}, and ${filtered[filtered.length - 1]}`;
}

function deriveLifeState(profile) {
  const stress = profile.stress;
  const motivation = profile.motivation;
  const balance = motivation - stress;

  if (stress >= 8 || profile.emotionalState === "burned") {
    return {
      name: "Reset & Recover",
      intensity: "Gentle",
      focus: "Protect energy and reduce friction before adding ambition.",
      energyRhythm: profile.routineStyle === "night" ? "Evening calm" : "Low-friction pacing",
      support: "Short routines, high recovery, low guilt.",
      recoveryAdvice: "Use recovery as a scheduled block, not a reward."
    };
  }

  if (balance <= -2 || profile.emotionalState === "overwhelmed" || profile.emotionalState === "isolated") {
    return {
      name: "Stabilize & Simplify",
      intensity: "Measured",
      focus: "Shrink the system to a few anchors that feel repeatable.",
      energyRhythm: profile.routineStyle === "morning" ? "Morning anchors" : "Steady pacing",
      support: "Reduce complexity, protect essentials, rebuild trust.",
      recoveryAdvice: "Keep the plan breathable with real white space."
    };
  }

  if (motivation >= 8 && stress <= 4) {
    return {
      name: "Momentum Mode",
      intensity: "Strong",
      focus: "Channel ambition into visible, high-leverage progress.",
      energyRhythm: profile.routineStyle === "night" ? "Late-day ignition" : "High-output rhythm",
      support: "Push forward, but keep one safeguard against burnout.",
      recoveryAdvice: "Guard sleep and one recovery ritual to preserve momentum."
    };
  }

  if (motivation >= 7) {
    return {
      name: "Build & Stretch",
      intensity: "Focused",
      focus: "Add challenge gradually and turn progress into proof.",
      energyRhythm: profile.routineStyle === "morning" ? "Morning-first focus" : "Intentional pacing",
      support: "Keep challenge slightly above comfort, not wildly above capacity.",
      recoveryAdvice: "Use reflection to decide what is worth scaling."
    };
  }

  return {
    name: "Structured Rebuild",
    intensity: "Balanced",
    focus: "Create a stable pattern that makes growth easier to sustain.",
    energyRhythm: profile.routineStyle === "steady" ? "Even rhythm" : "Adaptable pacing",
    support: "Consistency beats intensity right now.",
    recoveryAdvice: "Make recovery visible so the routine feels humane."
  };
}

function discoverSkills(profile) {
  const knownSkills = splitList(profile.currentSkills);
  const haystack = [profile.interests, profile.currentSkills, profile.constraints, profile.goal, profile.thirtyDayWin]
    .join(" ")
    .toLowerCase();

  const clusters = new Map();
  const actions = new Set();

  discoveryRules.forEach((rule) => {
    if (rule.keywords.some((keyword) => haystack.includes(keyword))) {
      const existing = clusters.get(rule.category) || [];
      clusters.set(rule.category, Array.from(new Set([...existing, ...rule.skills])));
      actions.add(rule.action);
    }
  });

  if (!clusters.size) {
    if (profile.goal === "wellbeing") {
      clusters.set("Lifestyle", ["Self-regulation", "Energy management", "Reflection"]);
    } else {
      clusters.set("Professional", ["Opportunity sensing", "Structured learning", "Narrative framing"]);
    }
    actions.add("Run a tiny weekly experiment and capture what energizes you.");
  }

  if (profile.budget === "lean" || profile.constraints.toLowerCase().includes("low-cost")) {
    actions.add("Prefer free tools, peer feedback, and project-based learning.");
  }

  const hiddenSkills = Array.from(new Set(Array.from(clusters.values()).flat()))
    .filter((skill) => !knownSkills.some((known) => known.toLowerCase() === skill.toLowerCase()))
    .slice(0, 7);

  return {
    knownSkills,
    hiddenSkills,
    primaryTrack: Array.from(clusters.keys())[0] || "Personal Growth",
    highlightSkill: hiddenSkills[0] || knownSkills[0] || "Consistency design",
    clusters: Array.from(clusters.entries()).map(([category, skills]) => ({ category, skills })),
    actions: Array.from(actions).slice(0, 4)
  };
}

function buildRoutine(profile, goal, skills, lifeState) {
  const awakeMinutes = calculateAwakeMinutes(profile.wakeTime, profile.sleepTime);
  const responsibilityCount = profile.responsibilities.length || 1;
  const stressModifier = profile.stress * 0.01;
  const motivationModifier = profile.motivation * 0.01;

  const segmentsByKey = {
    launch: {
      title: "Launch Ritual",
      note: profile.stress >= 7
        ? "Start gently with water, movement, and a short plan so the day feels safe to enter."
        : "Use the first minutes for orientation, movement, and your top intention.",
      badge: "Anchor",
      weight: 0.07 + stressModifier,
      min: 30,
      max: 70
    },
    responsibility: {
      title: "Core Responsibilities",
      note: `Protect space for ${profile.responsibilities.slice(0, 2).join(" and ").toLowerCase() || "your fixed commitments"} without letting the day become only maintenance.`,
      badge: "Core",
      weight: 0.24 + responsibilityCount * 0.03,
      min: 150,
      max: 320
    },
    focus: {
      title: goal.focusBlockLabel,
      note: `Use this block for the highest-value work tied to ${goal.primaryOutcome}.`,
      badge: "Focus",
      weight: 0.16 + motivationModifier,
      min: 75,
      max: 160
    },
    buffer: {
      title: "Meals and Micro-Breaks",
      note: "Protect transitions and basic care so the plan stays workable in real life.",
      badge: "Buffer",
      weight: 0.1,
      min: 70,
      max: 120
    },
    skill: {
      title: `${skills.primaryTrack} Skill Lab`,
      note: `Use deliberate practice here to strengthen ${skills.highlightSkill}.`,
      badge: "Growth",
      weight: 0.12 + Math.min(profile.availableHours, 6) * 0.012,
      min: 50,
      max: 120
    },
    recovery: {
      title: "Recovery Window",
      note: lifeState.recoveryAdvice,
      badge: "Reset",
      weight: 0.09 + stressModifier * 1.8,
      min: 45,
      max: 110
    },
    connection: {
      title: "Connection or Joy",
      note: "Leave room for relationships, play, or quiet enjoyment so the system remains human.",
      badge: "Human",
      weight: 0.11,
      min: 45,
      max: 120
    },
    shutdown: {
      title: "Shutdown Ritual",
      note: "Close loops, set tomorrow's first task, and disengage before sleep.",
      badge: "Close",
      weight: 0.07,
      min: 25,
      max: 50
    }
  };

  const orderByStyle = {
    morning: ["launch", "focus", "responsibility", "buffer", "skill", "recovery", "connection", "shutdown"],
    steady: ["launch", "responsibility", "focus", "buffer", "skill", "recovery", "connection", "shutdown"],
    night: ["launch", "responsibility", "buffer", "recovery", "skill", "focus", "connection", "shutdown"]
  };

  const orderedSegments = (orderByStyle[profile.routineStyle] || orderByStyle.steady).map((key) => ({
    key,
    ...segmentsByKey[key]
  }));

  allocateDurations(awakeMinutes, orderedSegments);

  let cursor = timeToMinutes(profile.wakeTime);
  return orderedSegments.map((segment) => {
    const start = cursor;
    const end = cursor + segment.duration;
    cursor = end;

    return {
      ...segment,
      startLabel: formatTime(start),
      endLabel: formatTime(end)
    };
  });
}

function allocateDurations(totalMinutes, segments) {
  const totalWeight = segments.reduce((sum, segment) => sum + segment.weight, 0);

  segments.forEach((segment) => {
    const weighted = Math.round((segment.weight / totalWeight) * totalMinutes);
    segment.duration = clamp(weighted, segment.min, segment.max);
  });

  let delta = totalMinutes - segments.reduce((sum, segment) => sum + segment.duration, 0);
  let index = 0;

  while (delta !== 0 && index < 1000) {
    const step = delta > 0 ? 5 : -5;
    const segment = segments[index % segments.length];
    const nextDuration = segment.duration + step;

    if (nextDuration >= segment.min && nextDuration <= segment.max) {
      segment.duration = nextDuration;
      delta -= step;
    }

    index += 1;
    if (Math.abs(delta) < 5) {
      const finalStep = delta;
      if (segment.duration + finalStep >= segment.min && segment.duration + finalStep <= segment.max) {
        segment.duration += finalStep;
        delta = 0;
      }
    }
  }
}

function buildRoadmap(profile, goal, skills, lifeState, context) {
  const blueprint = getRoadmapBlueprint(profile, context, skills);
  const phaseOneTarget = profile.availableHours <= 2
    ? "Protect one anchor and one focused action on at least 5 of 7 days."
    : "Protect wake, main focus, and shutdown anchors on at least 5 of 7 days.";

  return [
    {
      title: "Stabilize the base around your real schedule",
      meta: "Days 1-7",
      body: `Build the week around ${context.responsibilitiesLabel.toLowerCase()} and protect your main work window at ${context.focusWindow.label}. ${context.supportStyle}`,
      target: phaseOneTarget
    },
    {
      title: blueprint.phaseTwoTitle,
      meta: "Days 8-14",
      body: blueprint.phaseTwoBody,
      target: blueprint.phaseTwoTarget
    },
    {
      title: blueprint.phaseThreeTitle,
      meta: "Days 15-21",
      body: blueprint.phaseThreeBody,
      target: blueprint.phaseThreeTarget
    },
    {
      title: blueprint.phaseFourTitle,
      meta: "Days 22-30",
      body: blueprint.phaseFourBody,
      target: blueprint.phaseFourTarget
    }
  ];
}

function buildGauges(profile, goal, skills, lifeState) {
  const timeScore = clamp(
    Math.round(70 + profile.availableHours * 4 - Math.max(0, profile.stress - profile.motivation) * 3),
    52,
    97
  );
  const budgetBase = { lean: 74, balanced: 86, expansive: 94 }[profile.budget] || 82;
  const sustainabilityScore = clamp(
    Math.round(88 - profile.stress * 4 + (lifeState.name === "Reset & Recover" ? 8 : 0)),
    45,
    96
  );
  const alignmentScore = clamp(
    Math.round(68 + profile.motivation * 2 + skills.hiddenSkills.length * 3 - Math.max(0, profile.stress - 5) * 2),
    54,
    98
  );

  return [
    {
      title: "Time fit",
      score: timeScore,
      detail: `${profile.availableHours} flexible hrs/day with ${profile.responsibilities.length} recurring responsibility anchors.`
    },
    {
      title: "Budget fit",
      score: budgetBase,
      detail: profile.budget === "lean"
        ? "The plan favors free tools, skill stacking, and low-cost experiments."
        : "You have enough room to add courses, tools, or guided support if useful."
    },
    {
      title: "Sustainability",
      score: sustainabilityScore,
      detail: `Current intensity is ${lifeState.intensity.toLowerCase()}, designed to stay realistic under a ${profile.stress}/10 stress load.`
    },
    {
      title: "Growth alignment",
      score: alignmentScore,
      detail: `The routine emphasizes ${skills.highlightSkill.toLowerCase()} and supports your goal to ${goal.label.toLowerCase()}.`
    }
  ];
}

function buildRecommendations(profile, goal, skills, lifeState, context) {
  const firstKnownSkill = skills.knownSkills[0] || "your current strengths";
  const signalAdvice = getSignalAdvice(context.combinedSignals, context);
  const goalCard = getGoalRecommendation(profile, context, skills);

  return [
    {
      eyebrow: "Delivery window",
      title: `Deliver the main work inside ${context.focusWindow.label}`,
      body: `${context.focusWindow.rationale} Use that window for ${skills.highlightSkill.toLowerCase()} so progress is tied to your strongest growth signal.`
    },
    {
      eyebrow: "Skill stack",
      title: `Pair ${firstKnownSkill} with ${skills.highlightSkill}`,
      body: `Use your existing strength in ${firstKnownSkill.toLowerCase()} to make ${context.interestFocus.toLowerCase()} progress easier and more personal.`
    },
    {
      eyebrow: "Constraint-aware",
      title: signalAdvice.title,
      body: `${signalAdvice.body} ${context.budgetGuidance}`
    },
    goalCard
  ];
}

function getRoadmapBlueprint(profile, context, skills) {
  const win = profile.thirtyDayWin || "visible progress you can feel";
  const secondarySkill = skills.hiddenSkills[1] || skills.knownSkills[0] || context.secondaryFocus;

  switch (profile.goal) {
    case "career":
      return {
        phaseTwoTitle: `Map ${context.interestFocus} into career proof`,
        phaseTwoBody: `Audit how ${skills.highlightSkill} and ${secondarySkill} can become a small portfolio-ready asset. Keep the scope narrow enough to fit ${context.deliveryStyle}.`,
        phaseTwoTarget: "Choose one role-relevant deliverable and define the minimum version.",
        phaseThreeTitle: "Build your professional proof asset",
        phaseThreeBody: `Use the main delivery window to shape a ${context.proofAsset}. ${context.budgetGuidance}`,
        phaseThreeTarget: `Create a version you could show to a mentor, recruiter, or hiring manager.`,
        phaseFourTitle: "Deliver, share, and validate",
        phaseFourBody: `Turn your progress into outreach: share the asset, request feedback, or use it in applications. Keep it tied to your 30-day win: ${win}.`,
        phaseFourTarget: "Collect outside feedback from at least 2 relevant people."
      };
    case "learning":
      return {
        phaseTwoTitle: `Study ${context.interestFocus} through deliberate practice`,
        phaseTwoBody: `Build a focused learning loop around ${skills.highlightSkill}, then pressure-test it by teaching or summarizing what you learned.`,
        phaseTwoTarget: "Complete 2 study sessions and one recall-based review.",
        phaseThreeTitle: "Convert learning into output",
        phaseThreeBody: `Create a ${context.proofAsset} so the learning becomes visible and memorable. Shape it around ${win}.`,
        phaseThreeTarget: "Finish one output that proves understanding, not just consumption.",
        phaseFourTitle: "Lock the retention system",
        phaseFourBody: `Keep what worked, discard what did not, and build a repeatable weekly learning loop around ${context.focusWindow.label}.`,
        phaseFourTarget: "Define the next month of learning with one repeatable review cadence."
      };
    case "wellbeing":
      return {
        phaseTwoTitle: "Rebuild energy with low-friction habits",
        phaseTwoBody: `Use ${context.focusWindow.label} only if it feels humane; otherwise protect recovery first. Shape the week around energy repair, not pressure.`,
        phaseTwoTarget: "Keep sleep, movement, or calm anchors consistent for 5 days.",
        phaseThreeTitle: "Make wellbeing measurable",
        phaseThreeBody: `Track one signal like energy, mood, or calm using a ${context.proofAsset}. Let the tracker support your 30-day win: ${win}.`,
        phaseThreeTarget: "Notice one pattern that reliably improves your day.",
        phaseFourTitle: "Keep the system sustainable",
        phaseFourBody: `Carry forward only the habits that feel restorative, affordable, and realistic within ${context.responsibilitiesLabel.toLowerCase()}.`,
        phaseFourTarget: "Finish the month with a routine you can imagine repeating."
      };
    case "sidehustle":
      return {
        phaseTwoTitle: `Shape ${context.interestFocus} into an offer`,
        phaseTwoBody: `Combine ${skills.highlightSkill} with ${secondarySkill} to define a tiny paid or testable offer. Keep the first version lean and easy to explain.`,
        phaseTwoTarget: "Write a one-sentence offer and identify who it is for.",
        phaseThreeTitle: "Prototype the smallest sellable version",
        phaseThreeBody: `Use ${context.deliveryStyle} to build a ${context.proofAsset}. Let free tools and fast feedback guide the first version.`,
        phaseThreeTarget: "Create something you can show, post, or test publicly this month.",
        phaseFourTitle: "Validate the market signal",
        phaseFourBody: `Put the offer in front of real people, gather objections, and tune the next version around what actually resonates.`,
        phaseFourTarget: "Collect at least 3 real responses or conversations."
      };
    case "productivity":
      return {
        phaseTwoTitle: "Reduce friction in the system",
        phaseTwoBody: `Audit where your day breaks down: timing, distractions, recovery, or overload. Simplify around ${context.focusWindow.label} and remove one major blocker.`,
        phaseTwoTarget: "Eliminate one recurring friction point from the week.",
        phaseThreeTitle: "Turn progress into a repeatable template",
        phaseThreeBody: `Convert your best days into a reusable operating template that fits ${context.responsibilitiesLabel.toLowerCase()} and still supports ${win}.`,
        phaseThreeTarget: "Lock in a personal template you can reuse next week.",
        phaseFourTitle: "Build a maintenance rhythm",
        phaseFourBody: `Protect a weekly reset, a daily shutdown, and one visible scoreboard so consistency no longer relies on motivation alone.`,
        phaseFourTarget: "Keep the maintenance rhythm for a full week without overhauling it."
      };
    default:
      return {
        phaseTwoTitle: `Explore ${context.interestFocus} and ${context.secondaryFocus}`,
        phaseTwoBody: `Run two small experiments that help you compare energy, curiosity, and fit. Keep notes on what feels naturally repeatable.`,
        phaseTwoTarget: "Identify one direction worth pursuing for another two weeks.",
        phaseThreeTitle: "Turn the clearest signal into practice",
        phaseThreeBody: `Build a simple weekly practice around ${skills.highlightSkill} and use it to move toward ${win}.`,
        phaseThreeTarget: "Repeat the chosen practice at least 3 times in one week.",
        phaseFourTitle: "Make the direction visible",
        phaseFourBody: `Capture your current direction in a ${context.proofAsset} so your next decision is based on evidence, not guesswork.`,
        phaseFourTarget: "End the month with a clearer chosen lane and one visible artifact."
      };
  }
}

function getSignalAdvice(signals, context) {
  if (signals.includes("money")) {
    return {
      title: "Keep delivery low-cost and high-proof",
      body: "Favor free tooling, direct practice, and peer feedback over paid resources until traction is clear."
    };
  }
  if (signals.includes("time") || signals.includes("schedule") || signals.includes("commute")) {
    return {
      title: "Deliver in smaller blocks",
      body: `Your plan should work in compact bursts, so keep the core outcome inside ${context.focusWindow.label} and let everything else become optional support.`
    };
  }
  if (signals.includes("focus")) {
    return {
      title: "Design around distraction",
      body: "Use distraction-resistant formats like single-task sessions, offline drafts, and clear shutdown points."
    };
  }
  if (signals.includes("family") || signals.includes("study") || signals.includes("work")) {
    return {
      title: "Respect the fixed load first",
      body: "Treat your obligations as design inputs, not failures, then place growth work only where it realistically fits."
    };
  }

  return {
    title: "Let the plan breathe",
    body: "Keep one clear win, one support action, and enough slack that the routine still works on imperfect days."
  };
}

function getGoalRecommendation(profile, context, skills) {
  switch (profile.goal) {
    case "career":
      return {
        eyebrow: "Career move",
        title: "Ship something a recruiter or mentor could actually react to",
        body: `Aim for a small ${context.proofAsset} instead of vague improvement. Tangible proof will move you forward faster than more passive preparation.`
      };
    case "learning":
      return {
        eyebrow: "Learning move",
        title: "Turn study into something you can explain",
        body: `Every time you learn ${context.interestFocus.toLowerCase()}, force one output: a summary, walkthrough, or example. That is how the plan becomes sticky.`
      };
    case "wellbeing":
      return {
        eyebrow: "Wellbeing move",
        title: "Protect the calm baseline before you chase improvement",
        body: `If the day starts slipping, keep recovery, sleep, and one gentle win. Your plan should lower internal pressure, not become another source of it.`
      };
    case "sidehustle":
      return {
        eyebrow: "Offer move",
        title: "Test a tiny version of the thing before perfecting it",
        body: `Use ${skills.highlightSkill.toLowerCase()} to create a lean offer, post, or demo. Validation comes from reactions, not longer planning.`
      };
    case "productivity":
      return {
        eyebrow: "System move",
        title: "Make consistency easier than reinvention",
        body: "Repeat the same operating pattern for a week before changing it. Stable systems beat fresh motivation almost every time."
      };
    default:
      return {
        eyebrow: "Direction move",
        title: "Compare what energizes you, not just what sounds impressive",
        body: `Track how ${context.interestFocus.toLowerCase()} feels in practice, then choose direction from evidence rather than pressure or guesswork.`
      };
  }
}

function buildFeedbackGuide(profile, goal, skills, lifeState, context, latestFeedback) {
  if (!latestFeedback) {
    return {
      title: "Your first check-in will reshape the plan",
      body: `After a few days, log completion, mood, pressure, and any real-life changes. The next version will then retune ${context.focusWindow.label}, the roadmap, and how guidance is delivered around ${context.responsibilitiesLabel.toLowerCase()}.`,
      chips: [
        `Current focus: ${context.interestFocus}`,
        `Delivery style: ${context.deliveryStyle}`,
        `Proof target: ${context.proofAsset}`
      ]
    };
  }

  const adjustments = deriveFeedbackAdjustments(profile, {
    completion: latestFeedback.completion != null ? latestFeedback.completion : 50,
    moodShift: latestFeedback.moodShift != null ? latestFeedback.moodShift : 0,
    pressureSignal: latestFeedback.pressureSignal != null ? latestFeedback.pressureSignal : 0,
    note: latestFeedback.note || ""
  });
  const chips = adjustments.length ? adjustments : [
    `Keep main work inside ${context.focusWindow.label}`,
    `Preserve ${lifeState.intensity.toLowerCase()} intensity`
  ];
  const noteText = latestFeedback.note
    ? ` Latest signal: "${latestFeedback.note}".`
    : "";

  return {
    title: "Latest adaptation summary",
    body: `The plan now responds to your last check-in by adjusting scope, energy protection, and delivery style around ${goal.label.toLowerCase()}.${noteText}`,
    chips
  };
}

function renderApp() {
  renderOverview();
  renderSkills();
  renderGauges();
  renderRoutine();
  renderRoadmap();
  renderRecommendations();
  renderFeedbackGuide();
  renderHistory();
  renderHero();
}

function renderOverview() {
  const plan = appState.plan;
  const lifeState = plan.lifeState;
  const name = appState.profile.name || "Your";

  elements.overviewTitle.textContent = `${name} ${lifeState.name} dashboard`;
  elements.overviewCopy.textContent = plan.profileSummary;
  elements.overviewIntensity.textContent = `${lifeState.intensity} intensity`;

  const metrics = [
    {
      label: "Guidance tone",
      value: lifeState.focus,
      detail: lifeState.support
    },
    {
      label: "Energy rhythm",
      value: lifeState.energyRhythm,
      detail: `Built around a ${appState.profile.routineStyle} routine style.`
    },
    {
      label: "Top hidden skill",
      value: plan.skills.highlightSkill,
      detail: "The strongest inferred skill with near-term leverage."
    },
    {
      label: "30-day win",
      value: appState.profile.thirtyDayWin || "Create steadier progress",
      detail: "Used to shape your roadmap and recommendation tone."
    }
  ];

  elements.metricGrid.innerHTML = metrics.map((metric) => `
    <article class="metric-card">
      <span class="metric-card__label">${escapeHtml(metric.label)}</span>
      <strong class="metric-card__value">${escapeHtml(metric.value)}</strong>
      <p class="metric-card__detail">${escapeHtml(metric.detail)}</p>
    </article>
  `).join("");
}

function renderSkills() {
  const skills = appState.plan.skills;
  elements.skillCopy.textContent = `${skills.primaryTrack} is the strongest current track. The clusters below combine known abilities, inferred strengths, and next-step experiments.`;

  const knownCluster = skills.knownSkills.length
    ? `
      <article class="skill-cluster">
        <div class="skill-cluster__header">
          <h3 class="skill-cluster__title">Known strengths</h3>
          <span class="skill-cluster__count">${skills.knownSkills.length} signals</span>
        </div>
        <div class="skill-tags">
          ${skills.knownSkills.map((skill) => `<span class="skill-tag skill-tag--known">${escapeHtml(skill)}</span>`).join("")}
        </div>
      </article>
    `
    : "";

  const dynamicClusters = skills.clusters.map((cluster) => `
    <article class="skill-cluster">
      <div class="skill-cluster__header">
        <h3 class="skill-cluster__title">${escapeHtml(cluster.category)}</h3>
        <span class="skill-cluster__count">${cluster.skills.length} signals</span>
      </div>
      <div class="skill-tags">
        ${cluster.skills.map((skill) => `<span class="skill-tag skill-tag--hidden">${escapeHtml(skill)}</span>`).join("")}
      </div>
    </article>
  `).join("");

  const actionCluster = `
    <article class="skill-cluster">
      <div class="skill-cluster__header">
        <h3 class="skill-cluster__title">Suggested experiments</h3>
        <span class="skill-cluster__count">${skills.actions.length} moves</span>
      </div>
      <div class="skill-tags">
        ${skills.actions.map((action) => `<span class="skill-tag skill-tag--action">${escapeHtml(action)}</span>`).join("")}
      </div>
    </article>
  `;

  elements.skillClusters.innerHTML = `${knownCluster}${dynamicClusters}${actionCluster}`;
}

function renderGauges() {
  elements.gaugeList.innerHTML = appState.plan.gauges.map((gauge) => `
    <article class="gauge-card">
      <div class="gauge__header">
        <h3 class="gauge__title">${escapeHtml(gauge.title)}</h3>
        <span class="gauge__score">${gauge.score}%</span>
      </div>
      <div class="gauge-bar">
        <div class="gauge-bar__fill" style="width:${gauge.score}%"></div>
      </div>
      <p class="gauge__detail">${escapeHtml(gauge.detail)}</p>
    </article>
  `).join("");
}

function renderRoutine() {
  elements.routineList.innerHTML = appState.plan.routine.map((segment) => `
    <article class="timeline-item">
      <div class="timeline-time">${escapeHtml(segment.startLabel)}<br>${escapeHtml(segment.endLabel)}</div>
      <div>
        <div class="timeline-item__header">
          <h3>${escapeHtml(segment.title)}</h3>
          <span class="timeline-item__badge">${escapeHtml(segment.badge)}</span>
        </div>
        <p class="timeline-note">${escapeHtml(segment.note)}</p>
      </div>
    </article>
  `).join("");
}

function renderRoadmap() {
  elements.roadmapList.innerHTML = appState.plan.roadmap.map((item) => `
    <article class="roadmap-card">
      <div class="timeline-item__header">
        <h3>${escapeHtml(item.title)}</h3>
        <span class="roadmap-card__meta">${escapeHtml(item.meta)}</span>
      </div>
      <p>${escapeHtml(item.body)}</p>
      <p><strong>Target:</strong> ${escapeHtml(item.target)}</p>
    </article>
  `).join("");
}

function renderRecommendations() {
  elements.recommendationList.innerHTML = appState.plan.recommendations.map((recommendation) => `
    <article class="recommendation-card">
      <span class="recommendation-card__eyebrow">${escapeHtml(recommendation.eyebrow)}</span>
      <h3>${escapeHtml(recommendation.title)}</h3>
      <p>${escapeHtml(recommendation.body)}</p>
    </article>
  `).join("");
}

function renderFeedbackGuide() {
  const guide = appState.plan.feedbackGuide;
  elements.feedbackSummary.innerHTML = `
    <h3>${escapeHtml(guide.title)}</h3>
    <p>${escapeHtml(guide.body)}</p>
    <div class="feedback-insight__chips">
      ${guide.chips.map((chip) => `<span class="feedback-insight__chip">${escapeHtml(chip)}</span>`).join("")}
    </div>
  `;
}

function renderHistory() {
  if (!appState.history.length) {
    elements.historyList.innerHTML = `
      <div class="empty-state">
        No feedback check-ins yet. Use the feedback loop after a few days to adapt the plan without rebuilding everything from scratch.
      </div>
    `;
    return;
  }

  elements.historyList.innerHTML = appState.history.map((entry) => `
    <article class="history-item">
      <div class="history-item__header">
        <h3>${escapeHtml(entry.title)}</h3>
        <span class="history-item__meta">${escapeHtml(entry.timestamp)}</span>
      </div>
      <p><strong>${escapeHtml(entry.meta)}</strong></p>
      ${entry.note ? `<p><strong>Signal:</strong> ${escapeHtml(entry.note)}</p>` : ""}
      <p>${escapeHtml(entry.detail)}</p>
    </article>
  `).join("");
}

function renderHero() {
  const plan = appState.plan;
  elements.heroState.textContent = plan.lifeState.name;
  elements.heroTrack.textContent = plan.skills.primaryTrack;
  elements.heroSkill.textContent = plan.skills.highlightSkill;
  elements.generatedAt.textContent = `Updated ${plan.generatedAt}`;
  elements.heroNote.textContent = `${plan.lifeState.focus} This plan is tuned for ${appState.profile.availableHours} flexible hrs/day and a ${appState.profile.budget} budget.`;
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error("Failed to load saved state", error);
    return null;
  }
}

function saveState() {
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      profile: appState.profile,
      plan: appState.plan,
      history: appState.history
    })
  );
}

function exportState() {
  if (!appState.profile || !appState.plan) {
    return;
  }

  const blob = new Blob([
    JSON.stringify(
      {
        profile: appState.profile,
        plan: appState.plan,
        history: appState.history
      },
      null,
      2
    )
  ], { type: "application/json" });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${slugify(appState.profile.name || "northstar-plan")}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}

function splitList(value) {
  return String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function calculateAwakeMinutes(wakeTime, sleepTime) {
  const wake = timeToMinutes(wakeTime);
  const sleep = timeToMinutes(sleepTime);
  return sleep > wake ? sleep - wake : 1440 - wake + sleep;
}

function timeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return (hours * 60) + minutes;
}

function formatTime(totalMinutes) {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  const period = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${period}`;
}

function formatNow() {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date());
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function normalizeProfile(profile) {
  const safe = cloneData(starterProfile);
  const incoming = profile && typeof profile === "object" ? profile : {};

  safe.name = String(incoming.name || safe.name || "");
  safe.goal = goalBlueprints[incoming.goal] ? incoming.goal : safe.goal;
  safe.interests = String(incoming.interests || safe.interests || "");
  safe.currentSkills = String(incoming.currentSkills || safe.currentSkills || "");
  safe.wakeTime = String(incoming.wakeTime || safe.wakeTime);
  safe.sleepTime = String(incoming.sleepTime || safe.sleepTime);
  safe.availableHours = clamp(Number(incoming.availableHours || safe.availableHours), 1, 12);
  safe.routineStyle = ["morning", "steady", "night"].includes(incoming.routineStyle) ? incoming.routineStyle : safe.routineStyle;
  safe.emotionalState = ["curious", "steady", "overwhelmed", "burned", "ambitious", "isolated"].includes(incoming.emotionalState)
    ? incoming.emotionalState
    : safe.emotionalState;
  safe.budget = ["lean", "balanced", "expansive"].includes(incoming.budget) ? incoming.budget : safe.budget;
  safe.motivation = clamp(Number(incoming.motivation || safe.motivation), 1, 10);
  safe.stress = clamp(Number(incoming.stress || safe.stress), 1, 10);
  safe.constraints = String(incoming.constraints || safe.constraints || "");
  safe.thirtyDayWin = String(incoming.thirtyDayWin || safe.thirtyDayWin || "");
  safe.responsibilities = Array.isArray(incoming.responsibilities) && incoming.responsibilities.length
    ? incoming.responsibilities.map((item) => String(item)).filter(Boolean)
    : cloneData(safe.responsibilities);

  return safe;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

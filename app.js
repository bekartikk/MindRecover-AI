const STORAGE_KEY = "recovery-routine-studio-v2";

const addictionProfiles = {
  alcohol: {
    label: "Alcohol",
    group: "substance",
    focus: "Withdrawal awareness and environmental control",
    treatment: "Alcohol withdrawal can be risky. Strong symptoms need urgent medical review.",
    medicine: "Ask a doctor whether medication support or supervised detox is appropriate.",
    avoid: "Bars, drinking friends, and keeping alcohol at home"
  },
  smoking: {
    label: "Smoking or nicotine",
    group: "substance",
    focus: "Craving interruption and nicotine replacement discussion",
    treatment: "A doctor can advise on nicotine replacement or prescription support.",
    medicine: "Discuss patches, gum, lozenges, or clinician-guided options.",
    avoid: "Smoking breaks, lighters, cigarettes, and nicotine cues"
  },
  opioids: {
    label: "Opioids or painkillers",
    group: "substance",
    focus: "Medical support first and supervised recovery planning",
    treatment: "Opioid dependence often needs professional treatment and should not be handled casually.",
    medicine: "Ask about medication-assisted treatment and safe taper planning.",
    avoid: "Unused pills, unsafe contacts, and unstructured quitting attempts"
  },
  gaming: {
    label: "Gaming",
    group: "digital",
    focus: "Access control and replacement activities",
    treatment: "Therapy may help if gaming is affecting work, sleep, or social function.",
    medicine: "Medication is not usually primary; treat anxiety, depression, or sleep issues with a clinician if present.",
    avoid: "Late-night sessions, triggers from Discord or streams, and idle screen time"
  },
  "social-media": {
    label: "Social media or phone",
    group: "digital",
    focus: "Notification control and schedule boundaries",
    treatment: "If anxiety or depression is driving heavy use, consider counseling support.",
    medicine: "Medicine is not primary, but sleep and anxiety treatment may matter if symptoms are present.",
    avoid: "Phone in bed, notifications, and endless scroll triggers"
  },
  pornography: {
    label: "Pornography",
    group: "digital",
    focus: "Trigger mapping and friction against quick access",
    treatment: "Therapy can help when shame, secrecy, or compulsive use is strong.",
    medicine: "No direct medication recommendation without a clinician; treat related anxiety, mood, or sleep issues professionally.",
    avoid: "Private high-risk device time, isolation, and visual trigger loops"
  },
  gambling: {
    label: "Gambling",
    group: "gambling",
    focus: "Money protection and urge delay",
    treatment: "Gambling addiction benefits from financial controls and accountability support.",
    medicine: "Clinicians may address linked anxiety, mood, or impulse issues when relevant.",
    avoid: "Betting apps, odds channels, cash access, and late-night risk windows"
  },
  food: {
    label: "Sugar or binge eating",
    group: "food",
    focus: "Meal structure and emotional trigger regulation",
    treatment: "A doctor or dietitian can help if binge cycles, body symptoms, or disordered eating are strong.",
    medicine: "Medication decisions should only come from a clinician familiar with the eating pattern and medical history.",
    avoid: "Long fasting, all-or-nothing restriction, and keeping binge foods visible"
  },
  custom: {
    label: "Custom addiction",
    group: "general",
    focus: "Trigger interruption and replacement routine",
    treatment: "Professional support may help if the pattern is severe or risky.",
    medicine: "Medication advice requires a qualified clinician.",
    avoid: "The easiest access point and the most common trigger setting"
  }
};

const emotionalDescriptors = {
  curious: "There is enough willingness to change, but the routine should stay simple and believable.",
  steady: "A structured plan can carry moderate pressure without overwhelming the person.",
  overwhelmed: "Reduce friction first, then raise the challenge only after stability improves.",
  burned: "Recovery has to protect sleep, energy, and shame reduction before pushing harder.",
  ambitious: "Use the motivation carefully. Strong momentum still needs guardrails against crash-and-burn cycles.",
  isolated: "Connection needs to be part of the plan, not a bonus after everything else is fixed."
};

const demoProfile = {
  name: "Arjun",
  addictionType: "social-media",
  customAddiction: "",
  timeline: "month",
  severity: "moderate",
  frequency: "many-times-daily",
  quitGoal: "reduce",
  wakeTime: "07:00",
  sleepTime: "23:30",
  availableHours: 4,
  routineStyle: "night",
  emotionalState: "overwhelmed",
  sleepQuality: "poor",
  motivation: 6,
  stress: 8,
  triggers: ["Stress", "Night time", "Phone access", "Boredom"],
  supports: ["Family", "Friend"],
  risks: [],
  history: "Deletes apps but reinstalls them at night. Loses sleep and work focus after scrolling.",
  thirtyDayWin: "Cut screen use sharply, sleep on time, and stop the automatic late-night scrolling habit."
};

const starterProfile = {
  name: "",
  addictionType: "smoking",
  customAddiction: "",
  timeline: "week",
  severity: "moderate",
  frequency: "daily",
  quitGoal: "quit",
  wakeTime: "06:30",
  sleepTime: "22:30",
  availableHours: 3,
  routineStyle: "morning",
  emotionalState: "curious",
  sleepQuality: "mixed",
  motivation: 6,
  stress: 6,
  triggers: ["Stress"],
  supports: ["No support yet"],
  risks: [],
  history: "",
  thirtyDayWin: ""
};

const officialResources = [
  {
    title: "SAMHSA alcohol treatment and help",
    meta: "Official guidance",
    text: "Alcohol treatment can include counseling, medications, and support groups. Alcohol withdrawal symptoms can need medical attention.",
    href: "https://www.samhsa.gov/substance-use/learn/alcohol"
  },
  {
    title: "NIDA medications for opioid use disorder",
    meta: "Official guidance",
    text: "NIDA notes that methadone, buprenorphine, and naltrexone are effective FDA-approved options for opioid use disorder when prescribed appropriately.",
    href: "https://nida.nih.gov/research-topics/medications-opioid-use-disorder"
  },
  {
    title: "CDC suicide and crisis support",
    meta: "Official guidance",
    text: "If someone is in crisis or at risk of self-harm, immediate crisis support matters more than a behavior plan.",
    href: "https://www.cdc.gov/suicide/resources/general-resources.html"
  },
  {
    title: "SAMHSA opioid overdose reversal",
    meta: "Official guidance",
    text: "Naloxone and nalmefene are FDA-approved opioid overdose reversal medications and urgent medical intervention is still needed after use.",
    href: "https://www.samhsa.gov/substance-use/treatment/overdose-prevention/opioid-overdose-reversal"
  }
];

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
  safetyCopy: document.getElementById("safety-copy"),
  safetyList: document.getElementById("safety-list"),
  resourceList: document.getElementById("resource-list"),
  gaugeList: document.getElementById("gauge-list"),
  routineList: document.getElementById("routine-list"),
  roadmapList: document.getElementById("roadmap-list"),
  recommendationList: document.getElementById("recommendation-list"),
  feedbackSummary: document.getElementById("feedback-summary"),
  historyList: document.getElementById("history-list"),
  heroMode: document.getElementById("hero-mode"),
  heroFocus: document.getElementById("hero-focus"),
  heroAction: document.getElementById("hero-action"),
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
      appState.history = Array.isArray(savedState.history) ? savedState.history : [];
      appState.plan = buildPlan(appState.profile, appState.history);
      fillForm(appState.profile);
      renderApp();
      return;
    }
  } catch (error) {
    console.error("Saved state could not be restored. Starting clean.", error);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (storageError) {
      console.error("Could not clear stored state.", storageError);
    }
  }

  renderResources();
  loadProfile(starterProfile, false);
}

function bindEvents() {
  elements.plannerForm.addEventListener("submit", handlePlannerSubmit);
  elements.feedbackForm.addEventListener("submit", handleFeedbackSubmit);
  elements.loadDemoHero.addEventListener("click", () => loadProfile(demoProfile, true));
  elements.loadDemoForm.addEventListener("click", () => loadProfile(demoProfile, true));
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

async function handlePlannerSubmit(event) {
  event.preventDefault();
  appState.profile = normalizeProfile(collectProfile());
  appState.plan = await generatePlanViaApi(appState.profile, appState.history);
  saveState();
  renderApp();
}

async function handleFeedbackSubmit(event) {
  event.preventDefault();

  if (!appState.profile || !appState.plan) {
    return;
  }

  const feedback = {
    createdAt: new Date().toLocaleString(),
    completion: Number(elements.completion.value),
    moodShift: Number(document.getElementById("mood-shift").value),
    difficultyType: document.getElementById("difficulty-type").value,
    adjustmentStyle: document.getElementById("adjustment-style").value,
    note: document.getElementById("check-in-note").value.trim()
  };

  appState.history.unshift(feedback);
  appState.history = appState.history.slice(0, 8);
  appState.plan = await generatePlanViaApi(appState.profile, appState.history);
  saveState();
  renderApp();
}

async function loadProfile(profile, save = true) {
  appState.profile = normalizeProfile(cloneData(profile));
  appState.history = [];
  appState.plan = await generatePlanViaApi(appState.profile, appState.history);
  fillForm(appState.profile);
  if (save) saveState();
  renderApp();
}

function startFresh() {
  loadProfile(starterProfile, true);
}

async function generatePlanViaApi(profile, history) {
  try {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
      return buildPlan(profile, history);
    }

    const response = await fetch("/api/generate-plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profile, history })
    });

    if (!response.ok) {
      throw new Error(`Plan API failed with ${response.status}`);
    }

    const payload = await response.json();
    return payload.plan;
  } catch (error) {
    console.warn("Falling back to local planner engine.", error);
    return buildPlan(profile, history);
  }
}

function collectProfile() {
  const formData = new FormData(elements.plannerForm);
  return {
    name: formData.get("name")?.trim() || "",
    addictionType: formData.get("addictionType"),
    customAddiction: formData.get("customAddiction")?.trim() || "",
    timeline: formData.get("timeline"),
    severity: formData.get("severity"),
    frequency: formData.get("frequency"),
    quitGoal: formData.get("quitGoal"),
    wakeTime: formData.get("wakeTime") || "07:00",
    sleepTime: formData.get("sleepTime") || "22:30",
    availableHours: Number(formData.get("availableHours")) || 3,
    routineStyle: formData.get("routineStyle"),
    emotionalState: formData.get("emotionalState"),
    sleepQuality: formData.get("sleepQuality"),
    motivation: Number(formData.get("motivation")) || 6,
    stress: Number(formData.get("stress")) || 6,
    triggers: formData.getAll("triggers"),
    supports: formData.getAll("supports"),
    risks: formData.getAll("risks"),
    history: formData.get("history")?.trim() || "",
    thirtyDayWin: formData.get("thirtyDayWin")?.trim() || ""
  };
}

function normalizeProfile(profile) {
  const addictionBlueprint = addictionProfiles[profile.addictionType] || addictionProfiles.custom;
  const addictionLabel = profile.addictionType === "custom" && profile.customAddiction
    ? profile.customAddiction
    : addictionBlueprint.label;

  return {
    ...cloneData(profile),
    addictionLabel,
    addictionBlueprint,
    triggers: Array.isArray(profile.triggers) && profile.triggers.length ? profile.triggers : ["Stress"],
    supports: Array.isArray(profile.supports) && profile.supports.length ? profile.supports : ["No support yet"],
    risks: Array.isArray(profile.risks) ? profile.risks : [],
    motivation: Number(profile.motivation) || 6,
    stress: Number(profile.stress) || 6,
    availableHours: Number(profile.availableHours) || 3
  };
}

function buildPlan(profile, history) {
  const intensity = getIntensity(profile);
  const riskLevel = getRiskLevel(profile);
  const feedbackEffect = summarizeFeedback(history);

  return {
    generatedAt: new Date().toLocaleString(),
    intensity,
    riskLevel,
    modeLabel: getModeLabel(profile, riskLevel),
    focusLabel: profile.addictionBlueprint.focus,
    nextAction: getNextAction(profile, history),
    overview: buildOverview(profile, riskLevel, feedbackEffect),
    metrics: buildMetrics(profile, riskLevel, feedbackEffect),
    safety: buildSafetyCards(profile),
    gauges: buildGauges(profile, riskLevel, feedbackEffect),
    routine: buildRoutine(profile, feedbackEffect),
    roadmap: buildRoadmap(profile),
    recommendations: buildRecommendations(profile, riskLevel, feedbackEffect),
    feedbackSummary: buildFeedbackSummary(profile, history, feedbackEffect)
  };
}

function getIntensity(profile) {
  const score = profile.stress + (11 - profile.motivation) + (profile.severity === "high" ? 4 : profile.severity === "moderate" ? 2 : 0);
  if (score >= 18) return "High support";
  if (score >= 13) return "Structured";
  return "Balanced";
}

function getRiskLevel(profile) {
  if (profile.risks.includes("self-harm")) return "critical";
  if (
    profile.risks.includes("withdrawal") ||
    profile.risks.includes("medical") ||
    profile.risks.includes("pregnancy") ||
    (profile.addictionBlueprint.group === "substance" && profile.severity === "high")
  ) {
    return "elevated";
  }
  return "managed";
}

function getModeLabel(profile, riskLevel) {
  if (riskLevel === "critical") return "Immediate safety first";
  if (riskLevel === "elevated") return "Stabilize and protect";
  if (profile.quitGoal === "reduce") return "Controlled reduction";
  if (profile.quitGoal === "stabilize") return "Steady preparation";
  return "Quit with structure";
}

function getNextAction(profile, history) {
  const latest = history[0];
  if (latest?.adjustmentStyle === "support") return "Add one human check-in today";
  if (latest?.adjustmentStyle === "health") return "Repair sleep and meals first";
  if (profile.addictionBlueprint.group === "digital") return "Move the device out of reach";
  if (profile.addictionBlueprint.group === "gambling") return "Block money access today";
  return "Remove easy access";
}

function buildOverview(profile, riskLevel, feedbackEffect) {
  const name = profile.name || "This user";
  const descriptor = emotionalDescriptors[profile.emotionalState];
  const riskSentence = riskLevel === "critical"
    ? "Immediate safety support comes before routine optimization."
    : riskLevel === "elevated"
      ? "Medical or clinical caution should stay visible during recovery."
      : "A structured behavior plan looks feasible without leading with emergency measures.";

  const feedbackSentence = feedbackEffect.note
    ? `Recent feedback points to ${feedbackEffect.note}.`
    : "No refinement history yet, so this version is based entirely on intake.";

  return `${name} is working on ${profile.addictionLabel.toLowerCase()} recovery through a ${profile.timeline} plan. ${descriptor} ${riskSentence} ${feedbackSentence}`;
}

function buildMetrics(profile, riskLevel, feedbackEffect) {
  return [
    ["Addiction", profile.addictionLabel],
    ["Plan duration", getTimelineLabel(profile.timeline)],
    ["Risk level", riskLevel === "critical" ? "Critical" : riskLevel === "elevated" ? "Elevated" : "Managed"],
    ["Adjustment tone", feedbackEffect.tone]
  ];
}

function buildSafetyCards(profile) {
  const cards = [
    {
      title: "Treatment support",
      meta: profile.risks.length ? "Priority" : "Recommended",
      text: profile.addictionBlueprint.treatment
    },
    {
      title: "Medication discussion",
      meta: "Clinician-only decision",
      text: profile.addictionBlueprint.medicine
    }
  ];

  if (profile.risks.includes("self-harm")) {
    cards.unshift({
      title: "Urgent safety",
      meta: "Act now",
      text: "Self-harm thoughts were selected. Contact a trusted person and local crisis or emergency support immediately."
    });
  }

  if (profile.addictionType === "opioids") {
    cards.push({
      title: "Opioid-specific treatment",
      meta: "Evidence-based options",
      text: "For opioid use disorder, clinician-supervised medications such as methadone, buprenorphine, or naltrexone may be discussed. The app should never prescribe them."
    });
    cards.push({
      title: "Overdose readiness",
      meta: "Harm reduction",
      text: "Ask a clinician or pharmacist about overdose education and naloxone access if opioid exposure or relapse risk exists."
    });
  }

  if (profile.addictionType === "alcohol") {
    cards.push({
      title: "Alcohol withdrawal caution",
      meta: "High-risk symptom watch",
      text: "Alcohol withdrawal can become dangerous. Tremor, sweating, agitation, confusion, seizures, or worsening symptoms need medical care instead of self-management."
    });
  }

  if (profile.addictionType === "smoking") {
    cards.push({
      title: "Nicotine treatment options",
      meta: "Discuss with clinician",
      text: "Nicotine replacement products and prescription options may help some people, but the app should only suggest discussing them with a doctor or pharmacist."
    });
  }

  if (profile.risks.includes("withdrawal")) {
    cards.push({
      title: "Withdrawal caution",
      meta: "Medical check",
      text: "Strong withdrawal symptoms should be evaluated by a clinician instead of managing them alone."
    });
  }

  if (profile.risks.includes("pregnancy")) {
    cards.push({
      title: "Pregnancy caution",
      meta: "Urgent clinician review",
      text: "Pregnancy changes the safety of withdrawal, medications, and nutrition. Use an obstetric or addiction clinician rather than changing treatment on your own."
    });
  }

  if (profile.supports.includes("No support yet")) {
    cards.push({
      title: "Human backup",
      meta: "Build support",
      text: "Add at least one support person or service this week so the plan does not depend on willpower alone."
    });
  }

  return cards;
}

function buildGauges(profile, riskLevel, feedbackEffect) {
  const structureScore = clamp(Math.round((profile.motivation * 8 + profile.availableHours * 6) - profile.stress * 3), 15, 96);
  const supportScore = clamp(profile.supports.includes("No support yet") ? 26 : profile.supports.length * 18 + 20, 18, 92);
  const sleepScore = clamp(profile.sleepQuality === "good" ? 82 : profile.sleepQuality === "mixed" ? 58 : 32, 20, 92);
  const safetyScore = riskLevel === "critical" ? 18 : riskLevel === "elevated" ? 44 : 76;

  return [
    ["Plan feasibility", structureScore, "Measures whether the current time, stress, and motivation make the plan realistic."],
    ["Support coverage", supportScore, "Shows how much the plan is backed by real people or professional help."],
    ["Sleep protection", sleepScore, "Sleep stability matters because cravings and impulse control often worsen when sleep breaks."],
    ["Safety margin", safetyScore, feedbackEffect.safetyDetail]
  ];
}

function buildRoutine(profile, feedbackEffect) {
  const routineSlots = getRoutineSlots(profile);
  return routineSlots.map((slot, index) => {
    const actions = [
      slot.primary,
      getTriggerAction(profile, index),
      getBodyAction(profile, index),
      getSupportAction(profile, feedbackEffect, index)
    ];

    if (index === 0 && profile.addictionBlueprint.group === "substance") {
      actions.push("Check whether symptoms are mild, rising, or dangerous. If they feel severe, pause the self-managed plan and contact a clinician.");
    }

    return {
      stage: slot.stage,
      badge: slot.badge,
      title: slot.title,
      note: slot.note,
      actions
    };
  });
}

function buildRoadmap(profile) {
  if (profile.timeline === "week") {
    return [
      ["Days 1-2", "Stabilize", "Remove access, measure cravings, protect sleep, and tell one person."],
      ["Days 3-5", "Replace", "Swap the strongest trigger window with movement, food, and a planned action."],
      ["Days 6-7", "Review", "Identify what worked, what failed, and how the next week should adapt."]
    ];
  }

  if (profile.timeline === "month") {
    return [
      ["Week 1", "Stabilize", "Reduce access, map triggers, and make the routine easy enough to complete."],
      ["Week 2", "Strengthen", "Add consistent exercise, sleep discipline, and one stronger boundary."],
      ["Week 3", "Protect", "Prepare for social triggers, loneliness, or stress spikes before they arrive."],
      ["Week 4", "Maintain", "Turn wins into a repeatable system and build relapse recovery steps."]
    ];
  }

  return [
    ["Months 1-2", "Safety and baseline", "Build consistent sleep, food, support, and access barriers."],
    ["Months 3-4", "Controlled reduction", "Tighten boundaries and make replacement habits more automatic."],
    ["Months 5-8", "Identity rebuild", "Reconnect with work, health, family, and non-addictive reward systems."],
    ["Months 9-12", "Long-term maintenance", "Plan for travel, stress, celebrations, and future relapse prevention."]
  ];
}

function buildRecommendations(profile, riskLevel, feedbackEffect) {
  const cards = [
    {
      eyebrow: "Environment",
      title: "Change the setting before the craving starts",
      items: [
        `Avoid ${profile.addictionBlueprint.avoid}.`,
        "Remove one easy access point today.",
        "Make the healthy alternative easier to start than the addictive behavior."
      ]
    },
    {
      eyebrow: "Body",
      title: "Use the body to reduce relapse pressure",
      items: [
        "Eat regular meals with protein and water instead of pushing through hunger.",
        "Use 20 to 30 minutes of walking, cycling, yoga, or simple strength work.",
        "Protect wake time and avoid taking the addiction into the bedroom."
      ]
    },
    {
      eyebrow: "Clinical support",
      title: "Use treatment as a support layer, not a last resort",
      items: [
        "Tell one person the exact time and trigger that usually causes relapse.",
        "Use a doctor, therapist, or support group when the pattern is severe, risky, or medically complicated.",
        "Medication suggestions in this app mean discuss with a licensed clinician, not start on your own.",
        feedbackEffect.supportMove
      ]
    }
  ];

  if (riskLevel !== "managed") {
    cards.unshift({
      eyebrow: "Medical caution",
      title: "Do not treat serious withdrawal or self-harm risk like a productivity problem",
      items: [
        "Urgent symptoms need a doctor, clinic, or emergency support.",
        "Do not start supplements or medications without qualified guidance.",
        "Use the routine as support around treatment, not instead of it."
      ]
    });
  }

  return cards;
}

function buildFeedbackSummary(profile, history, feedbackEffect) {
  if (!history.length) {
    return {
      title: "Refinement engine ready",
      body: "After the first check-in, this section updates the coming routine based on completion, difficulty, and mood changes.",
      chips: ["No check-ins yet", profile.quitGoal === "quit" ? "Quit-focused" : "Reduction-focused", getTimelineLabel(profile.timeline)]
    };
  }

  return {
    title: "Plan updated from latest difficulty",
    body: `The most recent check-in suggests ${feedbackEffect.note}. The next routine block now shifts toward ${feedbackEffect.tone.toLowerCase()} guidance.`,
    chips: [
      `${history[0].completion}% completion`,
      feedbackEffect.supportMove,
      feedbackEffect.safetyDetail
    ]
  };
}

function summarizeFeedback(history) {
  if (!history.length) {
    return {
      tone: "Steady structure",
      note: "",
      supportMove: "Set one daily accountability message or check-in.",
      safetyDetail: "No urgent warning from refinement history yet."
    };
  }

  const latest = history[0];
  const toneMap = {
    easier: "gentler",
    stricter: "stronger-boundary",
    support: "more supportive",
    health: "body-first"
  };
  const noteMap = {
    craving: "rising cravings and the need for stronger urge interruption",
    fatigue: "fatigue and lower energy tolerance",
    social: "social or environmental pressure",
    schedule: "timing friction and routine overload"
  };
  const supportMap = {
    easier: "Reduce the next block slightly, but keep the routine alive.",
    stricter: "Add one stronger boundary around access, money, or device use.",
    support: "Book or request one human check-in in the next 24 hours.",
    health: "Prioritize sleep, hydration, and meals before raising pressure again."
  };

  return {
    tone: toneMap[latest.adjustmentStyle],
    note: noteMap[latest.difficultyType],
    supportMove: supportMap[latest.adjustmentStyle],
    safetyDetail: latest.moodShift < 0 ? "The latest check-in suggests rising strain, so lower pressure and add support." : "The latest check-in does not show escalating danger by itself."
  };
}

function getRoutineSlots(profile) {
  const yearMode = profile.timeline === "year";
  const labels = yearMode
    ? ["Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6"]
    : ["Morning", "Midday", "Afternoon", "Evening", "Night"];

  return labels.map((label, index) => ({
    stage: label,
    badge: yearMode ? "Phase" : "Routine block",
    title: getSlotTitle(profile, label, index),
    note: getSlotNote(profile, label, index),
    primary: getPrimaryAction(profile, label, index)
  }));
}

function getSlotTitle(profile, label, index) {
  if (profile.timeline === "year") {
    const titles = [
      "Stabilize the environment",
      "Reduce automatic access",
      "Lock in sleep and body rhythm",
      "Build support and accountability",
      "Handle social and stress triggers",
      "Prepare the maintenance phase"
    ];
    return titles[index];
  }

  return {
    Morning: "Start before the addiction starts deciding",
    Midday: "Hold structure during stress",
    Afternoon: "Prevent the first tired slip",
    Evening: "Replace the main trigger window",
    Night: "Protect sleep and stop relapse loops"
  }[label];
}

function getSlotNote(profile, label, index) {
  if (profile.timeline === "year") {
    return "Each month tightens one part of the system without trying to change everything at once.";
  }

  if (label === "Night" && profile.routineStyle === "night") {
    return "This is the highest-risk period, so friction and support matter more than willpower.";
  }

  return "The routine is designed to interrupt cravings before the strongest trigger peaks.";
}

function getPrimaryAction(profile, label, index) {
  if (profile.timeline === "year") {
    const actions = [
      "Create a written list of triggers, remove the easiest access point, and define one support contact.",
      "Set app blockers, money limits, product removal, or location boundaries depending on the addiction type.",
      "Protect wake time, meals, hydration, and exercise so urges do not ride on exhaustion.",
      "Add therapy, doctor review, support group, or family accountability into the calendar.",
      "Plan exact responses for celebrations, stress spikes, loneliness, and unexpected free time.",
      "Prepare a relapse response plan that restarts the system within 24 hours of a slip."
    ];
    return actions[index];
  }

  const common = {
    Morning: "Drink water, review today's risk window, and commit to one non-negotiable healthy action.",
    Midday: "Eat a stable meal and use a short walk or breathing reset before stress turns into craving.",
    Afternoon: "Reduce contact with the main trigger source and keep one replacement activity ready.",
    Evening: "Use the planned substitute behavior before the craving gets loud.",
    Night: "Shut down access, keep devices or substances out of reach, and protect sleep."
  };

  return common[label];
}

function getTriggerAction(profile, index) {
  const trigger = profile.triggers[index % profile.triggers.length];
  if (profile.addictionBlueprint.group === "gambling") {
    return `Because ${trigger.toLowerCase()} is a trigger, use bank limits, self-exclusion, and a delay rule before any money decision.`;
  }
  if (profile.addictionBlueprint.group === "digital") {
    return `Because ${trigger.toLowerCase()} is a trigger, move the device away, use blockers, and start an offline replacement immediately.`;
  }
  if (profile.addictionBlueprint.group === "food") {
    return `Because ${trigger.toLowerCase()} is a trigger, eat on schedule and avoid reaching the craving window over-hungry.`;
  }
  return `Because ${trigger.toLowerCase()} is a trigger, remove exposure early and tell one person if the urge starts building.`;
}

function getBodyAction(profile, index) {
  const actions = [
    "Exercise: 20 minutes of walking, stretching, yoga, or easy strength work.",
    "Diet: keep protein, water, and regular meals steady so the body is not creating extra cravings.",
    "Sleep: keep the bedroom free from the addictive behavior and aim for a repeatable wind-down window."
  ];
  return actions[index % actions.length];
}

function getSupportAction(profile, feedbackEffect, index) {
  const support = profile.supports[index % profile.supports.length];
  if (support === "No support yet") {
    return feedbackEffect.supportMove;
  }
  return `Support: use ${support.toLowerCase()} as part of the recovery loop, especially during the strongest trigger window.`;
}

function renderApp() {
  if (!appState.profile || !appState.plan) return;

  const { profile, plan, history } = appState;

  elements.generatedAt.textContent = plan.generatedAt;
  elements.heroMode.textContent = plan.modeLabel;
  elements.heroFocus.textContent = plan.focusLabel;
  elements.heroAction.textContent = plan.nextAction;
  elements.heroNote.textContent = profile.risks.includes("self-harm")
    ? "Self-harm risk was selected. The interface keeps urgent human support visible."
    : "This prototype is designed for planning and recovery support, not diagnosis, prescriptions, or clinician replacement.";

  elements.overviewTitle.textContent = `${profile.addictionLabel} recovery dashboard`;
  elements.overviewCopy.textContent = plan.overview;
  elements.overviewIntensity.textContent = plan.intensity;

  elements.metricGrid.innerHTML = plan.metrics.map(([label, value]) => `
    <article class="metric-card">
      <span class="metric-card__label">${escapeHtml(label)}</span>
      <strong class="metric-card__value">${escapeHtml(value)}</strong>
    </article>
  `).join("");

  elements.safetyCopy.textContent = profile.risks.length
    ? "The selected warning signs increased the caution level for this plan."
    : "No emergency flags were selected, but clinical support can still improve outcomes.";

  elements.safetyList.innerHTML = plan.safety.map((item) => `
    <article class="skill-card">
      <span class="skill-card__meta">${escapeHtml(item.meta)}</span>
      <h3 class="skill-card__title">${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.text)}</p>
    </article>
  `).join("");

  elements.gaugeList.innerHTML = plan.gauges.map(([label, score, detail]) => `
    <article class="gauge">
      <div class="gauge__header">
        <strong>${escapeHtml(label)}</strong>
        <span>${score}%</span>
      </div>
      <div class="gauge__bar"><span class="gauge__fill" style="width:${score}%"></span></div>
      <p class="gauge__detail">${escapeHtml(detail)}</p>
    </article>
  `).join("");

  elements.routineList.innerHTML = plan.routine.map((item) => `
    <article class="timeline-item">
      <div>
        <span class="timeline-item__eyebrow">${escapeHtml(item.stage)}</span>
        <p class="timeline-note">${escapeHtml(item.note)}</p>
      </div>
      <div>
        <div class="timeline-item__header">
          <h3>${escapeHtml(item.title)}</h3>
          <span class="timeline-item__badge">${escapeHtml(item.badge)}</span>
        </div>
        <ul>
          ${item.actions.map((action) => `<li>${escapeHtml(action)}</li>`).join("")}
        </ul>
      </div>
    </article>
  `).join("");

  elements.roadmapList.innerHTML = plan.roadmap.map(([meta, title, body]) => `
    <article class="roadmap-card">
      <span class="roadmap-card__meta">${escapeHtml(meta)}</span>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(body)}</p>
    </article>
  `).join("");

  elements.recommendationList.innerHTML = plan.recommendations.map((item) => `
    <article class="recommendation-card">
      <span class="recommendation-card__eyebrow">${escapeHtml(item.eyebrow)}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <ul>
        ${item.items.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}
      </ul>
    </article>
  `).join("");

  elements.feedbackSummary.innerHTML = `
    <h3>${escapeHtml(plan.feedbackSummary.title)}</h3>
    <p>${escapeHtml(plan.feedbackSummary.body)}</p>
    <div class="feedback-insight__chips">
      ${plan.feedbackSummary.chips.map((chip) => `<span class="feedback-insight__chip">${escapeHtml(chip)}</span>`).join("")}
    </div>
  `;

  if (!history.length) {
    elements.historyList.innerHTML = `<div class="empty-state">No check-ins yet. Submit feedback after a hard day or a slip and the routine will adapt.</div>`;
  } else {
    elements.historyList.innerHTML = history.map((entry) => `
      <article class="history-item">
        <span class="history-item__meta">${escapeHtml(entry.createdAt)}</span>
        <h3>${entry.completion}% completion</h3>
        <p>${escapeHtml(entry.note || "No extra note added.")}</p>
      </article>
    `).join("");
  }
}

function renderResources() {
  elements.resourceList.innerHTML = officialResources.map((item) => `
    <article class="skill-card">
      <span class="skill-card__meta">${escapeHtml(item.meta)}</span>
      <h3 class="skill-card__title">${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.text)}</p>
      <p><a href="${item.href}" target="_blank" rel="noreferrer">Open official resource</a></p>
    </article>
  `).join("");
}

function fillForm(profile) {
  setValue("name", profile.name);
  setValue("addiction-type", profile.addictionType);
  setValue("custom-addiction", profile.customAddiction);
  setValue("timeline", profile.timeline);
  setValue("severity", profile.severity);
  setValue("frequency", profile.frequency);
  setValue("quit-goal", profile.quitGoal);
  setValue("wake-time", profile.wakeTime);
  setValue("sleep-time", profile.sleepTime);
  setValue("available-hours", profile.availableHours);
  setValue("routine-style", profile.routineStyle);
  setValue("emotional-state", profile.emotionalState);
  setValue("sleep-quality", profile.sleepQuality);
  setValue("motivation", profile.motivation);
  setValue("stress", profile.stress);
  setValue("history", profile.history);
  setValue("thirty-day-win", profile.thirtyDayWin);

  elements.motivationOutput.textContent = String(profile.motivation);
  elements.stressOutput.textContent = String(profile.stress);

  document.querySelectorAll('input[name="triggers"]').forEach((checkbox) => {
    checkbox.checked = profile.triggers.includes(checkbox.value);
  });
  document.querySelectorAll('input[name="supports"]').forEach((checkbox) => {
    checkbox.checked = profile.supports.includes(checkbox.value);
  });
  document.querySelectorAll('input[name="risks"]').forEach((checkbox) => {
    checkbox.checked = profile.risks.includes(checkbox.value);
  });
}

function setValue(id, value) {
  const node = document.getElementById(id);
  if (node) node.value = value;
}

function exportState() {
  if (!appState.profile || !appState.plan) return;

  const blob = new Blob([JSON.stringify({
    profile: appState.profile,
    plan: appState.plan,
    history: appState.history
  }, null, 2)], { type: "application/json" });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "recovery-routine-plan.json";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function saveState() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
    profile: appState.profile,
    history: appState.history
  }));
}

function loadState() {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function getTimelineLabel(timeline) {
  return timeline === "week" ? "7 days" : timeline === "month" ? "30 days" : "12 months";
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

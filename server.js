const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 4173;
const ROOT = __dirname;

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

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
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

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getTimelineLabel(timeline) {
  return timeline === "week" ? "7 days" : timeline === "month" ? "30 days" : "12 months";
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

function getRoutineSlots(profile) {
  const yearMode = profile.timeline === "year";
  const labels = yearMode ? ["Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6"] : ["Morning", "Midday", "Afternoon", "Evening", "Night"];
  return labels.map((label, index) => ({
    stage: label,
    badge: yearMode ? "Phase" : "Routine block",
    title: getSlotTitle(profile, label, index),
    note: getSlotNote(profile, label),
    primary: getPrimaryAction(profile, label, index)
  }));
}

function getSlotTitle(profile, label, index) {
  if (profile.timeline === "year") {
    return [
      "Stabilize the environment",
      "Reduce automatic access",
      "Lock in sleep and body rhythm",
      "Build support and accountability",
      "Handle social and stress triggers",
      "Prepare the maintenance phase"
    ][index];
  }
  return {
    Morning: "Start before the addiction starts deciding",
    Midday: "Hold structure during stress",
    Afternoon: "Prevent the first tired slip",
    Evening: "Replace the main trigger window",
    Night: "Protect sleep and stop relapse loops"
  }[label];
}

function getSlotNote(profile, label) {
  if (profile.timeline === "year") return "Each month tightens one part of the system without trying to change everything at once.";
  if (label === "Night" && profile.routineStyle === "night") return "This is the highest-risk period, so friction and support matter more than willpower.";
  return "The routine is designed to interrupt cravings before the strongest trigger peaks.";
}

function getPrimaryAction(profile, label, index) {
  if (profile.timeline === "year") {
    return [
      "Create a written list of triggers, remove the easiest access point, and define one support contact.",
      "Set app blockers, money limits, product removal, or location boundaries depending on the addiction type.",
      "Protect wake time, meals, hydration, and exercise so urges do not ride on exhaustion.",
      "Add therapy, doctor review, support group, or family accountability into the calendar.",
      "Plan exact responses for celebrations, stress spikes, loneliness, and unexpected free time.",
      "Prepare a relapse response plan that restarts the system within 24 hours of a slip."
    ][index];
  }
  return {
    Morning: "Drink water, review today's risk window, and commit to one non-negotiable healthy action.",
    Midday: "Eat a stable meal and use a short walk or breathing reset before stress turns into craving.",
    Afternoon: "Reduce contact with the main trigger source and keep one replacement activity ready.",
    Evening: "Use the planned substitute behavior before the craving gets loud.",
    Night: "Shut down access, keep devices or substances out of reach, and protect sleep."
  }[label];
}

function getTriggerAction(profile, index) {
  const trigger = profile.triggers[index % profile.triggers.length];
  if (profile.addictionBlueprint.group === "gambling") return `Because ${trigger.toLowerCase()} is a trigger, use bank limits, self-exclusion, and a delay rule before any money decision.`;
  if (profile.addictionBlueprint.group === "digital") return `Because ${trigger.toLowerCase()} is a trigger, move the device away, use blockers, and start an offline replacement immediately.`;
  if (profile.addictionBlueprint.group === "food") return `Because ${trigger.toLowerCase()} is a trigger, eat on schedule and avoid reaching the craving window over-hungry.`;
  return `Because ${trigger.toLowerCase()} is a trigger, remove exposure early and tell one person if the urge starts building.`;
}

function getBodyAction(profile, index) {
  return [
    "Exercise: 20 minutes of walking, stretching, yoga, or easy strength work.",
    "Diet: keep protein, water, and regular meals steady so the body is not creating extra cravings.",
    "Sleep: keep the bedroom free from the addictive behavior and aim for a repeatable wind-down window."
  ][index % 3];
}

function getSupportAction(profile, feedbackEffect, index) {
  const support = profile.supports[index % profile.supports.length];
  if (support === "No support yet") return feedbackEffect.supportMove;
  return `Support: use ${support.toLowerCase()} as part of the recovery loop, especially during the strongest trigger window.`;
}

function buildRoutine(profile, feedbackEffect) {
  return getRoutineSlots(profile).map((slot, index) => {
    const actions = [slot.primary, getTriggerAction(profile, index), getBodyAction(profile, index), getSupportAction(profile, feedbackEffect, index)];
    if (index === 0 && profile.addictionBlueprint.group === "substance") {
      actions.push("Check whether symptoms are mild, rising, or dangerous. If they feel severe, pause the self-managed plan and contact a clinician.");
    }
    return { stage: slot.stage, badge: slot.badge, title: slot.title, note: slot.note, actions };
  });
}

function buildPlan(profileInput, historyInput) {
  const profile = normalizeProfile(profileInput);
  const history = Array.isArray(historyInput) ? historyInput : [];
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

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

function serveFile(requestPath, response) {
  const requested = requestPath === "/" ? "/index.html" : requestPath;
  const filePath = path.join(ROOT, requested);
  if (!filePath.startsWith(ROOT)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    const contentType = {
      ".html": "text/html; charset=utf-8",
      ".css": "text/css; charset=utf-8",
      ".js": "application/javascript; charset=utf-8",
      ".json": "application/json; charset=utf-8"
    }[path.extname(filePath)] || "application/octet-stream";

    response.writeHead(200, { "Content-Type": contentType });
    response.end(data);
  });
}

const server = http.createServer((request, response) => {
  if (request.method === "GET" && request.url === "/health") {
    sendJson(response, 200, { ok: true, port: PORT });
    return;
  }

  if (request.method === "POST" && request.url === "/api/generate-plan") {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
    });
    request.on("end", () => {
      try {
        const payload = JSON.parse(body || "{}");
        const plan = buildPlan(payload.profile || {}, payload.history || []);
        sendJson(response, 200, { plan });
      } catch (error) {
        sendJson(response, 400, { error: "Invalid request payload" });
      }
    });
    return;
  }

  if (request.method === "GET") {
    serveFile(request.url.split("?")[0], response);
    return;
  }

  response.writeHead(405);
  response.end("Method not allowed");
});

server.listen(PORT, () => {
  console.log(`Recovery Routine Studio running at http://localhost:${PORT}`);
});

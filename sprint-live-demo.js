// Sprint Live Demo — Nuance Live (Mira) page controller.
// The API key never reaches this file: the page asks api.vellops.com for a
// session token, and only after the visitor's consent has been recorded
// server-side (nuance-session.php). Camera starts OFF; mic only after Start.
// The consent gate + region select live in a classic script on the page
// (window.__nuanceConsent), so the gate still works if this module's CDN
// import ever fails — Start then degrades to the fallback panel.
import { createNuanceConversation } from "@nuancelabs/js-sdk";

const API = "https://api.vellops.com";
const $ = (id) => document.getElementById(id);
const video = $("mira-video"), audio = $("mira-audio");
const statusEl = $("stage-status"), timerEl = $("stage-timer"), idleEl = $("stage-idle");
const controlsEl = $("controls"), captionEl = $("caption");
const typedForm = $("typed-form"), typedInput = $("typed-input");
const startBtn = $("start-btn"), gateMsg = $("gate-msg"), fallbackNote = $("fallback-note");

let live = false;
let connecting = false;
let noteShown = false;

// ---- Countdown ------------------------------------------------------------
// The SDK's time-remaining event does not tick reliably (founder test,
// Dec 27, 2026: display froze at 2:59), so the visible countdown runs on a
// local 1-second interval from the session cap; SDK events only re-sync it.
const SESSION_CAP_SECONDS = 180;
let remainSeconds = SESSION_CAP_SECONDS;
let timerInt = null;
function renderTimer() {
  const s = Math.max(0, remainSeconds);
  timerEl.style.display = "block";
  timerEl.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") + " left";
}
function startTimer() {
  if (timerInt) return;
  remainSeconds = SESSION_CAP_SECONDS;
  renderTimer();
  timerInt = setInterval(() => {
    if (remainSeconds > 0) { remainSeconds--; renderTimer(); }
  }, 1000);
}
function stopTimer() {
  if (timerInt) { clearInterval(timerInt); timerInt = null; }
  timerEl.style.display = "none";
}
function setStatus(t) { statusEl.textContent = t; }
function showFallbackNote(title, msg) {
  noteShown = true;
  fallbackNote.innerHTML = "<strong>" + title + "</strong> " + msg + ' <a href="#fallback" style="color:var(--accent);font-weight:700">Use the recorded demo or the form instead →</a>';
  fallbackNote.style.display = "block";
}
function captionLine(who, text) {
  captionEl.style.display = "block";
  const div = document.createElement("div");
  if (who === "you") { div.innerHTML = '<span class="you"><b>You:</b></span> '; }
  else { div.innerHTML = "<b>Mira:</b> "; }
  div.appendChild(document.createTextNode(text));
  captionEl.appendChild(div);
  captionEl.scrollTop = captionEl.scrollHeight;
  return div;
}
let miraLine = null;
function miraDelta(delta) {
  captionEl.style.display = "block";
  if (!miraLine) miraLine = captionLine("mira", "");
  miraLine.lastChild.textContent += delta;
  captionEl.scrollTop = captionEl.scrollHeight;
}

// ---- Conversation --------------------------------------------------------
async function fetchToken() {
  const c = window.__nuanceConsent();
  const r = await fetch(API + "/nuance-session.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ai_disclosure: c.ai, recording_consent: c.rec, age_18: c.age, region: c.region,
    }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.token) {
    const e = new Error(j.message || "The live demo could not start just now.");
    e.code = j.error || "";
    e.status = r.status;
    throw e;
  }
  if (Array.isArray(j.warnings) && j.warnings.length) console.warn("Nuance mint warnings:", j.warnings);
  return j.token;
}

const conversation = createNuanceConversation({
  token: fetchToken,
  mediaDevices: { cameraEnabled: false },
  maxSessionSeconds: SESSION_CAP_SECONDS,
});
window.__nuanceModuleLoaded = true;

conversation.onChange((event) => {
  if (event.type === "tracks-changed") {
    if (conversation.avatar.videoTrack) conversation.avatar.videoTrack.attach(video);
    if (conversation.avatar.audioTrack) conversation.avatar.audioTrack.attach(audio);
  }
  if (event.type === "state-changed") {
    if (event.state === "connecting") setStatus("Connecting…");
    if (event.state === "queued") setStatus("Mira is with another visitor — holding your place…");
    if (event.state === "connected") { setStatus("Live — you're talking with Mira, our AI assistant"); startTimer(); }
    if (event.state === "failed" && !noteShown) {
      showFallbackNote("The live demo couldn't connect.", "That happens with this preview technology from time to time.");
    }
  }
  if (event.type === "avatar-preparing") setStatus("Mira is getting ready — up to about 30 seconds…");
  if (event.type === "avatar-ready") { idleEl.style.display = "none"; }
  if (event.type === "avatar-presented") {
    void conversation.sendInterfaceEvent({
      type: "response.create",
      response: { instructions: "Greet the visitor, introduce yourself as Mira, the AI assistant at Vellops, say the demo takes about three minutes, and ask their name and the name of their business." },
    });
  }
  if (event.type === "join-slow") setStatus("Still connecting — a VPN or privacy setting can slow this down…");
  if (event.type === "time-remaining") {
    const s = event.secondsRemaining ?? event.remainingSeconds ?? event.seconds;
    if (typeof s === "number" && timerInt && Math.abs(Math.floor(s) - remainSeconds) > 2) {
      remainSeconds = Math.max(0, Math.floor(s));
      renderTimer();
    }
  }
  if (event.type === "media-failed") {
    showFallbackNote("Your microphone didn't open.", "The conversation is still up with the mic off — you can type to Mira below, or check your browser's microphone permission and start again.");
  }
  if (event.type === "policy-warning") {
    setStatus("Heads-up: that kind of language can end the conversation (provider policy).");
  }
  if (event.type === "session-ended") {
    live = false;
    connecting = false;
    setStatus("Conversation ended");
    stopTimer();
    controlsEl.style.display = "none";
    typedForm.style.display = "none";
    startBtn.textContent = "Start again";
    if (window.__nuanceGateRefresh) window.__nuanceGateRefresh();
  }
});

conversation.onInterfaceEvent((event) => {
  if (event.type === "session.output_transcript.delta" && typeof event.delta === "string") {
    miraDelta(event.delta);
  }
  if (event.type === "session.output_transcript.done") { miraLine = null; }
  if (event.type === "session.input_transcript.done") {
    const t = event.transcript ?? event.content ?? event.text;
    if (typeof t === "string" && t.trim()) captionLine("you", t.trim());
  }
});

// capture_lead: the one tool. The result sent back to the persona NEVER
// contains the phone number (Nuance safety rule).
conversation.onToolCall(async (call) => {
  if (call.name !== "capture_lead") {
    await conversation.sendToolResult(call.callId, { error: { message: "That tool is not available in this demo." } });
    return;
  }
  try {
    const r = await fetch(API + "/nuance-lead.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(call.arguments ?? {}),
    });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.ok) {
      await conversation.sendToolResult(call.callId, { status: "saved" });
    } else {
      await conversation.sendToolResult(call.callId, { error: { message: "The details could not be saved. Point the visitor to the form on this page instead." } });
    }
  } catch (err) {
    await conversation.sendToolResult(call.callId, { error: { message: "The details could not be saved. Point the visitor to the form on this page instead." } });
  }
});

// ---- Controls ------------------------------------------------------------
function describeStartError(err) {
  const code = err && err.code;
  const status = err && err.status;
  const name = err && err.name;
  if (code === "region_unavailable") return ["Not available in your area yet.", "A provider restriction — the same material is covered below."];
  if (code === "not_configured") return ["The live demo is not switched on right now.", "Everything it covers is in the recorded demo and the form below."];
  if (code === "consent_incomplete") return ["One more consent step needed.", "Please tick all three boxes and pick your state or province, then press Start again."];
  if (code === "rate_limited") return ["A lot of demo starts from this connection.", "Give it a little while, or use the recorded demo and form below."];
  if (code === "app_review_held" || code === "app_review_required") return ["The demo is in a quick provider review.", "It clears shortly — the recorded demo and form below cover the same material."];
  if (status === 429 || status === 503 || status === 409 || code === "capacity_unavailable" || code === "busy" || code === "concurrency_limit" || name === "ActiveSessionError") {
    return ["Mira is with another visitor right now.", "She can only take one conversation at a time in this preview. Give it a minute and try again — or use the options below."];
  }
  if (name === "MediaAccessError") return ["Your microphone didn't open.", "Check your browser's microphone permission — and the form below always works."];
  if (name === "WebRTCUnavailableError") return ["This browser can't run live calls.", "Try a current Chrome, Edge, Firefox or Safari — or use the recorded demo and form below."];
  if (name === "JoinTimeoutError") return ["The call didn't connect in time.", "A VPN or privacy extension can block these calls. Try again without it, or use the options below."];
  return ["The live demo couldn't start just now.", "This preview technology refuses a start from time to time. The recorded demo and the form below cover the same material."];
}

window.__nuanceStart = async function () {
  if (live || connecting) return;
  connecting = true;
  noteShown = false;
  fallbackNote.style.display = "none";
  startBtn.disabled = true;
  startBtn.textContent = "Connecting…";
  setStatus("Connecting…");
  try {
    await conversation.connect();
    live = true;
    connecting = false;
    startTimer();
    idleEl.style.display = "none";
    controlsEl.style.display = "flex";
    typedForm.style.display = "flex";
    startBtn.textContent = "Conversation in progress…";
  } catch (err) {
    connecting = false;
    const [title, msg] = describeStartError(err);
    showFallbackNote(title, msg);
    setStatus("Not started");
    startBtn.textContent = "Start the conversation";
    if (window.__nuanceGateRefresh) window.__nuanceGateRefresh();
  }
};

$("hangup-btn").addEventListener("click", () => { stopTimer(); void conversation.disconnect(); });

$("camera-btn").addEventListener("click", async (e) => {
  try {
    await conversation.user.enableVideo();
    e.target.textContent = "Camera on";
    e.target.disabled = true;
  } catch (err) {
    setStatus("Camera didn't open — the conversation continues without it.");
  }
});

typedForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = typedInput.value.trim();
  if (!text) return;
  if (!live) { gateMsg.textContent = "Start the conversation first — then you can type to Mira here."; return; }
  typedInput.value = "";
  captionLine("you", text);
  await conversation.sendInterfaceEvent({
    type: "response.item.create",
    item: { type: "message", role: "user", content: text },
  });
  await conversation.sendInterfaceEvent({ type: "response.create" });
});

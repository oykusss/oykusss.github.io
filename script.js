/* BETWEEN THE LINES — authored interaction model
   Each output is composed from three participant decisions:
   feeling × intention × expression. No personal data is stored or sent. */
const $ = id => document.getElementById(id);
const state = { feeling: null, purpose: null, voice: null };

const labels = {
  feeling: {longing:"Longing",regret:"Regret",hurt:"Hurt",gratitude:"Gratitude"},
  purpose: {understood:"Recognition",repair:"Repair",boundary:"Boundary",release:"Release"},
  voice: {direct:"Direct",guarded:"Guarded",silent:"Withheld"}
};

const feelingText = {
  longing: {
    subject:"the distance between us",
    direct:"I miss you. I am not asking you to make the distance disappear; I just wanted to stop pretending I do not feel it.",
    guarded:"I still notice the little things that remind me of you. I leave them where they are, without asking what they mean to you.",
    silent:"I keep the missing to myself. It does not become a message, but it changes the shape of an ordinary day."
  },
  regret: {
    subject:"what I would do differently",
    direct:"I am sorry for what I did. I can name the harm without asking you to reassure me or forgive me before you are ready.",
    guarded:"I have been thinking about that moment and the part I played in it. Some things are easier to approach than to say outright.",
    silent:"The apology stays here. I can acknowledge what happened, even if I am not ready—or entitled—to ask for another conversation."
  },
  hurt: {
    subject:"the boundary that was crossed",
    direct:"What happened hurt me. I am saying it clearly because my experience deserves to be acknowledged, not argued away.",
    guarded:"I have become more careful about what I share. Something changed, even if I have not explained every reason.",
    silent:"I do not offer an explanation today. Keeping this to myself is not proof that it did not matter."
  },
  gratitude: {
    subject:"the kindness that stayed",
    direct:"Thank you. What you did mattered more than you may know, and I want you to have the chance to hear that from me.",
    guarded:"I still use something you taught me. Your kindness appears in ordinary decisions, even when I do not mention its source.",
    silent:"I keep the thank-you here, then carry its meaning forward. Perhaps the best way to honour it is to pass the kindness on."
  }
};

const purposeText = {
  understood: {
    direct:"The message seeks recognition: it makes the feeling visible and gives the other person a clear chance to understand it.",
    guarded:"The message offers a clue rather than a full explanation. It invites recognition, but leaves room for misunderstanding.",
    silent:"The wish to be understood remains unmet by the other person. The work makes that gap visible instead of pretending silence communicates everything."
  },
  repair: {
    direct:"The message creates an opening for repair without demanding an immediate answer. It names what needs attention.",
    guarded:"The message approaches repair cautiously. It tests whether a conversation might be possible without stating the whole request.",
    silent:"Repair is desired but not initiated. The result distinguishes wanting things to change from taking the first communicative step."
  },
  boundary: {
    direct:"The message makes a limit explicit. Its purpose is clarity, not punishment or a guarantee that the other person will agree.",
    guarded:"The boundary appears through distance and reduced disclosure. It may protect the sender, but its meaning may not be obvious to the recipient.",
    silent:"The boundary is enacted privately through non-engagement. It protects space, while leaving the other person without an explanation."
  },
  release: {
    direct:"Putting the feeling into words becomes an act of release. The message does not depend on receiving a particular response.",
    guarded:"The feeling is loosened gradually. Indirect expression allows some distance, though it may leave the meaning unresolved.",
    silent:"Release happens without delivery. The participant chooses to let the feeling exist without turning it into a conversation."
  }
};

const titles = {
  direct: {longing:"I miss you, and I can say it.",regret:"I am sorry. I take responsibility.",hurt:"What happened hurt me.",gratitude:"You made a difference. Thank you."},
  guarded: {longing:"Some distances keep a familiar shape.",regret:"I have been thinking about that day.",hurt:"I have been quieter for a reason.",gratitude:"I still carry what you gave me."},
  silent: {longing:"Some feelings do not become messages.",regret:"The apology remains unwritten.",hurt:"Not every wound becomes a conversation.",gratitude:"A thank-you, carried quietly."}
};

function select(key, value) {
  state[key] = value;
  document.querySelectorAll(`[data-${key}]`).forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset[key] === value));
  });
  if (key === "feeling") unlock("step-purpose");
  if (key === "purpose") unlock("step-voice");
  updateProgress();
  if (state.feeling && state.purpose && state.voice) compose();
}
function unlock(id) {
  const section = $(id);
  section.classList.remove("locked");
  section.setAttribute("aria-disabled","false");
  section.scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"center"});
}
function reducedMotion() { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
function updateProgress() {
  const count = Object.values(state).filter(Boolean).length;
  $("progress-label").textContent = `${count} OF 3 DECISIONS`;
  $("status-text").textContent = count === 3 ? "MESSAGE COMPOSED" : "YOUR CHOICES SHAPE THE MESSAGE";
}
function compose() {
  const f = state.feeling, p = state.purpose, v = state.voice;
  $("empty-state").hidden = true;
  $("result").hidden = false;
  $("artifact-type").textContent = v === "direct" ? "THE OPEN MESSAGE" : v === "guarded" ? "THE DISTANT MESSAGE" : "THE UNDELIVERED MESSAGE";
  $("artifact-feeling").textContent = `${labels.feeling[f].toUpperCase()} / ${labels.purpose[p].toUpperCase()}`;
  $("artifact-title").textContent = titles[v][f];
  $("artifact-body").textContent = feelingText[f][v];
  $("artifact-signoff").textContent = v === "silent" ? "NOT SENT · HELD IN PRIVATE" : v === "guarded" ? "PARTLY REVEALED · OPEN TO INTERPRETATION" : "EXPRESSED · RESPONSE NOT GUARANTEED";
  $("interpretation").textContent = `${purposeText[p][v]} Your underlying feeling is ${labels.feeling[f].toLowerCase()}, focused on ${feelingText[f].subject}.`;
  $("anatomy-feeling").textContent = labels.feeling[f];
  $("anatomy-purpose").textContent = labels.purpose[p];
  $("anatomy-voice").textContent = labels.voice[v];
  const fi = Object.keys(labels.feeling).indexOf(f)+1;
  const pi = Object.keys(labels.purpose).indexOf(p)+1;
  const vi = Object.keys(labels.voice).indexOf(v)+1;
  $("result-code").textContent = `${String(fi).padStart(2,"0")} / ${String(pi).padStart(2,"0")} / ${String(vi).padStart(2,"0")}`;
  $("result").scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"start"});
  $("status-text").textContent = "MESSAGE COMPOSED";
}
function clearAll() {
  state.feeling = state.purpose = state.voice = null;
  document.querySelectorAll(".choice").forEach(b=>b.setAttribute("aria-pressed","false"));
  $("step-purpose").classList.add("locked"); $("step-purpose").setAttribute("aria-disabled","true");
  $("step-voice").classList.add("locked"); $("step-voice").setAttribute("aria-disabled","true");
  $("builder").hidden = true; $("empty-state").hidden = false; $("result").hidden = true;
  $("progress-label").textContent = "0 OF 3 DECISIONS"; $("status-text").textContent = "A MESSAGE IS WAITING";
  $("empty-state").scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"center"});
}
document.querySelectorAll("[data-feeling]").forEach(b=>b.addEventListener("click",()=>select("feeling",b.dataset.feeling)));
document.querySelectorAll("[data-purpose]").forEach(b=>b.addEventListener("click",()=>select("purpose",b.dataset.purpose)));
document.querySelectorAll("[data-voice]").forEach(b=>b.addEventListener("click",()=>select("voice",b.dataset.voice)));
$("begin").addEventListener("click",()=>{$("builder").hidden=false;$("step-feeling").scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"center"});});
$("again").addEventListener("click",()=>{
  state.purpose=null; state.voice=null;
  document.querySelectorAll("[data-purpose],[data-voice]").forEach(b=>b.setAttribute("aria-pressed","false"));
  $("step-purpose").classList.remove("locked"); $("step-purpose").setAttribute("aria-disabled","false");
  $("step-voice").classList.add("locked"); $("step-voice").setAttribute("aria-disabled","true");
  $("result").hidden=true; $("progress-label").textContent="1 OF 3 DECISIONS";
  $("step-purpose").scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"center"});
});
$("silence").addEventListener("click",clearAll);

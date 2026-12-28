/* BETWEEN THE LINES — transparent, local interaction model.
   4 feelings × 4 intentions × 3 expression strategies = 48 authored paths.
   No network requests, AI generation, accounts or personal-data storage. */
const copy = {
  feeling: {
    longing: {label:"LONGING", direct:"I miss you, and I want to acknowledge that feeling without asking you to fix it.", guarded:"A familiar song brought a familiar version of us back to mind.", withheld:"Some feelings can be recognised without being delivered."},
    regret: {label:"REGRET", direct:"I can see where I was wrong, and I want to take responsibility for it.", guarded:"I have been thinking about what I would do differently now.", withheld:"The apology is present, even if I have not found a way to say it."},
    hurt: {label:"HURT", direct:"What happened affected me, and I do not want to pretend that it did not.", guarded:"I have become more careful about what I share and where I place my trust.", withheld:"I can name what hurt me without turning it into another conversation."},
    gratitude: {label:"GRATITUDE", direct:"Your kindness mattered to me, and I want you to know that I remember it.", guarded:"I still notice traces of what you taught me in ordinary moments.", withheld:"I can carry this gratitude forward, even without sending a thank-you."}
  },
  intention: {
    recognition: {label:"BE UNDERSTOOD", direct:"I am not asking you to agree; I am asking you to hear what this meant to me.", guarded:"I hope you can read a little more in this than the words themselves say.", withheld:"For now, understanding begins with being honest with myself."},
    repair: {label:"REPAIR", direct:"If you are willing, I would like to make room for an honest conversation.", guarded:"I am leaving a small opening for a conversation, without assuming you are ready.", withheld:"I can wish for repair while accepting that I cannot make it happen alone."},
    boundary: {label:"SET A BOUNDARY", direct:"I need to be clear about what I can accept and what I need to change.", guarded:"I am stepping back from what no longer feels right for me.", withheld:"I do not owe every boundary an explanation to the person it concerns."},
    release: {label:"FIND RELEASE", direct:"I want to say this once, so I can stop carrying it in silence.", guarded:"I am beginning to let the thought loosen its hold on me.", withheld:"I can put the message down without sending it."}
  },
  expression: {
    direct: {label:"THE OPEN MESSAGE", foot:"DIRECT / EXPLICIT", note:"Direct expression makes the message legible. The participant chooses disclosure and gives the other person clearer information, without controlling their response."},
    guarded: {label:"THE DISTANT MESSAGE", foot:"GUARDED / IMPLIED", note:"Guarded expression communicates indirectly. Meaning is suggested rather than fully stated, so the recipient has more interpretive work and may not understand the intention."},
    withheld: {label:"THE UNDELIVERED MESSAGE", foot:"WITHHELD / PRIVATE", note:"Withholding keeps the message with its author. It is still a consequential choice in this experience, but private clarity does not guarantee that another person will understand."}
  }
};
const $ = id => document.getElementById(id);
const state = {feeling:null,intention:null,expression:null};
const labels = {
  feeling:{longing:"Longing",regret:"Regret",hurt:"Hurt",gratitude:"Gratitude"},
  intention:{recognition:"Be understood",repair:"Repair something",boundary:"Set a boundary",release:"Find release"},
  expression:{direct:"Say it plainly",guarded:"Leave it between the words",withheld:"Keep it to myself"}
};
const order = {feeling:["longing","regret","hurt","gratitude"],intention:["recognition","repair","boundary","release"],expression:["direct","guarded","withheld"]};
const startButton=$("start-button"), controls=$("controls");
function scrollToElement(el){el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"});}
function updateProgress(step){
  ["progress-1","progress-2","progress-3"].forEach((id,i)=>{$(id).classList.toggle("active",i+1===step);$(id).classList.toggle("done",i+1<step);});
  ["line-1","line-2"].forEach((id,i)=>$(id).style.background=i+1<step?"var(--accent)":"var(--line)");
  $("step-label").textContent=step===1?"01 / CHOOSE A FEELING":step===2?"02 / CHOOSE AN INTENTION":"03 / CHOOSE YOUR EXPRESSION";
  $("status-text").textContent=`STEP 0${step} OF 03`;
}
function press(group,value){
  document.querySelectorAll(`[data-${group}]`).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset[group]===value)));
}
function begin(){
  controls.hidden=false;$("feeling-step").hidden=false;$("intention-step").hidden=true;$("expression-step").hidden=true;$("result-step").hidden=true;
  updateProgress(1);scrollToElement($("feeling-step"));
}
startButton.addEventListener("click",begin);
document.querySelectorAll("[data-feeling]").forEach(button=>button.addEventListener("click",()=>{
  state.feeling=button.dataset.feeling;press("feeling",state.feeling);
  $("intention-step").hidden=false;$("expression-step").hidden=true;$("result-step").hidden=true;
  updateProgress(2);scrollToElement($("intention-step"));
}));
document.querySelectorAll("[data-intention]").forEach(button=>button.addEventListener("click",()=>{
  state.intention=button.dataset.intention;press("intention",state.intention);
  $("expression-step").hidden=false;$("result-step").hidden=true;
  updateProgress(3);scrollToElement($("expression-step"));
}));
function compose(){
  const f=copy.feeling[state.feeling],i=copy.intention[state.intention],e=copy.expression[state.expression];
  const titleByExpression={
    direct:`${f.label.toLowerCase()} — said out loud.`,
    guarded:`A trace of ${f.label.toLowerCase()}, left between the words.`,
    withheld:`The ${f.label.toLowerCase()} message that stays here.`
  };
  const bodyByExpression={
    direct:`${f.direct} ${i.direct}`,
    guarded:`${f.guarded} ${i.guarded}`,
    withheld:`${f.withheld} ${i.withheld}`
  };
  $("result-label").textContent=e.label;
  $("result-title").textContent=titleByExpression[state.expression];
  $("result-body").textContent=bodyByExpression[state.expression];
  $("result-foot").textContent=`${f.label} / ${i.label} / ${e.foot}`;
  $("meaning-note").textContent=`${e.note} Your feeling sets the emotional subject; your intention sets the communicative purpose. Together they shape the message above.`;
  $("trace-feeling").textContent=labels.feeling[state.feeling];
  $("trace-intention").textContent=labels.intention[state.intention];
  $("trace-expression").textContent=labels.expression[state.expression];
  const a=order.feeling.indexOf(state.feeling)+1,b=order.intention.indexOf(state.intention)+1,c=order.expression.indexOf(state.expression)+1;
  $("result-index").textContent=`${String(a).padStart(2,"0")} · ${String(b).padStart(2,"0")} · ${String(c).padStart(2,"0")}`;
  $("result-card").dataset.style=state.expression;
  $("result-step").hidden=false;$("status-text").textContent="MESSAGE COMPOSED";$("step-label").textContent="YOUR MESSAGE / 48 POSSIBLE PATHS";
  scrollToElement($("result-step"));
}
document.querySelectorAll("button[data-expression]").forEach(button=>button.addEventListener("click",()=>{
  state.expression=button.dataset.expression;press("expression",state.expression);compose();
}));
function clearState(){
  Object.keys(state).forEach(k=>state[k]=null);
  document.querySelectorAll(".choice").forEach(b=>b.setAttribute("aria-pressed","false"));
}
$("rewrite-button").addEventListener("click",()=>{
  state.intention=null;state.expression=null;
  document.querySelectorAll("[data-intention],[data-expression]").forEach(b=>b.setAttribute("aria-pressed","false"));
  $("intention-step").hidden=false;$("expression-step").hidden=true;$("result-step").hidden=true;
  updateProgress(2);scrollToElement($("intention-step"));
});
$("reset-button").addEventListener("click",()=>{
  clearState();controls.hidden=true;$("step-label").textContent="NOT YET WRITTEN";$("status-text").textContent="WAITING FOR YOU";
  scrollToElement($("canvas"));
});

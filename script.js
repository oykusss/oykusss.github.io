'use strict';
// Named values make the temporal behaviour easy to explain and change live.
const TIME_STAGE_TWO = 12000; // milliseconds until the second layer
const TIME_STAGE_THREE = 30000; // milliseconds until the final layer
const traits = {
  honesty:{number:'A NOTE ON ME / 01',title:'Say it clearly.',copy:'I’m a straightforward person. I’d rather be honest and clear than pretend to be someone I’m not.',foot:'A little less guessing, a little more real.'},
  energy:{number:'A NOTE ON ME / 02',title:'Bring the energy.',copy:'I’m talkative and energetic. I enjoy being around people, sharing ideas and bringing movement into a room.',foot:'Good energy makes room for good ideas.'},
  humour:{number:'A NOTE ON ME / 03',title:'Find the funny side.',copy:'I like making people laugh. Humour is one of the ways I connect with people and make everyday moments lighter.',foot:'A serious idea can still have a sense of humour.'},
  curiosity:{number:'A NOTE ON ME / 04',title:'Keep asking why.',copy:'I’m drawn to creative work because I like exploring how people see, use and respond to things. I learn by trying and refining.',foot:'Curiosity is part of the process.'}
};
const pathCopy={personality:'Direct, honest, and always curious. Start here if you want to meet the person behind the work.',process:'I like testing ideas, noticing what happens, and changing the rules when something does not feel right.',projects:'Choose a project and try it. My work is a collection of small experiments in interaction and visual storytelling.'};
const timedCopy={personality:['You chose to meet the person first. A little more context is appearing around that first impression.','The traits connect: honesty, energy, humour and curiosity shape how I work with people.'],process:['You chose the process. Ideas become clearer when they are tested, not just imagined.','The longer view matters: each iteration leaves a trace and changes the next decision.'],projects:['You chose the work. Each project is a different way to test an idea through interaction.','Look across the projects and a pattern appears: I like choices that visibly change what happens next.']};
let currentPath='personality';
const traitButtons=[...document.querySelectorAll('[data-trait]')];
const pathButtons=[...document.querySelectorAll('[data-path]')];
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function chooseTrait(key){const item=traits[key];if(!item)return;traitButtons.forEach(btn=>{const active=btn.dataset.trait===key;btn.classList.toggle('is-selected',active);btn.setAttribute('aria-pressed',String(active));});document.getElementById('trait-number').textContent=item.number;document.getElementById('trait-title').textContent=item.title;document.getElementById('trait-copy').textContent=item.copy;document.getElementById('trait-foot').textContent=item.foot;if(window.gsap&&!reduceMotion){gsap.fromTo('.trait-panel h3,.trait-panel p',{y:8,opacity:.4},{y:0,opacity:1,duration:.35,stagger:.06});}}
function choosePath(key){currentPath=key;pathButtons.forEach(btn=>{const active=btn.dataset.path===key;btn.classList.toggle('is-active',active);btn.setAttribute('aria-pressed',String(active));});document.getElementById('path-response').textContent=pathCopy[key];if(window.gsap&&!reduceMotion)gsap.fromTo('#path-response',{opacity:.25,y:5},{opacity:1,y:0,duration:.3});}
traitButtons.forEach(btn=>btn.addEventListener('click',()=>chooseTrait(btn.dataset.trait)));
pathButtons.forEach(btn=>btn.addEventListener('click',()=>choosePath(btn.dataset.path)));
const start=performance.now();
function tick(now){const elapsed=now-start;const progress=Math.min(100,elapsed/TIME_STAGE_THREE*100);document.getElementById('time-fill').style.width=progress+'%';let label='A first impression',reveal='Give it a moment. The page is still getting to know you.';if(elapsed>=TIME_STAGE_THREE){label='A fuller picture';reveal=timedCopy[currentPath][1];}else if(elapsed>=TIME_STAGE_TWO){label='A little more revealed';reveal=timedCopy[currentPath][0];}document.getElementById('time-state').textContent=label;document.getElementById('time-reveal').textContent=reveal;requestAnimationFrame(tick);}
requestAnimationFrame(tick);
if(window.gsap&&!reduceMotion){gsap.from('.eyebrow,h1,.hero-copy,.hero-interaction',{y:22,opacity:0,duration:.8,stagger:.12,ease:'power2.out'});}

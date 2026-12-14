/* Expand evidence beneath the existing framework, using its original hotspots. */
(() => {
  const root = document.getElementById('framework-evidence');
  const dir = 'public/images/framework-evidence/';
  let current = null;
  let evidencePlaying = false;
  const motionAllowed = () => !matchMedia('(prefers-reduced-motion: reduce)').matches && window.GEM_CONFIG.presentation?.animations !== false;
  const frames = [105,122,135,147,160,175,187,200];
  const focusScene = (file, alt) => `<div class="evidence-focus-scene">${image(file,alt)}<span class="evidence-focus-window" aria-hidden="true"></span></div>`;
  function showCase(n) {
    root.querySelectorAll('#evidence-failure img').forEach(el => el.classList.toggle('is-shown', +el.dataset.caseImage===+n));
    document.getElementById('evidence-case-caption').textContent = {3:'C3: the side is folded inward; the sleeve and complete hem remain difficult to distinguish.',4:'C4: a diagonal overlap covers the lower layer and part of the garment print.',5:'C5: the body forms a narrow strip instead of an open, wide hem.'}[n];
    root.querySelectorAll('[data-case]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.case===+n)));
  }
  function focusRegion(rect) {
    const box=root.querySelector('.evidence-focus-window'); if(!box)return;
    ['left','top','width','height'].forEach((key,i)=>box.style[key]=rect[i]+'%');
  }
  const image = (file, alt) => `<img src="${dir + file}" alt="${alt}">`;
  const note = (label, text) => `<div class="evidence-note"><h4>${label}</h4><p>${text}</p></div>`;
  const sources = {};
  const contents = {
    explore: () => `<div>${focusScene('exploration.png','Exploration: propose actions, sample a rank, execute and record the outcome')}<p class="evidence-caption">Method illustration · follow proposal, sampling, execution, and recording.</p></div><div class="evidence-explanation">${note('Propose and sample','The agent ranks candidate actions. Higher-ranked actions remain more likely, while lower-ranked alternatives can still be selected.')}${note('Record before execution','Preserve the original observation, anticipated physical effect, and chosen action.')}${note('Observe what happened','Store the resulting observation alongside the original intention. Both successful and unsuccessful interactions can contain useful effects.')}</div>`,
    failures: () => `<div><div class="evidence-stack" id="evidence-failure">${[3,4,5].map((n,i)=>`<img data-case-image="${n}" class="${i===0?'is-shown':''}" src="${dir}failure${n}.jpg" alt="Difficult garment state C${n}">`).join('')}</div><div class="evidence-options" aria-label="Difficult-state examples">${[3,4,5].map((n,i)=>`<button type="button" data-case="${n}" aria-pressed="${i===0}">C${n} · ${['Side fold','Overlap','Narrow body'][i]}</button>`).join('')}</div></div><div class="evidence-explanation">${note('What is difficult?','Folded edges and overlapping layers hide the garment structure needed for unfolding.')}<div class="evidence-note"><h4>Visible evidence</h4><p id="evidence-case-caption">C3: the side is folded inward; the sleeve and complete hem remain difficult to distinguish.</p></div>${note('How the library is used','Recurring difficult configurations guide retrieval and selection: could an observed action effect help resolve this kind of state?')}</div>`,
    surprises: () => `<div><div id="evidence-observation"></div><div class="evidence-options" aria-label="E353 evidence views"><button type="button" data-view="compare" aria-pressed="true">Before / after</button><button type="button" data-view="action" aria-pressed="false">Recorded action</button><button type="button" data-view="process" aria-pressed="false">Execution frame</button></div><p class="evidence-caption" id="evidence-view-caption"></p></div><div class="evidence-explanation">${note('Original intention · paraphrased','Pull the candidate right-side sleeve cuff down and to the right to release the folded sleeve.')}${note('Actual execution','The sampled wrist-camera frames show cloth being carried by the gripper. Watch the grasp, lift, and transfer in recorded order.')}${note('Unexpected outcome','In the fixed after-view, a sleeve-like region on the image-left is exposed. This change was absent from the intention; the intended right-side release remains unverified.')}</div>`,
    verify: () => `<div>${focusScene('filter.png','Useful body unfolding retained; irrelevant garment rotation discarded')}<p class="evidence-caption">Paper examples · follow the action, observed change, and relevance decision.</p></div><div class="evidence-explanation">${note('Retain: relevant physical effect','Pulling one sleeve outward also opens the collapsed body, addressing a challenging configuration.')}${note('Discard: no relevant benefit','Pulling the hem rotates the garment without resolving the relevant difficulty.')}${note('Keep the supporting evidence','Promising effects remain linked to executed actions and historical observations. Surprise alone is not the selection criterion.')}</div>`,
    skills: () => `<div><video controls playsinline preload="metadata" poster="public/images/revised-skills/slide_top_layer_off_fold.jpg" aria-label="Opposite-side unfolding demonstration"><source src="public/videos/revised-skills/slide_top_layer_off_fold.mp4" type="video/mp4"></video><p class="evidence-caption">Opposite-side unfolding · real-robot demonstration on G2.</p></div><div class="evidence-explanation">${note('When to use','A fold edge is visible, but the folded cloth is trapped underneath and has no graspable free flap.')}${note('How to act','Grasp the opposite-side layer and pull away along the fold normal to expose the hidden region.')}${note('What transfers','Use visible fold geometry to determine the action on a new garment, rather than copying old coordinates. The skill library stays frozen during deployment.')}<a href="${dir}SKILL.md" download>Read the complete skill file</a></div>`
  };
  function comparison() {
    document.getElementById('evidence-observation').innerHTML = `<div class="evidence-compare"><img src="${dir}after.jpg" alt="After: image-left sleeve-like region exposed"><img class="evidence-before" src="${dir}before.jpg" alt="Before: image-left region obscured"><div class="evidence-replay"><div class="evidence-stack"><img src="${dir}action.jpg" alt="Recorded action overlay">${frames.map(n=>`<img src="${dir}sequence-${n}.jpg" alt="Sampled execution frame ${n}">`).join('')}</div><span class="evidence-replay-label"></span></div><span class="evidence-divider"></span><span class="evidence-image-label">Before</span><span class="evidence-image-label right">After</span></div><input class="evidence-range" type="range" min="0" max="100" value="50" aria-label="Before and after comparison position">`;
    document.getElementById('evidence-view-caption').textContent = 'E353 · Drag the divider to compare the observations. Look at the image-left outline.';
  }
  function slide(value) {
    if (!evidencePlaying) root.querySelector('.evidence-replay')?.classList.remove('is-shown');
    root.querySelector('.evidence-before').style.clipPath = `inset(0 ${100-value}% 0 0)`;
    root.querySelector('.evidence-divider').style.left = `${value}%`;
    root.querySelector('.evidence-range').value = value;
  }
  window.renderFrameworkEvidence = id => {
    if (id === current) return;
    root.querySelector('video')?.pause();
    root.querySelectorAll('.evidence-ghost').forEach(el=>el.remove());
    const old = id && !root.hidden && motionAllowed() ? root.querySelector('.evidence-grid')?.cloneNode(true) : null;
    current = id;
    root.hidden = !id;
    if (!id) { root.replaceChildren(); return; }
    root.innerHTML = `<div class="evidence-heading"><span>Inside this part of the framework</span><button type="button" data-close>Collapse details</button></div><div class="evidence-grid">${contents[id]()}</div>`;
    if (id === 'surprises') comparison();
    if (old) {
      old.classList.add('evidence-ghost'); old.setAttribute('aria-hidden','true'); old.inert=true;
      old.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
      root.append(old);
      const fade = old.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-8px)'}],{duration:550,easing:'ease-in-out',fill:'forwards'});
      fade.finished.then(()=>old.remove(),()=>old.remove());
      root.querySelector('.evidence-grid').animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,easing:'cubic-bezier(.22,.75,.25,1)'});
    }
  };
  window.setFrameworkEvidencePlaying = playing => {
    const changed = playing !== evidencePlaying;
    evidencePlaying = playing;
    root.classList.toggle('is-guided', playing);
    const video = root.querySelector('video');
    if (!video) return;
    if (playing && (changed || video.paused)) { video.muted = true; video.play().catch(() => {}); }
    else if (!playing && changed) video.pause();
  };
  window.advanceFrameworkEvidence = (id, progress, newCue) => {
    const cue = Math.min(2, Math.floor(progress * 3));
    root.querySelectorAll('.evidence-note').forEach((el, i) => el.classList.toggle('is-current', i === cue));
    if (id === 'explore') {
      const index=Math.min(3,Math.floor(progress*4));
      focusRegion([[1,1,42,55],[47,1,52,55],[47,61,52,38],[1,61,42,38]][index]);
    }
    if (id === 'verify') {
      const index=Math.min(5,Math.floor(progress*6));
      focusRegion([[1,10,33,37],[34,10,30,37],[65,10,34,37],[1,60,33,38],[34,60,30,38],[65,60,34,38]][index]);
    }
    if (id === 'surprises' && root.querySelector('.evidence-range')) {
      const replay = root.querySelector('.evidence-replay');
      const showing = progress >= .12 && progress < .65;
      replay.classList.toggle('is-shown',showing);
      const index=progress<.25 ? 0 : Math.min(frames.length,1+Math.floor((progress-.25)/.4*frames.length));
      replay.querySelectorAll('img').forEach((im,i)=>im.classList.toggle('is-shown',i===index));
      replay.querySelector('.evidence-replay-label').textContent=index===0?'Recorded action · fixed-view overlay':'Execution · sampled wrist-camera frames';
      const t=Math.max(0,Math.min(1,(progress-.66)/.24));
      const eased=t*t*(3-2*t);
      slide(100*(1-eased));
      document.getElementById('evidence-view-caption').textContent=progress<.25?'E353 · Original observation and recorded pull.':progress<.65?'E353 · Sampled execution frames, in recorded order; wrist-camera motion is not cloth motion.':'E353 · Back to the fixed view: compare the image-left outline before and after.';
    }
    if (id === 'failures' && newCue) showCase(cue+3);
  };
  root.addEventListener('click', event => {
    const b = event.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-close')) { document.getElementById('framework-overview').click(); document.querySelector('#framework-hotspots button')?.focus({preventScroll:true}); return; }
    if (b.dataset.case) {
      showCase(b.dataset.case);
    }
    if (b.dataset.view) {
      if (b.dataset.view === 'compare') comparison();
      else {
        document.getElementById('evidence-observation').innerHTML = `<div class="evidence-media">${image(b.dataset.view+'.jpg',b.dataset.view==='action'?'Recorded manipulation overlay':'Robot carrying cloth during execution')}</div>`;
        document.getElementById('evidence-view-caption').textContent = b.dataset.view==='action'?'Recorded action overlay: the planned pull targets the image-right region.':'Execution frame: cloth is carried by the gripper; exact contact layers remain uncertain.';
      }
    }
    if (b.dataset.case || b.dataset.view) b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  });
  root.addEventListener('input',e=>{if(e.target.matches('.evidence-range')){root.querySelector('.evidence-replay')?.classList.remove('is-shown');slide(+e.target.value)}});
  root.addEventListener('pointerdown',e=>{
    const box=e.target.closest('.evidence-compare');if(!box)return;root.querySelector('.evidence-replay')?.classList.remove('is-shown');
    box.setPointerCapture(e.pointerId);
    const move=ev=>{const r=box.getBoundingClientRect();slide(Math.max(0,Math.min(100,(ev.clientX-r.left)/r.width*100)))};
    move(e);box.onpointermove=move;box.onpointerup=box.onpointercancel=()=>{box.onpointermove=null};
  });
})();

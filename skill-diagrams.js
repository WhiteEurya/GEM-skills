/* Explanatory constructions from the released SKILL.md files; not a cloth simulator. */
window.GEMSkillDiagram = (kind, progress=0) => {
  const clamp=x=>Math.max(0,Math.min(1,x)),u=clamp((progress-.18)/.64),t=u*u*(3-2*u);
  const phase=progress<.18?0:progress<.82?1:2;
  const text=(x,y,s,cls='sd-label')=>`<text x="${x}" y="${y}" class="${cls}">${s}</text>`;
  const path=(d,cls='sd-cloth',extra='')=>`<path class="${cls}" d="${d}" ${extra}/>`;
  const line=(x,y,a,b,cls='sd-guide')=>path(`M${x} ${y}L${a} ${b}`,cls);
  const dot=(x,y)=>`<circle class="sd-grasp-halo" cx="${x}" cy="${y}" r="10"/><circle class="sd-grasp" cx="${x}" cy="${y}" r="4"/>`;
  const shirt='M-55 -70L-27 -83Q0 -60 27 -83L55 -70L100 -35L78 2L55 -10L55 95Q0 101 -55 95L-55 -10L-78 2L-100 -35Z';
  const garment=(x,y,cls='sd-cloth')=>`<g transform="translate(${x} ${y})">${path(shirt,cls)}${path('M-27 -83Q0 -49 27 -83','sd-seam')}${path('M-48 86Q0 92 48 86','sd-seam')}</g>`;
  let body='',captions=[],alt='';
  if(kind==='opposite-side'){
    // Same 110px body / 200px sleeve span as the make-space garment.
    // Translate the upper body rigidly; never stretch its width during the pull.
    const fold=245+55*t,end=fold+110,center=fold+55;
    const sleeve=`M${fold} 115L${290-35*t} 150L${268+9*t} 187L${fold} 175Z`;
    body=path(sleeve,'sd-under')+
      path(`M${fold} 115L${center-27} 102Q${center} 125 ${center+27} 102L${end} 115L${end+45} 150L${end+23} 187L${end} 175V280Q${center} 286 ${fold} 280Z`)+
      `<defs><clipPath id="sd-covered-sleeve"><rect x="${fold+1}" y="112" width="109" height="170"/></clipPath></defs><g clip-path="url(#sd-covered-sleeve)">${path(sleeve,'sd-hidden')}</g>`+
      line(fold,115,fold,280,'sd-fold')+line(335,207,390,207,'sd-arrow')+dot(335+55*t,207)+
      text(37,117,t>.8?'Sleeve emerges':'Sleeve under body')+
      text(37,136,t>.8?'Cuff is now exposed':'Dashed = hidden outline','sd-small')+
      line(173,145,269,159)+text(335,246,'Grasp the body')+
      text(40,304,'SIDE VIEW','sd-small')+line(220,350,482,350,'sd-table')+
      path(`M${fold+12} 337Q${fold-2} 337 ${fold-2} 330Q${fold-2} 322 ${fold+12} 322H${end+22}`,'sd-section')+
      line(255,341,330,341,'sd-lower')+dot(end+12,322)+
      text(355,301,'Body above','sd-small')+line(390,306,390,320)+
      text(45,343,'Sleeve below','sd-small')+line(137,339,269,341)+
      text(190,377,'Slide the body off the trapped sleeve.','sd-small');
    captions=['The sleeve is tucked under the body; no cuff is exposed.','Pull the opposite body layer away from the hidden sleeve.','Stop when the sleeve emerges from beneath the body.'];
    alt='A sleeve is fully covered by the shirt body. Its dashed outline is a cutaway guide, not a visible graspable edge. Grasp the opposite top body layer and pull it away; the lower sleeve remains against the table and its cuff emerges. The side view distinguishes the body above from the trapped sleeve below.';
  }else if(kind==='reflection'){
    body=path('M266 126L293 112Q319 135 345 112L372 126L416 158L397 191L372 178V290Q319 297 266 290Z')+
      path('M266 126L222 158L241 191L266 178Z','sd-ghost')+
      `<g transform="translate(266 0) scale(${1-2*t} 1) translate(-266 0)">${path('M266 126L310 158L291 191L266 178Z','sd-active')}${line(310,158,291,191,'sd-free')}</g>`+
      line(266,103,266,312,'sd-fold')+line(303,169,229,169,'sd-arrow')+dot(303-74*t,169)+
      text(57,111,'Open side')+text(320,93,'Visible free edge')+line(364,100,303-74*t,169)+text(234,335,'Fold line L')+
      line(229,346,303,346)+line(229,341,229,351)+line(303,341,303,351)+text(228,369,'Drag ≈ 2d');
    captions=['A visible flap lies on top of the body.','Grasp its free edge; pull across the fold.','Stop when the flap has opened past the fold.'];
    alt='A sleeve flap on top of the body is grasped at its free edge and reflected across the fold line, along the perpendicular, by approximately twice its distance to the fold.';
  }else if(kind==='recenter'){
    body=`<rect x="64" y="88" width="410" height="272" rx="14" class="sd-workspace"/><path d="M474 88V360" class="sd-boundary"/>`+
      garment(403,217,'sd-ghost')+garment(403-133*t,217)+line(348,147,215,147,'sd-arrow')+dot(348-133*t,147)+
      text(381,69,'Table edge')+text(80,108,'TABLE','sd-small')+
      `<g opacity="${t}">${line(376,249,464,249,'sd-space')}${line(376,243,376,255,'sd-space')}${line(464,243,464,255,'sd-space')}${text(377,274,'Clearance','sd-small')}</g>`+
      text(114,376,'Move the whole garment; preserve its shape.','sd-small');
    captions=['An unfinished region is too close to the edge.','Grasp the far shoulder; drag toward the centre.','Leave room on every side, then resume unfolding.'];
    alt='A garment close to the table edge is translated toward the centre using a shoulder grasp on the side away from the boundary; its shape remains unchanged and clearance appears.';
  }else if(kind==='sleeve'){
    const cuffX=350+30*t,cuffY=176.5+11*t;
    body=path('M220 143L251.5 126Q277.5 150 303.5 126L335 143V294Q277.5 301 220 294V188L185 204L165 171Z')+
      path('M335 143L390 171L370 204L335 188Z','sd-ghost')+
      path(`M335 143Q${345+17.5*t} ${129+28*t} ${cuffX+10} ${cuffY-16.5}L${cuffX-10} ${cuffY+16.5}Q${345+7.5*t} ${219-23*t} 335 188Z`,'sd-active')+
      path('M345 151L359 169L344 184M352 191L363 202','sd-wrinkle',`opacity="${1-t}"`)+
      line(303.5,126,415,166,'sd-axis')+line(350,176.5,380,187.5,'sd-arrow')+dot(cuffX,cuffY)+
      line(335,224,335,315,'sd-axis')+text(345,337,'Body outline','sd-small')+
      text(351,100,'Along the shoulder')+text(72,250,'Body stays spread','sd-small')+text(370,249,'Visible cuff')+line(405,237,cuffX,cuffY+15);
    captions=['The body is spread; one visible cuff is gathered.','Pull the cuff outward, away from the chest.','Stop once the cuff lies outside the body outline.'];
    alt='The visible cuff of a gathered sleeve moves outward along the shoulder-line continuation by at most one sleeve length. The body stays spread; the cuff ends outside its outline.';
  }else throw new Error('Unknown skill construction: '+kind);
  return `<svg class="skill-construction" viewBox="0 0 560 448" role="img" aria-labelledby="atlas-diagram-title"><title id="atlas-diagram-title">${alt}</title><defs><marker id="sd-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="#007e87" stroke-width="1.7"/></marker></defs><rect x="1" y="1" width="558" height="446" rx="16" fill="#fcfcfa"/>${['Identify','Act','Stop'].map((s,i)=>`<g class="${i===phase?'sd-phase active':'sd-phase'}"><rect x="${20+i*176}" y="18" width="168" height="32" rx="8"/>${text(34+i*176,39,`0${i+1}  ${s}`)}</g>`).join('')}${body}<line x1="22" y1="395" x2="538" y2="395" stroke="#dde5e2"/>${text(24,422,captions[phase],'sd-caption')}</svg>`;
};

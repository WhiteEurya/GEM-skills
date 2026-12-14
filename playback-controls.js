/* Shared, labelled icon controls. Native video players keep browser controls. */
window.GEMControls = {
  set(button, kind, label) {
    if (!button) return;
    const paths={play:'M8 5v14l11-7Z',pause:'M8 5v14M16 5v14',replay:'M4 10a8 8 0 1 1 1 8M4 4v6h6',skip:'M5 5v14l10-7ZM19 5v14',previous:'m14 5-7 7 7 7',next:'m10 5 7 7-7 7'};
    button.classList.add('playback-icon');
    button.dataset.playbackIcon=kind;
    button.setAttribute('aria-label',label);
    button.title=label;
    button.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${paths[kind]||paths.play}"/></svg><span class="playback-label">${label}</span>`;
  },
  init(){
    [['intro-replay','replay','Replay intro'],['opening-skip','skip','Skip intro'],['framework-restart','replay','Restart tour'],['framework-prev','previous','Previous framework step'],['framework-next','next','Next framework step'],['theater-reading-resume','play','Continue tour']].forEach(([id,kind,label])=>this.set(document.getElementById(id),kind,label));
  }
};

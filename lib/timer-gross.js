/* Timer-Großansicht: Klick auf den kleinen Timer (#hTimer) zeigt ihn bildschirmfüllend.
   In der Großansicht öffnet ein Klick auf die Zeit das Einstellen, ✕ oder Esc macht ihn wieder klein. */
(function(){
  const box=document.getElementById("hTimer");
  if(!box)return;
  const css=`
.timer:not(.big){cursor:zoom-in}
.timer:not(.big):hover{border-color:var(--orange-dk)}
.timer .timer-close{display:none}
.timer.big{position:fixed;inset:0;z-index:45;max-width:none;min-width:0;width:auto;margin:0;border:0;border-radius:0;box-shadow:none;background:var(--creme);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.5vh;padding:6vh 6vw}
.timer.big .timer-head{gap:18px;justify-content:center}
.timer.big .timer-head .label{font-size:clamp(1rem,1.6vw,1.5rem)}
.timer.big .timer-head .muted{font-size:clamp(1rem,1.6vw,1.5rem)!important}
.timer.big .timer-clock{font-size:min(26vw,46vh);line-height:1;padding:0}
.timer.big .timer-track{width:min(1000px,80vw);height:14px;margin-top:0}
.timer.big .timer-controls.mp3{margin-top:2vh;padding:10px 12px;gap:16px;background:var(--white)}
.timer.big .mp3 .timer-btn{width:68px;height:68px;background:var(--creme)}
.timer.big .mp3 .timer-btn svg{width:26px;height:26px}
.timer.big .mp3 .timer-btn.plus{font-size:1.2rem}
.timer.big .mp3 .timer-btn.play{width:88px;height:88px;background:var(--orange-dk)}
.timer.big .mp3 .timer-btn.play svg{width:34px;height:34px}
.timer.big .timer-close{display:grid;place-items:center;position:absolute;top:24px;right:24px;width:56px;height:56px;border:0;border-radius:50%;background:var(--orange);color:#fff;font-size:1.6rem;font-weight:700;cursor:pointer}
.timer.big .timer-close:hover{background:var(--orange-dk)}
`;
  const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  const close=document.createElement("button");
  close.type="button";close.className="timer-close";close.textContent="✕";close.title="Timer verkleinern";close.setAttribute("aria-label","Timer verkleinern");
  box.appendChild(close);
  const clock=document.getElementById("timerEdit");
  let ph=null;
  function grow(){
    if(box.classList.contains("big"))return;
    ph=document.createElement("div");ph.style.width=box.offsetWidth+"px";ph.style.height=box.offsetHeight+"px";ph.style.flex="0 0 auto";
    box.parentNode.insertBefore(ph,box);
    box.classList.add("big");box.title="";
    if(clock)clock.title="Timerdauer einstellen";
  }
  function shrink(){
    if(!box.classList.contains("big"))return;
    box.classList.remove("big");box.title="Timer groß anzeigen";
    if(ph){ph.remove();ph=null;}
    if(clock)clock.title="Timer groß anzeigen";
  }
  if(clock)clock.title="Timer groß anzeigen";
  box.title="Timer groß anzeigen";
  // Capture: im kleinen Zustand öffnet der Klick auf die Zeit die Großansicht statt des Einstellens
  box.addEventListener("click",e=>{
    if(e.target.closest(".timer-close")){e.stopPropagation();shrink();return;}
    if(box.classList.contains("big"))return;
    if(e.target.closest(".timer-controls"))return;
    e.stopPropagation();e.preventDefault();grow();
  },true);
  document.addEventListener("keydown",e=>{
    if(e.key!=="Escape"||!box.classList.contains("big"))return;
    const dlg=document.getElementById("dlgTimer");
    if(dlg&&!dlg.hidden)return;
    shrink();
  });
})();

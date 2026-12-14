/* Kleiner Timer (#hTimer): Klick auf die Zeit = Minuten eintippen (Enter übernimmt, Esc bricht ab).
   ⤢ oder Klick auf die Karte zeigt ihn bildschirmfüllend, ✕ oder Esc macht ihn wieder klein. */
(function(){
  const box=document.getElementById("hTimer");
  if(!box)return;
  const css=`
.timer:not(.big){cursor:zoom-in}
.timer:not(.big):hover{border-color:var(--orange-dk)}
.timer .timer-close{display:none}
.timer-head .muted{margin-left:auto}
.timer-grow{border:0;background:none;padding:0 2px;margin-left:6px;font-size:1rem;line-height:1;color:var(--ink-2);cursor:pointer}
.timer-grow:hover{color:var(--orange-dk)}
.timer.big .timer-grow{display:none}
.timer-clock{cursor:text}
.timer-min{display:flex;align-items:baseline;gap:.3em;padding:4px 0}
.timer-min input{font:inherit;font-family:var(--head);font-weight:900;font-size:2.1rem;line-height:1.1;width:2.6em;padding:0 .15em;border:2px solid var(--orange-dk);border-radius:4px;background:#fff;color:var(--ink);text-align:right;-moz-appearance:textfield;appearance:textfield}
.timer-min input::-webkit-inner-spin-button,.timer-min input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
.timer-min span{font-weight:700;color:var(--ink-2)}
.timer.big .timer-min input{font-size:min(20vw,36vh);width:2.4em;line-height:1}
.timer.big .timer-min span{font-size:clamp(1.5rem,4vw,3rem)}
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
  const clock=document.getElementById("timerEdit")||document.getElementById("clock");
  const head=box.querySelector(".timer-head");
  if(head){const g=document.createElement("button");g.type="button";g.className="timer-grow";g.textContent="⤢";g.title="Timer groß anzeigen";g.setAttribute("aria-label","Timer groß anzeigen");head.appendChild(g);}
  // Minuten direkt eintippen: Klick auf die Zeit macht daraus ein Eingabefeld
  function applyMinutes(min){
    const tf=document.getElementById("timerForm"),cf=document.getElementById("customForm");
    if(tf&&document.getElementById("timerMinutes")){document.getElementById("timerMinutes").value=min;document.getElementById("timerSeconds").value=0;tf.requestSubmit();}
    else if(cf&&document.getElementById("cMin")){document.getElementById("cMin").value=min;document.getElementById("cSec").value=0;cf.requestSubmit();}
  }
  function edit(){
    if(!clock||box.querySelector(".timer-min"))return;
    const cur=(clock.textContent||"").split(":"),wrap=document.createElement("label"),inp=document.createElement("input"),unit=document.createElement("span");
    wrap.className="timer-min";inp.type="number";inp.min="1";inp.max="99";inp.inputMode="numeric";inp.value=Math.max(1,parseInt(cur[0],10)||5);
    inp.setAttribute("aria-label","Minuten");unit.textContent="min";wrap.append(inp,unit);
    clock.hidden=true;clock.after(wrap);inp.focus();inp.select();
    let done=false;
    const finish=ok=>{if(done)return;done=true;const v=parseInt(inp.value,10);wrap.remove();clock.hidden=false;if(ok&&v>=1&&v<=99)applyMinutes(v);};
    inp.addEventListener("keydown",e=>{e.stopPropagation();if(e.key==="Enter"){e.preventDefault();finish(true);}else if(e.key==="Escape"){e.preventDefault();finish(false);}});
    inp.addEventListener("blur",()=>finish(true));
  }
  let ph=null;
  function grow(){
    if(box.classList.contains("big"))return;
    ph=document.createElement("div");ph.style.width=box.offsetWidth+"px";ph.style.height=box.offsetHeight+"px";ph.style.flex="0 0 auto";
    box.parentNode.insertBefore(ph,box);
    box.classList.add("big");box.title="";
    
  }
  function shrink(){
    if(!box.classList.contains("big"))return;
    box.classList.remove("big");box.title="Timer groß anzeigen";
    if(ph){ph.remove();ph=null;}
    
  }
  
  box.title="Timer groß anzeigen";
  if(clock)clock.title="Klicken und Minuten eintippen";
  // Capture: im kleinen Zustand öffnet der Klick auf die Zeit die Großansicht statt des Einstellens
  box.addEventListener("click",e=>{
    if(e.target.closest(".timer-close")){e.stopPropagation();shrink();return;}
    if(e.target.closest(".timer-grow")){e.stopPropagation();grow();return;}
    if(e.target.closest(".timer-min"))return;
    if(clock&&e.target.closest("#"+clock.id)){e.stopPropagation();e.preventDefault();edit();return;}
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

/* Phone Coach — shared on-screen keyboard.
   Pops up when a text box inside the phone screen gets focus, types into it,
   and fires the same 'input' / Enter 'keydown' events a real keyboard would.
   Themes: 'ios', 'samsung', 'gboard'. Your real keyboard keeps working too. */
(function(){
  const CSS=`
  .kb{position:absolute;left:0;right:0;bottom:0;z-index:50;transform:translateY(105%);visibility:hidden;transition:transform .28s cubic-bezier(.2,.8,.2,1),visibility 0s .28s;
      user-select:none;-webkit-user-select:none;touch-action:none;font-family:inherit}
  .kb.show{transform:none;visibility:visible;transition:transform .28s cubic-bezier(.2,.8,.2,1),visibility 0s}
  .screen.off .kb{display:none}
  .kb .bar{display:flex;align-items:center;justify-content:space-around;height:40px;color:#5f6368;font-size:15px}
  .kb .rows{display:flex;flex-direction:column}
  .kb .row{display:flex;justify-content:center}
  .kb .kk{flex:1 1 0;display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;color:#111}
  .kb .kk.w13{flex-grow:1.35}.kb .kk.w15{flex-grow:1.5}.kb .kk.w2{flex-grow:2.2}.kb .kk.w5{flex-grow:5}
  .kb .kk.sp{visibility:hidden;flex-grow:.5}
  .kb .kk svg{display:block}
  /* iOS */
  .kb.ios{background:rgba(209,212,219,.97);backdrop-filter:blur(20px);padding:8px 3px 0}
  .kb.ios .row{gap:6px;margin-bottom:11px;padding:0 0}
  .kb.ios .kk{height:43px;border-radius:5px;background:#fff;box-shadow:0 1px 0 #898a8d;font-size:23px;font-weight:400}
  .kb.ios .kk.fn{background:#abb0bc;font-size:16px}
  .kb.ios .kk.go{background:#007aff;color:#fff;font-size:16px}
  .kb.ios .kk.down{background:#abb0bc}
  .kb.ios .kk.fn.down{background:#fff}
  .kb.ios .foot{height:44px;display:flex;justify-content:space-between;align-items:flex-start;padding:4px 22px 0;color:#50555c}
  .device[data-ios="26"] .kb.ios{background:rgba(225,227,233,.85);border-radius:28px 28px 0 0}
  .device[data-ios="26"] .kb.ios .kk{border-radius:10px;box-shadow:none}
  /* Samsung keyboard */
  .kb.samsung{background:#f2f3f5;padding:0 4px 6px}
  .kb.samsung .row{gap:5px;margin-bottom:7px}
  .kb.samsung .kk{height:46px;border-radius:10px;background:#fff;font-size:21px}
  .kb.samsung .kk.fn{background:#dfe1e6;font-size:15px}
  .kb.samsung .kk.go{background:#3e7cf0;color:#fff;font-size:15px}
  .kb.samsung .kk.down{background:#c9ccd3}
  /* Gboard */
  .kb.gboard{background:#eef0f9;padding:0 4px 26px}
  .kb.gboard .row{gap:5px;margin-bottom:8px}
  .kb.gboard .kk{height:46px;border-radius:8px;background:#fff;font-size:21px}
  .kb.gboard .kk.fn{background:#d5daf0;font-size:15px}
  .kb.gboard .kk.go{background:#4f5b92;color:#fff;border-radius:23px}
  .kb.gboard .kk.down{background:#c5cbe6}
  .screen.navb .kb.gboard{padding-bottom:6px}
  /* dark mode (phone pages put class "dark" on the screen) */
  .screen.dark .kb .kk{color:#f2f2f2}
  .screen.dark .kb .bar,.screen.dark .kb.ios .foot{color:#b5b8bf}
  .screen.dark .kb.ios{background:rgba(43,43,45,.97)}
  .screen.dark .kb.ios .kk{background:#6b6b6e;box-shadow:0 1px 0 #1c1c1e}
  .screen.dark .kb.ios .kk.fn{background:#47474a}
  .screen.dark .kb.ios .kk.go{background:#0a84ff}
  .screen.dark .kb.ios .kk.down{background:#47474a}
  .screen.dark .kb.ios .kk.fn.down{background:#6b6b6e}
  .screen.dark .kb.samsung{background:#1d1d1f}
  .screen.dark .kb.samsung .kk{background:#3a3a3c}
  .screen.dark .kb.samsung .kk.fn{background:#2a2a2d}
  .screen.dark .kb.samsung .kk.down{background:#555}
  .screen.dark .kb.gboard{background:#1f1f25}
  .screen.dark .kb.gboard .kk{background:#3a3b44}
  .screen.dark .kb.gboard .kk.fn{background:#2c2d36}
  .screen.dark .kb.gboard .kk.go{background:#b8c4ff;color:#1b2559}
  .screen.dark .kb.gboard .kk.down{background:#555766}
  `;
  const BKSP='<svg width="26" height="20" viewBox="0 0 26 20"><path d="M8 2h15a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8l-7-8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 6l8 8M20 6l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  const SHIFT=on=>`<svg width="22" height="20" viewBox="0 0 22 20"><path d="M11 2L2 11h5v7h8v-7h5z" fill="${on?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  const ENTER='<svg width="22" height="18" viewBox="0 0 22 18"><path d="M19 2v8H4M9 5l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const LETTERS=['qwertyuiop','asdfghjkl','zxcvbnm'];
  const NUMS=['1234567890','-/:;()$&@"','.,?!\''];

  window.PhoneKeyboard={init(o){
    const screen=o.screen,theme=o.theme;
    if(!document.getElementById('kbcss')){const st=document.createElement('style');st.id='kbcss';st.textContent=CSS;document.head.appendChild(st);}
    const kb=document.createElement('div');kb.className='kb '+theme;screen.appendChild(kb);
    let target=null,shift=false,nums=false;
    const isText=el=>el&&el.tagName==='INPUT'&&el.type!=='range'&&el.type!=='checkbox'&&screen.contains(el);

    function draw0(){draw();kb.style.bottom=(o.bottom?o.bottom():0)+'px';}
    function key(k,label,cls=''){return `<div class="kk ${cls}" data-k="${k}">${label}</div>`;}
    function draw(){
      const L=nums?NUMS:LETTERS;
      const r1=[...L[0]].map(c=>key(c,shift&&!nums?c.toUpperCase():c)).join('');
      let r2=[...L[1]].map(c=>key(c,shift&&!nums?c.toUpperCase():c)).join('');
      if(!nums)r2=key('','', 'sp')+r2+key('','','sp');
      const r3=(nums?key('','#+=','fn w13'):key('shift',SHIFT(shift),'fn w13'))+[...L[2]].map(c=>key(c,shift&&!nums?c.toUpperCase():c)).join('')+key('bksp',BKSP,'fn w13');
      const goLabel=o.returnLabel?o.returnLabel(target):'return';
      let r4;
      if(theme==='ios')r4=key('mode',nums?'ABC':'123','fn w13')+key('space','space','w5')+key('enter',goLabel,(goLabel==='return'?'fn':'go')+' w2');
      else if(theme==='samsung')r4=key('mode',nums?'ABC':'!#1','fn w13')+key(',',',','fn')+key('space','','w5')+key('.','.','fn')+key('enter',goLabel,'go w15');
      else r4=key('mode',nums?'ABC':'?123','fn w13')+key(',',',','fn')+key('space','','w5')+key('.','.','fn')+key('enter',ENTER,'go w13');
      const bar=theme==='ios'?'':(theme==='samsung'?'<div class="bar"><span>☺</span><span>🎤</span><span>⚙</span><span>⋯</span></div>':'<div class="bar"><span>▦</span><span>☺</span><span>GIF</span><span>⚙</span><span>🎤</span></div>');
      const foot=theme==='ios'?'<div class="foot"><span style="font-size:22px">🌐</span><span style="font-size:20px">🎤</span></div>':'';
      kb.innerHTML=bar+`<div class="rows"><div class="row">${r1}</div><div class="row">${r2}</div><div class="row">${r3}</div><div class="row">${r4}</div></div>`+foot;
    }
    function place(){
      kb.style.bottom=(o.bottom?o.bottom():0)+'px';
      const h=kb.offsetHeight;
      screen.style.setProperty('--kbh',(kb.classList.contains('show')?h:0)+'px');
    }
    function show(el){target=el;shift=false;nums=false;draw();kb.classList.add('show');place();}
    function hide(){target=null;kb.classList.remove('show');screen.style.setProperty('--kbh','0px');}
    function insert(t){
      const i=target;if(!i)return;
      const a=i.selectionStart??i.value.length,b=i.selectionEnd??a;
      i.value=i.value.slice(0,a)+t+i.value.slice(b);
      try{i.setSelectionRange(a+t.length,a+t.length);}catch(e){}
      i.dispatchEvent(new Event('input',{bubbles:true}));
    }
    function bksp(){
      const i=target;if(!i)return;
      let a=i.selectionStart??i.value.length,b=i.selectionEnd??a;
      if(a===b){if(!a)return;a--;}
      i.value=i.value.slice(0,a)+i.value.slice(b);
      try{i.setSelectionRange(a,a);}catch(e){}
      i.dispatchEvent(new Event('input',{bubbles:true}));
    }
    kb.addEventListener('pointerdown',e=>{
      e.preventDefault();e.stopPropagation();   // keep focus in the text box, don't start a swipe
      const k=e.target.closest('.kk');if(!k||!target)return;
      k.classList.add('down');setTimeout(()=>k.classList.remove('down'),120);
      const v=k.dataset.k;
      if(v==='shift'){shift=!shift;draw();return;}
      if(v==='mode'){nums=!nums;shift=false;draw();return;}
      if(v==='bksp'){bksp();return;}
      if(v==='space'){insert(' ');return;}
      if(v==='enter'){target.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));return;}
      if(!v)return;
      insert(shift&&!nums?v.toUpperCase():v);
      if(shift){shift=false;draw();}
    });
    kb.addEventListener('click',e=>e.stopPropagation());
    screen.addEventListener('focusin',e=>{if(isText(e.target))show(e.target);});
    // hide once nothing on the phone has text focus (also covers a text box being removed)
    // (polling also catches focus() calls that fire no focusin while the window itself isn't focused)
    // A text box left focused inside a screen the phone has since hidden (lesson reset, app closed)
    // must not keep the keyboard up: it counts only if it's really what's on screen at that spot.
    function onScreen(el){
      if(screen.classList.contains('off'))return false;
      const r=el.getBoundingClientRect();if(!r.width||!r.height)return false;
      const hit=document.elementFromPoint(r.left+r.width/2,r.top+Math.min(r.height/2,10));
      return !!hit&&(hit===el||el.contains(hit)||hit.contains(el)||!!hit.closest('.kb'));
    }
    setInterval(()=>{const a=document.activeElement;
      if(isText(a)&&!onScreen(a)){a.blur();if(target)hide();return;}
      if(!isText(a)){if(target)hide();}else if(a!==target)show(a);},200);
    draw0();
    return {hide,place};
  }};
})();

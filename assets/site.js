(()=>{const $=(s,c=document)=>c.querySelector(s),n=$('#nav'),b=$('.nav-toggle');
const set=o=>{n.classList.toggle('open-menu',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''};
b.onclick=()=>set(!n.classList.contains('open-menu'));$('.nav-links').onclick=e=>{if(e.target.closest('a'))set(false)};
addEventListener('keydown',e=>{if(e.key=='Escape'&&n.classList.contains('open-menu')){set(false);b.focus()}});
/* call bar: in once the opening starts, away for the form and for anything being typed */
const bar=$('.bar'),go=$('#go');if(bar){const f=()=>{const a=document.activeElement,t=a&&/INPUT|TEXTAREA/.test(a.tagName);bar.classList.toggle('off',t||scrollY<innerHeight*.35||!!go&&go.getBoundingClientRect().top<innerHeight*.75)};addEventListener('scroll',f,{passive:true});addEventListener('focusin',f);addEventListener('focusout',()=>setTimeout(f,60));f()}
const f=$('form');if(f)f.addEventListener('submit',e=>{e.preventDefault();$('.note',f).textContent='This is a preview, so the form is not connected yet. Call (509) 855-3751.'});
})();

// Reuse the site's existing curved arrow, rotated toward the next screen.
(()=>{
 const pages={
  'case01-nitunxiang.html':['#case03Cover','#case03Website'],
  'case02-chatcut.html':['body>main','#product-research'],
  'case03-chatcut.html':['body>main','#case02Comparison']
 };
 const config=pages[location.pathname.split('/').pop()];if(!config)return;
 const cover=document.querySelector(config[0]),next=document.querySelector(config[1]);
 if(!cover||!next||document.querySelector('.p3-cover-next'))return;
 const style=document.createElement('style');
 style.textContent='.p3-cover-next{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);width:48px;height:64px;display:grid;place-items:center;color:#fff;background:none;border:0;padding:0;margin:0;cursor:pointer;z-index:50}.p3-cover-next[hidden]{display:none}.p3-cover-next svg{width:40px;height:40px;opacity:.65;transition:opacity .3s;animation:p3-cover-arrow-breathe 2.8s ease-in-out infinite}.p3-cover-next path{fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:butt;stroke-linejoin:round}.p3-cover-next:hover svg,.p3-cover-next:focus-visible svg{opacity:1}@keyframes p3-cover-arrow-breathe{0%,100%{opacity:1}50%{opacity:.3}}@media(prefers-reduced-motion:reduce){.p3-cover-next svg{animation:none;opacity:1}}@media(max-width:700px){.p3-cover-next{width:25px}.p3-cover-next svg{width:24px;height:24px}}';
 document.head.append(style);
 const button=document.createElement('button');button.type='button';button.className='p3-cover-next';button.setAttribute('aria-label','向下浏览第二屏');
 button.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-90 50 50)"><path class="p3-cover-next-shaft" d="M72.8 50H12"/><path class="p3-cover-next-head"/></g></svg>';
 const mobileHead=matchMedia('(max-width:700px)');
 const fullHead='M51 12C44 31 29 46 12 50M51 88C44 69 29 54 12 50';
 // 45 SVG units at 40/100 render scale = the reference head's 18 CSS px.
 const desktopHead='M35.0921052632 27.5C30.9473684211 38.75 22.0657894737 47.6315789474 12 50M35.0921052632 72.5C30.9473684211 61.25 22.0657894737 52.3684210526 12 50';
 function updateHead(){button.querySelector('.p3-cover-next-head').setAttribute('d',mobileHead.matches?fullHead:desktopHead);button.querySelector('.p3-cover-next-shaft').setAttribute('d',mobileHead.matches?'M88 50H12':'M72.8 50H12')}
 mobileHead.addEventListener('change',updateHead);updateHead();
 button.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();next.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})});
 document.body.append(button);
 requestAnimationFrame(()=>{button.getAnimations({subtree:true}).forEach(animation=>{if(animation.animationName==='p3-cover-arrow-breathe')animation.startTime=0})});
 function update(){button.hidden=next.getBoundingClientRect().top<=innerHeight*.5}
 addEventListener('scroll',update,{passive:true});addEventListener('resize',update);addEventListener('pageshow',update);update();
})();

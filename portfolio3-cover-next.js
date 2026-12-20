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
 style.textContent='.p3-cover-next{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);width:48px;height:64px;display:grid;place-items:center;color:#fff;background:none;border:0;padding:0;margin:0;cursor:pointer;z-index:50}.p3-cover-next[hidden]{display:none}.p3-cover-next svg{width:40px;height:40px;opacity:.65;transition:opacity .3s}.p3-cover-next path{fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:butt;stroke-linejoin:round}.p3-cover-next:hover svg,.p3-cover-next:focus-visible svg{opacity:1}@media(max-width:700px){.p3-cover-next{width:25px}.p3-cover-next svg{width:24px;height:24px}}';
 document.head.append(style);
 const button=document.createElement('button');button.type='button';button.className='p3-cover-next';button.setAttribute('aria-label','向下浏览第二屏');
 button.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true"><path transform="rotate(-90 50 50)" d="M88 50H12M51 12C44 31 29 46 12 50M51 88C44 69 29 54 12 50"/></svg>';
 button.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();next.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})});
 document.body.append(button);
 function update(){button.hidden=next.getBoundingClientRect().top<=innerHeight*.5}
 addEventListener('scroll',update,{passive:true});addEventListener('resize',update);addEventListener('pageshow',update);update();
})();

const menu=document.querySelector('#mobile-menu');const toggle=document.querySelector('.menu-toggle');
toggle.addEventListener('click',()=>{menu.showModal();toggle.setAttribute('aria-expanded','true');});
document.querySelector('.menu-close').addEventListener('click',()=>menu.close());
menu.addEventListener('close',()=>toggle.setAttribute('aria-expanded','false'));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.close()));
document.querySelector('#copy-email').addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText('jebisam12@gmail.com');status.textContent='Email copied.';}catch{status.textContent='Copy this address: jebisam12@gmail.com';}});
document.querySelector('#year').textContent=new Date().getFullYear();

const chapters=[
 {letter:'J',title:'Journey',kicker:'THE PERSON BEHIND THE CODE',text:'I’m Jebickson Samuel, a developer working across web applications, real-time services, and cloud infrastructure.',link:'#about'},
 {letter:'E',title:'Experience',kicker:'LEARNING THROUGH BUILDING',text:'From full-stack development to real-time backend engineering and serverless cloud applications. A practice shaped by building working systems.',link:'#experience'},
 {letter:'B',title:'Backend',kicker:'SYSTEMS BEHIND THE INTERFACE',text:'Node.js, Express, PostgreSQL, and WebSocket. Building real-time services with connection heartbeats, validation, rate limiting, and reliable live updates.',link:'#experience'},
 {letter:'I',title:'Interface',kicker:'PRACTICAL DIGITAL EXPERIENCES',text:'React, Next.js, TypeScript, and Tailwind CSS. Bringing practical interfaces and the systems that power them together.',link:'#about'},
 {letter:'C',title:'Cloud',kicker:'INFRASTRUCTURE WITH INTENT',text:'Python APIs, AWS Lambda, API Gateway, and DynamoDB. Using AWS SAM for repeatable infrastructure deployments.',link:'#experience'},
 {letter:'K',title:'Keep in touch',kicker:'THE NEXT CHAPTER',text:'Have an idea to discuss? Let’s talk about a project or collaboration.',link:'#contact'}
];
const chapterDialog=document.querySelector('#chapter-dialog');
let activeChapter=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function showChapter(index){
 activeChapter=(index+chapters.length)%chapters.length;
 const chapter=chapters[activeChapter];
 document.querySelector('#chapter-letter').textContent=chapter.letter;
 document.querySelector('#chapter-title').textContent=chapter.title;
 document.querySelector('#chapter-kicker').textContent=chapter.kicker;
 document.querySelector('#chapter-text').textContent=chapter.text;
 const link=document.querySelector('#chapter-link');link.href=chapter.link;link.textContent=activeChapter===5?'Let’s connect':'Read more';
 document.querySelector('#chapter-position').textContent=`${activeChapter+1} / ${chapters.length} — ${chapter.title.toUpperCase()}`;
 if(!reduced.matches)document.querySelector('.chapter-screen').animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'translateY(0)'}],{duration:550,easing:'cubic-bezier(.2,.8,.2,1)'});
}
document.querySelectorAll('[data-chapter]').forEach(card=>card.addEventListener('click',()=>{
 showChapter(Number(card.dataset.chapter));
 const rect=card.getBoundingClientRect();
 chapterDialog.style.setProperty('--origin-x',`${rect.left+rect.width/2}px`);
 chapterDialog.style.setProperty('--origin-y',`${rect.top+rect.height/2}px`);
 chapterDialog.showModal();
 document.querySelector('#close-chapter').focus();
}));
document.querySelector('#close-chapter').addEventListener('click',()=>chapterDialog.close());
document.querySelector('#chapter-link').addEventListener('click',()=>chapterDialog.close());
document.querySelector('#previous-chapter').addEventListener('click',()=>showChapter(activeChapter-1));
document.querySelector('#next-chapter').addEventListener('click',()=>showChapter(activeChapter+1));
chapterDialog.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();showChapter(activeChapter+1);}if(event.key==='ArrowLeft'){event.preventDefault();showChapter(activeChapter-1);}});
const track=document.querySelector('.letter-track');
let touchStart=null;
chapterDialog.addEventListener('touchstart',event=>{touchStart={x:event.changedTouches[0].clientX,y:event.changedTouches[0].clientY};},{passive:true});
chapterDialog.addEventListener('touchend',event=>{if(!touchStart)return;const dx=event.changedTouches[0].clientX-touchStart.x,dy=event.changedTouches[0].clientY-touchStart.y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)showChapter(activeChapter+(dx<0?1:-1));touchStart=null;},{passive:true});
track.addEventListener('keydown',event=>{if(!['ArrowRight','ArrowLeft'].includes(event.key))return;const cards=[...track.querySelectorAll('button')];const index=cards.indexOf(document.activeElement);if(index<0)return;event.preventDefault();cards[(index+(event.key==='ArrowRight'?1:-1)+cards.length)%cards.length].focus();});

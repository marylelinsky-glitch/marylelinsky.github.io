/* luzes da chuva */
(function(){
  const c=document.getElementById('luz');if(!c)return;const x=c.getContext('2d');
  let W,H,P=[],colors=['169,133,61','127,181,166','139,124,166','229,160,172'];
  function rs(){W=c.width=innerWidth;H=c.height=innerHeight}
  addEventListener('resize',rs);rs();
  const N=Math.min(70,Math.floor(W/16));
  for(let i=0;i<N;i++)P.push(mk(true));
  function mk(any){return{x:Math.random()*W,y:any?Math.random()*H:-10,r:.7+Math.random()*2,
    s:.1+Math.random()*.3,a:.15+Math.random()*.35,c:colors[Math.random()*colors.length|0],
    tw:Math.random()*Math.PI*2,sw:Math.random()*.6-.3}}
  (function loop(){
    x.clearRect(0,0,W,H);
    for(const p of P){
      p.y+=p.s;p.x+=Math.sin(p.tw+=.01)*p.sw*.3;
      p.a=Math.max(.08,Math.min(.45,p.a+(Math.random()-.5)*.02));
      if(p.y>H+10)Object.assign(p,mk(false));
      x.beginPath();x.arc(p.x,p.y,p.r,0,7);
      x.fillStyle=`rgba(${p.c},${p.a})`;x.fill();
    }
    requestAnimationFrame(loop);
  })();
})();

/* revelar ao carregar */
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* véu de neblina: fechar ao sair, abrir ao chegar */
const veu=document.getElementById('veu');
requestAnimationFrame(()=>requestAnimationFrame(()=>veu.classList.add('transparente')));
document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(!a)return;
  const h=a.getAttribute('href')||'';
  const interno=h.endsWith('.html')||h==='index.html';
  const mesmoDominio=!a.hostname||a.hostname===location.hostname;
  if(!interno||!mesmoDominio||a.target==='_blank')return;
  e.preventDefault();
  veu.classList.remove('transparente');
  setTimeout(()=>{location.href=h},480);
});

/* ---------- partilha & redes ---------- */
(function(){
  const I={
    whatsapp:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.5 14.1c-.2.7-1.3 1.3-1.8 1.3-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.3 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.4 0 .1 0 .7-.2 1.5Z"/></svg>',
    facebook:'<svg viewBox="0 0 24 24"><path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.6V4.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.4H7.8V14h2.7v8h3Z"/></svg>',
    x:'<svg viewBox="0 0 24 24"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L2 3h6.4l4.4 5.9L17.8 3Zm-1.1 16.1h1.7L7.5 4.8H5.7l11 14.3Z"/></svg>',
    instagram:'<svg viewBox="0 0 24 24"><path d="M12 2c2.7 0 3 0 4.1.1 1.1 0 1.8.2 2.5.5.7.2 1.2.6 1.8 1.1.5.5.9 1.1 1.1 1.8.3.6.5 1.4.5 2.5.1 1 .1 1.4.1 4.1s0 3-.1 4.1c0 1.1-.2 1.8-.5 2.5a5 5 0 0 1-2.9 2.9c-.6.3-1.4.5-2.5.5-1 .1-1.4.1-4.1.1s-3 0-4.1-.1c-1.1 0-1.8-.2-2.5-.5a5 5 0 0 1-2.9-2.9c-.3-.6-.5-1.4-.5-2.5C2 15 2 14.7 2 12s0-3 .1-4.1c0-1.1.2-1.8.5-2.5.2-.7.6-1.2 1.1-1.8.5-.5 1.1-.9 1.8-1.1.6-.3 1.4-.5 2.5-.5C9 2 9.3 2 12 2Zm0 3.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4Zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-10.4a1.4 1.4 0 1 1-2.9 0 1.4 1.4 0 0 1 2.9 0Z"/></svg>',
    tiktok:'<svg viewBox="0 0 24 24"><path d="M19.6 5.8a5 5 0 0 1-3.3-3.4c-.1-.4-.1-.7-.1-1.1h-3.6v13.6c0 1.5-1.2 2.7-2.7 2.7a2.7 2.7 0 0 1-2.7-2.7c0-1.5 1.2-2.7 2.7-2.7.3 0 .6 0 .8.1V9.1c-.3 0-.5-.1-.8-.1a5.5 5.5 0 1 0 5.5 5.5V9.7a8.2 8.2 0 0 0 4.8 1.5V7.6c-.5 0-1-.1-1.4-.3-.4-.2-.8-.3-1.2-.5Z"/></svg>',
    threads:'<svg viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2Zm5.3 13.6c-.2.5-.6 1-1 1.4-.6.6-1.4 1-2.3 1.2-.9.2-2 .2-3.1-.1a8 8 0 0 1-3-1.6 10 10 0 0 1-2.1-2.7c-.4-.8-.6-1.6-.7-2.3-.1-.8 0-1.6.3-2.3.2-.6.6-1.2 1.1-1.6.5-.5 1.2-.9 1.9-1 .8-.2 1.7-.1 2.5.3.6.3 1.1.8 1.5 1.4.5-.6 1-1 1.5-1.4.8-.4 1.7-.5 2.5-.3.7.1 1.4.5 1.9 1 .5.4.9 1 1.1 1.6.3.7.4 1.5.3 2.3-.1.7-.3 1.5-.7 2.3-.3.7-.8 1.3-1.2 1.9-.4.5-1.1.7-1.7.5a1.4 1.4 0 0 1-.8-2c.3-.4.6-.8.8-1.3.3-.5.5-1 .5-1.5.1-.5 0-1-.2-1.4a1.7 1.7 0 0 0-1.1-.9c-.4-.1-.9 0-1.3.2l-1 .7-.6.5-.6-.5-1-.7c-.4-.2-.9-.3-1.3-.2-.5.1-.9.4-1.1.9-.2.4-.3.9-.2 1.4 0 .5.2 1 .5 1.5.2.5.5.9.8 1.3.4.5.3 1.3-.2 1.7l-.5.3c-.5.2-1 .1-1.4-.2-.5-.4-.9-.9-1.2-1.5-.4-.8-.6-1.6-.5-2.4 0-.8.3-1.6.8-2.3.5-.7 1.2-1.2 2-1.4.9-.2 1.9-.2 2.8.1l.7.3.7-.3c.9-.3 1.9-.3 2.8-.1.8.2 1.5.7 2 1.4.5.7.8 1.5.8 2.3 0 .8-.2 1.6-.5 2.4Z"/></svg>',
    link:'<svg viewBox="0 0 24 24"><path d="M10.6 13.4a1 1 0 0 0 1.4 1.4l4-4a3 3 0 0 0-4.2-4.2l-2 2 1.4 1.4 2-2a1 1 0 0 1 1.4 1.4l-4 4Zm2.8-2.8a1 1 0 0 0-1.4-1.4l-4 4a3 3 0 0 0 4.2 4.2l2-2-1.4-1.4-2 2a1 1 0 0 1-1.4-1.4l4-4Z"/></svg>'
  };
  const titulo=document.title;
  const url=location.href;
  const redes=[
    {nome:'Facebook', href:'https://www.facebook.com/profile.php?id=61585826546194', icone:I.facebook},
    {nome:'Instagram', href:'https://www.instagram.com/marylelinsky/', icone:I.instagram},
    {nome:'TikTok', href:'https://www.tiktok.com/@marylelinsky', icone:I.tiktok},
    {nome:'Threads', href:'https://www.threads.com/@marylelinsky', icone:I.threads}
  ];
  const partilha=[
    {nome:'WhatsApp', href:'https://wa.me/?text='+encodeURIComponent(titulo+' — '+url), icone:I.whatsapp},
    {nome:'Facebook', href:'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url), icone:I.facebook},
    {nome:'X', href:'https://twitter.com/intent/tweet?text='+encodeURIComponent(titulo)+'&url='+encodeURIComponent(url), icone:I.x}
  ];
  const bar=document.createElement('div');
  bar.className='social-bar';
  const g1=document.createElement('div');g1.className='social-grupo';
  g1.innerHTML='<span class="rotulo">Partilhar</span>';
  partilha.forEach(p=>{const a=document.createElement('a');a.className='sbtn';a.href=p.href;a.target='_blank';a.rel='noopener';a.title='Partilhar em '+p.nome;a.innerHTML=p.icone;g1.appendChild(a);});
  const copiar=document.createElement('button');copiar.className='sbtn';copiar.title='Copiar link';copiar.innerHTML=I.link;
  copiar.addEventListener('click',()=>{
    (navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).then(()=>{
      copiar.classList.add('copiado');setTimeout(()=>copiar.classList.remove('copiado'),1600);
    }).catch(()=>{const t=document.createElement('textarea');t.value=url;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove();copiar.classList.add('copiado');setTimeout(()=>copiar.classList.remove('copiado'),1600);});
  });
  g1.appendChild(copiar);
  const g2=document.createElement('div');g2.className='social-grupo';
  g2.innerHTML='<span class="rotulo">As minhas redes</span>';
  redes.forEach(p=>{const a=document.createElement('a');a.className='sbtn';a.href=p.href;a.target='_blank';a.rel='noopener';a.title=p.nome;a.innerHTML=p.icone;g2.appendChild(a);});
  bar.appendChild(g1);bar.appendChild(g2);
  const footer=document.querySelector('footer');
  if(footer)footer.prepend(bar);
})();

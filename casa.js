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

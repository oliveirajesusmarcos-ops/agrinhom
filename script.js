function scrollToSection(id){document.getElementById(id).scrollIntoView({behavior:'smooth'});}
const reveals=document.querySelectorAll('.reveal');
const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')})},{threshold:.15});
reveals.forEach(r=>obs.observe(r));
let counted=false;
window.addEventListener('scroll',()=>{if(counted)return; const stats=document.querySelector('.stats'); if(!stats)return; if(stats.getBoundingClientRect().top<innerHeight){counted=true; document.querySelectorAll('[data-count]').forEach(el=>{let max=+el.dataset.count,n=0;let t=setInterval(()=>{n+=Math.ceil(max/40);if(n>=max){n=max;clearInterval(t)}el.textContent=n+'%';},30)})}});
const perguntas=[
{p:'Qual atitude ajuda a economizar água no campo?',o:['Irrigação inteligente','Queimar matas','Desperdiçar recursos'],c:0},
{p:'Por que preservar matas ciliares?',o:['Para proteger rios e nascentes','Para acabar com a biodiversidade','Para aumentar erosão'],c:0},
{p:'Qual tecnologia pode monitorar lavouras?',o:['Drones e sensores','Lixo no rio','Desmatamento'],c:0}
];
let atual=0,pontos=0;
function iniciarQuiz(){atual=0;pontos=0;mostrarPergunta();document.getElementById('resultado').textContent='';}
function mostrarPergunta(){const q=perguntas[atual];document.getElementById('pergunta').textContent=q.p;const box=document.getElementById('opcoes');box.innerHTML='';q.o.forEach((txt,i)=>{const b=document.createElement('button');b.textContent=txt;b.onclick=()=>responder(i);box.appendChild(b);});}
function responder(i){if(i===perguntas[atual].c)pontos++;atual++; if(atual<perguntas.length)mostrarPergunta(); else {document.getElementById('pergunta').textContent='Quiz finalizado!';document.getElementById('opcoes').innerHTML='';document.getElementById('resultado').textContent=`Você fez ${pontos} de ${perguntas.length} pontos.`;}}

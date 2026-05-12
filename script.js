const revealEls = document.querySelectorAll('.reveal-up');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }
  });
},{threshold:0.12});
revealEls.forEach(el => io.observe(el));

function animCount(el, target, suffix){
  const dur = 1600;
  const start = performance.now();
  const tick = now => {
    const p = Math.min((now-start)/dur,1);
    const ease = 1-Math.pow(1-p,3);
    el.textContent = Math.floor(target*ease).toLocaleString('pt-BR')+(suffix||'');
    if(p<1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const countIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(!e.isIntersecting) return;
    animCount(document.getElementById('c1'),2000,'+');
    animCount(document.getElementById('c2'),30,' anos');
    countIO.unobserve(e.target);
  });
},{threshold:0.3});
const heroCard = document.querySelector('.hero-card');
if(heroCard) countIO.observe(heroCard);

function filterPort(btn, cat){
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.port-item').forEach(item=>{
    if(cat==='all'||item.dataset.cat===cat){
      item.style.display='block';
    } else {
      item.style.display='none';
    }
  });
}

document.getElementById('orcForm').addEventListener('submit', function(e){
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const tel = document.getElementById('tel').value.trim();
  const cidade = document.getElementById('cidade').value.trim();
  const tipo = document.getElementById('tipo').value;
  const msg = document.getElementById('msg').value.trim();
  if(!nome||!tel||!cidade||!tipo){ alert('Preencha os campos obrigatórios.'); return; }
  
  const text = encodeURIComponent(
    `Olá! Vim pelo site e gostaria de um orçamento.\n\n` +
    `👤 Nome: ${nome}\n📞 WhatsApp: ${tel}\n📍 Cidade: ${cidade}\n🏗️ Projeto: ${tipo}` +
    (msg ? `\n📝 Detalhes: ${msg}` : '')
  );
  
  document.getElementById('formCard').querySelector('form').style.display='none';
  document.getElementById('formSuccess').style.display='block';
  
  setTimeout(()=>{
    window.open(`https://wa.me/5500000000000?text=${text}`,'_blank');
  },1200);
});

document.querySelectorAll('.service-card').forEach(card=>{
  card.addEventListener('mousemove', e=>{
    const r = card.getBoundingClientRect();
    const x = (e.clientX-r.left)/r.width - 0.5;
    const y = (e.clientY-r.top)/r.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x*6}deg) rotateX(${-y*6}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave',()=>{ card.style.transform=''; });
});
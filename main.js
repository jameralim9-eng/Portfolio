// main.js — retro canvas, project modal, contact form (Formspree)
document.getElementById('year').textContent = new Date().getFullYear();

// Simple pixel-style animated stars background
const canvas = document.getElementById('retroCanvas');
const ctx = canvas.getContext('2d');
let w, h, stars = [];
function resize(){ w = canvas.width = innerWidth; h = canvas.height = innerHeight; initStars(); }
function initStars(){ stars = []; for(let i=0;i<120;i++){ stars.push({x:Math.random()*w,y:Math.random()*h,size:Math.random()*2+0.5,phase:Math.random()*Math.PI*2}); } }
function draw(){
  ctx.fillStyle = '#050507'; ctx.fillRect(0,0,w,h);
  for(let s of stars){
    s.phase += 0.05;
    const a = (Math.sin(s.phase)+1)/2;
    const size = s.size*(0.6+0.8*a);
    ctx.fillStyle = `rgba(0,230,168,${0.12+0.5*a})`; // greenish glow
    ctx.fillRect(Math.round(s.x), Math.round(s.y), Math.ceil(size), Math.ceil(size));
  }
  requestAnimationFrame(draw);
}
addEventListener('resize', resize);
resize(); draw();

// Project modal logic
const modal = document.getElementById('projModal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');
document.querySelectorAll('.proj').forEach(el=>{
  el.addEventListener('click', ()=> {
    const idx = el.getAttribute('data-index');
    // sample content: replace with real project data later
    modalContent.innerHTML = `
      <h3>Project ${idx} — Demo Title</h3>
      <p>Short description of this sample project. Features, tech, and link below.</p>
      <p><strong>Tech:</strong> HTML / CSS / JS</p>
      <p><a href="#" target="_blank">View repository</a> · <a href="#" target="_blank">Live demo</a></p>
    `;
    modal.classList.remove('hidden');
  });
});
closeModal.addEventListener('click', ()=> modal.classList.add('hidden'));
modal.addEventListener('click', (e)=> { if(e.target === modal) modal.classList.add('hidden'); });

// Contact form: Formspree integration
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
// Replace FORM_ENDPOINT with your Formspree endpoint (see README)
const FORM_ENDPOINT = 'https://formspree.io/f/xwvwwazq';
form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  status.textContent = 'Sending...';
  const data = new FormData(form);
  try {
    const res = await fetch(FORM_ENDPOINT, {method:'POST',body:data,headers:{'Accept':'application/json'}});
    const json = await res.json();
    if(res.ok){ status.textContent = 'Thanks — message sent.'; form.reset(); }
    else { status.textContent = (json && json.error) ? json.error : 'Error sending message.'; }
  } catch(err){ status.textContent = 'Network error. Check your Formspree setup.'; }
});

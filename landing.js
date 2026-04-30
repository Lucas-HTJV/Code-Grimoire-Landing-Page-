/* ===========================================
   Code Grimoire — Landing Page Scripts
   =========================================== */

'use strict';

/* ===========================================
   CODE GRIMOIRE — Landing Page
   Estrutura JS:
   1. Cursor & Partículas 2D
   2. Cena Three.js (câmera, luzes, fundo)
   3. Estante de Grimórios
   4. Gatinho Dormindo (sprite 2D)
   5. Móveis & Escritório Arcano
      - Mesa, Pena & Pergaminho animado
      - Castiçal, Tinteiro, Cadeira, Tapete
   6. Notebook 2D
   7. Grimório Voador
   8. Runas Flutuantes & Partículas 3D
   9. Loop de Animação (animate3d)
   10. Scroll Reveal
   11. Tema Claro/Escuro
   12. Estrelas Cadentes (modo escuro)
=========================================== */

// ─── [1] CURSOR ─────────────────────────────────────
const cursor = document.getElementById('cursor');
const dot = document.getElementById('cursor-dot');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  dot.style.left = e.clientX + 'px';
  dot.style.top = e.clientY + 'px';
});
function cursorHover(on) { cursor.classList.toggle('hover', on); }
document.querySelectorAll('a,button,.lang-card,.title-card,.feature-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursorHover(true));
  el.addEventListener('mouseleave', () => cursorHover(false));
});

// ─── [2] PARTÍCULAS 2D ──────────────────────────────
const pCanvas = document.getElementById('particles-canvas');
const pCtx = pCanvas.getContext('2d');
pCanvas.width = window.innerWidth;
pCanvas.height = window.innerHeight;

const particles = Array.from({length: 80}, () => ({
  x: Math.random() * pCanvas.width,
  y: Math.random() * pCanvas.height,
  size: Math.random() * 1.5 + 0.3,
  speedX: (Math.random() - 0.5) * 0.3,
  speedY: -Math.random() * 0.4 - 0.1,
  opacity: Math.random() * 0.5 + 0.1,
  color: Math.random() > 0.5 ? '#c9a84c' : (Math.random() > 0.5 ? '#b07fff' : '#4fd1d9'),
  life: Math.random(),
}));

function animParticles() {
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
  // No modo claro: recolorir partículas como poeira dourada quente
  const isLightNow = window._lightParticles;
  particles.forEach(p => {
    // Ajustar cor dinâmica conforme o tema
    if (isLightNow && !p._wasLight) {
      p._wasLight = true;
      p.color = Math.random() > 0.5 ? '#8a5c08' : (Math.random() > 0.5 ? '#6030a0' : '#0a6070');
      p.opacity = Math.random() * 0.3 + 0.08;
      p.speedX = (Math.random() - 0.5) * 0.2;
      p.speedY = -Math.random() * 0.25 - 0.05;
    } else if (!isLightNow && p._wasLight) {
      p._wasLight = false;
      p.color = Math.random() > 0.5 ? '#c9a84c' : (Math.random() > 0.5 ? '#b07fff' : '#4fd1d9');
      p.opacity = Math.random() * 0.5 + 0.1;
    }
  });
  particles.forEach(p => {
    p.x += p.speedX; p.y += p.speedY;
    p.life += 0.003;
    if (p.y < 0 || p.life > 1) {
      p.x = Math.random() * pCanvas.width;
      p.y = pCanvas.height + 10;
      p.life = 0;
    }
    const alpha = p.opacity * Math.sin(p.life * Math.PI);
    pCtx.beginPath();
    pCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    pCtx.fillStyle = p.color;
    pCtx.globalAlpha = alpha;
    pCtx.fill();
  });
  pCtx.globalAlpha = 1;
  requestAnimationFrame(animParticles);
}
animParticles();

window.addEventListener('resize', () => {
  pCanvas.width = window.innerWidth;
  pCanvas.height = window.innerHeight;
});

// ─── [3] CENA THREE.JS ──────────────────────────────
const canvas3d = document.getElementById('canvas-hero');
const renderer = new THREE.WebGLRenderer({ canvas: canvas3d, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x000000, 0);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 7);

// Lighting
const ambientLight = new THREE.AmbientLight(0x2a1a3a, 2);
scene.add(ambientLight);
const goldLight = new THREE.PointLight(0xc9a84c, 3, 15);
goldLight.position.set(3, 3, 5);
scene.add(goldLight);
const arcaneLight = new THREE.PointLight(0x7b4fa6, 2, 12);
arcaneLight.position.set(-4, -2, 4);
scene.add(arcaneLight);
const rimLight = new THREE.DirectionalLight(0x4fd1d9, 0.5);
rimLight.position.set(-5, 5, -5);
scene.add(rimLight);

// ─── [4] ESTANTE DE GRIMÓRIOS ───────────────────────
const shelfGroup = new THREE.Group();
shelfGroup.position.set(2.8, -0.3, 0);
scene.add(shelfGroup);

// ── MATERIAIS DA ESTANTE ──────────────────────────
const mWood     = new THREE.MeshStandardMaterial({ color: 0x2a1206, roughness: 0.75, metalness: 0.05 });
const mWoodDark = new THREE.MeshStandardMaterial({ color: 0x1a0b04, roughness: 0.85, metalness: 0.05 });
const mWoodMid  = new THREE.MeshStandardMaterial({ color: 0x3d1c0a, roughness: 0.7,  metalness: 0.08 });
const mGoldS    = new THREE.MeshStandardMaterial({ color: 0xc9a84c, emissive: 0xc9a84c, emissiveIntensity: 0.2, metalness: 0.95, roughness: 0.05 });
const mGoldDimS = new THREE.MeshStandardMaterial({ color: 0xa07828, metalness: 0.9, roughness: 0.15 });
const mDark     = new THREE.MeshStandardMaterial({ color: 0x080404, roughness: 0.9 });

function shelfAdd(geo, mat, x, y, z, rx=0, ry=0, rz=0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  shelfGroup.add(m); return m;
}

const SW = 2.2;  // largura total
const SH = 2.6;  // altura total
const SD = 0.48; // profundidade

// ── PAINÉIS LATERAIS com entalhes decorativos ─────
[-SW/2 - 0.04, SW/2 + 0.04].forEach((x, side) => {
  // Painel principal
  shelfAdd(new THREE.BoxGeometry(0.1, SH, SD), mWoodDark, x, 0, 0);
  // Friso vertical externo
  shelfAdd(new THREE.BoxGeometry(0.015, SH + 0.04, SD + 0.01), mGoldDimS, x + (side===0?-0.055:0.055), 0, 0);
  // Moldura dourada interna
  shelfAdd(new THREE.BoxGeometry(0.008, SH - 0.2, 0.012), mGoldS, x + (side===0?0.04:-0.04), 0, SD/2);
  // Detalhe: 3 losangos decorativos no painel
  [-0.75, 0, 0.75].forEach(dy => {
    shelfAdd(new THREE.BoxGeometry(0.04, 0.04, 0.015), mGoldS, x, dy, SD/2 + 0.007, 0, 0, Math.PI/4);
    shelfAdd(new THREE.BoxGeometry(0.022, 0.022, 0.018), mWoodDark, x, dy, SD/2 + 0.01, 0, 0, Math.PI/4);
  });
});

// ── PRATELEIRAS (3 fileiras) ──────────────────────
const rowYs = [-0.85, 0.08, 1.0];
rowYs.forEach((y, ri) => {
  // Tábua principal
  shelfAdd(new THREE.BoxGeometry(SW + 0.08, 0.09, SD), mWood, 0, y, 0);
  // Friso frontal bevel
  shelfAdd(new THREE.BoxGeometry(SW + 0.08, 0.025, 0.025), mWoodMid, 0, y + 0.057, SD/2 + 0.012);
  // Borda dourada frontal
  shelfAdd(new THREE.BoxGeometry(SW + 0.1, 0.012, 0.018), mGoldS, 0, y + 0.052, SD/2 + 0.022);
  // Suporte de fundo (shadow catcher)
  shelfAdd(new THREE.BoxGeometry(SW, 0.012, 0.04), mDark, 0, y + 0.051, -SD/2 + 0.02);
  // Frisos laterais da prateleira
  [-SW/2, SW/2].forEach(ex => {
    shelfAdd(new THREE.BoxGeometry(0.012, 0.09, SD), mGoldDimS, ex, y, 0);
  });
});

// ── TOPO ORNAMENTAL ───────────────────────────────
// Cornija superior
shelfAdd(new THREE.BoxGeometry(SW + 0.22, 0.08, SD + 0.06), mWoodDark, 0, SH/2 - 0.01, 0.03);
shelfAdd(new THREE.BoxGeometry(SW + 0.26, 0.025, SD + 0.1), mWood, 0, SH/2 + 0.05, 0.05);
shelfAdd(new THREE.BoxGeometry(SW + 0.3, 0.012, SD + 0.12), mGoldS, 0, SH/2 + 0.065, 0.06);
// Friso central do topo
shelfAdd(new THREE.BoxGeometry(SW + 0.18, 0.035, 0.02), mGoldDimS, 0, SH/2 + 0.02, SD/2 + 0.04);
// Ornamento central topo — estrela
shelfAdd(new THREE.BoxGeometry(0.12, 0.12, 0.02), mGoldS, 0, SH/2 + 0.02, SD/2 + 0.05, 0, 0, Math.PI/4);
shelfAdd(new THREE.BoxGeometry(0.12, 0.12, 0.022), mGoldS, 0, SH/2 + 0.02, SD/2 + 0.05, 0, 0, 0);
shelfAdd(new THREE.BoxGeometry(0.05, 0.05, 0.025), mWoodDark, 0, SH/2 + 0.02, SD/2 + 0.058, 0, 0, Math.PI/4);
// Ornamentos laterais topo
[-0.7, 0.7].forEach(x => {
  shelfAdd(new THREE.BoxGeometry(0.07, 0.07, 0.018), mGoldDimS, x, SH/2 + 0.02, SD/2 + 0.045, 0,0,Math.PI/4);
  shelfAdd(new THREE.BoxGeometry(0.035, 0.035, 0.02), mWoodDark, x, SH/2 + 0.02, SD/2 + 0.055, 0,0,Math.PI/4);
});

// ── BASE / RODAPÉ ─────────────────────────────────
shelfAdd(new THREE.BoxGeometry(SW + 0.3, 0.07, SD + 0.1), mWoodDark, 0, -SH/2 + 0.03, 0.05);
shelfAdd(new THREE.BoxGeometry(SW + 0.34, 0.018, SD + 0.14), mGoldS, 0, -SH/2 + 0.075, 0.07);
shelfAdd(new THREE.BoxGeometry(SW + 0.26, 0.04, SD + 0.06), mWood, 0, -SH/2 + 0.12, 0.03);
// Pés
[-0.8, 0, 0.8].forEach(x => {
  shelfAdd(new THREE.BoxGeometry(0.12, 0.12, 0.12), mWoodDark, x, -SH/2 - 0.03, 0);
  shelfAdd(new THREE.BoxGeometry(0.14, 0.008, 0.14), mGoldDimS, x, -SH/2 + 0.025, 0);
});

// ── FUNDO DA ESTANTE (painel traseiro) ────────────
shelfAdd(new THREE.BoxGeometry(SW + 0.02, SH - 0.1, 0.03), mWoodMid, 0, 0, -SD/2 + 0.015);
// Padrão geométrico no fundo: grade de losangos
for (let gx = -0.8; gx <= 0.8; gx += 0.55) {
  for (let gy = -0.9; gy <= 0.9; gy += 0.55) {
    shelfAdd(new THREE.BoxGeometry(0.12, 0.12, 0.008), mWoodDark, gx, gy, -SD/2 + 0.03, 0,0,Math.PI/4);
    shelfAdd(new THREE.BoxGeometry(0.06, 0.06, 0.01), mGoldDimS,  gx, gy, -SD/2 + 0.036, 0,0,Math.PI/4);
  }
}

// ── LIVROS DETALHADOS — Grimórios Famosos ─────────
// Livros reais de programação com títulos estilo grimoire
const booksData = [
  // fileira 0 — Grimórios das Linguagens
  { row:0, w:0.17, h:0.68, spine:0xcc2200, cover:0x991500, tilt:0.0,  label:'O Livro\nC Sagrado'       }, // K&R C
  { row:0, w:0.13, h:0.62, spine:0x1a5588, cover:0x0d3366, tilt:0.0,  label:'Feitiços\nJava'           }, // Effective Java
  { row:0, w:0.19, h:0.72, spine:0xb8860b, cover:0x8a6008, tilt:0.0,  label:'Grimório\nJS'             }, // JS: The Good Parts
  { row:0, w:0.12, h:0.58, spine:0x5533aa, cover:0x3d2080, tilt:0.08, label:'Tomo\nPython'             }, // Learning Python
  { row:0, w:0.16, h:0.70, spine:0x226644, cover:0x114433, tilt:0.0,  label:'Código\nLimpo'            }, // Clean Code
  { row:0, w:0.14, h:0.65, spine:0x992222, cover:0x771111, tilt:-0.06,label:'Arte\nAlgoritmos'         }, // CLRS
  { row:0, w:0.11, h:0.55, spine:0x336688, cover:0x1a4455, tilt:0.10, label:'Rito\nSQL'                }, // SQL extras

  // fileira 1 — Grimórios da Arquitetura
  { row:1, w:0.20, h:0.74, spine:0x334488, cover:0x1a2a66, tilt:0.0,  label:'Padrões\nSagrados'        }, // Design Patterns (GoF)
  { row:1, w:0.14, h:0.67, spine:0xaa5500, cover:0x883300, tilt:0.0,  label:'Artesão\nSoftware'        }, // The Pragmatic Programmer
  { row:1, w:0.16, h:0.71, spine:0x337755, cover:0x1a5533, tilt:0.0,  label:'Refatoração\nArcana'      }, // Refactoring - Fowler
  { row:1, w:0.13, h:0.63, spine:0x774499, cover:0x552277, tilt:-0.07,label:'Mitos\nSoftware'          }, // The Mythical Man-Month
  { row:1, w:0.18, h:0.69, spine:0xaa2200, cover:0x881100, tilt:0.0,  label:'Arquitetura\nLimpa'       }, // Clean Architecture
  { row:1, w:0.15, h:0.73, spine:0xaa8800, cover:0x886600, tilt:0.0,  label:'Sistema\nDistribuído'     }, // Designing Data-Intensive Apps
  { row:1, w:0.12, h:0.60, spine:0x1a6688, cover:0x0d4455, tilt:0.05, label:'Testes\nSagrados'         }, // TDD by Kent Beck

  // fileira 2 — Grimórios do Poder
  { row:2, w:0.18, h:0.70, spine:0x882200, cover:0x661100, tilt:0.0,  label:'Computador\nPrimordial'   }, // SICP
  { row:2, w:0.15, h:0.66, spine:0x1a3388, cover:0x0d2266, tilt:0.0,  label:'Hackers\ne Profetas'      }, // Hackers & Painters
  { row:2, w:0.13, h:0.72, spine:0x997700, cover:0x775500, tilt:-0.05,label:'Mente\nBrilhante'         }, // A Mind for Numbers
  { row:2, w:0.17, h:0.64, spine:0x228844, cover:0x116622, tilt:0.0,  label:'Phoenix\nProject'         }, // The Phoenix Project
  { row:2, w:0.12, h:0.68, spine:0x772299, cover:0x551177, tilt:0.08, label:'Segredos\nCriptografia'   }, // Applied Cryptography
  { row:2, w:0.19, h:0.71, spine:0xbb4400, cover:0x993300, tilt:0.0,  label:'Arte da\nGuerra Digital'  }, // The Art of War (dev ed)
  { row:2, w:0.14, h:0.63, spine:0x228899, cover:0x115566, tilt:0.0,  label:'Unix\nAncestral'          }, // The Unix Programming Env
];

// Símbolos únicos por livro para a lombada
const bookSymbols = [
  '⚔','🜁','☽','∞','⚗','Ω','ψ',   // fileira 0
  '⛧','✦','🜂','☿','⚙','🜄','⚖',   // fileira 1
  '⚡','☠','🜃','⟁','🝊','⚔','🜁',  // fileira 2
];
const runesets = ['ᚱᚷᛟ','ᚦᚨᛈ','ᛉᛊᚱ','ᚷᛟᚦ','ᚨᛈᛉ','ᛊᚱᚷ','ᛟᚦᚨ'];

// Helper: parse hex color to rgb
function hexToRgb(h){ const n=parseInt(h.toString(16).padStart(6,'0'),16); return [(n>>16)&255,(n>>8)&255,n&255]; }
// Helper: lighten/darken hex
function colorMix(h, amt){ const [r,g,b]=hexToRgb(h); return `rgb(${Math.min(255,r+amt)},${Math.min(255,g+amt)},${Math.min(255,b+amt)})`; }

function makeSpineTexture(b, bi) {
  const CW = 192, CH = 640;
  const tc = document.createElement('canvas');
  tc.width = CW; tc.height = CH;
  const c = tc.getContext('2d');

  const [sr,sg,sb] = hexToRgb(b.spine);
  const [cr,cg,cb] = hexToRgb(b.cover);
  const spineCol  = `rgb(${sr},${sg},${sb})`;
  const coverCol  = `rgb(${cr},${cg},${cb})`;
  const spineLight= `rgb(${Math.min(255,sr+60)},${Math.min(255,sg+60)},${Math.min(255,sb+60)})`;
  const spineDark = `rgb(${Math.max(0,sr-40)},${Math.max(0,sg-40)},${Math.max(0,sb-40)})`;

  // ── FUNDO COURO RICO ────────────────────────────
  // Gradiente principal simulando curvatura da lombada
  const bgG = c.createLinearGradient(0,0,CW,0);
  bgG.addColorStop(0, spineDark);
  bgG.addColorStop(0.12, spineLight);
  bgG.addColorStop(0.35, spineCol);
  bgG.addColorStop(0.5, spineLight);
  bgG.addColorStop(0.65, spineCol);
  bgG.addColorStop(0.88, spineDark);
  bgG.addColorStop(1, `rgb(${Math.max(0,sr-60)},${Math.max(0,sg-60)},${Math.max(0,sb-60)})`);
  c.fillStyle = bgG; c.fillRect(0,0,CW,CH);

  // Textura couro — grid de losangos sutis
  c.save();
  c.globalAlpha = 0.07;
  c.strokeStyle = '#000';
  c.lineWidth = 0.8;
  for(let iy=0; iy<CH; iy+=12){
    c.beginPath(); c.moveTo(0,iy); c.lineTo(CW,iy); c.stroke();
  }
  for(let ix=0; ix<CW; ix+=12){
    c.beginPath(); c.moveTo(ix,0); c.lineTo(ix,CH); c.stroke();
  }
  c.restore();

  // Poros do couro (ruído fino)
  c.save();
  c.globalAlpha = 0.04;
  for(let py=0; py<CH; py+=4){
    for(let px=0; px<CW; px+=4){
      if(Math.random()>0.6){ c.fillStyle='#000'; c.fillRect(px,py,1,1); }
    }
  }
  c.restore();

  // ── BORDAS LATERAIS — encadernação dourada ──────
  // Borda esquerda: 3 faixas
  [[0,3,'rgba(80,55,0,0.9)'],[3,6,'rgba(220,165,30,0.95)'],[6,9,'rgba(255,225,100,0.8)'],[9,11,'rgba(180,130,15,0.6)']].forEach(([x1,x2,col])=>{
    c.fillStyle=col; c.fillRect(x1,0,x2-x1,CH);
  });
  // Borda direita: espelho
  [[CW-11,CW-9,'rgba(180,130,15,0.6)'],[CW-9,CW-6,'rgba(255,225,100,0.8)'],[CW-6,CW-3,'rgba(220,165,30,0.95)'],[CW-3,CW,'rgba(80,55,0,0.9)']].forEach(([x1,x2,col])=>{
    c.fillStyle=col; c.fillRect(x1,0,x2-x1,CH);
  });

  // ── CABEÇADA (headband) topo e base ─────────────
  [0, CH-22].forEach((y0,si) => {
    // Bloco principal dourado
    const hg = c.createLinearGradient(0,y0,0,y0+22);
    hg.addColorStop(0,'rgba(255,215,60,0.95)');
    hg.addColorStop(0.4,'rgba(200,150,20,0.9)');
    hg.addColorStop(0.7,'rgba(240,190,40,0.85)');
    hg.addColorStop(1,'rgba(160,110,10,0.8)');
    c.fillStyle=hg; c.fillRect(0,y0,CW,22);
    // Faixa colorida da cabeçada (cor do livro)
    c.fillStyle=`rgba(${sr},${sg},${sb},0.7)`; c.fillRect(11,y0+6,CW-22,10);
    // Linha de separação
    c.fillStyle='rgba(255,240,140,0.9)'; c.fillRect(0,si===0?y0+21:y0,CW,1);
    // Runas na cabeçada
    c.fillStyle='rgba(255,240,160,0.8)';
    c.font='bold 10px serif'; c.textAlign='center'; c.textBaseline='middle';
    c.fillText(runesets[bi%runesets.length], CW/2, y0+11);
  });

  // ── NERVURAS (ribbing) — 3 nervuras de encadernação ──
  const ribYs = [CH*0.28, CH*0.46, CH*0.64];
  ribYs.forEach(ry => {
    // Sombra abaixo
    c.fillStyle='rgba(0,0,0,0.4)'; c.fillRect(0,ry+8,CW,5);
    // Nervura principal
    const ribG = c.createLinearGradient(0,ry-1,0,ry+9);
    ribG.addColorStop(0,'rgba(255,220,80,0.95)');
    ribG.addColorStop(0.3,'rgba(200,150,20,0.9)');
    ribG.addColorStop(0.7,'rgba(240,190,40,0.85)');
    ribG.addColorStop(1,'rgba(160,110,10,0.8)');
    c.fillStyle=ribG; c.fillRect(0,ry-1,CW,10);
    // Highlight no topo
    c.fillStyle='rgba(255,245,180,0.6)'; c.fillRect(11,ry-1,CW-22,2);
    // Ornamentos nas extremidades da nervura
    [12, CW-12].forEach(rx => {
      c.save(); c.translate(rx,ry+4); c.rotate(Math.PI/4);
      c.fillStyle='rgba(255,230,100,0.9)'; c.fillRect(-5,-5,10,10);
      c.fillStyle=spineCol; c.fillRect(-2.5,-2.5,5,5);
      c.restore();
    });
  });

  // ── SEÇÕES entre nervuras ─────────────────────────
  // Secção 1 (topo): ornamento estrela
  const s1y = (CH*0.28)/2 + 22;
  // Estrela/rosa dos ventos
  c.save(); c.translate(CW/2, s1y);
  for(let p=0;p<8;p++){
    c.save(); c.rotate(p*Math.PI/4);
    const pg = c.createLinearGradient(0,-18,0,18);
    pg.addColorStop(0,'rgba(255,220,80,0.0)');
    pg.addColorStop(0.4,'rgba(255,220,80,0.7)');
    pg.addColorStop(1,'rgba(255,220,80,0.0)');
    c.fillStyle=pg; c.fillRect(-2,-18,4,36); c.restore();
  }
  // Centro da estrela
  const stG = c.createRadialGradient(0,0,0,0,0,10);
  stG.addColorStop(0,'rgba(255,240,180,1)');
  stG.addColorStop(0.5,'rgba(220,170,40,0.9)');
  stG.addColorStop(1,'rgba(180,130,10,0.5)');
  c.fillStyle=stG; c.beginPath(); c.arc(0,0,10,0,Math.PI*2); c.fill();
  c.restore();

  // Seção 2 (meio): medallion com símbolo
  const s2y = CH*0.37;
  // Anel triplo
  [[32,'rgba(255,220,80,0.3)'],[28,'rgba(255,210,60,0.6)'],[22,'rgba(255,200,40,0.9)']].forEach(([r,col])=>{
    c.strokeStyle=col; c.lineWidth= r===22?2.5:1.2;
    c.beginPath(); c.arc(CW/2,s2y,r,0,Math.PI*2); c.stroke();
  });
  // Raios entre anéis 2 e 3
  for(let r=0;r<12;r++){
    const a=r*Math.PI/6;
    c.strokeStyle='rgba(255,210,60,0.4)'; c.lineWidth=0.8;
    c.beginPath();
    c.moveTo(CW/2+Math.cos(a)*23, s2y+Math.sin(a)*23);
    c.lineTo(CW/2+Math.cos(a)*29, s2y+Math.sin(a)*29);
    c.stroke();
  }
  // Fundo medallion
  const medG = c.createRadialGradient(CW/2,s2y,0,CW/2,s2y,21);
  medG.addColorStop(0,'rgba(0,0,0,0.5)');
  medG.addColorStop(0.6,`rgba(${Math.max(0,sr-60)},${Math.max(0,sg-60)},${Math.max(0,sb-60)},0.7)`);
  medG.addColorStop(1,'rgba(0,0,0,0.2)');
  c.fillStyle=medG; c.beginPath(); c.arc(CW/2,s2y,21,0,Math.PI*2); c.fill();
  // Símbolo
  c.fillStyle='rgba(255,235,130,0.98)';
  c.shadowColor=`rgba(255,200,50,0.9)`; c.shadowBlur=12;
  c.font='bold 26px serif'; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(bookSymbols[bi%bookSymbols.length], CW/2, s2y);
  c.shadowBlur=0;

  // ── SEÇÃO TÍTULO (entre nervuras 2 e 3) ──────────
  const titleTop = CH*0.46 + 12;
  const titleBot = CH*0.64 - 2;
  const titleH   = titleBot - titleTop;

  // Fundo da área do título — pergaminho envelhecido
  const parchG = c.createLinearGradient(0,titleTop,0,titleBot);
  parchG.addColorStop(0,'rgba(50,30,5,0.6)');
  parchG.addColorStop(0.2,'rgba(70,45,8,0.5)');
  parchG.addColorStop(0.8,'rgba(70,45,8,0.5)');
  parchG.addColorStop(1,'rgba(50,30,5,0.6)');
  c.fillStyle=parchG; c.fillRect(11,titleTop,CW-22,titleH);

  // Bordas horizontais do título (duplas, ornamentadas)
  [titleTop, titleBot].forEach(ty2 => {
    c.fillStyle='rgba(220,170,30,0.9)'; c.fillRect(11,ty2,CW-22,2);
    c.fillStyle='rgba(255,220,80,0.4)'; c.fillRect(11,ty2+2,CW-22,1);
  });

  // Losangos nas esquinas da área do título
  [[12,titleTop+2],[CW-12,titleTop+2],[12,titleBot-2],[CW-12,titleBot-2]].forEach(([lx2,ly2])=>{
    c.save(); c.translate(lx2,ly2); c.rotate(Math.PI/4);
    c.fillStyle='rgba(255,215,60,0.95)'; c.fillRect(-5,-5,10,10);
    c.fillStyle=spineDark; c.fillRect(-2,-2,4,4);
    c.restore();
  });

  // Título em 2 linhas, rotacionado 90°
  const lines = b.label.split('\n');
  c.save();
  c.translate(CW/2, titleTop + titleH/2);
  c.rotate(-Math.PI/2);
  // Sombra do texto
  c.shadowColor='rgba(0,0,0,0.9)'; c.shadowBlur=4; c.shadowOffsetX=1; c.shadowOffsetY=1;
  if(lines.length===1){
    c.fillStyle='rgba(255,235,160,0.98)';
    c.font='bold italic 20px "Georgia", serif';
    c.textAlign='center'; c.textBaseline='middle';
    c.fillText(lines[0], 0, 0);
  } else {
    c.fillStyle='rgba(255,235,160,0.98)';
    c.font='bold italic 17px "Georgia", serif';
    c.textAlign='center'; c.textBaseline='middle';
    c.fillText(lines[0], 0, -titleH*0.22);
    // Separador entre linhas
    c.fillStyle='rgba(220,170,40,0.7)';
    c.fillRect(-titleH*0.25, -2, titleH*0.5, 1);
    c.fillStyle='rgba(255,235,160,0.9)';
    c.font='italic 14px "Georgia", serif';
    c.fillText(lines[1], 0, titleH*0.22);
  }
  c.shadowBlur=0; c.shadowOffsetX=0; c.shadowOffsetY=0;
  c.restore();

  // ── SEÇÃO INFERIOR: ornamento triplo ─────────────
  const s3y = CH*0.73;
  // Losango triplo encaixado
  [[18,'rgba(255,210,50,0.85)'],[13,'rgba(0,0,0,0.4)'],[8,'rgba(255,225,90,0.9)']].forEach(([sz,col])=>{
    c.save(); c.translate(CW/2,s3y); c.rotate(Math.PI/4);
    c.fillStyle=col; c.fillRect(-sz,-sz,sz*2,sz*2); c.restore();
  });
  // Linhas decorativas saindo do losango
  for(let d=0;d<4;d++){
    const a2=d*Math.PI/2+Math.PI/4;
    c.strokeStyle='rgba(255,210,50,0.5)'; c.lineWidth=1;
    c.beginPath();
    c.moveTo(CW/2+Math.cos(a2)*20, s3y+Math.sin(a2)*20);
    c.lineTo(CW/2+Math.cos(a2)*32, s3y+Math.sin(a2)*32);
    c.stroke();
  }
  // Runa abaixo do losango
  c.fillStyle='rgba(220,170,40,0.7)';
  c.font='11px serif'; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(runesets[(bi+1)%runesets.length], CW/2, s3y+45);

  // ── HIGHLIGHT FINAL (lustre do couro) ────────────
  const shineG = c.createLinearGradient(0,0,CW,0);
  shineG.addColorStop(0,'rgba(255,255,255,0)');
  shineG.addColorStop(0.25,'rgba(255,255,255,0.05)');
  shineG.addColorStop(0.45,'rgba(255,255,255,0.12)');
  shineG.addColorStop(0.55,'rgba(255,255,255,0.04)');
  shineG.addColorStop(1,'rgba(255,255,255,0)');
  c.fillStyle=shineG; c.fillRect(0,0,CW,CH);

  return new THREE.CanvasTexture(tc);
}

function makeCoverTexture(b, bi) {
  const CW = 320, CH = 640;
  const tc = document.createElement('canvas');
  tc.width = CW; tc.height = CH;
  const c = tc.getContext('2d');

  const [sr,sg,sb] = hexToRgb(b.spine);
  const [cr,cg,cb] = hexToRgb(b.cover);
  const spineCol = `rgb(${sr},${sg},${sb})`;
  const coverCol = `rgb(${cr},${cg},${cb})`;
  const coverDark= `rgb(${Math.max(0,cr-50)},${Math.max(0,cg-50)},${Math.max(0,cb-50)})`;

  // ── FUNDO COURO DA CAPA ──────────────────────────
  const bg = c.createLinearGradient(0,0,CW,CH);
  bg.addColorStop(0, coverDark);
  bg.addColorStop(0.3, coverCol);
  bg.addColorStop(0.5, `rgb(${Math.min(255,cr+30)},${Math.min(255,cg+30)},${Math.min(255,cb+30)})`);
  bg.addColorStop(0.7, coverCol);
  bg.addColorStop(1, coverDark);
  c.fillStyle=bg; c.fillRect(0,0,CW,CH);

  // Textura couro fina
  c.save(); c.globalAlpha=0.05; c.strokeStyle='#000'; c.lineWidth=0.5;
  for(let i=0;i<CH;i+=5){ c.beginPath(); c.moveTo(0,i); c.lineTo(CW,i); c.stroke(); }
  for(let i=0;i<CW;i+=5){ c.beginPath(); c.moveTo(i,0); c.lineTo(i,CH); c.stroke(); }
  c.restore();

  // ── MOLDURA TRIPLA ORNAMENTADA ───────────────────
  // Moldura 1 — mais externa
  c.strokeStyle='rgba(80,55,0,0.9)'; c.lineWidth=8;
  c.strokeRect(4,4,CW-8,CH-8);
  // Moldura 2 — dourada
  const borderG = c.createLinearGradient(0,0,CW,CH);
  borderG.addColorStop(0,'rgba(180,120,10,0.9)');
  borderG.addColorStop(0.25,'rgba(255,220,80,0.95)');
  borderG.addColorStop(0.5,'rgba(220,170,30,0.9)');
  borderG.addColorStop(0.75,'rgba(255,220,80,0.95)');
  borderG.addColorStop(1,'rgba(180,120,10,0.9)');
  c.strokeStyle=borderG; c.lineWidth=3;
  c.strokeRect(10,10,CW-20,CH-20);
  // Moldura 3 — interna fina
  c.strokeStyle='rgba(255,230,120,0.5)'; c.lineWidth=1.5;
  c.strokeRect(16,16,CW-32,CH-32);
  // Moldura 4 — mais interna pontilhada
  c.setLineDash([4,3]); c.strokeStyle='rgba(220,170,40,0.35)'; c.lineWidth=1;
  c.strokeRect(22,22,CW-44,CH-44); c.setLineDash([]);

  // ── ORNAMENTOS DOS CANTOS ─────────────────────────
  [[14,14,1],[14,CH-14,-1],[CW-14,14,1],[CW-14,CH-14,-1]].forEach(([cx2,cy2,flip])=>{
    c.save(); c.translate(cx2,cy2);
    // Losango principal
    c.rotate(Math.PI/4);
    [20,15,10,5].forEach((sz,li)=>{
      c.fillStyle=['rgba(220,165,20,0.95)','rgba(0,0,0,0.4)','rgba(255,215,60,0.9)',coverDark][li];
      c.fillRect(-sz,-sz,sz*2,sz*2);
    });
    c.rotate(-Math.PI/4);
    // Linhas L saindo do canto
    c.strokeStyle='rgba(220,165,20,0.7)'; c.lineWidth=1.5;
    [[0,22],[22,0]].forEach(([lx,ly])=>{
      c.beginPath(); c.moveTo(flip*20,flip===1?20:20); c.lineTo(flip*lx,ly); c.stroke();
    });
    c.restore();
  });

  // ── ILUSTRAÇÃO CENTRAL — mandala ornamental ──────
  const mcx=CW/2, mcy=CH*0.38;

  // Halo externo suave
  const haloG = c.createRadialGradient(mcx,mcy,0,mcx,mcy,90);
  haloG.addColorStop(0,`rgba(${sr},${sg},${sb},0.0)`);
  haloG.addColorStop(0.5,`rgba(${sr},${sg},${sb},0.12)`);
  haloG.addColorStop(0.8,`rgba(${sr},${sg},${sb},0.2)`);
  haloG.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=haloG; c.beginPath(); c.arc(mcx,mcy,90,0,Math.PI*2); c.fill();

  // Anéis concêntricos
  [[78,'rgba(180,120,10,0.4)',1],[72,'rgba(255,215,60,0.7)',1.5],[60,'rgba(220,170,30,0.5)',1],
   [54,'rgba(255,215,60,0.8)',2],[40,'rgba(180,120,10,0.5)',1],[34,'rgba(255,215,60,0.9)',2]].forEach(([r,col,lw])=>{
    c.strokeStyle=col; c.lineWidth=lw;
    c.beginPath(); c.arc(mcx,mcy,r,0,Math.PI*2); c.stroke();
  });

  // Pétalas de mandala (8)
  for(let p=0;p<8;p++){
    c.save(); c.translate(mcx,mcy); c.rotate(p*Math.PI/4);
    const petalG = c.createLinearGradient(0,-72,0,-34);
    petalG.addColorStop(0,'rgba(255,215,60,0.0)');
    petalG.addColorStop(0.3,'rgba(255,215,60,0.3)');
    petalG.addColorStop(1,'rgba(255,215,60,0.0)');
    c.fillStyle=petalG;
    c.beginPath(); c.moveTo(0,-34); c.bezierCurveTo(12,-50,12,-70,0,-72);
    c.bezierCurveTo(-12,-70,-12,-50,0,-34); c.fill();
    // Ponto no fim da pétala
    c.fillStyle='rgba(255,215,60,0.6)';
    c.beginPath(); c.arc(0,-70,2,0,Math.PI*2); c.fill();
    c.restore();
  }

  // Estrela de 12 pontas (2 hexágonos rotacionados)
  [0, Math.PI/6].forEach(rot => {
    c.save(); c.translate(mcx,mcy); c.rotate(rot);
    c.strokeStyle='rgba(255,210,50,0.55)'; c.lineWidth=1;
    c.beginPath();
    for(let v=0;v<6;v++){
      const a2=v*Math.PI/3;
      v===0 ? c.moveTo(Math.cos(a2)*52,Math.sin(a2)*52) : c.lineTo(Math.cos(a2)*52,Math.sin(a2)*52);
    }
    c.closePath(); c.stroke();
    c.restore();
  });

  // Raios do medallion
  for(let r=0;r<16;r++){
    const a2=r*Math.PI/8;
    c.strokeStyle=`rgba(255,210,50,${r%2===0?0.4:0.2})`; c.lineWidth=0.8;
    c.beginPath();
    c.moveTo(mcx+Math.cos(a2)*35, mcy+Math.sin(a2)*35);
    c.lineTo(mcx+Math.cos(a2)*54, mcy+Math.sin(a2)*54);
    c.stroke();
  }

  // Fundo do medallion central
  const innerG = c.createRadialGradient(mcx,mcy,0,mcx,mcy,32);
  innerG.addColorStop(0,`rgba(${Math.max(0,cr-30)},${Math.max(0,cg-30)},${Math.max(0,cb-30)},0.95)`);
  innerG.addColorStop(0.7,`rgba(${Math.max(0,cr-60)},${Math.max(0,cg-60)},${Math.max(0,cb-60)},0.9)`);
  innerG.addColorStop(1,'rgba(0,0,0,0.3)');
  c.fillStyle=innerG; c.beginPath(); c.arc(mcx,mcy,32,0,Math.PI*2); c.fill();

  // Símbolo central
  c.fillStyle='rgba(255,235,140,0.99)';
  c.shadowColor='rgba(255,200,50,0.95)'; c.shadowBlur=18;
  c.font='bold 42px serif'; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(bookSymbols[bi%bookSymbols.length], mcx, mcy);
  c.shadowBlur=0;

  // ── FAIXA DO TÍTULO ──────────────────────────────
  const tTop=CH*0.64, tH=70;
  // Fundo da faixa — pergaminho escuro
  const faixaG = c.createLinearGradient(0,tTop,0,tTop+tH);
  faixaG.addColorStop(0,'rgba(30,15,2,0.8)');
  faixaG.addColorStop(0.3,'rgba(50,28,4,0.75)');
  faixaG.addColorStop(0.7,'rgba(50,28,4,0.75)');
  faixaG.addColorStop(1,'rgba(30,15,2,0.8)');
  c.fillStyle=faixaG; c.fillRect(22,tTop,CW-44,tH);
  // Bordas da faixa
  c.fillStyle='rgba(220,165,20,0.9)'; c.fillRect(22,tTop,CW-44,2);
  c.fillStyle='rgba(255,220,80,0.4)'; c.fillRect(22,tTop+2,CW-44,1);
  c.fillStyle='rgba(220,165,20,0.9)'; c.fillRect(22,tTop+tH-2,CW-44,2);
  c.fillStyle='rgba(255,220,80,0.4)'; c.fillRect(22,tTop+tH-3,CW-44,1);

  // Ornamento central na faixa — losango pequeno
  c.save(); c.translate(CW/2, tTop); c.rotate(Math.PI/4);
  c.fillStyle='rgba(255,215,60,0.95)'; c.fillRect(-6,-6,12,12);
  c.fillStyle=coverDark; c.fillRect(-2.5,-2.5,5,5);
  c.restore();
  c.save(); c.translate(CW/2, tTop+tH); c.rotate(Math.PI/4);
  c.fillStyle='rgba(255,215,60,0.95)'; c.fillRect(-6,-6,12,12);
  c.fillStyle=coverDark; c.fillRect(-2.5,-2.5,5,5);
  c.restore();

  // Texto do título
  const lines2=b.label.split('\n');
  c.fillStyle='rgba(255,235,160,0.98)';
  c.shadowColor='rgba(0,0,0,0.9)'; c.shadowBlur=6;
  c.textAlign='center'; c.textBaseline='middle';
  if(lines2.length===1){
    c.font='bold italic 22px "Georgia",serif';
    c.fillText(lines2[0], CW/2, tTop+tH/2);
  } else {
    c.font='bold italic 19px "Georgia",serif';
    c.fillText(lines2[0], CW/2, tTop+tH*0.34);
    c.font='italic 15px "Georgia",serif';
    c.fillStyle='rgba(220,200,130,0.9)';
    c.fillText(lines2[1], CW/2, tTop+tH*0.70);
  }
  c.shadowBlur=0;

  // ── ÁREA INFERIOR — runas e lacre ────────────────
  const botY = tTop+tH+16;
  // Linha de runas
  c.fillStyle='rgba(200,150,20,0.6)';
  c.font='11px serif'; c.textAlign='center'; c.textBaseline='middle';
  c.fillText('✦ '+runesets[bi%runesets.length]+' ✦', CW/2, botY+8);
  // Pequeno lacre circular
  const sealG = c.createRadialGradient(CW/2, botY+30,0, CW/2, botY+30,14);
  sealG.addColorStop(0,`rgba(${sr},${sg},${sb},0.9)`);
  sealG.addColorStop(0.6,`rgba(${Math.max(0,sr-30)},${Math.max(0,sg-30)},${Math.max(0,sb-30)},0.8)`);
  sealG.addColorStop(1,'rgba(0,0,0,0.3)');
  c.fillStyle=sealG; c.beginPath(); c.arc(CW/2, botY+30, 14, 0, Math.PI*2); c.fill();
  c.strokeStyle='rgba(255,215,60,0.7)'; c.lineWidth=1.5;
  c.beginPath(); c.arc(CW/2, botY+30, 14, 0, Math.PI*2); c.stroke();
  c.fillStyle='rgba(255,230,120,0.85)';
  c.font='12px serif'; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(bookSymbols[(bi+3)%bookSymbols.length], CW/2, botY+30);

  // ── LUSTRE FINAL DA CAPA ──────────────────────────
  const shine = c.createLinearGradient(0,0,CW,CH);
  shine.addColorStop(0,'rgba(255,255,255,0.10)');
  shine.addColorStop(0.3,'rgba(255,255,255,0.04)');
  shine.addColorStop(0.6,'rgba(255,255,255,0.08)');
  shine.addColorStop(1,'rgba(255,255,255,0.0)');
  c.fillStyle=shine; c.fillRect(0,0,CW,CH);

  return new THREE.CanvasTexture(tc);
}

// Agrupa por fileira e posiciona
const rowBooks = [[], [], []];
booksData.forEach(b => rowBooks[b.row].push(b));

rowBooks.forEach((books, ri) => {
  const baseY = rowYs[ri];
  const totalW = books.reduce((s,b) => s + b.w + 0.03, 0);
  let xPos = -totalW / 2 + books[0].w / 2;

  books.forEach((b, bi) => {
    const globalBi = ri * 7 + bi;
    const spineTex  = makeSpineTexture(b, globalBi);
    const coverTex  = makeCoverTexture(b, globalBi);

    const mSpineB   = new THREE.MeshStandardMaterial({ map: spineTex, roughness: 0.5, metalness: 0.12 });
    const mCoverFB  = new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.55, metalness: 0.08 });
    const mCoverBk  = new THREE.MeshStandardMaterial({ color: b.cover, roughness: 0.65 });
    const mGoldB    = new THREE.MeshStandardMaterial({ color: 0xe0b020, emissive: 0xc09010, emissiveIntensity: 0.35, metalness: 0.98, roughness: 0.04 });
    const mGoldDimB = new THREE.MeshStandardMaterial({ color: 0xb08010, metalness: 0.9, roughness: 0.12 });
    const mPageEdge = new THREE.MeshStandardMaterial({ color: 0xf0e4c0, roughness: 0.92 });
    const mPageAged = new THREE.MeshStandardMaterial({ color: 0xd8c898, roughness: 0.95 });

    const bx = xPos;
    const by = baseY + 0.055 + b.h / 2;

    const bookG = new THREE.Group();
    bookG.position.set(bx, by, 0);
    bookG.rotation.z = b.tilt;
    shelfGroup.add(bookG);

    // ── CORPO PRINCIPAL ────────────────────────────
    // Lombada (frente — visível)
    const body = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, 0.30), mSpineB);
    bookG.add(body);

    // Capa frontal com textura
    const coverF = new THREE.Mesh(new THREE.BoxGeometry(b.w - 0.008, b.h - 0.008, 0.014), mCoverFB);
    coverF.position.z = 0.157; bookG.add(coverF);

    // Capa traseira
    const coverBk = new THREE.Mesh(new THREE.BoxGeometry(b.w - 0.008, b.h - 0.008, 0.014), mCoverBk);
    coverBk.position.z = -0.157; bookG.add(coverBk);

    // Miolo das páginas (3 camadas — envelhecido)
    const pages = new THREE.Mesh(new THREE.BoxGeometry(0.020, b.h - 0.018, 0.268), mPageEdge);
    pages.position.x = b.w/2 - 0.010; bookG.add(pages);
    // Linha do meio das páginas (mais escura)
    const pagesMid = new THREE.Mesh(new THREE.BoxGeometry(0.004, b.h - 0.025, 0.266), mPageAged);
    pagesMid.position.x = b.w/2 + 0.001; bookG.add(pagesMid);

    // ── TOPO e BASE ────────────────────────────────
    // Topo dourado (headband)
    const topG = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.005, 0.016, 0.308), mGoldB);
    topG.position.y = b.h/2 + 0.008; bookG.add(topG);
    // Detalhe: faixa colorida no topo (headband real)
    const headband = new THREE.Mesh(new THREE.BoxGeometry(b.w - 0.02, 0.010, 0.012), 
      new THREE.MeshStandardMaterial({ color: b.spine, emissive: b.spine, emissiveIntensity: 0.3 }));
    headband.position.set(0, b.h/2 + 0.005, 0.155); bookG.add(headband);

    // Base dourada
    const botG = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.005, 0.010, 0.308), mGoldB);
    botG.position.y = -b.h/2 - 0.005; bookG.add(botG);

    // ── DETALHES 3D NA LOMBADA ─────────────────────
    // Friso superior duplo
    [b.h*0.38, b.h*0.37].forEach((fy, fi) => {
      const fr = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.003, fi===0?0.010:0.005, 0.308), fi===0?mGoldB:mGoldDimB);
      fr.position.y = fy; bookG.add(fr);
    });
    // Friso inferior duplo
    [-b.h*0.38+0.01, -b.h*0.37+0.01].forEach((fy, fi) => {
      const fr = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.003, fi===0?0.010:0.005, 0.308), fi===0?mGoldB:mGoldDimB);
      fr.position.y = fy; bookG.add(fr);
    });

    // Frisos da zona do título (área central)
    [b.h*0.14, -b.h*0.08].forEach(fy => {
      const fr = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.002, 0.006, 0.306), mGoldDimB);
      fr.position.y = fy; bookG.add(fr);
    });

    // Ornamento no topo da lombada — estrela/losango
    const ornT = new THREE.Mesh(new THREE.BoxGeometry(b.w*0.45, b.w*0.45, 0.312), mGoldB);
    ornT.position.y = b.h*0.26; ornT.rotation.z = Math.PI/4; bookG.add(ornT);
    const ornTi = new THREE.Mesh(new THREE.BoxGeometry(b.w*0.26, b.w*0.26, 0.315), mCoverBk);
    ornTi.position.y = b.h*0.26; ornTi.rotation.z = Math.PI/4; bookG.add(ornTi);
    const ornTc = new THREE.Mesh(new THREE.BoxGeometry(b.w*0.14, b.w*0.14, 0.318), mGoldB);
    ornTc.position.y = b.h*0.26; ornTc.rotation.z = Math.PI/4; bookG.add(ornTc);

    // Ornamento inferior da lombada — losango triplo
    const ornB = new THREE.Mesh(new THREE.BoxGeometry(b.w*0.42, b.w*0.42, 0.312), mGoldB);
    ornB.position.y = -b.h*0.26; ornB.rotation.z = Math.PI/4; bookG.add(ornB);
    const ornBi = new THREE.Mesh(new THREE.BoxGeometry(b.w*0.24, b.w*0.24, 0.315), mCoverBk);
    ornBi.position.y = -b.h*0.26; ornBi.rotation.z = Math.PI/4; bookG.add(ornBi);
    const ornBc = new THREE.Mesh(new THREE.BoxGeometry(b.w*0.12, b.w*0.12, 0.318), mGoldB);
    ornBc.position.y = -b.h*0.26; ornBc.rotation.z = Math.PI/4; bookG.add(ornBc);

    // Nervuras na lombada (ribbing — detalhe de encadernação real)
    [-b.h*0.10, b.h*0.03].forEach(ry => {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.008, 0.018, 0.305), mGoldDimB);
      rib.position.y = ry; bookG.add(rib);
      // Sombra abaixo da nervura
      const ribS = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.006, 0.006, 0.306),
        new THREE.MeshStandardMaterial({color:0x1a0a00, roughness:1}));
      ribS.position.y = ry - 0.012; bookG.add(ribS);
    });

    // ── MARCADOR DE PÁGINA ─────────────────────────
    if (bi % 3 === 0) {
      const mkColors = [0xcc1111, 0x1144cc, 0x119944, 0xcc9900, 0x991188];
      const mkCol = mkColors[bi % mkColors.length];
      const mkMat = new THREE.MeshStandardMaterial({ color: mkCol, roughness: 0.5, emissive: mkCol, emissiveIntensity: 0.1 });
      // Ribbon principal
      const mk = new THREE.Mesh(new THREE.BoxGeometry(0.016, b.h*0.22, 0.007), mkMat);
      mk.position.set(b.w*0.20, b.h/2 + b.h*0.11, SD/2 - 0.09);
      bookG.add(mk);
      // Ponta cortada em V
      const mkT = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.020, 0.007), mkMat);
      mkT.position.set(b.w*0.20, b.h/2 + b.h*0.22 + 0.010, SD/2 - 0.09);
      mkT.rotation.z = Math.PI/4; bookG.add(mkT);
      // Segundo ribbon (mais fino, diferente posição)
      if (bi % 6 === 0) {
        const mk2 = new THREE.Mesh(new THREE.BoxGeometry(0.010, b.h*0.15, 0.007), 
          new THREE.MeshStandardMaterial({color:0xd4a017, roughness:0.5}));
        mk2.position.set(-b.w*0.15, b.h/2 + b.h*0.075, SD/2 - 0.09);
        bookG.add(mk2);
      }
    }

    // ── FECHOS METÁLICOS (em alguns livros) ────────
    if (bi % 4 === 1) {
      [0.18, -0.18].forEach(fy => {
        // Fecho
        const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.030, 0.010), mGoldB);
        clasp.position.set(b.w/2 + 0.011, fy, SD/2 - 0.05);
        bookG.add(clasp);
        // Detalhe do fecho
        const claspD = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.014, 0.012),
          new THREE.MeshStandardMaterial({color:0x1a0a00, roughness:0.8}));
        claspD.position.set(b.w/2 + 0.011, fy, SD/2 - 0.04);
        bookG.add(claspD);
      });
    }

    xPos += b.w + 0.03;
  });
});

// ── OBJETOS DECORATIVOS NA PRATELEIRA ─────────────

// helper local para adicionar ao grupo
function gAdd(group, geo, mat, x, y, z, rx, ry, rz) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x||0, y||0, z||0);
  if(rx) m.rotation.x = rx;
  if(ry) m.rotation.y = ry;
  if(rz) m.rotation.z = rz;
  group.add(m); return m;
}

// ── VELA MÁGICA (fileira do topo, lado direito) ───
const candleG = new THREE.Group();
candleG.position.set(0.85, rowYs[2] + 0.055 + 0.20, 0.02);
shelfGroup.add(candleG);

const mWax    = new THREE.MeshStandardMaterial({ color: 0xf5f0e8, roughness: 0.9 });
const mWick   = new THREE.MeshStandardMaterial({ color: 0x2a1500, roughness: 1 });
const mFlame  = new THREE.MeshStandardMaterial({ color: 0xff9900, emissive: 0xff6600, emissiveIntensity: 1.5, transparent: true, opacity: 0.9 });
const mFlame2 = new THREE.MeshStandardMaterial({ color: 0xffff00, emissive: 0xffee00, emissiveIntensity: 2.0, transparent: true, opacity: 0.7 });
const mBrass  = new THREE.MeshStandardMaterial({ color: 0xb8860b, emissive: 0x7a5800, emissiveIntensity: 0.2, metalness: 0.9, roughness: 0.1 });

// castiçal
gAdd(candleG, new THREE.CylinderGeometry(0.085,0.10,0.018,20), mBrass,   0,-0.23, 0);
gAdd(candleG, new THREE.CylinderGeometry(0.025,0.075,0.025,16), mBrass,  0,-0.21, 0);
// vela
const candleBody = gAdd(candleG, new THREE.CylinderGeometry(0.042,0.045,0.30,16), mWax, 0,-0.06, 0);
// cera derretida no topo
gAdd(candleG, new THREE.CylinderGeometry(0.052,0.042,0.016,16), mWax,    0, 0.14, 0);
// pavio
gAdd(candleG, new THREE.CylinderGeometry(0.003,0.003,0.038,8), mWick,    0, 0.168,0);
// chama externa
const flame1 = gAdd(candleG, new THREE.ConeGeometry(0.020,0.065,12), mFlame,  0, 0.208,0);
// chama interna (brilhante)
const flame2 = gAdd(candleG, new THREE.ConeGeometry(0.011,0.048,12), mFlame2, 0, 0.218,0);

// luz da vela
const candleLight = new THREE.PointLight(0xff8800, 1.4, 3.0);
candleLight.position.set(0, 0.25, 0);
candleG.add(candleLight);

// ── AMPULHETA (fileira do meio, lado esquerdo) ────
const hourG = new THREE.Group();
hourG.position.set(-0.80, rowYs[1] + 0.055 + 0.22, 0.02);
shelfGroup.add(hourG);

const mGlass = new THREE.MeshStandardMaterial({ color: 0xaaddee, transparent: true, opacity: 0.42, roughness: 0.1, metalness: 0.15 });
const mSand  = new THREE.MeshStandardMaterial({ color: 0xd4a017, emissive: 0xd4a017, emissiveIntensity: 0.35, roughness: 0.9 });
const mFrame = new THREE.MeshStandardMaterial({ color: 0x8b6914, metalness: 0.85, roughness: 0.12 });

gAdd(hourG, new THREE.CylinderGeometry(0.072,0.072,0.016,20), mFrame, 0, 0.185, 0);
gAdd(hourG, new THREE.CylinderGeometry(0.072,0.072,0.016,20), mFrame, 0,-0.185, 0);
for (let ci = 0; ci < 4; ci++) {
  const a = ci * Math.PI/2 + Math.PI/4;
  gAdd(hourG, new THREE.CylinderGeometry(0.009,0.009,0.37,8), mFrame,
    Math.cos(a)*0.055, 0, Math.sin(a)*0.055);
}
// vidro — cone superior
gAdd(hourG, new THREE.ConeGeometry(0.062,0.165,16), mGlass,  0,  0.077, 0);
// vidro — cone inferior (invertido)
const coneBot = gAdd(hourG, new THREE.ConeGeometry(0.062,0.165,16), mGlass, 0,-0.077, 0);
coneBot.rotation.x = Math.PI;
// areia acumulada no fundo
const sandBot = gAdd(hourG, new THREE.ConeGeometry(0.052,0.09,16), mSand,  0,-0.12, 0);
sandBot.rotation.x = Math.PI;

// ── CRÂNIO DECORATIVO (fileira de baixo, lado direito) ──
const skullG = new THREE.Group();
skullG.position.set(0.80, rowYs[0] + 0.055 + 0.13, 0.04);
shelfGroup.add(skullG);

const mBone     = new THREE.MeshStandardMaterial({ color: 0xddd5b0, roughness: 0.65 });
const mEyeHole  = new THREE.MeshStandardMaterial({ color: 0x0a0500, roughness: 1 });
const mGoldSkull= new THREE.MeshStandardMaterial({ color: 0xc9a84c, emissive: 0xc9a84c, emissiveIntensity: 0.4, metalness: 0.9, roughness: 0.1 });

gAdd(skullG, new THREE.SphereGeometry(0.095, 18, 14), mBone, 0, 0, 0);
// mandíbula
gAdd(skullG, new THREE.BoxGeometry(0.115,0.042,0.085), mBone, 0,-0.088,0.018);
// dentes
[-0.03,0,0.03].forEach(tx => {
  gAdd(skullG, new THREE.BoxGeometry(0.018,0.022,0.012), mBone, tx,-0.10,0.048);
});
// órbitas
[-0.033, 0.033].forEach(ex => {
  gAdd(skullG, new THREE.SphereGeometry(0.024,14,10), mEyeHole, ex, 0.012, 0.082);
});
// coroa dourada
gAdd(skullG, new THREE.CylinderGeometry(0.07,0.08,0.025,20), mGoldSkull, 0, 0.085, 0);
for (let pi = 0; pi < 5; pi++) {
  const pa = pi * Math.PI*2/5;
  gAdd(skullG, new THREE.BoxGeometry(0.012,0.028,0.012), mGoldSkull,
    Math.cos(pa)*0.068, 0.105, Math.sin(pa)*0.068);
}

// ─── [5] GATINHO DORMINDO ───────────────────────────
(function buildCat() {
  const CW = 220, CH = 160;
  const cv = document.createElement('canvas');
  cv.width = CW; cv.height = CH;
  const g = cv.getContext('2d');

  // ── corpo enrolado ──
  g.save();
  g.translate(110, 100);

  // sombra suave no chão
  g.fillStyle = 'rgba(0,0,0,0.18)';
  g.beginPath();
  g.ellipse(4, 38, 62, 12, 0, 0, Math.PI*2);
  g.fill();

  // corpo principal (elipse laranja)
  var bodyGrd = g.createRadialGradient(-10, -10, 5, 0, 5, 58);
  bodyGrd.addColorStop(0, '#f5c07a');
  bodyGrd.addColorStop(0.6, '#e8962e');
  bodyGrd.addColorStop(1,   '#c07020');
  g.fillStyle = bodyGrd;
  g.beginPath();
  g.ellipse(0, 12, 58, 36, -0.12, 0, Math.PI*2);
  g.fill();

  // listras no corpo
  g.strokeStyle = 'rgba(160,80,10,0.35)';
  g.lineWidth = 3.5;
  g.lineCap = 'round';
  [[-30,2,-18,22],[-8,-4,-2,20],[14,-6,16,18]].forEach(function(l){
    g.beginPath(); g.moveTo(l[0],l[1]); g.lineTo(l[2],l[3]); g.stroke();
  });

  // barriga clara
  var bellyGrd = g.createRadialGradient(0, 18, 2, 0, 18, 28);
  bellyGrd.addColorStop(0, 'rgba(255,240,200,0.7)');
  bellyGrd.addColorStop(1, 'rgba(255,240,200,0)');
  g.fillStyle = bellyGrd;
  g.beginPath();
  g.ellipse(0, 20, 28, 18, 0, 0, Math.PI*2);
  g.fill();

  // rabo enrolado
  g.strokeStyle = '#e8962e';
  g.lineWidth = 9;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(46, 20);
  g.bezierCurveTo(70, -5, 72, 30, 55, 35);
  g.bezierCurveTo(44, 38, 38, 30, 48, 26);
  g.stroke();
  g.strokeStyle = '#f5c07a';
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(46, 20);
  g.bezierCurveTo(70, -5, 72, 30, 55, 35);
  g.stroke();

  // patas dianteiras
  g.fillStyle = '#e8962e';
  g.beginPath(); g.ellipse(-38, 32, 14, 9, -0.2, 0, Math.PI*2); g.fill();
  g.beginPath(); g.ellipse(-16, 35, 13, 8, 0.1,  0, Math.PI*2); g.fill();
  g.fillStyle = '#f5c07a';
  g.beginPath(); g.ellipse(-38, 33, 10, 6, -0.2, 0, Math.PI*2); g.fill();
  g.beginPath(); g.ellipse(-16, 36, 9,  5, 0.1,  0, Math.PI*2);  g.fill();

  // cabeça
  var headGrd = g.createRadialGradient(-38, -22, 3, -38, -18, 32);
  headGrd.addColorStop(0, '#f5c07a');
  headGrd.addColorStop(0.7, '#e8962e');
  headGrd.addColorStop(1,   '#c07020');
  g.fillStyle = headGrd;
  g.beginPath();
  g.ellipse(-38, -16, 30, 26, 0.15, 0, Math.PI*2);
  g.fill();

  // orelhas
  function ear(ex, ey, rot) {
    g.save(); g.translate(ex, ey); g.rotate(rot);
    g.fillStyle = '#c07020';
    g.beginPath(); g.moveTo(0,-18); g.lineTo(-11,4); g.lineTo(11,4); g.closePath(); g.fill();
    g.fillStyle = '#ffaaaa';
    g.beginPath(); g.moveTo(0,-13); g.lineTo(-6,3);  g.lineTo(6,3);  g.closePath(); g.fill();
    g.restore();
  }
  ear(-52, -32, -0.35);
  ear(-24, -34,  0.35);

  // olhos FECHADOS (linhas curvadas dormindo ^^)
  g.strokeStyle = '#5a2a00';
  g.lineWidth = 2.8;
  g.lineCap = 'round';
  // olho esquerdo — curva ^
  g.beginPath();
  g.moveTo(-50, -18); g.quadraticCurveTo(-44, -26, -38, -18); g.stroke();
  // olho direito — curva ^
  g.beginPath();
  g.moveTo(-32, -18); g.quadraticCurveTo(-26, -26, -20, -18); g.stroke();

  // cílios dormindo
  g.lineWidth = 1.8;
  g.beginPath(); g.moveTo(-50,-18); g.lineTo(-54,-22); g.stroke();
  g.beginPath(); g.moveTo(-38,-18); g.lineTo(-36,-23); g.stroke();
  g.beginPath(); g.moveTo(-32,-18); g.lineTo(-30,-23); g.stroke();
  g.beginPath(); g.moveTo(-20,-18); g.lineTo(-16,-22); g.stroke();

  // narizinho
  g.fillStyle = '#ff9999';
  g.beginPath();
  g.ellipse(-35, -10, 5, 3.5, 0, 0, Math.PI*2);
  g.fill();

  // boquinha
  g.strokeStyle = '#c06060';
  g.lineWidth = 1.8;
  g.beginPath();
  g.moveTo(-35, -6);
  g.quadraticCurveTo(-40, -2, -42, -4);
  g.moveTo(-35, -6);
  g.quadraticCurveTo(-30, -2, -28, -4);
  g.stroke();

  // bigodes
  g.strokeStyle = 'rgba(100,60,20,0.55)';
  g.lineWidth = 1.2;
  [[-56,-12,-43,-9],[-58,-9,-43,-9],[-58,-6,-43,-8],
   [-14,-12,-27,-9],[-12,-9,-27,-9],[-12,-6,-27,-8]].forEach(function(w){
    g.beginPath(); g.moveTo(w[0],w[1]); g.lineTo(w[2],w[3]); g.stroke();
  });

  g.restore();

  // Criar sprite Three.js
  var catTex = new THREE.CanvasTexture(cv);
  catTex.needsUpdate = true;
  var catSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: catTex, transparent: true, depthWrite: false
  }));
  catSprite.scale.set(1.4, 1.0, 1);
  // Flutua livremente na cena, na frente da estante
  catSprite.position.set(1.8, -1.6, 1.8);
  scene.add(catSprite);

  // z z Z sprites
  var zData = [
    { letter:'z', size:22, ox: 2.35, oy:-1.15, phase:0,          delay:0   },
    { letter:'z', size:30, ox: 2.55, oy:-0.90, phase:Math.PI*0.6, delay:0.9 },
    { letter:'Z', size:40, ox: 2.78, oy:-0.60, phase:Math.PI*1.2, delay:1.8 },
  ];

  var zSprites = zData.map(function(d) {
    var zc = document.createElement('canvas'); zc.width=80; zc.height=80;
    var zg = zc.getContext('2d');
    zg.font = 'bold ' + d.size + 'px "Cinzel Decorative", serif';
    zg.textAlign = 'center'; zg.textBaseline = 'middle';
    // gradiente azul claro → branco
    var zGrd = zg.createLinearGradient(40,20,40,60);
    zGrd.addColorStop(0, 'rgba(200,235,255,1)');
    zGrd.addColorStop(1, 'rgba(130,190,255,1)');
    zg.fillStyle = zGrd;
    zg.shadowColor = 'rgba(160,210,255,0.9)';
    zg.shadowBlur = 12;
    zg.fillText(d.letter, 40, 42);
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(zc),
      transparent: true, opacity: 0, depthWrite: false
    }));
    sp.scale.set(0.18, 0.18, 1);
    sp.position.set(d.ox, d.oy, 1.8);
    sp.userData = { ox:d.ox, oy:d.oy, phase:d.phase, timer: d.delay * -1 };
    scene.add(sp);
    return sp;
  });

  window._cat = { catSprite: catSprite, zSprites: zSprites };
})();

// ── PEQUENA LUZ AMBIENTE NA ESTANTE ───────────────
const shelfAmbient = new THREE.PointLight(0xf5dea0, 0.7, 5);
shelfAmbient.position.set(0, 0.5, 1.2);
shelfGroup.add(shelfAmbient);

// ─── [6] ESCRITÓRIO ARCANO ──────────────────────────
(function buildFurniture() {

  // ── MATERIAIS COMPARTILHADOS ──────────────────
  const mOak      = new THREE.MeshStandardMaterial({ color: 0x3d1e0a, roughness: 0.78, metalness: 0.04 });
  const mOakLight = new THREE.MeshStandardMaterial({ color: 0x5c2e10, roughness: 0.72, metalness: 0.04 });
  const mOakDark  = new THREE.MeshStandardMaterial({ color: 0x250e04, roughness: 0.85, metalness: 0.03 });
  const mGold     = new THREE.MeshStandardMaterial({ color: 0xc9a84c, emissive: 0xb08030, emissiveIntensity: 0.15, metalness: 0.92, roughness: 0.08 });
  const mGoldDim  = new THREE.MeshStandardMaterial({ color: 0x8a6010, metalness: 0.88, roughness: 0.18 });
  const mInk      = new THREE.MeshStandardMaterial({ color: 0x08060e, roughness: 0.4,  metalness: 0.2 });
  const mPaper    = new THREE.MeshStandardMaterial({ color: 0xf0e0b0, roughness: 0.95, metalness: 0 });
  const mWax      = new THREE.MeshStandardMaterial({ color: 0x8b1a1a, emissive: 0x400808, emissiveIntensity: 0.3, roughness: 0.7 });
  const mGlass    = new THREE.MeshStandardMaterial({ color: 0x203040, transparent: true, opacity: 0.55, roughness: 0.05, metalness: 0.1 });
  const mQuill    = new THREE.MeshStandardMaterial({ color: 0x3a3e40, roughness: 0.65, metalness: 0.08 });
  const mQuillTip = new THREE.MeshStandardMaterial({ color: 0x1a1008, roughness: 0.5, metalness: 0.3 });
  const mLeather  = new THREE.MeshStandardMaterial({ color: 0x2a1204, roughness: 0.92, metalness: 0 });
  const mCandle   = new THREE.MeshStandardMaterial({ color: 0xf0d890, roughness: 0.85 });
  const mFlame    = new THREE.MeshStandardMaterial({ color: 0xff8020, emissive: 0xff6010, emissiveIntensity: 2.0, transparent: true, opacity: 0.92 });
  const mFlameInner = new THREE.MeshStandardMaterial({ color: 0xffff80, emissive: 0xffdd40, emissiveIntensity: 3.0, transparent: true, opacity: 0.85 });
  const mBrass    = new THREE.MeshStandardMaterial({ color: 0xb8860b, metalness: 0.85, roughness: 0.2 });
  const mRune     = new THREE.MeshStandardMaterial({ color: 0x6030a0, emissive: 0x4020a0, emissiveIntensity: 0.6, roughness: 0.4 });

  function add(grp, geo, mat, x, y, z, rx=0, ry=0, rz=0, sx=1, sy=1, sz=1) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.scale.set(sx, sy, sz);
    grp.add(m); return m;
  }

  // ════════════════════════════════════════════
  // MESA DE ESCRIBA — versão detalhada
  const deskG = new THREE.Group();
  deskG.position.set(-2.0, -2.05, 0.6);
  scene.add(deskG);

  const DW = 2.0, DH = 0.095, DD = 0.95;

  // ── TAMPO PRINCIPAL ──────────────────────────
  // Núcleo do tampo
  add(deskG, new THREE.BoxGeometry(DW, DH, DD), mOak, 0, 0, 0);

  // Friso de borda em 4 lados (perfil moldurado)
  // Frente — 3 camadas de moldura
  add(deskG, new THREE.BoxGeometry(DW+0.01, 0.038, 0.018), mOakDark,  0,  DH/2-0.019, DD/2+0.009);
  add(deskG, new THREE.BoxGeometry(DW+0.01, 0.028, 0.012), mOakLight, 0,  DH/2-0.014, DD/2+0.020);
  add(deskG, new THREE.BoxGeometry(DW+0.01, 0.012, 0.010), mOak,      0,  DH/2-0.006, DD/2+0.026);
  // Fundo
  add(deskG, new THREE.BoxGeometry(DW+0.01, 0.038, 0.018), mOakDark,  0,  DH/2-0.019, -DD/2-0.009);
  add(deskG, new THREE.BoxGeometry(DW+0.01, 0.028, 0.012), mOakLight, 0,  DH/2-0.014, -DD/2-0.020);
  // Lados
  add(deskG, new THREE.BoxGeometry(0.018, 0.038, DD+0.01), mOakDark,  -DW/2-0.009, DH/2-0.019, 0);
  add(deskG, new THREE.BoxGeometry(0.012, 0.028, DD+0.01), mOakLight, -DW/2-0.021, DH/2-0.014, 0);
  add(deskG, new THREE.BoxGeometry(0.018, 0.038, DD+0.01), mOakDark,   DW/2+0.009, DH/2-0.019, 0);
  add(deskG, new THREE.BoxGeometry(0.012, 0.028, DD+0.01), mOakLight,  DW/2+0.021, DH/2-0.014, 0);

  // Faixa dourada em toda a borda superior
  add(deskG, new THREE.BoxGeometry(DW+0.06, 0.007, 0.007), mGold, 0, DH/2+0.003, DD/2+0.028);
  add(deskG, new THREE.BoxGeometry(DW+0.06, 0.007, 0.007), mGold, 0, DH/2+0.003, -DD/2-0.028);
  add(deskG, new THREE.BoxGeometry(0.007, 0.007, DD+0.06), mGold, -DW/2-0.028, DH/2+0.003, 0);
  add(deskG, new THREE.BoxGeometry(0.007, 0.007, DD+0.06), mGold,  DW/2+0.028, DH/2+0.003, 0);

  // Cantoneiras douradas nos 4 cantos do tampo
  [[-1,1],[ 1,1],[-1,-1],[1,-1]].forEach(function(c) {
    var cx = c[0]*(DW/2+0.01), cz = c[1]*(DD/2+0.01);
    add(deskG, new THREE.BoxGeometry(0.06, 0.045, 0.010), mGold,    cx, DH/2-0.022, cz);
    add(deskG, new THREE.BoxGeometry(0.010, 0.045, 0.06), mGold,    cx, DH/2-0.022, cz);
    add(deskG, new THREE.SphereGeometry(0.012, 8, 6),     mGoldDim, cx, DH/2+0.006, cz);
  });

  // Superfície: 3 painéis de madeira simulados com frisos
  add(deskG, new THREE.BoxGeometry(0.004, DH+0.002, DD-0.04), mOakDark, -DW/2+DW/3,   0, 0);
  add(deskG, new THREE.BoxGeometry(0.004, DH+0.002, DD-0.04), mOakDark,  DW/2-DW/3,   0, 0);
  // Friso transversal decorativo
  add(deskG, new THREE.BoxGeometry(DW-0.04, 0.004, 0.004), mOakDark, 0, DH/2+0.002, 0);

  // ── PAINEL FRONTAL (fascia) com gavetas ───────
  // Painel de base da fascia
  add(deskG, new THREE.BoxGeometry(DW+0.05, 0.14, 0.032), mOak,      0, -DH/2-0.07, DD/2+0.016);
  add(deskG, new THREE.BoxGeometry(DW+0.05, 0.005, 0.036), mOakDark,  0, -DH/2-0.002, DD/2+0.018);
  add(deskG, new THREE.BoxGeometry(DW+0.05, 0.005, 0.036), mOakDark,  0, -DH/2-0.138, DD/2+0.018);

  // 2 gavetas lado a lado
  var gW = 0.72, gH = 0.095, gD = 0.030;
  [-0.48, 0.48].forEach(function(gx) {
    // Caixilho da gaveta
    add(deskG, new THREE.BoxGeometry(gW, gH, gD),        mOakLight, gx, -DH/2-0.070, DD/2+0.020);
    // Recesso interno
    add(deskG, new THREE.BoxGeometry(gW-0.025, gH-0.02, 0.010), mOakDark, gx, -DH/2-0.070, DD/2+0.030);
    // Painel da gaveta com chanfro
    add(deskG, new THREE.BoxGeometry(gW-0.04, gH-0.03, 0.008), mOak,     gx, -DH/2-0.070, DD/2+0.034);
    // Moldura interna da gaveta (4 lados)
    add(deskG, new THREE.BoxGeometry(gW-0.04, 0.008, 0.012),    mOakDark, gx,  -DH/2-0.032, DD/2+0.035);
    add(deskG, new THREE.BoxGeometry(gW-0.04, 0.008, 0.012),    mOakDark, gx,  -DH/2-0.108, DD/2+0.035);
    add(deskG, new THREE.BoxGeometry(0.008, gH-0.03, 0.012),    mOakDark, gx-(gW-0.04)/2, -DH/2-0.070, DD/2+0.035);
    add(deskG, new THREE.BoxGeometry(0.008, gH-0.03, 0.012),    mOakDark, gx+(gW-0.04)/2, -DH/2-0.070, DD/2+0.035);
    // Puxador central — haste + esferas
    add(deskG, new THREE.CylinderGeometry(0.007, 0.007, 0.11, 8), mGold, gx, -DH/2-0.070, DD/2+0.050, 0, Math.PI/2, 0);
    add(deskG, new THREE.SphereGeometry(0.013, 8, 7), mGoldDim, gx-0.058, -DH/2-0.070, DD/2+0.051);
    add(deskG, new THREE.SphereGeometry(0.013, 8, 7), mGoldDim, gx+0.058, -DH/2-0.070, DD/2+0.051);
    // Plaquinha de fechadura
    add(deskG, new THREE.BoxGeometry(0.030, 0.022, 0.006), mBrass, gx, -DH/2-0.070, DD/2+0.040);
    add(deskG, new THREE.CylinderGeometry(0.005, 0.005, 0.007, 7), mOakDark, gx, -DH/2-0.070, DD/2+0.045);
  });
  // Separador central entre gavetas
  add(deskG, new THREE.BoxGeometry(0.022, 0.13, 0.036), mOak, 0, -DH/2-0.070, DD/2+0.018);
  add(deskG, new THREE.BoxGeometry(0.008, 0.13, 0.040), mGoldDim, 0, -DH/2-0.070, DD/2+0.022);

  // ── PERNAS TORNEADAS — muito mais detalhadas ──
  var legXZ = [[-DW/2+0.13, DD/2-0.12], [DW/2-0.13, DD/2-0.12],
               [-DW/2+0.13, -DD/2+0.12], [DW/2-0.13, -DD/2+0.12]];
  legXZ.forEach(function(p) {
    var lx=p[0], lz=p[1];
    var LY = -0.62; // centro Y da perna

    // Capitel (topo da perna) — cubo com chanfro
    add(deskG, new THREE.BoxGeometry(0.085, 0.045, 0.085), mOak,      lx, DH/2-0.022, lz);
    add(deskG, new THREE.BoxGeometry(0.095, 0.010, 0.095), mOakLight, lx, DH/2-0.048, lz);
    add(deskG, new THREE.CylinderGeometry(0.044, 0.048, 0.018, 16),   mOakDark, lx, DH/2-0.064, lz);

    // Coluna superior (cilindro gordo)
    add(deskG, new THREE.CylinderGeometry(0.040, 0.038, 0.15, 14), mOak,     lx, LY+0.42, lz);
    // Anel decorativo 1
    add(deskG, new THREE.TorusGeometry(0.043, 0.006, 7, 18), mGoldDim, lx, LY+0.36, lz, Math.PI/2);
    // Secção central com entalhes (facetada)
    add(deskG, new THREE.CylinderGeometry(0.034, 0.036, 0.08, 8), mOakLight, lx, LY+0.28, lz);
    // Bolbo central (ponto mais gordo)
    add(deskG, new THREE.SphereGeometry(0.044, 12, 10), mOak, lx, LY+0.20, lz);
    // Anel decorativo 2
    add(deskG, new THREE.TorusGeometry(0.043, 0.006, 7, 18), mGoldDim, lx, LY+0.14, lz, Math.PI/2);
    // Secção afunilada
    add(deskG, new THREE.CylinderGeometry(0.028, 0.038, 0.12, 14), mOakDark, lx, LY+0.05, lz);
    // Anel central
    add(deskG, new THREE.TorusGeometry(0.033, 0.005, 6, 16), mGoldDim, lx, LY-0.02, lz, Math.PI/2);
    // Secção simétrica inferior
    add(deskG, new THREE.CylinderGeometry(0.038, 0.028, 0.12, 14), mOakDark, lx, LY-0.12, lz);
    // Bolbo inferior (espelho do superior)
    add(deskG, new THREE.SphereGeometry(0.044, 12, 10), mOak, lx, LY-0.22, lz);
    // Anel decorativo 3
    add(deskG, new THREE.TorusGeometry(0.043, 0.006, 7, 18), mGoldDim, lx, LY-0.30, lz, Math.PI/2);
    // Fuste inferior (cilindro mais fino)
    add(deskG, new THREE.CylinderGeometry(0.030, 0.034, 0.15, 14), mOak, lx, LY-0.42, lz);
    // Anel decorativo 4 (pré-pé)
    add(deskG, new THREE.TorusGeometry(0.040, 0.007, 7, 18), mGold,    lx, LY-0.52, lz, Math.PI/2);
    // Colo do pé
    add(deskG, new THREE.CylinderGeometry(0.044, 0.040, 0.04, 14), mOak, lx, LY-0.56, lz);

    // PÉ ORNAMENTAL (garra estilizada — 4 volumes)
    var footY = LY-0.60;
    // Base central do pé
    add(deskG, new THREE.CylinderGeometry(0.028, 0.048, 0.042, 8), mOakDark, lx, footY-0.021, lz);
    // 4 garras saindo do pé
    var dirs = [[1,0],[-1,0],[0,1],[0,-1]];
    dirs.forEach(function(d) {
      var gx2=lx+d[0]*0.032, gz2=lz+d[1]*0.032;
      add(deskG, new THREE.SphereGeometry(0.018, 8, 6), mOakDark, gx2, footY-0.030, gz2);
      add(deskG, new THREE.CylinderGeometry(0.012, 0.018, 0.035, 8), mOakDark, gx2, footY-0.055, gz2);
      add(deskG, new THREE.SphereGeometry(0.012, 8, 6), mGoldDim, gx2, footY-0.068, gz2);
    });
    // Sapata dourada central
    add(deskG, new THREE.CylinderGeometry(0.022, 0.026, 0.012, 8), mGold, lx, footY-0.068, lz);
  });

  // ── TRAVESSAS ESTRUTURAIS ─────────────────────
  var TX = DW/2-0.13, TZ = DD/2-0.12, TY = -0.62-0.36;
  // Travessas laterais (frente-fundo) — com perfil em H
  [-TX, TX].forEach(function(lx) {
    add(deskG, new THREE.BoxGeometry(0.032, 0.055, TZ*2-0.04), mOakDark, lx, TY, 0);
    add(deskG, new THREE.BoxGeometry(0.022, 0.012, TZ*2-0.04), mOak,     lx, TY+0.034, 0);
    add(deskG, new THREE.BoxGeometry(0.022, 0.012, TZ*2-0.04), mOak,     lx, TY-0.034, 0);
  });
  // Travessa frontal — arco rebaixado
  add(deskG, new THREE.BoxGeometry(TX*2-0.04, 0.055, 0.032), mOakDark, 0, TY, TZ);
  add(deskG, new THREE.BoxGeometry(TX*2-0.04, 0.012, 0.022), mOak,     0, TY+0.034, TZ);
  add(deskG, new THREE.BoxGeometry(TX*2-0.04, 0.012, 0.022), mOak,     0, TY-0.034, TZ);
  // Travessa traseira
  add(deskG, new THREE.BoxGeometry(TX*2-0.04, 0.055, 0.032), mOakDark, 0, TY, -TZ);
  // Nó central de cruzamento
  add(deskG, new THREE.SphereGeometry(0.040, 10, 8), mOak, 0, TY, 0);
  add(deskG, new THREE.TorusGeometry(0.040, 0.008, 7, 18), mGoldDim, 0, TY, 0, Math.PI/2);

  // ── SUPORTE LATERAL DIREITO (gavetas laterais) ─
  var sideX = DW/2+0.01;
  // Estrutura de gaveteiro lateral
  add(deskG, new THREE.BoxGeometry(0.030, 0.55, DD-0.06), mOakDark,  sideX+0.015, -DH/2-0.275, 0);
  add(deskG, new THREE.BoxGeometry(0.030, 0.55, DD-0.06), mOakDark, -sideX-0.015, -DH/2-0.275, 0);
  // Prateleira média suspensa
  add(deskG, new THREE.BoxGeometry(DW+0.06, 0.018, DD-0.05), mOak,  0, -DH/2-0.32, 0);
  add(deskG, new THREE.BoxGeometry(DW+0.06, 0.007, DD-0.05), mGoldDim, 0, -DH/2-0.308, 0);

  // TINTEIRO DE VIDRO COM TAMPA
  const inkG = new THREE.Group();
  inkG.position.set(0.55, 0.085, -0.12); // sobre a mesa
  deskG.add(inkG);

  // Base octogonal de madeira
  add(inkG, new THREE.CylinderGeometry(0.072, 0.075, 0.018, 8), mOakLight, 0, -0.025, 0);
  add(inkG, new THREE.CylinderGeometry(0.066, 0.066, 0.008, 8), mGold, 0, -0.015, 0);
  // Corpo de vidro octogonal
  add(inkG, new THREE.CylinderGeometry(0.055, 0.062, 0.10, 8), mGlass, 0, 0.038, 0);
  // Tinta preta dentro
  add(inkG, new THREE.CylinderGeometry(0.048, 0.048, 0.055, 8), mInk, 0, 0.020, 0);
  // Tampa com botão
  add(inkG, new THREE.CylinderGeometry(0.060, 0.055, 0.018, 8), mGlass, 0, 0.095, 0);
  add(inkG, new THREE.SphereGeometry(0.018, 10, 8), mGoldDim, 0, 0.118, 0);
  // Anel dourado decorativo
  add(inkG, new THREE.TorusGeometry(0.058, 0.005, 6, 16), mGold, 0, 0.042, 0, Math.PI/2, 0, 0);

  // ════════════════════════════════════════════
  // PERGAMINHO ANIMADO + PENA ESCRIBENTE

  // ── Texto completo que será escrito letra a letra ──
  var SCROLL_TEXT = [
    { type:'title', text:'Codex Arcanorum',     x:192, y:52,  font:'bold 20px serif',           color:'rgba(70,30,5,0.92)',  align:'center' },
    { type:'rune',  text:'✦  ᚱ  ᚷ  ᛟ  ✦',      x:192, y:74,  font:'13px serif',                color:'rgba(138,92,8,0.6)', align:'center' },
    { type:'line',  text:'',                    x:0,   y:85,  font:'',                          color:'',                  align:'left'   },
    { type:'code',  text:'// Grimório do Dev',  x:26,  y:102, font:'italic 10px serif',         color:'rgba(60,110,40,0.8)',align:'left'   },
    { type:'code',  text:'class Mago extends',  x:26,  y:118, font:'10px serif',                color:'rgba(80,20,110,0.82)',align:'left'  },
    { type:'code',  text:'  Programador {',     x:26,  y:131, font:'10px serif',                color:'rgba(80,20,110,0.82)',align:'left'  },
    { type:'code',  text:'  constructor(nome){',x:26,  y:144, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:"    this.nome=nome;", x:26,  y:157, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'    this.xp = 0;',    x:26,  y:170, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'    this.nivel = 1;', x:26,  y:183, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'  }',                 x:26,  y:196, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'',                    x:26,  y:209, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'  lancarFeitico(',    x:26,  y:222, font:'10px serif',                color:'rgba(20,70,140,0.82)',align:'left' },
    { type:'code',  text:'    linguagem, xp){', x:26,  y:235, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'    this.xp += xp;',  x:26,  y:248, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'    return this',     x:26,  y:261, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'      .ascender();',  x:26,  y:274, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'  }',                 x:26,  y:287, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'',                    x:26,  y:300, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'  ascender() {',      x:26,  y:313, font:'10px serif',                color:'rgba(20,70,140,0.82)',align:'left' },
    { type:'code',  text:'    const t=TITULOS', x:26,  y:326, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'      [this.nivel];', x:26,  y:339, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'    return t ??',     x:26,  y:352, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:"      'Arquimago';",  x:26,  y:365, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'  }',                 x:26,  y:378, font:'10px serif',                color:'rgba(40,18,6,0.78)', align:'left'  },
    { type:'code',  text:'}',                   x:26,  y:391, font:'10px serif',                color:'rgba(80,20,110,0.82)',align:'left' },
    { type:'rune',  text:'✦ ᚱ ✦',              x:192, y:415, font:'11px serif',                color:'rgba(138,92,8,0.3)', align:'center'},
  ];

  // ── Canvas do pergaminho (dinâmico, atualizado frame a frame) ──
  var parchCv = document.createElement('canvas');
  parchCv.width = 384; parchCv.height = 512;
  var pCtx2 = parchCv.getContext('2d');

  function drawParchmentBg() {
    var pg = pCtx2.createLinearGradient(0,0,384,512);
    pg.addColorStop(0,   '#f2e4b4');
    pg.addColorStop(0.4, '#ecd89e');
    pg.addColorStop(0.8, '#e6d090');
    pg.addColorStop(1,   '#dcc480');
    pCtx2.fillStyle = pg; pCtx2.fillRect(0,0,384,512);
    // textura de grão
    for (var gi=0; gi<180; gi++) {
      pCtx2.fillStyle = 'rgba('+Math.floor(80+Math.random()*40)+','+Math.floor(50+Math.random()*30)+',10,0.04)';
      pCtx2.fillRect(Math.random()*384, Math.random()*512, Math.random()*3+1, 1);
    }
    // Bordas gastas
    pCtx2.strokeStyle='rgba(110,70,15,0.3)'; pCtx2.lineWidth=10; pCtx2.strokeRect(3,3,378,506);
    pCtx2.strokeStyle='rgba(110,70,15,0.12)'; pCtx2.lineWidth=2; pCtx2.strokeRect(14,14,356,484);
    // Linhas pautadas
    pCtx2.strokeStyle='rgba(160,100,20,0.09)'; pCtx2.lineWidth=0.8;
    for (var li=0; li<28; li++) {
      var ly = 95+li*15;
      pCtx2.beginPath(); pCtx2.moveTo(22,ly); pCtx2.lineTo(362,ly); pCtx2.stroke();
    }
    // Margem vertical esquerda
    pCtx2.strokeStyle='rgba(180,60,20,0.12)'; pCtx2.lineWidth=1;
    pCtx2.beginPath(); pCtx2.moveTo(22,88); pCtx2.lineTo(22,488); pCtx2.stroke();
    // Manchas de uso (3 pequenas)
    [[48,460,10,7],[310,130,8,5],[290,420,14,9]].forEach(function(s){
      var sp=pCtx2.createRadialGradient(s[0],s[1],0,s[0],s[1],s[2]);
      sp.addColorStop(0,'rgba(15,10,25,0.22)'); sp.addColorStop(1,'rgba(15,10,25,0)');
      pCtx2.fillStyle=sp;
      pCtx2.beginPath(); pCtx2.ellipse(s[0],s[1],s[2],s[3],0.3,0,Math.PI*2); pCtx2.fill();
    });
    // Dobra sutil no canto inferior direito
    pCtx2.fillStyle='rgba(140,100,20,0.08)';
    pCtx2.beginPath(); pCtx2.moveTo(384,512); pCtx2.lineTo(320,512); pCtx2.lineTo(384,448); pCtx2.fill();
  }

  var charQueue = []; // {char, x, y, lineIdx}
  SCROLL_TEXT.forEach(function(item, li) {
    if (!item.text) return;
    // Medir posição aproximada de cada char
    var cx = item.align === 'center' ? item.x - item.text.length*3.2 : item.x;
    for (var ci=0; ci<item.text.length; ci++) {
      charQueue.push({ lineIdx:li, charIdx:ci, px: cx + ci*5.8, py: item.y });
    }
  });

  // Estado da animação de escrita
  var writeState = {
    lineIdx: 0,      // linha atual do SCROLL_TEXT
    charIdx: 0,      // caractere atual dentro da linha
    charsWritten: 0, // total de chars escritos
    delay: 0,        // delay entre chars (frames)
    done: false,
    restart: 0,      // contador para reiniciar após concluir
  };
  var parchTex = new THREE.CanvasTexture(parchCv);

  // Desenhar fundo uma vez
  drawParchmentBg();
  parchTex.needsUpdate = true;

  // ── MESH do pergaminho ─────────────────────────
  var parchMat = new THREE.MeshStandardMaterial({ map: parchTex, roughness: 0.95, metalness: 0 });
  var scrollG = new THREE.Group();
  scrollG.position.set(-0.32, 0.090, 0.14);
  scrollG.rotation.set(-0.04, 0.10, 0);
  deskG.add(scrollG);
  var scrollMesh = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.006, 0.94), parchMat);
  scrollG.add(scrollMesh);
  // Enrolamentos nas extremidades
  [-0.48, 0.48].forEach(function(ez) {
    var roll = new THREE.Mesh(new THREE.CylinderGeometry(0.017,0.017,0.74,14), mOakLight);
    roll.rotation.z = Math.PI/2; roll.position.set(0,0.013,ez); scrollG.add(roll);
    [-0.38,0.38].forEach(function(ex) {
      var knob = new THREE.Mesh(new THREE.SphereGeometry(0.023,10,8), mGold);
      knob.position.set(ex,0.013,ez); scrollG.add(knob);
    });
  });

  // ── PENA (QUILL) ───────────────────────────────
  var quillG = new THREE.Group();
  deskG.add(quillG);

  // Haste
  var quillShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0055, 0.009, 0.72, 8),
    mQuill
  );
  quillG.add(quillShaft);
  // Bico metálico
  var quillTip = new THREE.Mesh(new THREE.ConeGeometry(0.007,0.055,6), mQuillTip);
  quillTip.position.set(0,-0.385,0);
  quillG.add(quillTip);

  // Barbas desenhadas em canvas
  // ── PENA estilo Harry Potter ─────────────────────
  // Canvas grande, alta resolução
  var fCv = document.createElement('canvas');
  fCv.width = 256; fCv.height = 768;
  var fG = fCv.getContext('2d');

  // Silhueta completa da pena — forma de folha longa e curvada
  function featherShape(ctx, flip) {
    var f = flip ? -1 : 1;
    ctx.beginPath();
    // Ponta da pena (base do cálamo)
    ctx.moveTo(128, 740);
    // Curva do lado esquerdo subindo
    ctx.bezierCurveTo(128+f*10, 650, 128+f*55, 520, 128+f*80, 380);
    ctx.bezierCurveTo(128+f*90, 280, 128+f*85, 180, 128+f*60, 80);
    ctx.bezierCurveTo(128+f*40, 30,  128+f*10, 12,  128, 10);
    // Curva do lado direito descendo
    ctx.bezierCurveTo(128-f*8,  18,  128-f*18, 60,  128-f*12, 120);
    ctx.bezierCurveTo(128-f*6,  200, 128-f*10, 340, 128-f*5,  500);
    ctx.bezierCurveTo(128-f*2,  600, 128,      680, 128, 740);
    ctx.closePath();
  }

  // 1. Sombra externa (profundidade)
  fG.shadowColor = 'rgba(0,0,0,0.55)';
  fG.shadowBlur  = 14;
  fG.shadowOffsetX = 3; fG.shadowOffsetY = 4;
  featherShape(fG, false);
  fG.fillStyle = 'rgba(80,72,55,0.4)';
  fG.fill();
  fG.shadowBlur = 0; fG.shadowOffsetX = 0; fG.shadowOffsetY = 0;

  // 2. Corpo da pena — gradiente quente de âmbar a marfim
  featherShape(fG, false);
  var bodyGrd = fG.createLinearGradient(60, 10, 180, 740);
  bodyGrd.addColorStop(0.00, '#f5f0e0');  // ponta: quase branco
  bodyGrd.addColorStop(0.15, '#ede0b8');  // marfim
  bodyGrd.addColorStop(0.40, '#d4b87a');  // âmbar claro
  bodyGrd.addColorStop(0.65, '#b8903a');  // caramelo
  bodyGrd.addColorStop(0.85, '#8a6418');  // dourado escuro
  bodyGrd.addColorStop(1.00, '#5c3e08');  // base escura
  fG.fillStyle = bodyGrd;
  fG.fill();

  // 3. Borda da pena — contorno bem definido
  featherShape(fG, false);
  fG.strokeStyle = 'rgba(60,40,10,0.7)';
  fG.lineWidth = 2.5;
  fG.stroke();

  // 4. Cálamo central — haste escura com brilho
  fG.beginPath();
  fG.moveTo(128, 745);
  fG.bezierCurveTo(130, 600, 132, 400, 126, 180);
  fG.bezierCurveTo(124, 100, 126, 40, 128, 10);
  fG.strokeStyle = 'rgba(40,25,5,0.9)';
  fG.lineWidth = 4.5;
  fG.lineCap = 'round';
  fG.stroke();
  // Highlight do cálamo
  fG.beginPath();
  fG.moveTo(129, 700);
  fG.bezierCurveTo(130, 560, 131, 360, 127, 150);
  fG.strokeStyle = 'rgba(200,170,90,0.55)';
  fG.lineWidth = 1.5;
  fG.stroke();

  // 5. Barbas — linhas finas irradiando do cálamo
  // Metade superior (pena fresca, barbas juntas)
  for (var bi = 0; bi < 48; bi++) {
    var prog  = bi / 48;
    // Posição ao longo do cálamo (de cima para baixo)
    var calamY = 18  + prog * 580;
    var calamX = 128 + (prog < 0.5 ? prog*8 : (1-prog)*8 + 4);

    // Comprimento das barbas (maiores no meio, menores nas pontas)
    var barb = (prog < 0.15)
      ? prog / 0.15 * 55          // cresce na ponta
      : (prog > 0.85)
        ? (1-prog)/0.15 * 40      // diminui na base
        : 55 + Math.sin(prog*Math.PI)*25; // máximo no meio

    var angle = -0.28 + prog * 0.55; // barbas viram levemente

    // Barba esquerda
    var bx1 = calamX - Math.cos(angle)*barb;
    var by1 = calamY + Math.sin(angle)*barb*0.35;
    var alpha = 0.55 + Math.random()*0.35;
    // Cor das barbas: mais claras na ponta, mais escuras na base
    var r = Math.floor(220 - prog*100);
    var g = Math.floor(190 - prog*90);
    var b2 = Math.floor(130 - prog*80);
    fG.strokeStyle = 'rgba('+r+','+g+','+b2+','+alpha+')';
    fG.lineWidth = 0.9 + (1-prog)*0.5;
    fG.beginPath();
    fG.moveTo(calamX, calamY);
    fG.quadraticCurveTo(
      calamX - barb*0.5 + Math.random()*4,
      calamY + barb*0.18 + Math.random()*3,
      bx1, by1
    );
    fG.stroke();

    // Barba direita (mais curta — assimetria natural da pena)
    var barb2 = barb * 0.38;
    var bx2 = calamX + Math.cos(angle)*barb2;
    var by2 = calamY + Math.sin(angle)*barb2*0.3;
    fG.strokeStyle = 'rgba('+r+','+g+','+b2+','+(alpha*0.75)+')';
    fG.lineWidth = 0.7;
    fG.beginPath();
    fG.moveTo(calamX, calamY);
    fG.quadraticCurveTo(calamX + barb2*0.4, calamY + barb2*0.12, bx2, by2);
    fG.stroke();
  }

  // 6. Veias finas nas barbas (detalhe de pena real)
  fG.globalAlpha = 0.18;
  for (var vi = 0; vi < 12; vi++) {
    var vy = 40 + vi * 44;
    var vx = 128 + vi*1.2;
    fG.strokeStyle = '#fff8e0';
    fG.lineWidth = 0.6;
    fG.beginPath();
    fG.moveTo(vx, vy);
    fG.lineTo(vx - 48 - vi*1.5, vy + 14 + vi*0.5);
    fG.stroke();
  }
  fG.globalAlpha = 1.0;

  // 7. Ponta da pena (bico) — escuro e afilado
  fG.beginPath();
  fG.moveTo(128, 740);
  fG.bezierCurveTo(132, 720, 134, 700, 130, 680);
  fG.bezierCurveTo(129, 670, 127, 670, 126, 680);
  fG.bezierCurveTo(122, 700, 124, 720, 128, 740);
  fG.closePath();
  var tipGrd = fG.createLinearGradient(124, 680, 132, 740);
  tipGrd.addColorStop(0, '#3a2205');
  tipGrd.addColorStop(1, '#1a0e02');
  fG.fillStyle = tipGrd;
  fG.fill();
  // Brilho na ponta
  fG.beginPath();
  fG.moveTo(129, 735);
  fG.lineTo(129, 690);
  fG.strokeStyle = 'rgba(200,160,60,0.5)';
  fG.lineWidth = 1;
  fG.stroke();

  var featherTex = new THREE.CanvasTexture(fCv);
  var featherMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.92),
    new THREE.MeshBasicMaterial({
      map: featherTex,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      alphaTest: 0.04,
    })
  );
  featherMesh.position.set(0, 0.08, 0);
  quillG.add(featherMesh);

  // Posição inicial e alvo da pena
  quillG.position.set(-0.10, 0.46, 0.10);
  quillG.rotation.set(0.0, 0.25, 0.35);

  window._writing = {
    state:       writeState,
    pCtx:        pCtx2,
    parchTex:    parchTex,
    quillG:      quillG,
    charQueue:   charQueue,
    text:        SCROLL_TEXT,
    inkDrips:    [],
    featherMesh: featherMesh,
    drawBg:      drawParchmentBg,
  };

  // CASTIÇAL COM VELA ACESA
  const candleG = new THREE.Group();
  candleG.position.set(-0.62, 0.086, -0.22);
  deskG.add(candleG);

  // Prato do castiçal (base)
  add(candleG, new THREE.CylinderGeometry(0.075, 0.08, 0.012, 16), mBrass, 0, 0, 0);
  add(candleG, new THREE.TorusGeometry(0.072, 0.006, 6, 24), mGold, 0, 0.006, 0, Math.PI/2, 0, 0);
  // Anel coletor de cera
  add(candleG, new THREE.CylinderGeometry(0.025, 0.022, 0.008, 12), mBrass, 0, 0.010, 0);
  // Haste
  add(candleG, new THREE.CylinderGeometry(0.010, 0.012, 0.14, 10), mBrass, 0, 0.085, 0);
  // Detalhe torneado na haste
  add(candleG, new THREE.TorusGeometry(0.014, 0.004, 6, 14), mGold, 0, 0.065, 0, Math.PI/2, 0, 0);
  // Taça superior
  add(candleG, new THREE.CylinderGeometry(0.028, 0.012, 0.028, 12), mBrass, 0, 0.168, 0);

  // Vela
  add(candleG, new THREE.CylinderGeometry(0.022, 0.024, 0.22, 12), mCandle, 0, 0.295, 0);
  // Cera escorrida
  const waxDrip = new THREE.MeshStandardMaterial({ color: 0xf0d890, roughness: 0.85, transparent: true, opacity: 0.9 });
  add(candleG, new THREE.SphereGeometry(0.025, 8, 6), waxDrip, 0.014, 0.398, 0.005);
  add(candleG, new THREE.CylinderGeometry(0.004, 0.012, 0.045, 6), waxDrip, 0.014, 0.372, 0.005);
  // Pavio
  add(candleG, new THREE.CylinderGeometry(0.002, 0.002, 0.022, 5), new THREE.MeshStandardMaterial({color:0x1a1008}), 0, 0.422, 0);
  // Chama (dupla: exterior + interior brilhante)
  add(candleG, new THREE.ConeGeometry(0.014, 0.052, 8), mFlame,      0, 0.452, 0);
  add(candleG, new THREE.ConeGeometry(0.007, 0.032, 8), mFlameInner, 0, 0.456, 0);
  // Luz da chama
  const flameLight = new THREE.PointLight(0xff8020, 2.2, 2.5);
  flameLight.position.set(-0.62, 0.086 + 0.46, -0.22);
  deskG.add(flameLight);
  window._flameLight = flameLight;

  // LIVRO ABERTO SOBRE A MESA
  const openBookG = new THREE.Group();
  openBookG.position.set(0.0, 0.09, -0.10);
  openBookG.rotation.set(-0.06, -0.2, 0);
  deskG.add(openBookG);

  // Capa / lombada
  add(openBookG, new THREE.BoxGeometry(0.045, 0.50, 0.32), mLeather, 0, 0, 0);
  add(openBookG, new THREE.BoxGeometry(0.048, 0.52, 0.01), mGoldDim, 0, 0, 0.16);
  add(openBookG, new THREE.BoxGeometry(0.048, 0.52, 0.01), mGoldDim, 0, 0, -0.16);

  // Página esquerda
  const pgL = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.48, 0.008), new THREE.MeshStandardMaterial({ color: 0xf5ecd0, roughness: 0.95 }));
  pgL.position.set(-0.17, 0, 0); pgL.rotation.y = 0.18;
  openBookG.add(pgL);
  // Página direita
  const pgR = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.48, 0.008), new THREE.MeshStandardMaterial({ color: 0xf2e8c8, roughness: 0.95 }));
  pgR.position.set(0.17, 0, 0); pgR.rotation.y = -0.18;
  openBookG.add(pgR);

  // Linhas de texto nas páginas
  function makePageLines(n, color) {
    const cv = document.createElement('canvas'); cv.width=256; cv.height=384;
    const c = cv.getContext('2d');
    c.fillStyle = '#f5ecd0'; c.fillRect(0,0,256,384);
    c.strokeStyle = 'rgba(100,60,10,0.08)';
    c.lineWidth = 1;
    for (let i=0; i<22; i++) { c.beginPath(); c.moveTo(18,28+i*15); c.lineTo(238,28+i*15); c.stroke(); }
    c.font = '8px "JetBrains Mono", monospace';
    const codeLines = n===0
      ? ['function invocar(', '  feitico, xp', ') {', '  const poder =', '    xp * 1.5;', '  return poder;', '}', '', 'const mago = {', '  nivel: 42,', '  titulo:', '   "Arcanista",', '  grimorio: []', '};']
      : ['class Feitico {', '  lancar(alvo) {', '    if(this.xp', '      > 9000) {', '      return true', '    }', '  }', '}', '', '// Nível atual', 'let xp = 0;', 'let titulo =', ' "Aprendiz";'];
    codeLines.forEach((l,i) => {
      c.fillStyle = l.startsWith('//') ? 'rgba(60,100,40,0.7)' : l.startsWith('class')||l.startsWith('function') ? 'rgba(80,20,110,0.7)' : 'rgba(40,20,8,0.65)';
      c.fillText(l, 20, 32+i*15);
    });
    return new THREE.CanvasTexture(cv);
  }
  pgL.material.map = makePageLines(0); pgL.material.needsUpdate = true;
  pgR.material.map = makePageLines(1); pgR.material.needsUpdate = true;

  // SELADOR DE LACRE + BASTÃO DE CERA
  const sealG = new THREE.Group();
  sealG.position.set(-0.72, 0.086, 0.25);
  sealG.rotation.y = 0.5;
  deskG.add(sealG);

  // Cabo do selador
  add(sealG, new THREE.CylinderGeometry(0.014, 0.014, 0.16, 10), mBrass, 0, 0.09, 0);
  add(sealG, new THREE.SphereGeometry(0.022, 10, 8), mBrass, 0, 0.18, 0);
  // Cabeça do selador (disco com símbolo)
  add(sealG, new THREE.CylinderGeometry(0.035, 0.032, 0.018, 14), mGold, 0, 0, 0);
  add(sealG, new THREE.CylinderGeometry(0.022, 0.022, 0.022, 6), mRune, 0, 0.002, 0);

  // Bastão de cera lacre vermelho ao lado
  const stickG = new THREE.Group();
  stickG.position.set(-0.68, 0.086, 0.32);
  stickG.rotation.set(0.3, 0, 1.3);
  deskG.add(stickG);
  add(stickG, new THREE.CylinderGeometry(0.010, 0.010, 0.18, 8), mWax, 0, 0, 0);
  add(stickG, new THREE.CylinderGeometry(0.010, 0.010, 0.02, 8), new THREE.MeshStandardMaterial({color:0x222222}), 0, 0.10, 0);

  // PEQUENO BAÚ SOBRE A MESA (canto)
  const chestG = new THREE.Group();
  chestG.position.set(0.80, 0.086, -0.28);
  chestG.rotation.y = -0.3;
  deskG.add(chestG);

  const CW2=0.22, CH2=0.14, CD2=0.16;
  // Base do baú
  add(chestG, new THREE.BoxGeometry(CW2, CH2*0.65, CD2), mOakDark, 0, 0, 0);
  // Tampa arqueada (meia-lua)
  add(chestG, new THREE.CylinderGeometry(CD2/2, CD2/2, CW2, 14, 1, false, 0, Math.PI), mOak, 0, CH2*0.325, 0, 0, 0, Math.PI/2);
  // Ferragens douradas
  // Canto frontal superior
  add(chestG, new THREE.BoxGeometry(CW2+0.01, 0.008, 0.008), mGold, 0,  CH2*0.325, CD2/2);
  add(chestG, new THREE.BoxGeometry(CW2+0.01, 0.008, 0.008), mGold, 0, -CH2*0.12, CD2/2);
  // Fechadura
  add(chestG, new THREE.BoxGeometry(0.028, 0.022, 0.012), mGold, 0, CH2*0.10, CD2/2+0.003);
  add(chestG, new THREE.CylinderGeometry(0.006, 0.006, 0.013, 8), mOakDark, 0, CH2*0.10, CD2/2+0.008);
  // Alças laterais
  [-CW2/2+0.015, CW2/2-0.015].forEach(ex => {
    add(chestG, new THREE.TorusGeometry(0.015, 0.004, 6, 10, Math.PI), mGold, ex, CH2*0.28, CD2/2, 0, Math.PI/2, 0);
  });
  // Listras de metal (3 frisos)
  [-0.06, 0, 0.06].forEach(ex => {
    add(chestG, new THREE.BoxGeometry(0.008, CH2*0.85, CD2+0.01), mGoldDim, ex, 0.01, 0);
  });

  // CADEIRA DO ESCRIBA
  const chairG = new THREE.Group();
  chairG.position.set(-2.0, -2.05, -0.85);
  chairG.rotation.y = 0.1;
  scene.add(chairG);

  // Assento
  add(chairG, new THREE.BoxGeometry(0.72, 0.055, 0.65), mOak, 0, 0, 0);
  // Encosto
  add(chairG, new THREE.BoxGeometry(0.68, 0.70, 0.045), mOak, 0, 0.42, -0.30);
  // Entalhes no encosto
  [[-0.18, 0.42],[-0.06, 0.42],[0.06, 0.42],[0.18, 0.42]].forEach(function(p) { var ex=p[0],ey=p[1];
    add(chairG, new THREE.BoxGeometry(0.06, 0.48, 0.01), mOakLight, ex, ey, -0.30);
  });
  // Borda dourada no encosto
  add(chairG, new THREE.BoxGeometry(0.70, 0.012, 0.048), mGoldDim, 0, 0.77, -0.30);
  add(chairG, new THREE.BoxGeometry(0.70, 0.012, 0.048), mGoldDim, 0, 0.07, -0.30);

  // Pernas da cadeira
  [[-0.30, 0.28],[-0.30,-0.28],[0.30, 0.28],[0.30,-0.28]].forEach(function(p) { var lx=p[0],lz=p[1];
    add(chairG, new THREE.CylinderGeometry(0.025, 0.030, 0.88, 10), mOakDark, lx, -0.47, lz);
    add(chairG, new THREE.CylinderGeometry(0.033, 0.033, 0.025, 10), mGoldDim, lx, -0.89, lz);
  });
  // Travessas laterais
  add(chairG, new THREE.CylinderGeometry(0.013, 0.013, 0.56, 8), mOakDark, 0, -0.38, -0.28, 0, 0, Math.PI/2);
  add(chairG, new THREE.CylinderGeometry(0.013, 0.013, 0.56, 8), mOakDark, 0, -0.38,  0.28, 0, 0, Math.PI/2);
  add(chairG, new THREE.CylinderGeometry(0.013, 0.013, 0.54, 8), mOakDark, -0.30, -0.38, 0, Math.PI/2, 0, 0);
  add(chairG, new THREE.CylinderGeometry(0.013, 0.013, 0.54, 8), mOakDark,  0.30, -0.38, 0, Math.PI/2, 0, 0);

  // Almofada do assento
  add(chairG, new THREE.BoxGeometry(0.65, 0.042, 0.58), new THREE.MeshStandardMaterial({color:0x3a0808, roughness:0.88}), 0, 0.048, 0);
  // Botões da almofada (4 botões)
  [[-0.18, 0.14],[0.18, 0.14],[-0.18,-0.14],[0.18,-0.14]].forEach(function(p) { var bx=p[0],bz=p[1];
    add(chairG, new THREE.SphereGeometry(0.012, 8, 6), mGoldDim, bx, 0.075, bz);
  });

  // TAPETE PERSA DEBAIXO DA MESA
  const rugCv = document.createElement('canvas');
  rugCv.width = 512; rugCv.height = 512;
  const rg = rugCv.getContext('2d');
  // Fundo do tapete
  const rugGrd = rg.createRadialGradient(256,256,30,256,256,200);
  rugGrd.addColorStop(0, '#5a0a0a');
  rugGrd.addColorStop(0.5, '#4a0808');
  rugGrd.addColorStop(1,  '#3a0606');
  rg.fillStyle = rugGrd;
  rg.fillRect(0,0,512,512);
  // Borda do tapete
  rg.strokeStyle = '#c9a84c'; rg.lineWidth = 14;
  rg.strokeRect(16,16,480,480);
  rg.strokeStyle = '#8a5c08'; rg.lineWidth = 6;
  rg.strokeRect(28,28,456,456);
  // Padrão geométrico
  rg.strokeStyle = 'rgba(201,168,76,0.4)'; rg.lineWidth = 2;
  for (let i=0; i<8; i++) {
    for (let j=0; j<8; j++) {
      const rx=40+i*54, ry=40+j*54;
      rg.strokeRect(rx, ry, 44, 44);
      rg.beginPath(); rg.moveTo(rx+22,ry+4); rg.lineTo(rx+40,ry+22); rg.lineTo(rx+22,ry+40); rg.lineTo(rx+4,ry+22); rg.closePath(); rg.stroke();
    }
  }
  // Centro medalha
  rg.strokeStyle = 'rgba(240,192,64,0.5)'; rg.lineWidth = 3;
  rg.beginPath(); rg.arc(256,256,80,0,Math.PI*2); rg.stroke();
  rg.beginPath(); rg.arc(256,256,55,0,Math.PI*2); rg.stroke();
  for (let a=0;a<8;a++) {
    const ang = a*Math.PI/4;
    rg.beginPath(); rg.moveTo(256+55*Math.cos(ang),256+55*Math.sin(ang)); rg.lineTo(256+80*Math.cos(ang),256+80*Math.sin(ang)); rg.stroke();
  }
  const rugMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 2.8),
    new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(rugCv), roughness:0.95, metalness:0 })
  );
  rugMesh.rotation.x = -Math.PI/2;
  rugMesh.position.set(-2.0, -3.28, 0.0);
  scene.add(rugMesh);

  // NOTEBOOK 2D ABERTO — vista em perspectiva
  // ─── [6b] NOTEBOOK 2D ────────────────────────────
  (function buildNotebook() {
    // Canvas grande, proporção de notebook aberto visto levemente de cima
    var W = 520, H = 520;
    var cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var g = cv.getContext('2d');

    // TELA (metade superior)
    var tx=30, ty=10, tw=460, th=260;

    // Corpo da tampa — cinza escuro metálico
    var lidGrd = g.createLinearGradient(tx, ty, tx+tw, ty+th);
    lidGrd.addColorStop(0,'#2e2e42'); lidGrd.addColorStop(1,'#1a1a28');
    g.shadowColor='rgba(0,0,0,0.5)'; g.shadowBlur=16; g.shadowOffsetY=4;
    g.fillStyle=lidGrd;
    g.beginPath(); g.roundRect(tx,ty,tw,th,[12,12,4,4]); g.fill();
    g.shadowBlur=0; g.shadowOffsetY=0;
    g.strokeStyle='#48485e'; g.lineWidth=1.5;
    g.beginPath(); g.roundRect(tx,ty,tw,th,[12,12,4,4]); g.stroke();

    // Webcam
    g.fillStyle='#0e0e1a';
    g.beginPath(); g.arc(tx+tw/2, ty+10, 5, 0, Math.PI*2); g.fill();
    g.fillStyle='rgba(30,200,80,0.7)';
    g.beginPath(); g.arc(tx+tw/2, ty+10, 2.5, 0, Math.PI*2); g.fill();

    // Bezel preto
    var bx=tx+10, by=ty+18, bw=tw-20, bh=th-26;
    g.fillStyle='#080812';
    g.beginPath(); g.roundRect(bx,by,bw,bh,[6,6,2,2]); g.fill();

    // ── TELA: wallpaper estrelado + poção ─────
    var sx=bx+4, sy2=by+4, sw=bw-8, sh=bh-8;
    // Clip para a tela
    g.save();
    g.beginPath(); g.roundRect(sx,sy2,sw,sh,[4,4,1,1]); g.clip();

    // Fundo gradiente noturno
    var bgGrd = g.createLinearGradient(sx,sy2,sx,sy2+sh);
    bgGrd.addColorStop(0,'#060418'); bgGrd.addColorStop(0.6,'#0b0626'); bgGrd.addColorStop(1,'#07041c');
    g.fillStyle=bgGrd; g.fillRect(sx,sy2,sw,sh);

    // Estrelas
    for(var i=0;i<100;i++){
      g.fillStyle='rgba(210,220,255,'+(0.15+Math.random()*0.75)+')';
      g.beginPath(); g.arc(sx+Math.random()*sw, sy2+Math.random()*sh, Math.random()*1.3+0.2,0,Math.PI*2); g.fill();
    }

    // Halo azul-roxo central
    var halo=g.createRadialGradient(sx+sw/2,sy2+sh/2,8,sx+sw/2,sy2+sh/2,120);
    halo.addColorStop(0,'rgba(25,70,210,0.38)');
    halo.addColorStop(0.5,'rgba(80,20,160,0.14)');
    halo.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=halo; g.fillRect(sx,sy2,sw,sh);

    // Chão reflexivo
    var flG=g.createLinearGradient(0,sy2+sh-30,0,sy2+sh);
    flG.addColorStop(0,'rgba(10,6,32,0.85)'); flG.addColorStop(1,'rgba(4,2,18,1)');
    g.fillStyle=flG; g.fillRect(sx,sy2+sh-30,sw,30);

    // ── POÇÃO centralizada na tela ────────────
    var cpx=sx+sw/2, cpy=sy2+sh/2-4;
    var pr=46;

    // Reflexo no chão
    var refG=g.createRadialGradient(cpx,sy2+sh-8,0,cpx,sy2+sh-8,52);
    refG.addColorStop(0,'rgba(20,110,255,0.22)'); refG.addColorStop(1,'rgba(20,110,255,0)');
    g.fillStyle=refG; g.beginPath(); g.ellipse(cpx,sy2+sh-8,52,10,0,0,Math.PI*2); g.fill();
    // Sombra
    g.fillStyle='rgba(0,0,50,0.5)';
    g.beginPath(); g.ellipse(cpx+3,sy2+sh-4,pr*0.62,7,0,0,Math.PI*2); g.fill();

    // Corpo do frasco
    g.beginPath();
    g.moveTo(cpx-14,cpy-65); g.lineTo(cpx-14,cpy-43);
    g.bezierCurveTo(cpx-14,cpy-26,cpx-pr,cpy+8,cpx-pr,cpy+38);
    g.bezierCurveTo(cpx-pr,cpy+pr+8,cpx-pr*0.65,cpy+pr+18,cpx,cpy+pr+18);
    g.bezierCurveTo(cpx+pr*0.65,cpy+pr+18,cpx+pr,cpy+pr+8,cpx+pr,cpy+38);
    g.bezierCurveTo(cpx+pr,cpy+8,cpx+14,cpy-26,cpx+14,cpy-43);
    g.lineTo(cpx+14,cpy-65); g.closePath();
    // Vidro
    var glG=g.createLinearGradient(cpx-pr,cpy,cpx+pr,cpy);
    glG.addColorStop(0,'rgba(70,120,210,0.22)');
    glG.addColorStop(0.2,'rgba(150,205,255,0.10)');
    glG.addColorStop(0.8,'rgba(70,120,210,0.16)');
    glG.addColorStop(1,'rgba(55,95,205,0.26)');
    g.fillStyle=glG; g.fill();
    g.strokeStyle='rgba(130,195,255,0.65)'; g.lineWidth=1.8; g.stroke();

    // Líquido azul
    g.beginPath();
    g.moveTo(cpx-pr+3,cpy+28);
    g.bezierCurveTo(cpx-pr+3,cpy+16,cpx-pr+5,cpy+4,cpx-pr+9,cpy);
    g.bezierCurveTo(cpx-26,cpy-5,cpx-8,cpy-8,cpx,cpy-3);
    g.bezierCurveTo(cpx+8,cpy+2,cpx+26,cpy-5,cpx+pr-9,cpy);
    g.bezierCurveTo(cpx+pr-5,cpy+4,cpx+pr-3,cpy+16,cpx+pr-3,cpy+28);
    g.bezierCurveTo(cpx+pr-3,cpy+pr+8,cpx+pr*0.62,cpy+pr+16,cpx,cpy+pr+16);
    g.bezierCurveTo(cpx-pr*0.62,cpy+pr+16,cpx-pr+3,cpy+pr+8,cpx-pr+3,cpy+28);
    g.closePath();
    var potG=g.createRadialGradient(cpx-10,cpy+18,4,cpx,cpy+38,pr+8);
    potG.addColorStop(0,'#88f4ff'); potG.addColorStop(0.25,'#30c8fc');
    potG.addColorStop(0.6,'#0075e8'); potG.addColorStop(1,'#001c88');
    g.fillStyle=potG; g.fill();
    g.strokeStyle='rgba(90,225,255,0.45)'; g.lineWidth=1.4; g.stroke();

    // Bolhinhas
    [[cpx-22,cpy+48,4],[cpx+16,cpy+34,5.5],[cpx-5,cpy+58,3.2],[cpx+28,cpy+50,4]].forEach(function(b){
      var bg=g.createRadialGradient(b[0]-b[2]*.3,b[1]-b[2]*.3,0,b[0],b[1],b[2]);
      bg.addColorStop(0,'rgba(215,252,255,.95)');
      bg.addColorStop(.5,'rgba(80,205,255,.55)');
      bg.addColorStop(1,'rgba(25,125,240,.1)');
      g.fillStyle=bg; g.beginPath(); g.arc(b[0],b[1],b[2],0,Math.PI*2); g.fill();
    });

    // Reflexo lateral vidro
    g.beginPath(); g.moveTo(cpx-pr+5,cpy+8);
    g.bezierCurveTo(cpx-pr,cpy+28,cpx-pr+2,cpy+50,cpx-pr+7,cpy+65);
    g.strokeStyle='rgba(210,238,255,.34)'; g.lineWidth=6; g.lineCap='round'; g.stroke();

    // Gargalo + rolha
    g.fillStyle='#080618'; g.fillRect(cpx-15,cpy-70,30,7);
    var ckG=g.createLinearGradient(cpx-12,cpy-88,cpx+12,cpy-70);
    ckG.addColorStop(0,'#e0a840'); ckG.addColorStop(1,'#9a6018');
    g.fillStyle=ckG; g.beginPath(); g.roundRect(cpx-11,cpy-92,22,23,4); g.fill();
    g.strokeStyle='rgba(80,40,5,.5)'; g.lineWidth=1; g.stroke();
    [cpy-87,cpy-81,cpy-75].forEach(function(ry){
      g.strokeStyle='rgba(80,40,5,.2)'; g.lineWidth=1;
      g.beginPath(); g.moveTo(cpx-10,ry); g.lineTo(cpx+10,ry); g.stroke();
    });

    // Vapor
    for(var v=0;v<3;v++){
      var vx=cpx-4+v*5;
      g.strokeStyle='rgba(120,205,255,'+(0.10+v*0.04)+')';
      g.lineWidth=2.5+v; g.lineCap='round';
      g.beginPath(); g.moveTo(vx,cpy-94);
      g.bezierCurveTo(vx-7,cpy-112,vx+7,cpy-128,vx-4,cpy-148);
      g.stroke();
    }

    // Brilho mágico
    var glw=g.createRadialGradient(cpx,cpy+18,16,cpx,cpy+18,80);
    glw.addColorStop(0,'rgba(18,95,255,.16)'); glw.addColorStop(1,'rgba(18,95,255,0)');
    g.fillStyle=glw; g.beginPath(); g.arc(cpx,cpy+18,80,0,Math.PI*2); g.fill();

    // Etiqueta
    g.fillStyle='#f5e8b0'; g.beginPath(); g.roundRect(cpx-20,cpy+16,40,30,4); g.fill();
    g.strokeStyle='#c89030'; g.lineWidth=1.5; g.stroke();
    g.strokeStyle='rgba(180,120,20,.3)'; g.lineWidth=.8;
    g.beginPath(); g.roundRect(cpx-17,cpy+19,34,24,2); g.stroke();
    g.fillStyle='#3a1a06'; g.font='bold 8px serif'; g.textAlign='center';
    g.fillText('POÇÃO',cpx,cpy+29); g.fillText('ARCANA',cpx,cpy+40);

    // Ícones desktop (canto esq.)
    [['📖','Grimório','#c9a84c'],['📁','Projetos','#7b4fa6'],['⚗','Lab','#4fd1d9']].forEach(function(ic,idx){
      var ix=sx+18, iy=sy2+14+idx*56;
      g.fillStyle='rgba(255,255,255,.06)';
      g.beginPath(); g.roundRect(ix-14,iy-14,36,36,6); g.fill();
      g.strokeStyle='rgba(255,255,255,.1)'; g.lineWidth=.8;
      g.beginPath(); g.roundRect(ix-14,iy-14,36,36,6); g.stroke();
      g.font='16px serif'; g.textAlign='center'; g.fillStyle=ic[2];
      g.fillText(ic[0],ix+4,iy+7);
      g.fillStyle='rgba(220,220,255,.8)'; g.font='6px sans-serif';
      g.fillText(ic[1],ix+4,iy+22);
    });

    // Taskbar
    var tby2=sy2+sh-20;
    var tbG=g.createLinearGradient(0,tby2,0,sy2+sh);
    tbG.addColorStop(0,'rgba(8,5,28,.95)'); tbG.addColorStop(1,'rgba(3,2,14,1)');
    g.fillStyle=tbG; g.fillRect(sx,tby2,sw,20);
    g.strokeStyle='rgba(90,65,185,.4)'; g.lineWidth=1;
    g.beginPath(); g.moveTo(sx,tby2); g.lineTo(sx+sw,tby2); g.stroke();
    g.fillStyle='rgba(105,45,185,.7)';
    g.beginPath(); g.roundRect(sx+4,tby2+2,36,16,3); g.fill();
    g.fillStyle='#f0c040'; g.font='bold 7px serif'; g.textAlign='center';
    g.fillText('CG ✦',sx+22,tby2+13);
    [['potion.js','#4fd1d9'],['grimoire.py','#c9a84c']].forEach(function(tab,ti){
      g.fillStyle='rgba(255,255,255,.07)';
      g.beginPath(); g.roundRect(sx+48+ti*88,tby2+2,80,16,3); g.fill();
      g.fillStyle=tab[1]; g.font='6.5px monospace'; g.textAlign='left';
      g.fillText(tab[0],sx+54+ti*88,tby2+13);
    });
    var now2=new Date();
    g.fillStyle='rgba(190,195,255,.85)'; g.font='7px monospace'; g.textAlign='right';
    g.fillText((now2.getHours()<10?'0':'')+now2.getHours()+':'+(now2.getMinutes()<10?'0':'')+now2.getMinutes(), sx+sw-4,tby2+13);

    g.restore(); // fim clip tela

    // BASE (teclado) — abaixo da tela
    var kx0=20, ky0=th+ty+12, kw=W-40, kh=210;

    // Sombra da base
    g.shadowColor='rgba(0,0,0,.6)'; g.shadowBlur=20; g.shadowOffsetY=8;
    var baseGrd=g.createLinearGradient(kx0,ky0,kx0,ky0+kh);
    baseGrd.addColorStop(0,'#28283a'); baseGrd.addColorStop(1,'#16161f');
    g.fillStyle=baseGrd; g.beginPath(); g.roundRect(kx0,ky0,kw,kh,[2,2,10,10]); g.fill();
    g.shadowBlur=0; g.shadowOffsetY=0;
    g.strokeStyle='#404055'; g.lineWidth=1.5;
    g.beginPath(); g.roundRect(kx0,ky0,kw,kh,[2,2,10,10]); g.stroke();

    // Dobradiça entre tela e base
    var hgG=g.createLinearGradient(0,ky0-4,0,ky0+3);
    hgG.addColorStop(0,'#9090a8'); hgG.addColorStop(1,'#505060');
    g.fillStyle=hgG; g.beginPath(); g.roundRect(kx0,ky0-4,kw,7,2); g.fill();
    [100,W/2,W-100].forEach(function(hx){
      g.fillStyle='#38384a'; g.beginPath(); g.arc(hx,ky0-1,5.5,0,Math.PI*2); g.fill();
      g.strokeStyle='#606075'; g.lineWidth=.8; g.stroke();
      g.strokeStyle='rgba(0,0,0,.45)'; g.lineWidth=1.2;
      g.beginPath(); g.moveTo(hx-3,ky0-1); g.lineTo(hx+3,ky0-1); g.stroke();
      g.beginPath(); g.moveTo(hx,ky0-4); g.lineTo(hx,ky0+2); g.stroke();
    });

    // Teclado — 5 fileiras
    var rowDefs=[
      {y:ky0+12, n:14, w:29, gap:3, ox:kx0+14},
      {y:ky0+46, n:14, w:29, gap:3, ox:kx0+14},
      {y:ky0+80, n:13, w:31, gap:3, ox:kx0+18},
      {y:ky0+114,n:12, w:32, gap:3, ox:kx0+22},
      {y:ky0+148,n:8,  w:28, gap:3, ox:kx0+14},
    ];
    var letters='QWERTYUIOPASDFGHJKLZXCVBNM1234567890'.split('');
    var li=0;
    rowDefs.forEach(function(row){
      for(var k=0;k<row.n;k++){
        var kkx=row.ox+k*(row.w+row.gap), kky=row.y;
        var kgrd=g.createLinearGradient(kkx,kky,kkx,kky+24);
        kgrd.addColorStop(0,'#303045'); kgrd.addColorStop(1,'#202030');
        g.fillStyle=kgrd; g.strokeStyle='rgba(0,0,0,.65)'; g.lineWidth=.8;
        g.beginPath(); g.roundRect(kkx,kky,row.w,24,3); g.fill(); g.stroke();
        // Reflexo superior da tecla
        g.fillStyle='rgba(255,255,255,.04)';
        g.beginPath(); g.roundRect(kkx+1,kky+1,row.w-2,8,2); g.fill();
        // Letra
        g.fillStyle='rgba(165,170,215,.55)'; g.font='9px monospace'; g.textAlign='center';
        g.fillText(letters[li%letters.length],kkx+row.w/2,kky+16); li++;
      }
    });
    // Barra de espaço
    var spGrd=g.createLinearGradient(0,ky0+148,0,ky0+172);
    spGrd.addColorStop(0,'#303045'); spGrd.addColorStop(1,'#202030');
    g.fillStyle=spGrd; g.strokeStyle='rgba(0,0,0,.65)'; g.lineWidth=.8;
    g.beginPath(); g.roundRect(kx0+130,ky0+148,kw-260,24,3); g.fill(); g.stroke();
    g.fillStyle='rgba(255,255,255,.04)';
    g.beginPath(); g.roundRect(kx0+131,ky0+149,kw-262,8,2); g.fill();

    // Touchpad
    var tpx=kx0+kw/2-75, tpy=ky0+kh-62;
    var tpGrd=g.createLinearGradient(tpx,tpy,tpx,tpy+52);
    tpGrd.addColorStop(0,'#222234'); tpGrd.addColorStop(1,'#181826');
    g.fillStyle=tpGrd; g.strokeStyle='#383850'; g.lineWidth=1.2;
    g.beginPath(); g.roundRect(tpx,tpy,150,52,6); g.fill(); g.stroke();
    g.strokeStyle='rgba(80,80,130,.35)'; g.lineWidth=.8;
    g.beginPath(); g.moveTo(tpx+75,tpy); g.lineTo(tpx+75,tpy+52); g.stroke();

    // Ventilação (lado direito)
    for(var v2=0;v2<5;v2++){
      g.fillStyle='rgba(0,0,0,.5)';
      g.beginPath(); g.roundRect(kx0+kw-65+v2*10,ky0+kh-30,6,18,2); g.fill();
    }

    // ── Criar mesh PlaneGeometry na cena ─────
    var nbTex=new THREE.CanvasTexture(cv);
    var nbMesh=new THREE.Mesh(
      new THREE.PlaneGeometry(0.95,0.95),
      new THREE.MeshBasicMaterial({map:nbTex,transparent:true,alphaTest:.01})
    );
    // Posição: lado direito do pergaminho, levemente inclinado para a câmera
    // Deitado na mesa, lado direito do pergaminho
    nbMesh.rotation.x = -Math.PI/2;  // plano deitado na mesa
    nbMesh.rotation.z = 0.18;         // leve rotação para alinhar com perspectiva
    nbMesh.position.set(0.50, 0.098, 0.10); // y=mesa, lado direito
    deskG.add(nbMesh);

    // Luz azul da tela
    var scLight=new THREE.PointLight(0x2060cc,0.8,2.0);
    scLight.position.set(0.50,0.45,0.10);
    scene.add(scLight);

    window._notebook={tex:nbTex, scLight:scLight};
  })();

    // ── Expor referência da chama para animação ──
  window._scene_extras = { flameLight: flameLight };

})();

// ─── [7] GRIMÓRIO VOADOR ────────────────────────────
;(function buildGrimoire() {
  var fg = new THREE.Group();
  fg.position.set(-1.8, 0.3, 1.2);
  scene.add(fg);

  var BW = 0.76, BH = 1.02, BT = 0.014;

  var mG   = new THREE.MeshStandardMaterial({color:0xf0c020,emissive:0xd4a800,emissiveIntensity:0.9,metalness:0.99,roughness:0.02,side:THREE.DoubleSide});
  var mGD  = new THREE.MeshStandardMaterial({color:0xc08010,emissive:0xa06800,emissiveIntensity:0.4,metalness:0.95,roughness:0.08,side:THREE.DoubleSide});
  var mCV  = new THREE.MeshStandardMaterial({color:0x1e0800,roughness:0.72,metalness:0.06});
  var mRD  = new THREE.MeshStandardMaterial({color:0x880a00,emissive:0x440500,emissiveIntensity:0.5});
  var mPE  = new THREE.MeshStandardMaterial({color:0xf0e4b8,roughness:0.94});
  var mIK  = new THREE.MeshStandardMaterial({color:0x100800,roughness:1});

  function a(grp,geo,mat,x,y,z,rx,ry,rz) {
    var m=new THREE.Mesh(geo,mat);
    m.position.set(x||0,y||0,z||0);
    if(rx)m.rotation.x=rx;if(ry)m.rotation.y=ry;if(rz)m.rotation.z=rz;
    grp.add(m);return m;
  }

  function makeLP() {
    var cv=document.createElement('canvas');cv.width=512;cv.height=640;
    var g=cv.getContext('2d');var W=512,H=640;
    // Fundo papel envelhecido
    var bg=g.createLinearGradient(0,0,W,H);
    bg.addColorStop(0,'#f5e8c2');bg.addColorStop(0.5,'#efe0aa');bg.addColorStop(1,'#e6d394');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    // Grão de papel
    g.strokeStyle='rgba(80,40,5,0.06)';g.lineWidth=0.7;
    for(var ly=0;ly<H;ly+=3){g.beginPath();g.moveTo(0,ly);g.lineTo(W,ly);g.stroke();}
    // Manchas de idade
    g.save();g.globalAlpha=0.06;
    [[60,70,50],[W-70,55,35],[55,H-70,40],[W-60,H-80,44]].forEach(function(s){
      var rg=g.createRadialGradient(s[0],s[1],0,s[0],s[1],s[2]);
      rg.addColorStop(0,'rgba(90,50,8,0.8)');rg.addColorStop(1,'rgba(0,0,0,0)');
      g.fillStyle=rg;g.beginPath();g.arc(s[0],s[1],s[2],0,Math.PI*2);g.fill();
    });
    g.restore();
    // Moldura tripla dourada
    g.strokeStyle='rgba(110,72,4,0.9)';g.lineWidth=3.5;g.strokeRect(10,10,W-20,H-20);
    var mg=g.createLinearGradient(0,0,W,H);
    mg.addColorStop(0,'rgba(192,138,10,0.92)');mg.addColorStop(0.5,'rgba(250,205,50,0.96)');mg.addColorStop(1,'rgba(192,138,10,0.92)');
    g.strokeStyle=mg;g.lineWidth=2;g.strokeRect(17,17,W-34,H-34);
    g.strokeStyle='rgba(215,165,25,0.4)';g.lineWidth=1;g.strokeRect(26,26,W-52,H-52);
    // Cantos ornamentais
    [[28,28],[W-28,28],[28,H-28],[W-28,H-28]].forEach(function(cp){
      [[15,'rgba(205,150,8,0.95)'],[10,'rgba(240,190,45,0.5)'],[5,'rgba(205,150,8,0.95)']].forEach(function(cs){
        g.save();g.translate(cp[0],cp[1]);g.rotate(Math.PI/4);
        g.fillStyle=cs[1];g.fillRect(-cs[0],-cs[0],cs[0]*2,cs[0]*2);g.restore();
      });
    });
    // Cabeçalho
    g.fillStyle='rgba(90,50,5,0.88)';g.font='italic bold 13px Georgia,serif';
    g.textAlign='center';g.textBaseline='middle';
    g.fillText('Code Grimoire  \u2014  Spellbook Vol. I',W/2,40);
    g.strokeStyle='rgba(150,105,8,0.55)';g.lineWidth=1.2;
    g.beginPath();g.moveTo(36,52);g.lineTo(W-36,52);g.stroke();

    // === BLOCO DE CÓDIGO JAVASCRIPT ===
    var codeLines = [
      {t:'// Feitico: Buscar grimorio do servidor', c:'rgba(100,130,80,0.85)', f:'italic 11px "Courier New",monospace'},
      {t:'async function fetchGrimoire(userId) {', c:'rgba(50,80,180,0.90)', f:'11.5px "Courier New",monospace'},
      {t:'  const res = await fetch(`/api/grimoire/${userId}`);', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'  if (!res.ok) throw new Error("Feitico falhou");', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'  return await res.json();', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'}', c:'rgba(50,80,180,0.90)', f:'11.5px "Courier New",monospace'},
      {t:'', c:'', f:''},
      {t:'// Feitico: Calcular XP de nivel', c:'rgba(100,130,80,0.85)', f:'italic 11px "Courier New",monospace'},
      {t:'function calcXP(level, projects) {', c:'rgba(50,80,180,0.90)', f:'11.5px "Courier New",monospace'},
      {t:'  const base = level * 100;', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'  return projects.reduce((xp, p) =>', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'    xp + p.complexity * base, 0);', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'}', c:'rgba(50,80,180,0.90)', f:'11.5px "Courier New",monospace'},
      {t:'', c:'', f:''},
      {t:'// Feitico: Classe de usuario mago', c:'rgba(100,130,80,0.85)', f:'italic 11px "Courier New",monospace'},
      {t:'class Mago extends Programador {', c:'rgba(50,80,180,0.90)', f:'11.5px "Courier New",monospace'},
      {t:'  constructor(nome, linguagem) {', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'    super(nome);', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'    this.linguagem = linguagem;', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'    this.titulos = [];', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'  }', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
    ];
    var startY = 72;
    var lineH = 21;
    // fundo do bloco de código
    g.fillStyle='rgba(20,12,0,0.07)';
    g.fillRect(36,startY-4,W-72,codeLines.length*lineH+8);
    g.strokeStyle='rgba(180,130,10,0.25)';g.lineWidth=1;
    g.strokeRect(36,startY-4,W-72,codeLines.length*lineH+8);
    // numeração de linhas
    codeLines.forEach(function(line,i){
      // número da linha
      g.fillStyle='rgba(160,120,50,0.4)';g.font='10px "Courier New",monospace';
      g.textAlign='right';g.fillText((i+1)+'',58,startY+i*lineH+8);
      // linha de código
      if(line.t){
        g.fillStyle=line.c;g.font=line.f;g.textAlign='left';
        g.fillText(line.t,64,startY+i*lineH+8);
      }
    });
    // Separador ornamental
    var SY=startY+codeLines.length*lineH+18;
    g.strokeStyle='rgba(160,115,8,0.45)';g.lineWidth=1;
    g.beginPath();g.moveTo(44,SY);g.lineTo(W-44,SY);g.stroke();
    [W/2-55,W/2,W/2+55].forEach(function(sx){
      g.save();g.translate(sx,SY);g.rotate(Math.PI/4);
      g.fillStyle='rgba(205,158,12,0.8)';g.fillRect(-4,-4,8,8);g.restore();
    });
    // Nota de rodapé
    g.fillStyle='rgba(110,75,8,0.52)';g.font='italic 10px Georgia,serif';g.textAlign='center';
    g.fillText('Onde cada linha de codigo e um feitoco...',W/2,H-44);
    g.fillStyle='rgba(115,78,7,0.52)';g.font='italic 11px Georgia,serif';
    g.fillText('\u00B7 I \u00B7',W/2,H-28);
    return new THREE.CanvasTexture(cv);
  }

  function makeRP() {
    var cv=document.createElement('canvas');cv.width=512;cv.height=640;
    var g=cv.getContext('2d');var W=512,H=640;
    var bg=g.createLinearGradient(0,0,W,H);
    bg.addColorStop(0,'#f2e2b5');bg.addColorStop(0.5,'#edd8a8');bg.addColorStop(1,'#e5d090');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.strokeStyle='rgba(80,40,5,0.06)';g.lineWidth=0.7;
    for(var ly=0;ly<H;ly+=3){g.beginPath();g.moveTo(0,ly);g.lineTo(W,ly);g.stroke();}
    g.save();g.globalAlpha=0.06;
    [[80,65,48],[W-65,80,36],[62,H-65,42],[W-72,H-75,46]].forEach(function(s){
      var rg=g.createRadialGradient(s[0],s[1],0,s[0],s[1],s[2]);
      rg.addColorStop(0,'rgba(90,50,8,0.8)');rg.addColorStop(1,'rgba(0,0,0,0)');
      g.fillStyle=rg;g.beginPath();g.arc(s[0],s[1],s[2],0,Math.PI*2);g.fill();
    });
    g.restore();
    g.strokeStyle='rgba(110,72,4,0.9)';g.lineWidth=3.5;g.strokeRect(10,10,W-20,H-20);
    var mg2=g.createLinearGradient(0,0,W,H);
    mg2.addColorStop(0,'rgba(192,138,10,0.92)');mg2.addColorStop(0.5,'rgba(250,205,50,0.96)');mg2.addColorStop(1,'rgba(192,138,10,0.92)');
    g.strokeStyle=mg2;g.lineWidth=2;g.strokeRect(17,17,W-34,H-34);
    g.strokeStyle='rgba(215,165,25,0.4)';g.lineWidth=1;g.strokeRect(26,26,W-52,H-52);
    [[28,28],[W-28,28],[28,H-28],[W-28,H-28]].forEach(function(cp){
      [[15,'rgba(205,150,8,0.95)'],[10,'rgba(240,190,45,0.5)'],[5,'rgba(205,150,8,0.95)']].forEach(function(cs){
        g.save();g.translate(cp[0],cp[1]);g.rotate(Math.PI/4);
        g.fillStyle=cs[1];g.fillRect(-cs[0],-cs[0],cs[0]*2,cs[0]*2);g.restore();
      });
    });
    g.fillStyle='rgba(90,50,5,0.88)';g.font='italic bold 13px Georgia,serif';
    g.textAlign='center';g.textBaseline='middle';
    g.fillText('Code Grimoire  \u2014  Spellbook Vol. II',W/2,40);
    g.strokeStyle='rgba(150,105,8,0.55)';g.lineWidth=1.2;
    g.beginPath();g.moveTo(36,52);g.lineTo(W-36,52);g.stroke();

    // === BLOCO DE CÓDIGO PYTHON ===
    var pyLines = [
      {t:'# Feitico: Sistema de progressao', c:'rgba(100,130,80,0.85)', f:'italic 11px "Courier New",monospace'},
      {t:'class GrimorioSystem:', c:'rgba(140,60,180,0.90)', f:'11.5px "Courier New",monospace'},
      {t:'    def __init__(self, user):', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'        self.user = user', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'        self.xp = 0', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'', c:'', f:''},
      {t:'    def add_project(self, project):', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'        xp = self._calc_xp(project)', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'        self.xp += xp', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'        return self._check_level_up()', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'', c:'', f:''},
      {t:'    def _calc_xp(self, p):', c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:"        return p['lines'] * p['complexity']", c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'', c:'', f:''},
      {t:'# Feitico: Invocar titulo magico', c:'rgba(100,130,80,0.85)', f:'italic 11px "Courier New",monospace'},
      {t:'TITULOS = {', c:'rgba(140,60,180,0.90)', f:'11.5px "Courier New",monospace'},
      {t:"    1:  'Aprendiz',", c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:"    10: 'Conhecedor',", c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:"    50: 'Mestre',", c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:"   100: 'Arquimago',", c:'rgba(40,40,40,0.82)', f:'11px "Courier New",monospace'},
      {t:'}', c:'rgba(140,60,180,0.90)', f:'11.5px "Courier New",monospace'},
    ];
    var startY=72,lineH=21;
    g.fillStyle='rgba(20,12,0,0.07)';
    g.fillRect(36,startY-4,W-72,pyLines.length*lineH+8);
    g.strokeStyle='rgba(180,130,10,0.25)';g.lineWidth=1;
    g.strokeRect(36,startY-4,W-72,pyLines.length*lineH+8);
    pyLines.forEach(function(line,i){
      g.fillStyle='rgba(160,120,50,0.4)';g.font='10px "Courier New",monospace';
      g.textAlign='right';g.fillText((i+1)+'',58,startY+i*lineH+8);
      if(line.t){
        g.fillStyle=line.c;g.font=line.f;g.textAlign='left';
        g.fillText(line.t,64,startY+i*lineH+8);
      }
    });
    var SY2=startY+pyLines.length*lineH+18;
    g.strokeStyle='rgba(160,115,8,0.45)';g.lineWidth=1;
    g.beginPath();g.moveTo(44,SY2);g.lineTo(W-44,SY2);g.stroke();
    [W/2-55,W/2,W/2+55].forEach(function(sx){
      g.save();g.translate(sx,SY2);g.rotate(Math.PI/4);
      g.fillStyle='rgba(205,158,12,0.8)';g.fillRect(-4,-4,8,8);g.restore();
    });
    g.fillStyle='rgba(110,75,8,0.52)';g.font='italic 10px Georgia,serif';g.textAlign='center';
    g.fillText('Aprenda, crie, evolua \u2014 do Aprendiz ao Arquimago.',W/2,H-44);
    g.fillStyle='rgba(115,78,7,0.52)';g.font='italic 11px Georgia,serif';
    g.fillText('\u00B7 II \u00B7',W/2,H-28);
    return new THREE.CanvasTexture(cv);
  }

  function makeSpTex() {
    var cv=document.createElement('canvas');cv.width=128;cv.height=640;
    var g=cv.getContext('2d');var W=128,H=640;
    var bg=g.createLinearGradient(0,0,W,0);
    bg.addColorStop(0,'#1a0800');bg.addColorStop(0.2,'#5a2a05');
    bg.addColorStop(0.5,'#8a4510');bg.addColorStop(0.8,'#5a2a05');bg.addColorStop(1,'#1a0800');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.fillStyle='rgba(208,152,10,0.9)';g.fillRect(0,0,4,H);g.fillRect(W-4,0,4,H);
    g.fillStyle='rgba(252,208,58,0.7)';g.fillRect(4,0,4,H);g.fillRect(W-8,0,4,H);
    [H*0.22,H*0.40,H*0.60,H*0.78].forEach(function(y){
      var ng=g.createLinearGradient(0,y-5,0,y+8);
      ng.addColorStop(0,'rgba(252,198,38,0)');ng.addColorStop(0.4,'rgba(252,198,38,0.9)');ng.addColorStop(1,'rgba(252,198,38,0)');
      g.fillStyle=ng;g.fillRect(0,y-5,W,13);
      g.fillStyle='rgba(0,0,0,0.35)';g.fillRect(0,y+8,W,3);
    });
    g.save();g.translate(W/2,H/2);g.rotate(-Math.PI/2);
    g.fillStyle='rgba(252,212,78,0.9)';g.shadowColor='rgba(252,178,28,0.6)';g.shadowBlur=6;
    g.font='bold italic 13px Georgia,serif';g.textAlign='center';g.textBaseline='middle';
    g.fillText('CODE GRIMOIRE',0,0);g.shadowBlur=0;g.restore();
    g.save();g.translate(W/2,H*0.18);g.rotate(Math.PI/4);
    g.fillStyle='rgba(218,162,18,0.9)';g.fillRect(-9,-9,18,18);
    g.fillStyle='rgba(48,20,3,0.8)';g.fillRect(-5,-5,10,10);g.restore();
    return new THREE.CanvasTexture(cv);
  }

  var tL=makeLP(), tR=makeRP(), tS=makeSpTex();
  tL.needsUpdate=true; tR.needsUpdate=true; tS.needsUpdate=true;
  var mPL=new THREE.MeshBasicMaterial({map:tL,side:THREE.DoubleSide});
  var mPR=new THREE.MeshBasicMaterial({map:tR,side:THREE.DoubleSide});
  var mSP=new THREE.MeshStandardMaterial({map:tS,roughness:0.55,metalness:0.1});

  // Lombada
  a(fg,new THREE.BoxGeometry(0.06,BH-0.01,BT*2.5),mSP,0,0,0);
  a(fg,new THREE.BoxGeometry(0.032,0.032,BT*4),mG,0,0.10,0,0,0,Math.PI/4);
  a(fg,new THREE.BoxGeometry(0.018,0.018,BT*4.5),mCV,0,0.10,0.001,0,0,Math.PI/4);

  // === PÁGINA ESQUERDA ===
  var pL=new THREE.Group(); fg.add(pL);
  a(pL,new THREE.BoxGeometry(BW,BH,BT),mPL,-BW/2,0,0);
  a(pL,new THREE.BoxGeometry(0.022,BH+0.024,BT*3.5),mG,-BW-0.011,0,0);
  a(pL,new THREE.BoxGeometry(BW+0.011,0.022,BT*3.5),mG,-BW/2,BH/2+0.011,0);
  a(pL,new THREE.BoxGeometry(BW+0.011,0.022,BT*3.5),mG,-BW/2,-BH/2-0.011,0);
  a(pL,new THREE.BoxGeometry(0.007,BH-0.08,BT*2),mGD,-BW+0.042,0,BT*0.6);
  a(pL,new THREE.BoxGeometry(BW-0.08,0.007,BT*2),mGD,-BW/2,BH/2-0.042,BT*0.6);
  a(pL,new THREE.BoxGeometry(BW-0.08,0.007,BT*2),mGD,-BW/2,-BH/2+0.042,BT*0.6);
  [[-BW+0.09,BH/2-0.09],[-BW+0.09,-BH/2+0.09],[-0.06,BH/2-0.09],[-0.06,-BH/2+0.09]].forEach(function(c){
    a(pL,new THREE.BoxGeometry(0.058,0.058,BT*2.2),mG,c[0],c[1],BT*0.7,0,0,Math.PI/4);
    a(pL,new THREE.BoxGeometry(0.035,0.035,BT*2.8),mPL,c[0],c[1],BT*0.9,0,0,Math.PI/4);
    a(pL,new THREE.BoxGeometry(0.020,0.020,BT*3.5),mG,c[0],c[1],BT*1.1,0,0,Math.PI/4);
  });
  var RX=BW/2;

  // === PÁGINA DIREITA (sem iluminuras 3D) ===
  var pR=new THREE.Group(); fg.add(pR);
  a(pR,new THREE.BoxGeometry(BW,BH,BT),mPR,BW/2,0,0);
  a(pR,new THREE.BoxGeometry(0.022,BH+0.024,BT*3.5),mG,BW+0.011,0,0);
  a(pR,new THREE.BoxGeometry(BW+0.011,0.022,BT*3.5),mG,BW/2,BH/2+0.011,0);
  a(pR,new THREE.BoxGeometry(BW+0.011,0.022,BT*3.5),mG,BW/2,-BH/2-0.011,0);
  a(pR,new THREE.BoxGeometry(0.007,BH-0.08,BT*2),mGD,BW-0.042,0,BT*0.6);
  a(pR,new THREE.BoxGeometry(BW-0.08,0.007,BT*2),mGD,BW/2,BH/2-0.042,BT*0.6);
  a(pR,new THREE.BoxGeometry(BW-0.08,0.007,BT*2),mGD,BW/2,-BH/2+0.042,BT*0.6);
  [[BW-0.09,BH/2-0.09],[BW-0.09,-BH/2+0.09],[0.06,BH/2-0.09],[0.06,-BH/2+0.09]].forEach(function(c){
    a(pR,new THREE.BoxGeometry(0.058,0.058,BT*2.2),mG,c[0],c[1],BT*0.7,0,0,Math.PI/4);
    a(pR,new THREE.BoxGeometry(0.035,0.035,BT*2.8),mPR,c[0],c[1],BT*0.9,0,0,Math.PI/4);
    a(pR,new THREE.BoxGeometry(0.020,0.020,BT*3.5),mG,c[0],c[1],BT*1.1,0,0,Math.PI/4);
  });

  // Gema na lombada
  var gem=new THREE.Mesh(new THREE.OctahedronGeometry(0.050),new THREE.MeshStandardMaterial({color:0xffe040,emissive:0xffc000,emissiveIntensity:2.2,metalness:0.95,roughness:0.03,transparent:true,opacity:0.95}));
  gem.position.set(0,0.10,0.12);fg.add(gem);
  var gemH=new THREE.Mesh(new THREE.OctahedronGeometry(0.078),new THREE.MeshStandardMaterial({color:0xffcc00,emissive:0xffaa00,emissiveIntensity:1.0,transparent:true,opacity:0.16,side:THREE.BackSide}));
  gemH.position.set(0,0.10,0.12);fg.add(gemH);

  // Luzes
  var lI=new THREE.PointLight(0xffe060,3.0,4.0);lI.position.set(0,0,0.6);fg.add(lI);
  var lB=new THREE.PointLight(0xc8a010,0.9,2.0);lB.position.set(0,0,-0.5);fg.add(lB);
  var lA=new THREE.PointLight(0x6020c0,0.7,2.5);lA.position.set(RX,0.08,0.5);fg.add(lA);

  // Runas/letras voando
  var lchars=['\u16B1','\u16B7','\u16DF','\u16A6','\u16A8','\u16C8','\u16C9','\u16CA','\u16A0','\u16A2',
              '{','}','<','>','/','#','@','\u03BB','\u03A3','\u221E','\u2726','\u03C8','\u03A9','\u2697','\u263D','\u26A1','fn','&&'];
  var lparts=[];
  for(var lpi=0;lpi<30;lpi++){
    var lcv=document.createElement('canvas');lcv.width=80;lcv.height=80;
    var lg=lcv.getContext('2d');
    var lch=lchars[lpi%lchars.length];
    var isR=lpi%3!==0;
    var lc=isR?'#ffd700':lpi%5===0?'#4fd1d9':'#c9a84c';
    lg.clearRect(0,0,80,80);lg.font='bold '+(26+lpi%4*6)+'px serif';
    lg.fillStyle=lc;lg.shadowColor=lc;lg.shadowBlur=14;
    lg.textAlign='center';lg.textBaseline='middle';lg.fillText(lch,40,40);
    var lsp=new THREE.Sprite(new THREE.SpriteMaterial({
      map:new THREE.CanvasTexture(lcv),transparent:true,opacity:0,
      depthWrite:false,blending:THREE.AdditiveBlending
    }));
    var lsd=Math.random()>0.5?-1:1;
    lsp.userData={
      ox:lsd*(0.05+Math.random()*(BW-0.18)),
      oy:(Math.random()-0.5)*(BH-0.20),
      oz:0.06,vx:(Math.random()-0.5)*0.009,
      vy:0.004+Math.random()*0.007,vz:0.011+Math.random()*0.011,
      life:Math.random(),lifeSpeed:0.003+Math.random()*0.004,
      sc:0.13+Math.random()*0.13
    };
    lsp.position.set(lsp.userData.ox,lsp.userData.oy,lsp.userData.oz);
    fg.add(lsp);lparts.push(lsp);
  }

  window._fly={flyGroup:fg,pivotL:pL,pivotR:pR,runeGem:gem,gemHalo:gemH,
               bookInnerLight:lI,bookBackLight:lB,bookArcane:lA,
               letterParticles:lparts,BW:BW,BH:BH};
})();

// ─── [8] RUNAS FLUTUANTES ───────────────────────────
const runeParticles = [];
const runeGeom = new THREE.TorusGeometry(0.08, 0.01, 8, 32);
const runeMat2 = new THREE.MeshStandardMaterial({ color: 0x7b4fa6, emissive: 0x4a2080, emissiveIntensity: 0.8, transparent: true, opacity: 0.7 });
for (let i = 0; i < 8; i++) {
  const r = new THREE.Mesh(runeGeom, runeMat2.clone());
  r.position.set((Math.random()-0.5)*8, (Math.random()-0.5)*5, (Math.random()-0.5)*3 - 2);
  r.userData = { floatOffset: Math.random() * Math.PI * 2, rotSpeed: (Math.random()-0.5)*2 };
  scene.add(r);
  runeParticles.push(r);
}

// ─── [9] PARTÍCULAS 3D ──────────────────────────────
const magicCount = 150;
const magicGeom = new THREE.BufferGeometry();
const magicPos = new Float32Array(magicCount * 3);
const magicData = [];
for (let i = 0; i < magicCount; i++) {
  const angle = Math.random() * Math.PI * 2;
  const radius = Math.random() * 6 + 1;
  magicPos[i*3] = Math.cos(angle) * radius;
  magicPos[i*3+1] = (Math.random()-0.5) * 6;
  magicPos[i*3+2] = Math.sin(angle) * radius * 0.3 - 3;
  magicData.push({ speed: Math.random() * 0.005 + 0.001, offset: Math.random() * Math.PI * 2 });
}
magicGeom.setAttribute('position', new THREE.BufferAttribute(magicPos, 3));
const magicMat = new THREE.PointsMaterial({ color: 0xc9a84c, size: 0.03, transparent: true, opacity: 0.6 });
const magicPoints = new THREE.Points(magicGeom, magicMat);
scene.add(magicPoints);

// ─── [10] LOOP DE ANIMAÇÃO ──────────────────────────
let t = 0;
function animate3d() {
  requestAnimationFrame(animate3d);
  t += 0.01;

  // Shelf slow rotation
  shelfGroup.rotation.y = Math.sin(t * 0.15) * 0.25;
  shelfGroup.position.y = -0.5 + Math.sin(t * 0.2) * 0.05;

  // Grimório voador
  const fly = window._fly;
  if (fly) {
    const { flyGroup, pivotL, pivotR, runeGem, gemHalo,
            bookInnerLight, bookBackLight, bookArcane,
            letterParticles, BW, BH } = fly;

    flyGroup.position.x = -2.0 + Math.sin(t * 0.6) * 0.55;
    flyGroup.position.y =  0.5 + Math.sin(t * 0.95) * 0.35;
    flyGroup.rotation.z =  Math.sin(t * 0.45) * 0.10;
    flyGroup.rotation.x =  0.15 + Math.sin(t * 0.3) * 0.08;

    const rawFlap = Math.sin(t * 2.6) * 0.72 + 0.82;
    const flap = Math.min(rawFlap, Math.PI / 2 - 0.08);
    pivotL.rotation.y =  flap;
    pivotR.rotation.y = -flap;

    bookInnerLight.intensity = 1.2 + Math.abs(Math.sin(t * 2.6)) * 1.8;
    bookBackLight.intensity  = 0.4 + Math.abs(Math.sin(t * 2.6)) * 0.6;
    bookArcane.intensity     = 0.4 + Math.sin(t * 1.8) * 0.25;
    runeGem.rotation.z += 0.05;
    runeGem.rotation.y += 0.03;
    gemHalo.rotation.z -= 0.03;
    gemHalo.material.opacity = 0.12 + Math.abs(Math.sin(t*2.6)) * 0.18;

    letterParticles.forEach(sp => {
      const d = sp.userData;
      d.life += d.lifeSpeed;
      if (d.life >= 1.0) {
        const s2 = Math.random() > 0.5 ? -1 : 1;
        d.ox = s2 * (0.04 + Math.random() * (BW - 0.18));
        d.oy = (Math.random() - 0.5) * (BH - 0.20);
        d.oz = 0.06;
        d.vx = (Math.random() - 0.5) * 0.009;
        d.vy = 0.004 + Math.random() * 0.007;
        d.vz = 0.010 + Math.random() * 0.012;
        d.life = 0;
      }
      sp.position.set(
        d.ox + d.vx * d.life * 120,
        d.oy + d.vy * d.life * 120,
        d.oz + d.vz * d.life * 120
      );
      const alpha = d.life < 0.15 ? d.life / 0.15 : 1.0 - ((d.life - 0.15) / 0.85);
      sp.material.opacity = Math.max(0, alpha) * 0.85;
      const sc = d.sc * (0.5 + d.life * 0.8);
      sp.scale.set(sc, sc, 1);
    });
  }

  // Vela — chama oscila
  candleLight.intensity = 1.0 + Math.sin(t * 7.3) * 0.35 + Math.sin(t * 13.1) * 0.15;
  flame1.position.x = Math.sin(t * 9.1) * 0.006;
  flame2.position.x = Math.sin(t * 9.1) * 0.004;
  flame1.scale.y = 0.9 + Math.sin(t * 11) * 0.15;
  flame2.scale.y = 0.9 + Math.sin(t * 13) * 0.12;

  // Ampulheta gira devagar
  hourG.rotation.y += 0.004;

  // ── PENA ESCRIBENTE — animação de escrita ────────
  if (window._writing && window._writing.pCtx) {
    var W = window._writing;
    var ws = W.state;
    var qG = W.quillG;

    if (!ws.done) {
      ws.delay++;
      // Velocidade: 1 char a cada 2 frames
      if (ws.delay >= 2) {
        ws.delay = 0;

        var item = W.text[ws.lineIdx];
        if (item) {
          // Renderizar o char atual
          if (item.text && ws.charIdx < item.text.length) {
            var ch = item.text[ws.charIdx];
            var ctx = W.pCtx;

            if (ws.charIdx === 0 && ws.lineIdx === 0 && ws.charsWritten === 0) {
              if(W.drawBg) W.drawBg();
            }

            ctx.font = item.font;
            ctx.fillStyle = item.color;
            ctx.textAlign = item.align;

            var cx = item.align==='center'
              ? item.x - (item.text.length * 3.0) + ws.charIdx * 6.0
              : item.x + ws.charIdx * 6.0;
            if (item.align==='center') {
              // Recalcular posição central real
              ctx.textAlign='left';
              ctx.font=item.font;
              var fullW = ctx.measureText(item.text).width;
              cx = item.x - fullW/2 + ctx.measureText(item.text.slice(0,ws.charIdx)).width;
            }

            // Traço cursivo: pequeno wobble em cada letra
            var wobX = (Math.random()-0.5)*0.6;
            var wobY = (Math.random()-0.5)*0.5;
            ctx.fillText(ch, cx+wobX, item.y+wobY);

            // Ponto brilhante de tinta fresca
            var inkGrd = ctx.createRadialGradient(cx,item.y-2,0,cx,item.y-2,4);
            inkGrd.addColorStop(0,'rgba(20,10,40,0.18)');
            inkGrd.addColorStop(1,'rgba(20,10,40,0)');
            ctx.fillStyle = inkGrd;
            ctx.beginPath(); ctx.arc(cx, item.y-2, 4, 0, Math.PI*2); ctx.fill();

            W.parchTex.needsUpdate = true;

            // Mover a pena para a posição deste char no espaço 3D
            // O pergaminho ocupa ~0.72 x 0.94 units, canvas 384x512 px
            var normX = (cx / 384) - 0.5;       // -0.5 a 0.5
            var normZ = (item.y / 512) - 0.5;    // -0.5 a 0.5
            var targetX = normX * 0.68 - 0.32;   // offset da posição do scrollG
            var targetZ = normZ * 0.88 + 0.14;
            var targetY = 0.46 + Math.sin(t*12)*0.004; // flutua acima do papel

            qG.position.x += (targetX - qG.position.x) * 0.22;
            qG.position.z += (targetZ - qG.position.z) * 0.22;
            qG.position.y += (targetY - qG.position.y) * 0.18;

            var dx = targetX - qG.position.x;
            qG.rotation.z = 0.40 + dx * 0.5;
            qG.rotation.y = 0.25 + (targetZ - qG.position.z) * 0.3;
            qG.rotation.x = -0.10 - 0.05; // levemente abaixada escrevendo

            ws.charIdx++;
            ws.charsWritten++;
          } else {
            // Fim da linha: avançar para a próxima
            ws.lineIdx++;
            ws.charIdx = 0;
            // Pausa maior entre linhas
            ws.delay = -4;

            qG.position.y += 0.025;
          }
        } else {
          // Texto todo escrito — pena volta a pousar
          ws.done = true;
          ws.restart = 0;
        }
      }
    } else {
      // Pena repousa após escrever — oscila suave
      qG.position.y = 0.48 + Math.sin(t*0.9)*0.012;
      qG.rotation.z = 0.40 + Math.sin(t*0.6)*0.03;

      ws.restart++;
      // Após ~8 segundos, reinicia tudo do zero
      if (ws.restart > 480) {
        if(W.drawBg) W.drawBg();
        W.parchTex.needsUpdate = true;
        ws.lineIdx = 0; ws.charIdx = 0;
        ws.charsWritten = 0; ws.done = false;
        ws.restart = 0; ws.delay = 0;
      }
    }

    // Pena sempre oscila levemente (respiração)
    W.featherMesh.rotation.z = Math.sin(t*1.8)*0.018;
  }

  // Chama da vela — tremeluz e pisca
  if (window._scene_extras) {
    const fl = window._scene_extras.flameLight;
    fl.intensity = 2.2 + Math.sin(t * 8.3) * 0.4 + Math.sin(t * 13.7) * 0.2;
    fl.distance  = 2.5 + Math.sin(t * 5.1) * 0.1;
    // Leve oscilação da posição (como vento suave)
    fl.position.x = -0.62 + Math.sin(t * 4.2) * 0.012;
    fl.position.z = -0.22 + Math.cos(t * 3.8) * 0.008;
  }

  // Gatinho z z Z
  if (window._cat) {
    var cat = window._cat;
    cat.catSprite.position.y = -1.6 + Math.sin(t * 0.5) * 0.04;
    cat.catSprite.position.x =  1.8 + Math.sin(t * 0.3) * 0.02;
    cat.zSprites.forEach(function(zs, i) {
      var d = zs.userData;
      d.timer += 0.013;
      var cycle = ((d.timer % 2.8) + 2.8) % 2.8 / 2.8;
      var alpha = cycle < 0.2 ? cycle/0.2 : cycle > 0.75 ? 1-(cycle-0.75)/0.25 : 1;
      zs.material.opacity = Math.max(0, alpha) * 0.92;
      zs.position.y = d.oy + cycle * 0.28;
      zs.position.x = d.ox + Math.sin(d.timer * 1.2 + d.phase) * 0.04;
      var sc = (0.14 + i * 0.05) * (0.85 + cycle * 0.3);
      zs.scale.set(sc, sc, 1);
    });
  }

  // Floating runes
  runeParticles.forEach(r => {
    r.position.y += Math.sin(t + r.userData.floatOffset) * 0.003;
    r.rotation.z += r.userData.rotSpeed * 0.02;
    r.rotation.x += 0.01;
  });

  // Magic particles drift
  const pos = magicGeom.attributes.position.array;
  for (let i = 0; i < magicCount; i++) {
    pos[i*3+1] += magicData[i].speed;
    if (pos[i*3+1] > 3) pos[i*3+1] = -3;
    pos[i*3] += Math.sin(t + magicData[i].offset) * 0.001;
  }
  magicGeom.attributes.position.needsUpdate = true;

  // Gold light orbit
  goldLight.position.x = Math.sin(t * 0.3) * 4;
  goldLight.position.z = Math.cos(t * 0.3) * 4 + 2;

  renderer.render(scene, camera);
}
animate3d();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ─── [11] SCROLL REVEAL ─────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ─── [12] TEMA CLARO / ESCURO ───────────────────────
const themeToggle = document.getElementById('theme-toggle');
let isLight = false;

function applyTheme(light) {
  isLight = light;
  document.documentElement.classList.toggle('light', light);
  themeToggle.textContent = light ? '☀️' : '🌙';
  themeToggle.title = light ? 'Mudar para modo escuro' : 'Mudar para modo claro';
  localStorage.setItem('cgTheme', light ? 'light' : 'dark');
  if (typeof scene !== 'undefined') {
    scene.background = new THREE.Color(light ? 0xe8d9b5 : 0x080408);
    // Ajustar luz ambiente para tom quente no claro
    ambientLight.color.set(light ? 0xf5e0a0 : 0x2a1a3a);
    ambientLight.intensity = light ? 3.5 : 2;
    goldLight.intensity = light ? 1.5 : 3;
  }
  // Partículas 2D adaptadas ao tema
  window._lightParticles = light;
}

themeToggle.addEventListener('click', () => applyTheme(!isLight));

// Restaurar tema salvo
const saved = localStorage.getItem('cgTheme');
if (saved === 'light') applyTheme(true);

// ══════════════════════════════════════════════════
// ─── [13] ESTRELAS CADENTES ─────────────────────────
const rainCanvas = document.getElementById('code-rain-canvas');
const rctx = rainCanvas.getContext('2d');

function resizeRain() {
  rainCanvas.width  = window.innerWidth;
  rainCanvas.height = window.innerHeight;
}
resizeRain();
window.addEventListener('resize', resizeRain);

const codeSnippets = [
  'const x = 42', 'async/await', 'git commit -m',
  'npm install', 'class Mago', '.map(x => x*2)',
  'console.log()', '<div></div>', '() => {}',
  'useState(0)', 'fetch(url)', '#include<stdio>',
  'print("✦")', 'SELECT * FROM', 'def cast():',
  'while True:', 'return null', '0xFF00FF',
  'try { } catch', 'import React', 'for(;;){}',
  '!== undefined', '?.grimoire', '...spread',
  'Array.from()', 'Promise.all', 'Object.keys',
  '&&', '||', '>>', '===', 'fn()',
];

const STAR_COUNT = 22;
const stars = [];

function newStar(randomStart) {
  const angle = (22 + Math.random() * 28) * Math.PI / 180;
  const speed = 2.5 + Math.random() * 4.5;
  const isGold = Math.random() < 0.5;
  const hue   = isGold ? (42 + Math.random()*16) : (175 + Math.random()*25);
  const sat   = 75 + Math.random() * 20;
  const lit   = 55 + Math.random() * 22;
  return {
    x: Math.random() * window.innerWidth * 1.4 - window.innerWidth * 0.15,
    y: randomStart ? Math.random() * window.innerHeight : -80,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    text: codeSnippets[Math.floor(Math.random() * codeSnippets.length)],
    size: 9 + Math.random() * 5,
    hue, sat, lit,
    life: randomStart ? Math.random() * 0.6 : 0,
    maxLife: 100 + Math.random() * 160,
    trail: [],
  };
}

for (let i = 0; i < STAR_COUNT; i++) stars.push(newStar(true));

function animateRain() {
  requestAnimationFrame(animateRain);
  if (isLight) { rctx.clearRect(0,0,rainCanvas.width,rainCanvas.height); return; }

  // Fade suave do fundo em vez de clear total (efeito cauda)
  rctx.fillStyle = 'rgba(8,4,8,0.18)';
  rctx.fillRect(0, 0, rainCanvas.width, rainCanvas.height);

  stars.forEach((s, idx) => {
    s.life += 1 / s.maxLife;

    // Calcular alpha com fade in/out
    let alpha;
    if (s.life < 0.12) alpha = s.life / 0.12;
    else if (s.life > 0.75) alpha = 1 - (s.life - 0.75) / 0.25;
    else alpha = 1;
    alpha = Math.max(0, Math.min(1, alpha));

    // Trail
    s.trail.unshift({ x: s.x, y: s.y });
    if (s.trail.length > 28) s.trail.pop();

    // Desenhar cauda
    for (let t = 1; t < s.trail.length; t++) {
      const prog = (1 - t / s.trail.length);
      const a = prog * alpha * 0.65;
      if (a < 0.01) continue;
      rctx.beginPath();
      rctx.moveTo(s.trail[t-1].x, s.trail[t-1].y);
      rctx.lineTo(s.trail[t].x, s.trail[t].y);
      rctx.strokeStyle = `hsla(${s.hue},${s.sat}%,${s.lit}%,${a})`;
      rctx.lineWidth = prog * 3 + 0.5;
      rctx.stroke();
    }

    // Núcleo brilhante na ponta
    const grd = rctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 9);
    grd.addColorStop(0, `hsla(${s.hue},${s.sat}%,${Math.min(s.lit+25,95)}%,${alpha * 0.95})`);
    grd.addColorStop(0.5, `hsla(${s.hue},${s.sat}%,${s.lit}%,${alpha * 0.4})`);
    grd.addColorStop(1, `hsla(${s.hue},${s.sat}%,${s.lit}%,0)`);
    rctx.fillStyle = grd;
    rctx.beginPath();
    rctx.arc(s.x, s.y, 9, 0, Math.PI * 2);
    rctx.fill();

    // Texto de código rotacionado na direção do movimento
    rctx.save();
    rctx.translate(s.x, s.y);
    rctx.rotate(Math.atan2(s.vy, s.vx));
    rctx.globalAlpha = alpha * 0.9;
    rctx.fillStyle = `hsl(${s.hue},${s.sat}%,${s.lit+10}%)`;
    rctx.shadowColor = `hsl(${s.hue},${s.sat}%,${s.lit}%)`;
    rctx.shadowBlur = 10;
    rctx.font = `${s.size}px "JetBrains Mono", monospace`;
    rctx.fillText(s.text, 14, 4);
    rctx.shadowBlur = 0;
    rctx.globalAlpha = 1;
    rctx.restore();

    // Mover
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.035; // gravidade suave

    // Resetar
    if (s.life >= 1 || s.y > rainCanvas.height + 100 || s.x > rainCanvas.width + 100) {
      stars[idx] = newStar(false);
    }
  });
}

animateRain();

// ─── [14] LINKAGEM COM AUTH ────────────────────────────
(function setupNavLinks() {
  // Botões que redirecionam para auth.html
  const toAuth = [
    '.btn-primary',          // "Abrir o Grimório" e "Criar Conta Grátis"
    '.nav-cta',              // "Inscrever-se" no nav
  ];

  toAuth.forEach(sel => {
    document.querySelectorAll(sel).forEach(btn => {
      btn.addEventListener('click', () => {
        // Fade out suave antes de redirecionar
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '0';
        setTimeout(() => { window.location.href = '../Login/auth.html'; }, 500);
      });
    });
  });

  // "Ver Manifesto" rola suave para a seção #languages
  document.querySelectorAll('.btn-secondary').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelector('#languages')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
})();
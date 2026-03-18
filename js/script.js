// ── CURSOR ─────────────────────────────────────────────────────────────
const cur = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cur.style.left = e.clientX + 'px';
  cur.style.top  = e.clientY + 'px';
});
document.addEventListener('mousedown', () => cur.classList.add('big'));
document.addEventListener('mouseup',   () => cur.classList.remove('big'));

// ── ROSE BUILDER ───────────────────────────────────────────────────────
const PAL = {
  glow:  ['#ff5595','#f01d65','#d01455','#a80e42','#7a0830','#4e0618'],
  mid:   ['#ec1862','#cb1050','#a40c40','#800830','#5c0622','#3c0414'],
  deep:  ['#c41250','#a00e40','#7c0a30','#5c0622','#3e0416','#28020c'],
};

function buildRose(sz, pal) {
  const c = PAL[pal];
  const frag = document.createDocumentFragment();

  const ring = (count, pw, ph, offAng, c1, c2, zi, op, topFrac) => {
    for(let i=0;i<count;i++){
      const p = document.createElement('div');
      p.className = 'petal';
      const ang = (i/count)*360 + offAng;
      const top = sz * topFrac;
      p.style.cssText = [
        `width:${pw}px`,`height:${ph}px`,
        `margin-left:${-pw/2}px`,
        `top:${top}px`,
        `background:radial-gradient(ellipse at 36% 22%, ${c1}, ${c2})`,
        `transform:rotate(${ang}deg)`,
        `z-index:${zi}`,
        `opacity:${op}`,
        `box-shadow:inset 0 ${-ph*.07}px ${ph*.1}px rgba(0,0,0,.35),`+
                   `inset 0 ${ph*.03}px ${ph*.06}px rgba(255,100,180,.1)`,
      ].join(';');
      frag.appendChild(p);
    }
  };

  ring(9, sz*.44, sz*.58,  0,   c[0], c[1], 1, .84, .12);
  ring(7, sz*.34, sz*.46, 22,   c[1], c[2], 2, .90, .23);
  ring(6, sz*.26, sz*.35,  9,   c[2], c[3], 3, .93, .31);
  ring(5, sz*.18, sz*.24, 14,   c[3], c[4], 4, .95, .37);
  ring(4, sz*.11, sz*.15,  5,   c[4], c[5], 5, .97, .42);

  const cr = sz*.08;
  const ctr = document.createElement('div');
  ctr.style.cssText = [
    'position:absolute','border-radius:50%',
    `width:${cr*2}px`,`height:${cr*2}px`,
    `background:${c[5]}`,
    'left:50%',`top:${sz*.5-cr}px`,
    `margin-left:${-cr}px`,
    'z-index:6',
  ].join(';');
  frag.appendChild(ctr);
  return frag;
}

// Layout: cx/cy within 310px cluster, centered at left:50% translateX(-50%)
const LAYOUT = [
  // front / center
  {x:120, y:118, sz:88, p:'mid',  d:.55, z:22, bl:0   },
  // ring 2
  {x: 58, y:136, sz:78, p:'glow', d:.70, z:20, bl:0   },
  {x:182, y:136, sz:78, p:'deep', d:.70, z:20, bl:0   },
  {x:120, y: 66, sz:74, p:'glow', d:.80, z:19, bl:0   },
  {x:120, y:173, sz:72, p:'deep', d:.85, z:18, bl:0   },
  // ring 3
  {x: 14, y:104, sz:68, p:'deep', d:.90, z:16, bl:.5  },
  {x:226, y:104, sz:68, p:'mid',  d:.90, z:16, bl:.5  },
  {x: 65, y: 60, sz:64, p:'mid',  d:.98, z:15, bl:0   },
  {x:175, y: 60, sz:64, p:'glow', d:.98, z:15, bl:0   },
  {x: 55, y:176, sz:62, p:'glow', d:1.05,z:14, bl:.5  },
  {x:185, y:176, sz:62, p:'mid',  d:1.05,z:14, bl:.5  },
  // ring 4
  {x: -8, y:152, sz:57, p:'mid',  d:1.12,z:12, bl:1   },
  {x:248, y:152, sz:57, p:'deep', d:1.12,z:12, bl:1   },
  {x: 22, y: 44, sz:55, p:'deep', d:1.18,z:11, bl:1   },
  {x:218, y: 44, sz:55, p:'mid',  d:1.18,z:11, bl:1   },
  {x:120, y: 14, sz:60, p:'mid',  d:1.14,z:13, bl:1   },
  {x: 64, y:218, sz:52, p:'deep', d:1.22,z:10, bl:1.4 },
  {x:176, y:218, sz:52, p:'glow', d:1.22,z:10, bl:1.4 },
  // ring 5
  {x: 18, y:200, sz:48, p:'glow', d:1.28,z: 9, bl:1.5 },
  {x:222, y:200, sz:48, p:'mid',  d:1.28,z: 9, bl:1.5 },
  {x: 54, y:  8, sz:50, p:'glow', d:1.32,z: 8, bl:1.5 },
  {x:186, y:  8, sz:50, p:'deep', d:1.32,z: 8, bl:1.5 },
  {x:-20, y: 86, sz:46, p:'deep', d:1.38,z: 7, bl:2   },
  {x:264, y: 86, sz:46, p:'glow', d:1.38,z: 7, bl:2   },
  {x: -2, y: 42, sz:43, p:'mid',  d:1.44,z: 6, bl:2.5 },
  {x:262, y: 42, sz:43, p:'deep', d:1.44,z: 6, bl:2.5 },
];

const rc = document.getElementById('rc');

LAYOUT.forEach(r => {
  const wrap = document.createElement('div');
  wrap.className = 'rose';
  wrap.style.cssText = [
    `left:${r.x}px`,`top:${r.y}px`,
    `width:${r.sz}px`,`height:${r.sz}px`,
    `z-index:${r.z}`,`opacity:0`,
    `filter:blur(${r.bl}px)`,
    `animation:riseRose .9s cubic-bezier(.16,1,.3,1) ${r.d}s forwards`,
  ].join(';');

  const body = document.createElement('div');
  body.className = 'rbody';
  body.style.cssText = [
    `width:${r.sz}px`,`height:${r.sz}px`,'position:relative',
    `--sd:${(2.3+Math.random()*2.2).toFixed(2)}s`,
    `--dl:${r.d.toFixed(2)}s`,
    `--ra:${(-0.7-Math.random()*.9).toFixed(2)}deg`,
    `--rb:${( 0.6+Math.random()*.9).toFixed(2)}deg`,
  ].join(';');

  body.appendChild(buildRose(r.sz, r.p));
  wrap.appendChild(body);
  rc.appendChild(wrap);
});

// ── CANVAS ENGINE ──────────────────────────────────────────────────────
const cvs = document.getElementById('c');
const ctx = cvs.getContext('2d');

function resize(){
  cvs.width  = innerWidth;
  cvs.height = innerHeight;
}
resize();
addEventListener('resize', resize);

// Sparkles
const SPARKS = Array.from({length:90}, () => ({
  x:  Math.random() * innerWidth,
  y:  Math.random() * innerHeight,
  r:  .35 + Math.random() * 1.7,
  vy: -(0.07 + Math.random() * .28),
  vx: (Math.random()-.5) * .22,
  op: .06 + Math.random() * .7,
  fl: Math.random() * Math.PI * 2,
  fls:.016 + Math.random() * .04,
}));

// Falling petals
const PCOLS = ['#e8185e','#d4144c','#f83070','#c00e42','#f01060','#b80c3c'];
const petals = [];
let ptimer = 0;

function spawnPetal(x, y, burst) {
  const n = burst ? 14 : 1;
  for(let i=0;i<n;i++){
    petals.push({
      x: x ?? (Math.random() * innerWidth),
      y: y ?? -25,
      vx: burst ? (Math.random()-.5)*6   : (Math.random()-.5)*1.6,
      vy: burst ? -(1.5+Math.random()*5) :  .5+Math.random()*1.4,
      rot:   Math.random()*Math.PI*2,
      rotV:  (Math.random()-.5)*.08,
      w:  burst ? 5+Math.random()*14 : 8+Math.random()*22,
      h:  burst ? 3+Math.random()*9  : 5+Math.random()*14,
      op: burst ? .5+Math.random()*.5 : .35+Math.random()*.55,
      col: PCOLS[Math.floor(Math.random()*PCOLS.length)],
      sw: Math.random()*Math.PI*2,
      swV:.011+Math.random()*.026,
      swA: burst ? .5+Math.random() : .2+Math.random()*.9,
    });
  }
}

function drawPetal(p){
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.op;
  ctx.fillStyle = p.col;
  ctx.beginPath();
  ctx.ellipse(0,0,p.w/2,p.h/2,0,0,Math.PI*2);
  ctx.fill();
  // sheen
  ctx.globalAlpha = p.op * .22;
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.ellipse(-p.w*.1,-p.h*.14,p.w*.18,p.h*.16,-.28,0,Math.PI*2);
  ctx.fill();
  ctx.restore();
}

document.addEventListener('click', e => spawnPetal(e.clientX, e.clientY, true));

// Parallax on mouse
const bq = document.getElementById('bouquet');
let mx=0, my=0, tx=0, ty=0;
document.addEventListener('mousemove', e => {
  mx = (e.clientX - innerWidth/2)  / (innerWidth/2);
  my = (e.clientY - innerHeight/2) / (innerHeight/2);
});

let last = 0;
function frame(ts){
  requestAnimationFrame(frame);
  const dt = Math.min((ts-last)/1000, .05);
  last = ts;

  // smooth parallax
  tx += (mx*10 - tx) * .06;
  ty += (my* 7 - ty) * .06;
  bq.style.transform = `translate(${tx}px,${ty}px)`;

  ctx.clearRect(0,0,cvs.width,cvs.height);

  // sparkles
  SPARKS.forEach(s => {
    s.fl += s.fls;
    s.x  += s.vx;
    s.y  += s.vy;
    if(s.y < -4)         s.y = cvs.height+4;
    if(s.x < 0)          s.x = cvs.width;
    if(s.x > cvs.width)  s.x = 0;
    const op = s.op * (.4 + .6*Math.sin(s.fl));
    ctx.save();
    ctx.globalAlpha = op;
    ctx.fillStyle = '#ffb0cc';
    ctx.shadowBlur  = 6;
    ctx.shadowColor = 'rgba(240,80,140,.55)';
    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  });

  // spawn + animate petals
  ptimer += dt;
  if(ptimer > .44){ spawnPetal(); ptimer=0; }

  for(let i=petals.length-1;i>=0;i--){
    const p = petals[i];
    p.sw  += p.swV;
    p.x   += p.vx + Math.sin(p.sw)*p.swA;
    p.y   += p.vy;
    p.rot += p.rotV;
    if(p.vy < 0) p.vy += .065;
    if(p.y > cvs.height+30){ petals.splice(i,1); continue; }
    drawPetal(p);
  }
}
requestAnimationFrame(frame);

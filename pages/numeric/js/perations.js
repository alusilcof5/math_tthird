
/* ════════════════════════════════════════
   SIDENAV ACTIVE STATE
════════════════════════════════════════ */
const sections = document.querySelectorAll('section[id], div.closing');
const navLinks = document.querySelectorAll('.sidenav a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting){
      navLinks.forEach(l => l.classList.remove('active'));
      const link = document.querySelector(`.sidenav a[href="#${e.target.id}"]`);
      if(link) link.classList.add('active');
    }
  });
}, { rootMargin:'-30% 0px -60% 0px' });

sections.forEach(s => observer.observe(s));

/* ════════════════════════════════════════
   CALCULATOR
════════════════════════════════════════ */
const switchTab = tab => {
  document.querySelectorAll('.calc-tab').forEach((t,i) => t.classList.toggle('active', t.textContent.toLowerCase().includes(tab)));
  document.querySelectorAll('.calc-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('panel-'+tab).classList.add('active');
};

// classify number into its smallest set
const classify = n => {
  if(!isFinite(n)) return 'indefinido';
  if(Number.isInteger(n)){
    if(n >= 0) return `ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ (natural)`;
    return `ℤ ⊂ ℚ ⊂ ℝ (entero negativo)`;
  }
  // check if rational-like (up to precision)
  const str = n.toString();
  return `ℚ ⊂ ℝ (racional decimal)`;
};

const showResult = (id, val, extra='') => {
  const el = document.getElementById(id);
  if(val === null){
    el.innerHTML = `<div class="r-label">Error</div><span style="color:#fda4af">⚠️ ${extra}</span>`;
    return;
  }
  const cls = classify(val);
  el.innerHTML = `<div class="r-label">Resultado</div>
    <div class="r-val">${extra || val}</div>
    <div class="r-set">${cls}</div>`;
};

const calcBasic = () => {
  const a = parseFloat(document.getElementById('ba').value);
  const b = parseFloat(document.getElementById('bb').value);
  const op = document.getElementById('bop').value;
  if(isNaN(a)||isNaN(b)){ showResult('res-basic',null,'Introduce dos números válidos'); return; }
  let res, label;
  switch(op){
    case '+': res=a+b; label=`${a} + ${b} = ${res}`; break;
    case '−': res=a-b; label=`${a} − ${b} = ${res}`; break;
    case '×': res=a*b; label=`${a} × ${b} = ${res}`; break;
    case '÷':
      if(b===0){ showResult('res-basic',null,'División por 0 imposible'); return; }
      res=a/b; label=`${a} ÷ ${b} = ${res}`; break;
  }
  showResult('res-basic', res, label);
};

const gcd = (a,b) => { a=Math.abs(a);b=Math.abs(b); while(b){[a,b]=[b,a%b];} return a; };

const calcFrac = () => {
  const a1=parseInt(document.getElementById('fa1').value);
  const a2=parseInt(document.getElementById('fa2').value);
  const b1=parseInt(document.getElementById('fb1').value);
  const b2=parseInt(document.getElementById('fb2').value);
  const op=document.getElementById('fop').value;
  if([a1,a2,b1,b2].some(isNaN)){ showResult('res-frac',null,'Rellena todos los campos'); return; }
  if(a2===0||b2===0){ showResult('res-frac',null,'Los denominadores no pueden ser 0'); return; }
  let rn,rd;
  switch(op){
    case '+': rn=a1*b2+b1*a2; rd=a2*b2; break;
    case '−': rn=a1*b2-b1*a2; rd=a2*b2; break;
    case '×': rn=a1*b1; rd=a2*b2; break;
    case '÷':
      if(b1===0){ showResult('res-frac',null,'No puedes dividir por la fracción 0/n'); return; }
      rn=a1*b2; rd=a2*b1; break;
  }
  const g=gcd(Math.abs(rn),Math.abs(rd));
  const sn=rn/g, sd=rd/g;
  const frac = sd<0 ? `${-sn}/${-sd}` : `${sn}/${sd}`;
  const dec  = sn/sd;
  const label = `${a1}/${a2} ${op} ${b1}/${b2} = ${frac} ≈ ${dec.toFixed(4)}`;
  showResult('res-frac', dec, label);
};

const calcRad = () => {
  const n=parseInt(document.getElementById('ri').value)||2;
  const a=parseFloat(document.getElementById('ra').value);
  if(isNaN(a)){ showResult('res-rad',null,'Introduce un radicando'); return; }
  if(a<0 && n%2===0){ showResult('res-rad',null,'Raíz de índice par de número negativo: no existe en ℝ'); return; }
  const res = Math.sign(a)*Math.pow(Math.abs(a),1/n);
  const isPerfect = Number.isInteger(res);
  const label = `${n}√${a} = ${res.toFixed(6)}${isPerfect?' (exacta)':' (irracional aproximado)'}`;
  showResult('res-rad', res, label);
};

const calcPow = () => {
  const a=parseFloat(document.getElementById('pa').value);
  const n=parseInt(document.getElementById('pn').value);
  if(isNaN(a)||isNaN(n)){ showResult('res-pow',null,'Introduce base y exponente'); return; }
  const res=Math.pow(a,n);
  const label=`(${a})^${n} = ${Number.isInteger(res)?res:res.toFixed(6)}`;
  showResult('res-pow', res, label);
};

/* ════════════════════════════════════════
   QUIZ
════════════════════════════════════════ */
const QS = [
  { q:'¿Cuál es el resultado de (−3) × (−4) + (−2)?',
    opts:['−14','10','14','−10'], ans:1,
    ok:'✅ Correcto. (−3)×(−4)=+12, luego 12+(−2)=10.',
    err:'❌ Aplica jerarquía: primero ×: (−3)×(−4)=+12; luego +: 12−2=10.' },
  { q:'¿A qué conjunto pertenece √(−9)?',
    opts:['ℝ','ℚ','ℤ','No existe en ℝ'], ans:3,
    ok:'✅ Exacto. Las raíces de índice par de negativos no existen en ℝ.',
    err:'❌ √(negativo) con índice par no está en ℝ. Necesitaríamos números complejos.' },
  { q:'Simplifica √72.',
    opts:['8√2','6√2','36√2','4√3'], ans:1,
    ok:'✅ √72 = √(36×2) = 6√2. ¡Bien hecho!',
    err:'❌ Busca el cuadrado perfecto mayor que divide a 72: 36. √72=√36·√2=6√2.' },
  { q:'Calcula 3/4 + 5/6.',
    opts:['8/10 = 4/5','19/12','8/12','2/3'], ans:1,
    ok:'✅ Correcto. mcm(4,6)=12; 9/12+10/12=19/12.',
    err:'❌ Halla mcm(4,6)=12. Amplifica: 3/4=9/12 y 5/6=10/12. Suma: 19/12.' },
  { q:'¿Cuál de estas afirmaciones sobre las operaciones es VERDADERA?',
    opts:['La resta es conmutativa en ℝ','ℕ es cerrado en la resta','ℚ es cerrado en la división (divisor ≠ 0)','Los irracionales son cerrados en la suma'], ans:2,
    ok:'✅ Sí, ℚ es cerrado en ÷ siempre que no dividas por cero.',
    err:'❌ La correcta es que ℚ está cerrado en la división (÷0 aparte). La resta no es conmutativa; ℕ falla en resta; los irracionales pueden dar racionales al sumarse.' },
  { q:'¿Cuál es el resultado de racionalizar 1/√3?',
    opts:['√3/9','√3/3','1/3','3/√3'], ans:1,
    ok:'✅ 1/√3 × √3/√3 = √3/3. ¡Correcto!',
    err:'❌ Multiplica arriba y abajo por √3: (1·√3)/(√3·√3) = √3/3.' },
  { q:'¿Qué propiedad aplica aquí: 2×(3+√5) = 2×3 + 2×√5?',
    opts:['Asociativa','Conmutativa','Distributiva','Del elemento neutro'], ans:2,
    ok:'✅ La propiedad distributiva: a×(b+c) = a·b + a·c.',
    err:'❌ Es la propiedad distributiva del producto respecto a la suma.' },
  { q:'El intervalo (−2, 5] representa:',
    opts:['−2 < x < 5','−2 ≤ x ≤ 5','−2 < x ≤ 5','−2 ≤ x < 5'], ans:2,
    ok:'✅ Correcto. Paréntesis = excluye (−2 no incluido), corchete = incluye (5 sí incluido).',
    err:'❌ Paréntesis "(" excluye el extremo, corchete "]" lo incluye. Por tanto: −2 < x ≤ 5.' },
];

let qCur=0, qScore=0, qAnswered=false;

const buildQuiz = () => {
  const prog=document.getElementById('qProg');
  const cards=document.getElementById('qCards');
  prog.innerHTML=''; cards.innerHTML='';
  document.getElementById('qResult').classList.remove('show');

  QS.forEach((q,i)=>{
    const dot=document.createElement('div');
    dot.className='q-prog-dot'+(i===0?' live':'');
    dot.id='dot'+i; prog.appendChild(dot);

    const card=document.createElement('div');
    card.className='q-card'+(i===0?' live':'');
    card.id='qc'+i;
    card.innerHTML=`
      <p class="q-text"><span class="q-num">Pregunta ${i+1} de ${QS.length}</span>${q.q}</p>
      <div class="q-opts">${q.opts.map((o,j)=>`<button class="q-opt" data-q="${i}" data-j="${j}">${o}</button>`).join('')}</div>
      <div class="q-fb" id="fb${i}"></div>
      <div class="q-nav">
        <button class="btn-next" id="next${i}" onclick="nextQ(${i})" disabled>${i<QS.length-1?'Siguiente →':'Ver resultado 🎉'}</button>
        <span class="q-score-live" id="sc${i}"></span>
      </div>`;
    cards.appendChild(card);
  });

  document.querySelectorAll('.q-opt').forEach(b=>b.addEventListener('click',()=>answer(b)));
};

const answer = btn => {
  const qi=+btn.dataset.q, j=+btn.dataset.j;
  if(qAnswered && qCur===qi) return;
  qAnswered=true;
  const q=QS[qi]; const correct=j===q.ans;
  if(correct) qScore++;
  document.querySelectorAll(`.q-opt[data-q="${qi}"]`).forEach((b,k)=>{
    b.disabled=true;
    if(k===q.ans) b.classList.add('correct');
    else if(k===j && !correct) b.classList.add('wrong');
  });
  const fb=document.getElementById('fb'+qi);
  fb.textContent=correct?q.ok:q.err;
  fb.className='q-fb show '+(correct?'ok':'err');
  document.getElementById('next'+qi).disabled=false;
  document.getElementById('sc'+qi).textContent=`Puntuación: ${qScore}/${qi+1}`;
};

const nextQ = qi => {
  document.getElementById('qc'+qi).classList.remove('live');
  document.getElementById('dot'+qi).className='q-prog-dot done';
  const next=qi+1;
  if(next<QS.length){
    document.getElementById('qc'+next).classList.add('live');
    document.getElementById('dot'+next).className='q-prog-dot live';
    qAnswered=false; qCur=next;
  } else { showFinal(); }
};

const showFinal = () => {
  document.getElementById('qResult').classList.add('show');
  document.getElementById('qBig').textContent=`${qScore}/${QS.length}`;
  const msgs=['¡Sigue practicando! Cada error enseña. 💪','¡Buen intento! Repasa los apartados que fallaste. 📚','¡Muy bien! Tienes una base sólida. 🌟','¡Excelente! Casi perfecto. 🏆','¡Perfecto! Dominas las operaciones en ℝ. 🎉'];
  document.getElementById('qMsg').textContent=msgs[Math.min(qScore,msgs.length-1)];
};

const resetQuiz=()=>{ qCur=0;qScore=0;qAnswered=false; buildQuiz(); };

buildQuiz();

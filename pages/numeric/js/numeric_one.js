const QUESTIONS = [
    {
      q: '¿A cuál de estos conjuntos pertenece el número −7?',
      opts: ['Solo ℕ', 'ℤ y también ℚ y ℝ', 'Solo ℚ', 'No pertenece a ninguno'],
      ans: 1,
      ok: '✅ ¡Correcto! −7 es entero (ℤ), y como todo entero también es racional (ℚ) y real (ℝ).',
      err: '❌ Los negativos enteros son de ℤ, pero como ℤ ⊂ ℚ ⊂ ℝ, también pertenece a estos.'
    },
    {
      q: '¿Cuál de estos números es irracional (pertenece a ℝ pero no a ℚ)?',
      opts: ['0,5', '3/4', '√5', '−6'],
      ans: 2,
      ok: '✅ ¡Exacto! √5 ≈ 2,2360679… es infinito y no periódico: no puede escribirse como fracción.',
      err: '❌ Los irracionales son decimales infinitos no periódicos. Solo √5 cumple eso aquí.'
    },
    {
      q: 'La temperatura baja de 3 °C a −4 °C. ¿En qué conjunto vive el resultado?',
      opts: ['ℕ', 'ℤ', 'ℚ pero no ℤ', 'ℝ pero no ℚ'],
      ans: 1,
      ok: '✅ Correcto. −4 es un entero negativo: pertenece a ℤ (y por inclusión también a ℚ y ℝ).',
      err: '❌ El resultado es −4, un número entero negativo → ℤ.'
    },
    {
      q: '¿Cuál de estas afirmaciones es FALSA?',
      opts: ['Todo natural es entero', 'Todo racional es real', 'Todo entero es natural', 'Todo entero es racional'],
      ans: 2,
      ok: '✅ ¡Bien visto! Los naturales están dentro de los enteros, no al revés. −3 es entero pero NO natural.',
      err: '❌ La falsa es "todo entero es natural": por ejemplo, −3 es entero pero no es natural.'
    },
    {
      q: 'Repartes una pizza en 3 partes iguales y te comes 2. ¿El resultado es…?',
      opts: ['Un número natural', 'Un número entero negativo', 'Un número racional (fracción)', 'Un número irracional'],
      ans: 2,
      ok: '✅ ¡Genial! 2/3 = 0,666… es un decimal periódico → racional (ℚ).',
      err: '❌ Comer 2 de 3 trozos es 2/3, una fracción → racional (ℚ).'
    }
  ];

  let current = 0, score = 0, answered = false;

  function buildQuiz() {
    const container = document.getElementById('quizCards');
    const progress = document.getElementById('qProgress');
    container.innerHTML = '';
    progress.innerHTML = '';

    QUESTIONS.forEach((q, i) => {
      // dot
      const dot = document.createElement('div');
      dot.className = 'q-dot' + (i === 0 ? ' active' : '');
      dot.id = 'dot-' + i;
      progress.appendChild(dot);

      // card
      const card = document.createElement('div');
      card.className = 'quiz-card' + (i === 0 ? ' active' : '');
      card.id = 'qcard-' + i;

      card.innerHTML = `
        <p class="quiz-q">❓ Pregunta ${i+1} de ${QUESTIONS.length}: ${q.q}</p>
        <div class="quiz-options">
          ${q.opts.map((o,j)=>`<button class="quiz-btn" data-q="${i}" data-idx="${j}">${o}</button>`).join('')}
        </div>
        <div class="quiz-feedback" id="fb-${i}"></div>
        <div class="quiz-nav">
          <button class="btn-primary" id="nextBtn-${i}" onclick="nextQ(${i})" disabled>
            ${i < QUESTIONS.length-1 ? 'Siguiente →' : 'Ver resultado 🎉'}
          </button>
          <span class="quiz-score" id="sc-${i}"></span>
        </div>
      `;
      container.appendChild(card);
    });

    // bind option buttons
    document.querySelectorAll('.quiz-btn').forEach(btn => {
      btn.addEventListener('click', () => handleAnswer(btn));
    });
  }

  function handleAnswer(btn) {
    const qi = +btn.dataset.q;
    if (answered && current === qi) return;
    answered = true;

    const q = QUESTIONS[qi];
    const chosen = +btn.dataset.idx;
    const isCorrect = chosen === q.ans;

    if (isCorrect) score++;

    // style buttons
    document.querySelectorAll(`.quiz-btn[data-q="${qi}"]`).forEach((b, j) => {
      b.disabled = true;
      if (j === q.ans) b.classList.add('correct');
      else if (j === chosen && !isCorrect) b.classList.add('wrong');
    });

    const fb = document.getElementById('fb-' + qi);
    fb.textContent = isCorrect ? q.ok : q.err;
    fb.className = 'quiz-feedback show ' + (isCorrect ? 'ok' : 'err');

    document.getElementById('nextBtn-' + qi).disabled = false;
    document.getElementById('sc-' + qi).textContent = `Puntuación: ${score}/${qi+1}`;
  }

  function nextQ(qi) {
    document.getElementById('qcard-' + qi).classList.remove('active');
    document.getElementById('dot-' + qi).classList.replace('active','done');

    const next = qi + 1;
    if (next < QUESTIONS.length) {
      document.getElementById('qcard-' + next).classList.add('active');
      document.getElementById('dot-' + next).classList.add('active');
      answered = false;
      current = next;
    } else {
      showResult();
    }
  }

  function showResult() {
    document.getElementById('scoreResult').classList.add('show');
    document.getElementById('scoreBig').textContent = `${score}/${QUESTIONS.length}`;
    const msgs = [
      '¡Sigue practicando, cada error es un aprendizaje! 💪',
      '¡Ya vas pillando el truco! Repásalo y vuelve. 📚',
      '¡Muy bien! Tienes buena base. 🌟',
      '¡Excelente! Casi perfecto. 🏆',
      '¡Perfecto! Eres un/a crack de los conjuntos. 🎉'
    ];
    document.getElementById('scoreMsg').textContent = msgs[Math.min(score, msgs.length-1)];
  }

  function resetQuiz() {
    score = 0; current = 0; answered = false;
    document.getElementById('scoreResult').classList.remove('show');
    buildQuiz();
  }

  buildQuiz();

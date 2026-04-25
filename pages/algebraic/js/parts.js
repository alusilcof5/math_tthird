
  const TOTAL = 10;
  let score = 0;
  const answered = { q1: false, q2: false, q3: false };

  const feedbacks = {
    q1: {
      correct: { title: 'Correcto', body: 'Hay tres terminos: 4a, 9b y 3. Cada uno separado por un signo + o -.' },
      wrong:   { title: 'No exactamente', body: 'Cuenta los segmentos separados por + o -. Son 4a, 9b y 3: tres terminos en total.' }
    },
    q2: {
      correct: { title: 'Exacto', body: '7x y -2x comparten la misma variable con el mismo exponente. Son semejantes y se pueden operar.' },
      wrong:   { title: 'Revisa', body: 'Para ser semejantes, la variable y su exponente deben ser identicos. 3x y 3y difieren en variable; x2 y x difieren en exponente.' }
    },
    q3: {
      correct: { title: 'Perfecto', body: '5x - 2x = 3x y 3y + y = 4y. Resultado: 3x + 4y. Solo se reducen terminos semejantes.' },
      wrong:   { title: 'Casi', body: 'Agrupa los terminos con x por separado y los de y por separado. 5x - 2x = 3x; 3y + 1y = 4y.' }
    }
  };

  function goTo(n) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-' + n).classList.add('active');
    const pct = Math.round((n / (TOTAL - 1)) * 100);
    document.getElementById('progress').style.width = pct + '%';
    if (n > 0 && n < TOTAL - 1) {
      document.getElementById('step-label').textContent = n + ' / ' + (TOTAL - 2);
    } else {
      document.getElementById('step-label').textContent = '';
    }
    if (n === 9) {
      setTimeout(() => { document.getElementById('final-bar').style.width = '50%'; }, 300);
      document.getElementById('score-chip').textContent = score + '/3 correctas';
      document.getElementById('pct-label').textContent = '50%';
    }
  }

  function answer(btn, isCorrect, question) {
    const opts = btn.parentElement.querySelectorAll('.option-btn');
    opts.forEach(o => { o.disabled = true; });
    btn.classList.add(isCorrect ? 'correct' : 'wrong');
    if (!isCorrect) {
      opts.forEach(o => { if (o.dataset.correct === 'true') o.classList.add('correct'); });
    }
    if (!answered[question]) {
      if (isCorrect) score++;
      answered[question] = true;
    }
    const fb = feedbacks[question][isCorrect ? 'correct' : 'wrong'];
    const fbClass = isCorrect ? 'correct-fb' : 'wrong-fb';
    const screenMap = { q1: 'fb1', q2: 'fb2', q3: 'fb3' };
    const btnMap    = { q1: 'btn-q1', q2: 'btn-q2', q3: 'btn-q3' };
    document.getElementById(screenMap[question]).innerHTML =
      '<div class="feedback-box ' + fbClass + '">' +
      '<div class="feedback-title">' + fb.title + '</div>' +
      '<div class="feedback-body">' + fb.body + '</div></div>';
    document.getElementById(btnMap[question]).style.display = 'inline-block';
  }

  ['opts-1','opts-2','opts-3'].forEach((id, qi) => {
    const correctIdx = [1, 2, 1];
    const btns = document.querySelectorAll('#' + id + ' .option-btn');
    btns[correctIdx[qi]].dataset.correct = 'true';
  });
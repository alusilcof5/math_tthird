  const feedbacks = {
    correct: {
      title: 'Correcto',
      body: 'Bien identificado. Las expresiones algebraicas siempre combinan letras y numeros con operaciones.'
    },
    wrong: {
      title: 'No es esa',
      body: 'Recuerda: una expresion algebraica contiene al menos una letra (variable) junto con numeros y operaciones.'
    },
    correct2: {
      title: 'Exacto',
      body: 'La letra es siempre la variable. El numero que la acompana es el coeficiente.'
    },
    wrong2: {
      title: 'Revisa el concepto',
      body: 'La variable es la letra, porque representa un valor que puede cambiar. El 7 es el coeficiente.'
    }
  };

  function goTo(n) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-' + n).classList.add('active');
    const pct = Math.round((n / (TOTAL_SCREENS - 1)) * 100);
    document.getElementById('progress').style.width = pct + '%';
    if (n > 0 && n < TOTAL_SCREENS - 1) {
      document.getElementById('step-label').textContent = n + ' / ' + (TOTAL_SCREENS - 2);
    } else {
      document.getElementById('step-label').textContent = '';
    }
    if (n === 7) {
      setTimeout(() => {
        document.getElementById('final-bar').style.width = '100%';
      }, 300);
      document.getElementById('score-chip').textContent = score + '/2 correctas';
      document.getElementById('pct-label').textContent = Math.round((score / 2) * 100) + '%';
    }
  }

  function answer(btn, isCorrect, question) {
    const opts = btn.parentElement.querySelectorAll('.option-btn');
    opts.forEach(o => { o.disabled = true; });
    btn.classList.add(isCorrect ? 'correct' : 'wrong');
    if (!isCorrect) {
      opts.forEach(o => {
        if (o.dataset.correct === 'true') o.classList.add('correct');
      });
    }

    if (question === 'q1') {
      if (!answeredQ1) { if (isCorrect) score++; answeredQ1 = true; }
      const fb = document.getElementById('fb1');
      const key = isCorrect ? 'correct' : 'wrong';
      fb.innerHTML = renderFeedback(feedbacks[key], isCorrect);
      document.getElementById('btn-q1').style.display = 'inline-block';
    } else {
      if (!answeredQ2) { if (isCorrect) score++; answeredQ2 = true; }
      const fb = document.getElementById('fb2');
      const key = isCorrect ? 'correct2' : 'wrong2';
      fb.innerHTML = renderFeedback(feedbacks[key], isCorrect);
      document.getElementById('btn-q2').style.display = 'inline-block';
    }
  }

  function renderFeedback(f, isCorrect) {
    const cls = isCorrect ? 'correct-fb' : 'wrong-fb';
    return '<div class="feedback-box ' + cls + '"><div class="feedback-title">' + f.title + '</div><div class="feedback-body">' + f.body + '</div></div>';
  }

  document.querySelectorAll('#opts-1 .option-btn').forEach((btn, i) => {
    if (i === 1) btn.dataset.correct = 'true';
  });
  document.querySelectorAll('#opts-2 .option-btn').forEach((btn, i) => {
    if (i === 1) btn.dataset.correct = 'true';
  });

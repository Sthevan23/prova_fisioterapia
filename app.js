(function () {
  "use strict";

  var LS_WEAK = "provaFisio_weakCounts";
  var LS_LAST = "provaFisio_lastRun";

  /** Prova IBGP: 40 questões = 100 pontos (2,5 cada). Aprovação: ≥50 pts e nenhuma disciplina zerada. */
  var POINTS_PER_QUESTION = 2.5;
  var PASS_MIN_POINTS = 50;

  var blocksOrder = [
    "portugues",
    "logica",
    "informatica",
    "gerais",
    "fisioterapia",
  ];

  var state = {
    order: [],
    index: 0,
    hits: 0,
    selected: null,
    answered: false,
    byBlock: {},
    wrongByBlock: {},
  };

  function $(id) {
    return document.getElementById(id);
  }

  function loadWeakCounts() {
    try {
      var raw = localStorage.getItem(LS_WEAK);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveWeakCounts(map) {
    try {
      localStorage.setItem(LS_WEAK, JSON.stringify(map));
    } catch (e) {}
  }

  function saveLastRun(payload) {
    try {
      localStorage.setItem(LS_LAST, JSON.stringify(payload));
    } catch (e) {}
  }

  /** Embaralha com peso: blocos com mais erros históricos tendem a aparecer antes. */
  function buildOrder(shuffle) {
    var bank = window.PROVA_QUESTIONS || [];
    if (bank.length !== 40) {
      console.warn("Banco com " + bank.length + " questões (esperado 40).");
    }
    var weak = loadWeakCounts();
    var last = null;
    try {
      last = JSON.parse(localStorage.getItem(LS_LAST) || "null");
    } catch (e) {}
    var perfBoost = last && last.pct >= 70 ? 1.15 : 1;
    var items = bank.map(function (q, i) {
      var w = 1 + (weak[q.block] || 0) * 0.4;
      if (q.difficulty >= 3) w *= perfBoost;
      return { q: q, i: i, w: w };
    });
    if (!shuffle) {
      return items.sort(function (a, b) {
        return a.i - b.i;
      });
    }
    var out = [];
    var copy = items.slice();
    while (copy.length) {
      var sum = copy.reduce(function (s, x) {
        return s + x.w;
      }, 0);
      var r = Math.random() * sum;
      var acc = 0;
      var pick = 0;
      for (var j = 0; j < copy.length; j++) {
        acc += copy[j].w;
        if (r <= acc) {
          pick = j;
          break;
        }
      }
      out.push(copy.splice(pick, 1)[0]);
    }
    return out;
  }

  function initByBlock() {
    var o = {};
    blocksOrder.forEach(function (b) {
      o[b] = { total: 0, hits: 0 };
    });
    return o;
  }

  function showScreen(id) {
    ["screenStart", "screenExam", "screenResult"].forEach(function (s) {
      var el = $(s);
      if (el) el.hidden = s !== id;
    });
    $("headerMeta").hidden = id === "screenStart";
  }

  function setProgress() {
    var n = state.order.length || 40;
    var p = ((state.index + (state.answered ? 1 : 0)) / n) * 100;
    var bar = $("progressBar");
    bar.style.width = Math.min(100, p) + "%";
    bar.setAttribute("aria-valuenow", String(Math.round(p)));
  }

  function renderQuestion() {
    var item = state.order[state.index];
    var q = item.q;
    $("pillBlock").textContent = q.blockLabel;
    $("qIndex").textContent =
      "Questão " + (state.index + 1) + " de " + state.order.length;
    $("questionText").innerHTML = q.text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    var topicEl = $("questionTopic");
    if (topicEl) {
      if (q.topic) {
        topicEl.hidden = false;
        topicEl.textContent = "Tema (edital): " + q.topic;
      } else {
        topicEl.hidden = true;
        topicEl.textContent = "";
      }
    }

    var root = $("optionsRoot");
    root.innerHTML = "";
    state.selected = null;
    state.answered = false;
    $("btnConfirm").disabled = true;
    $("feedback").hidden = true;
    $("btnNext").textContent = "Próxima questão";

    ["A", "B", "C", "D"].forEach(function (letter) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      btn.setAttribute("data-letter", letter);
      btn.innerHTML =
        '<span class="option__letter">' +
        letter +
        "</span><span>" +
        escapeHtml(q.options[letter]) +
        "</span>";
      btn.addEventListener("click", function () {
        if (state.answered) return;
        root.querySelectorAll(".option").forEach(function (b) {
          b.classList.remove("is-selected");
        });
        btn.classList.add("is-selected");
        state.selected = letter;
        $("btnConfirm").disabled = false;
      });
      root.appendChild(btn);
    });

    $("scoreLive").textContent =
      "Nota parcial: " +
      (state.hits * POINTS_PER_QUESTION).toFixed(1) +
      "/100 · Q " +
      (state.index + 1) +
      "/" +
      state.order.length;
    setProgress();
  }

  function escapeHtml(s) {
    var d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  function showFeedback() {
    var item = state.order[state.index];
    var q = item.q;
    var ok = state.selected === q.correct;
    if (ok) state.hits++;

    var b = q.block;
    state.byBlock[b].total++;
    if (ok) state.byBlock[b].hits++;
    else {
      state.wrongByBlock[b] = (state.wrongByBlock[b] || 0) + 1;
    }

    state.answered = true;
    $("btnConfirm").disabled = true;

    var root = $("optionsRoot");
    root.querySelectorAll(".option").forEach(function (btn) {
      btn.disabled = true;
      var L = btn.getAttribute("data-letter");
      if (L === q.correct) btn.classList.add("is-correct");
      else if (L === state.selected && !ok) btn.classList.add("is-wrong");
    });

    var verdict = $("feedbackVerdict");
    verdict.className = "feedback__verdict " + (ok ? "hit" : "miss");
    verdict.textContent = ok ? "Resposta correta." : "Resposta incorreta.";
    $("feedbackLetter").textContent = q.correct;
    $("feedbackExplain").textContent = q.explanation;

    var whyUl = $("feedbackWhy");
    whyUl.innerHTML = "";
    ["A", "B", "C", "D"].forEach(function (L) {
      if (L === q.correct) return;
      var li = document.createElement("li");
      li.innerHTML = "<strong>" + L + ")</strong> " + escapeHtml(q.whyWrong[L] || "—");
      whyUl.appendChild(li);
    });

    $("feedbackMini").textContent = q.miniAula;
    $("feedback").hidden = false;
    $("btnNext").textContent =
      state.index + 1 >= state.order.length
        ? "Ver resultado final"
        : "Próxima questão";
    $("scoreLive").textContent =
      "Nota parcial: " +
      (state.hits * POINTS_PER_QUESTION).toFixed(1) +
      "/100 · Q " +
      (state.index + 1) +
      "/" +
      state.order.length;
    setProgress();
  }

  function finishExam() {
    var n = state.order.length;
    var points = state.hits * POINTS_PER_QUESTION;
    var pct = n ? Math.round((state.hits / n) * 1000) / 10 : 0;
    var anyZero = blocksOrder.some(function (b) {
      var st = state.byBlock[b];
      return st && st.total > 0 && st.hits === 0;
    });
    var approved = points >= PASS_MIN_POINTS && !anyZero;

    $("resultPercent").textContent =
      "Nota final: " +
      points.toFixed(1) +
      " / 100 pontos (" +
      pct +
      "% de acertos)";
    $("resultHits").textContent =
      state.hits +
      " acertos em " +
      n +
      " questões. " +
      (approved
        ? "Situação: APROVADO (≥50 pts e nenhuma disciplina zerada)."
        : "Situação: REPROVADO — " +
          (points < PASS_MIN_POINTS
            ? "nota abaixo de 50 pontos."
            : "") +
          (anyZero ? " Há disciplina sem acerto (eliminação)." : ""));

    var grid = $("subjectGrid");
    grid.innerHTML = "";
    var weak = [];
    blocksOrder.forEach(function (b) {
      var st = state.byBlock[b];
      if (!st.total) return;
      var p = Math.round((st.hits / st.total) * 1000) / 10;
      var row = document.createElement("div");
      row.className = "subject-row";
      var label = document.createElement("span");
      label.textContent = st.label || b;
      var val = document.createElement("span");
      val.textContent =
        st.hits +
        "/" +
        st.total +
        " · " +
        (st.hits * POINTS_PER_QUESTION).toFixed(1) +
        " pts (" +
        p +
        "%)";
      row.appendChild(label);
      row.appendChild(val);
      grid.appendChild(row);
      if (p < 60) weak.push({ block: b, label: st.label, pct: p });
    });

    var weakSorted = weak.slice().sort(function (a, b) {
      return a.pct - b.pct;
    });

    var weakUl = $("weakList");
    weakUl.innerHTML = "";
    if (weak.length === 0) {
      var li0 = document.createElement("li");
      li0.textContent =
        "Nenhum bloco abaixo de 60% nesta prova — mantenha a revisão espaçada.";
      weakUl.appendChild(li0);
    } else {
      weakSorted.forEach(function (w) {
        var li = document.createElement("li");
        li.textContent = w.label + " (~" + w.pct + "%)";
        weakUl.appendChild(li);
      });
    }

    var improveTips = {
      portugues:
        "Alinhe ao edital: interpretação, coesão e coerência, classes de palavras, regência, concordância, crase, colocação pronominal, período e pontuação.",
      logica:
        "Proposições, De Morgan, conjuntos (união/interseção/complemento), operações numéricas, MDC/MMC, sequências, combinatória e tabelas-verdade.",
      informatica:
        "Windows 10 (arquivos/pastas), Word/Excel/PowerPoint, backup (full/incremental), redes/HTTPS, hardware/software e segurança da informação.",
      gerais:
        "Atualidade (mídia nacional), Brasil/Estado/Município, cidadania, símbolos, SUS/CF básica e temas transversais (meio ambiente, saúde, direitos).",
      fisioterapia:
        "Anatomia funcional, semiologia, fisiopatologia, técnicas por área (neuro/orto/cardio/pedi/gineco), SBLV, oxigenoterapia, órteses, pé diabético e ética COFFITO.",
    };

    var improveBox = $("improveSummary");
    improveBox.innerHTML = "";
    var head = document.createElement("p");
    head.className = "improve-head";
    head.textContent = approved
      ? "Você atingiu os critérios mínimos desta simulação. Ajuste fino nas matérias abaixo aumenta sua margem na prova real."
      : "Esta rodada indicou gargalos. Use o resumo abaixo como checklist antes da próxima simulação.";
    improveBox.appendChild(head);

    var ulImp = document.createElement("ul");
    function addLi(t) {
      var li = document.createElement("li");
      li.textContent = t;
      ulImp.appendChild(li);
    }

    addLi(
      "Nota " +
        points.toFixed(1) +
        "/100 — " +
        (points >= PASS_MIN_POINTS
          ? "atingiu o piso de 50 pontos."
          : "abaixo de 50 pontos; meta imediata: subir acertos nas matérias mais pesadas.")
    );

    if (anyZero) {
      var zeroLabels = blocksOrder
        .filter(function (b) {
          var st = state.byBlock[b];
          return st && st.total > 0 && st.hits === 0;
        })
        .map(function (b) {
          return state.byBlock[b].label || b;
        });
      addLi(
        "Regra de eliminação na simulação: disciplina sem acerto (" +
          zeroLabels.join(", ") +
          "). Na prova real, confira o edital — muitas bancas exigem nota mínima por componente."
      );
    }

    var allStats = blocksOrder
      .map(function (b) {
        var st = state.byBlock[b];
        if (!st || !st.total) return null;
        return {
          block: b,
          label: st.label || b,
          pct: Math.round((st.hits / st.total) * 1000) / 10,
          hits: st.hits,
          total: st.total,
        };
      })
      .filter(Boolean)
      .sort(function (a, b) {
        return a.pct - b.pct;
      });

    var tipN = 0;
    allStats.forEach(function (s) {
      if (tipN >= 3) return;
      if (s.pct >= 90) return;
      addLi(
        s.label +
          " (" +
          s.hits +
          "/" +
          s.total +
          " — " +
          s.pct +
          "%): " +
          improveTips[s.block]
      );
      tipN++;
    });

    var hist = loadWeakCounts();
    var histTop = Object.keys(hist)
      .map(function (b) {
        return { block: b, n: hist[b] };
      })
      .sort(function (a, b) {
        return b.n - a.n;
      })
      .slice(0, 2);
    if (histTop.length && histTop[0].n >= 3) {
      var hb = histTop[0].block;
      var lab =
        (state.byBlock[hb] && state.byBlock[hb].label) ||
        hb;
      addLi(
        "Histórico no app: você acumula mais erros em «" +
          lab +
          "». A próxima prova embaralhada já prioriza esse bloco — refaça questões anotando o porquê do gabarito."
      );
    }

    if (tipN === 0) {
      addLi(
        approved
          ? "Desempenho muito alto em todas as matérias nesta rodada: cronometre 40 questões seguidas (padrão IBGP/FGV/VUNESP) e simule folha de respostas."
          : "Erros dispersos: refaça só as questões erradas anotando o padrão da banca antes da próxima prova completa."
      );
    }

    improveBox.appendChild(ulImp);

    var plan = $("studyPlan");
    plan.innerHTML = "";
    var p1 = document.createElement("p");
    p1.textContent =
      "Nas próximas duas semanas, dedique 60% do tempo aos blocos com pior desempenho e 40% à manutenção dos fortes.";
    plan.appendChild(p1);

    var map = {
      portugues:
        "Interpretação, figuras, sintaxe, coesão, classes de palavras, verbos, concordância, regência, crase, pronome, período, acentuação, ortografia e pontuação.",
      logica:
        "Lógica proposicional, conjuntos, operações numéricas, sequências, MDC/MMC, combinatória e probabilidade introdutória.",
      gerais:
        "Atualidades, Brasil/Estado/Município, cidadania, símbolos, SUS/CF básica e veículos de notícia do edital.",
      informatica:
        "Backup e contingência, Windows, Word/Excel/PowerPoint, internet, redes, hardware/software e segurança da informação.",
      fisioterapia:
        "Avaliação e conduta por área, SBLV, oxigenoterapia, órteses, pé diabético, APS e ética profissional.",
    };

    weakSorted.slice(0, 3).forEach(function (w) {
      var p = document.createElement("p");
      p.innerHTML =
        "<strong>" +
        escapeHtml(w.label) +
        ":</strong> " +
        escapeHtml(map[w.block] || "Revise o edital e legislação correlata.");
      plan.appendChild(p);
    });

    if (weak.length === 0) {
      var p2 = document.createElement("p");
      p2.textContent =
        "Simule provas cronometradas e erre de propósito em listas específicas para não esfriar temas de menor carga.";
      plan.appendChild(p2);
    }

    var prevWeak = loadWeakCounts();
    Object.keys(state.wrongByBlock).forEach(function (b) {
      prevWeak[b] = (prevWeak[b] || 0) + state.wrongByBlock[b];
    });
    saveWeakCounts(prevWeak);
    saveLastRun({
      date: new Date().toISOString(),
      pct: pct,
      points: points,
      hits: state.hits,
      total: n,
      approved: approved,
      wrongByBlock: state.wrongByBlock,
    });

    showScreen("screenResult");
  }

  function startExam(shuffle) {
    state.order = buildOrder(!!shuffle).map(function (x) {
      return { q: x.q };
    });
    state.index = 0;
    state.hits = 0;
    state.selected = null;
    state.answered = false;
    state.byBlock = initByBlock();
    state.wrongByBlock = {};
    window.PROVA_QUESTIONS.forEach(function (q) {
      if (state.byBlock[q.block]) state.byBlock[q.block].label = q.blockLabel;
    });
    showScreen("screenExam");
    renderQuestion();
  }

  function nextQuestion() {
    if (state.index + 1 >= state.order.length) {
      finishExam();
      return;
    }
    state.index++;
    renderQuestion();
  }

  $("btnStart").addEventListener("click", function () {
    startExam(false);
  });

  var btnNew = $("btnNewExam");
  if (btnNew) {
    btnNew.addEventListener("click", function () {
      startExam(true);
    });
  }
  $("btnRestart").addEventListener("click", function () {
    startExam(false);
  });

  $("btnConfirm").addEventListener("click", function () {
    if (!state.selected || state.answered) return;
    showFeedback();
  });

  $("btnNext").addEventListener("click", function () {
    nextQuestion();
  });
})();

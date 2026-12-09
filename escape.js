
"use strict";

const POWER_ESCAPE = (() => {
  const rooms = [
    { title: "La cambra dels exponents", colors: "#1749a4", accent: "#83d9ff", art: "powers", story: "Per obrir la cambra, recupera els codis de les potències i de la notació científica." },
    { title: "La central de les potències", colors: "#006454", accent: "#a4f4bb", art: "reactor", story: "La central ha perdut energia. Restableix el circuit aplicant les propietats de les potències." },
    { title: "La galeria dels quadrats", colors: "#563394", accent: "#f2b9ff", art: "tiles", story: "El mosaic amaga la sortida. Troba quadrats perfectes i descobreix què hi sobra." },
    { title: "El mecanisme de l’ordre", colors: "#923712", accent: "#ffd47b", art: "order", story: "Cadascuna de les peces del mecanisme s’activa en un ordre. Resol els càlculs combinats per fer-lo funcionar." },
    { title: "El taller de les solucions", colors: "#1b5279", accent: "#8ff5da", art: "plan", story: "Posa a prova els teus càlculs en encàrrecs de mosaics, tanques, capses i altres situacions." }
  ];
  const levels = ["Entrada", "Intermèdia", "Avançada", "Repte"];
  const requiredPercent = 80;
  const storagePrefix = "potencies-arrels-escape-v1:";
  const sessions = new Map();
  const exposure = new Map();
  const h = (value) => escapeHtml(value);
  const getGroup = (id) => groups.find((item) => item.id === id);
  const roomFor = (id) => rooms[groups.findIndex((item) => item.id === id)];
  const path = (id) => "#" + id + "/escape-room";
  const countsFor = (group) => group === "problemes" ? [1, 2, 3, 4] : [2, 5, 7, 6];
  const totalFor = (group) => countsFor(group).reduce((sum, count) => sum + count, 0);
  const passFor = (total) => Math.ceil(total * requiredPercent / 100);
  const shuffle = (items) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  function readStorage(area, key) {
    try { return JSON.parse(window[area].getItem(storagePrefix + key)); }
    catch { return null; }
  }

  function writeStorage(area, key, data) {
    try { window[area].setItem(storagePrefix + key, JSON.stringify(data)); }
    catch { /* The current page remains usable when storage is blocked. */ }
  }

  function selectPuzzles(group) {
    const prior = exposure.get(group) ?? readStorage("localStorage", "bank:" + group) ?? { used: [], last: [] };
    const previouslyUsed = new Set(prior.used);
    const used = new Set(previouslyUsed);
    const last = new Set(prior.last);
    const selected = window.POWER_ESCAPE_BANK.bankFor(group).flatMap((bank, level) => {
      const limit = countsFor(group)[level];
      let unused = bank.filter((puzzle) => !used.has(puzzle.key));
      if (unused.length < limit) {
        bank.forEach((puzzle) => used.delete(puzzle.key));
        unused = [...unused, ...bank.filter((puzzle) => !last.has(puzzle.key) && !unused.includes(puzzle))];
      }
      const chosen = [];
      const familyCounts = new Map();
      const pick = (pool) => {
        const candidates = shuffle(pool);
        while (chosen.length < limit && candidates.length) {
          let best = 0;
          for (let i = 1; i < candidates.length; i++) {
            if ((familyCounts.get(candidates[i].family) ?? 0) < (familyCounts.get(candidates[best].family) ?? 0)) best = i;
          }
          const [puzzle] = candidates.splice(best, 1);
          chosen.push(puzzle);
          familyCounts.set(puzzle.family, (familyCounts.get(puzzle.family) ?? 0) + 1);
        }
      };
      pick(unused.filter((puzzle) => !previouslyUsed.has(puzzle.key)));
      const selectedKeys = new Set(chosen.map((puzzle) => puzzle.key));
      if (chosen.length < limit) pick(unused.filter((puzzle) => !selectedKeys.has(puzzle.key)));
      chosen.forEach((puzzle) => used.add(puzzle.key));
      return chosen;
    });
    const history = { used: [...used], last: selected.map((puzzle) => puzzle.key) };
    exposure.set(group, history);
    writeStorage("localStorage", "bank:" + group, history);
    return selected;
  }

  function save(run) {
    sessions.set(run.group, run);
    writeStorage("sessionStorage", "run:" + run.group, run);
  }

  function getRun(group) {
    if (!sessions.has(group)) sessions.set(group, readStorage("sessionStorage", "run:" + group));
    return sessions.get(group);
  }

  function clearRun(group) {
    sessions.delete(group);
    writeStorage("sessionStorage", "run:" + group, null);
  }

  function cleanName(raw) {
    return raw.normalize("NFC").trim().replace(/\s+/gu, " ");
  }

  function validName(raw) {
    return /^[\p{L}\p{M}][\p{L}\p{M} .’'·-]{0,59}$/u.test(raw) && /\p{L}/u.test(raw);
  }

  function readAnswer(raw) {
    const value = raw.normalize("NFC").trim().replace(/−/g, "-");
    const parts = value.split(/[:/]/);
    if (parts.length > 2) return NaN;
    const number = (piece) => {
      const trimmed = piece.trim();
      const cleaned = trimmed.replace(/^(?:[+-]?)\d{1,3}(?:[\s.]\d{3})+(?=,|$)/, (grouped) => (
        grouped.includes(".") && !trimmed.includes(",") && /^[-+]?\d{1,3}\.\d{3}$/.test(grouped)
          ? grouped : grouped.replace(/[\s.]/g, "")
      )).replace(",", ".");
      return /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(cleaned) ? Number(cleaned) : NaN;
    };
    const numerator = number(parts[0]);
    if (parts.length === 1) return numerator;
    const denominator = number(parts[1]);
    return denominator === 0 ? NaN : numerator / denominator;
  }

  function answerMatches(raw, expected) {
    const received = readAnswer(raw);
    if (Number.isFinite(received) && Math.abs(received - expected) <= 1e-9) return true;
    const grouped = raw.trim().replace(/−/g, "-");
    return Number.isInteger(expected) && /^[+-]?\d{1,3}(?:\.\d{3})+$/.test(grouped)
      && Number(grouped.replace(/\./g, "")) === expected;
  }

  function summary(run) {
    const correct = run.results.filter((entry) => entry.correct).length;
    const withHints = run.results.filter((entry) => entry.correct && entry.hints > 0).length;
    const total = run.puzzles.length;
    const done = run.results.length;
    return { correct, withHints, done, total, percent: Math.round(100 * correct / total),
      status: done < total ? "En curs" : correct >= passFor(total) ? "Assolit" : "No assolit" };
  }

const artDescriptions = {
    powers: ["Un superheroi entra en una cambra de cubs d’energia", "Un guant cuirassat mou cubs d’energia dins la cambra"],
    reactor: ["Un superheroi arriba a una central il·luminada de verd", "Uns guants acosten dos corrents d’energia del reactor"],
    tiles: ["Una superheroïna salta damunt d’un mosaic lluminós", "Unes mans amb guants col·loquen una peça al mosaic"],
    order: ["Una superheroïna descobreix un mecanisme de rodes dentades", "Un guant gira l’anella d’un pany mecànic envoltat d’espurnes"],
    plan: ["Un superheroi enginyer desplega un plànol sobre el seu taller", "Unes mans amb guants treballen amb plànols i maquetes"]
  };

  function illustration(room, scene) {
    const isVictory = scene === "victory";
    const art = isVictory ? "exit" : room.art;
    const label = isVictory ? "Una porta cuirassada s’obre i deixa entrar la llum"
      : artDescriptions[art][scene === "inside" ? 1 : 0];
    const sheet = scene === "entry" ? "entry" : "inside";
    return '<div class="comic-panel comic-' + sheet + ' art-' + art + '" role="img" aria-label="' + h(label) + '"></div>';
  }

  function themed(group) {
    const {colors, accent} = roomFor(group);
    return ' style="--room-color:' + colors + ';--room-accent:' + accent + '"';
  }

  function launchCard(group) {
    const room = roomFor(group);
    const run = getRun(group);
    const text = !run ? "Entra a la sala"
      : run.index < run.puzzles.length ? "Continua la partida" : "Consulta l’últim resultat";
    const total = totalFor(group);
    return '<section id="repte-final" class="escape-launch" tabindex="-1" aria-labelledby="repte-final-title"'
      + themed(group) + '>' + illustration(room, "entry")
      + '<div class="escape-launch-copy"><p class="escape-block">Escape room del bloc</p><h2 id="repte-final-title">' + h(room.title)
      + '</h2><p>' + total + " proves · " + passFor(total) + ' encerts per assolir-lo</p>'
      + '<a class="escape-button" href="' + path(group) + '">' + text + '</a></div></section>';
  }

  function roomHeader(group, showArt) {
    const room = roomFor(group);
    return '<header class="escape-room-banner' + (showArt ? ' has-art' : '')
      + '"><div><a class="escape-back" href="' + challengeRoute(group) + '">← Torna al final del bloc</a>'
      + '<p class="escape-block">' + h(groupTitle(getGroup(group))) + "</p><h1>" + h(room.title)
      + "</h1></div>" + (showArt ? illustration(room, "entry") : "") + "</header>";
  }



  function intro(group) {
    const room = roomFor(group);
    const total = totalFor(group);
    return '<section class="escape-panel escape-intro"><h2>Abans de començar</h2><p>' + h(room.story)
      + '</p><ul class="escape-rules"><li>Per assolir el repte, has d’encertar <strong>' + passFor(total) + " de " + total
      + ' proves (80 %)</strong>.</li><li>Els dos primers errors en una mateixa prova et donen una ajuda cadascun. Si encertes després d’una ajuda, l’encert val igual.</li>'
      + '<li>Al tercer error, veuràs la solució. Aquesta prova comptarà com a incorrecta.</li>'
      + '<li>Pots descarregar un informe de progrés durant la partida i un informe final quan l’acabis.</li></ul>'
      + '<form data-escape-form="start" novalidate><div class="escape-name-fields">'
      + '<label>Nom<input name="first" autocomplete="given-name" aria-describedby="escape-name-error" required maxlength="60" spellcheck="false"></label>'
      + '<label>Cognom o cognoms<input name="last" autocomplete="family-name" aria-describedby="escape-name-error" required maxlength="60" spellcheck="false"></label></div>'
      + '<p class="escape-error" id="escape-name-error" role="alert" hidden></p>'
      + '<button class="escape-button" type="submit">Comença la partida</button></form></section>';
  }

  function scoreboard(run) {
    const { correct, done, total } = summary(run);
    return '<div class="escape-score"><div><strong>' + done + " de " + total + " resoltes</strong><span>"
      + correct + ' encerts</span></div><progress aria-label="Proves resoltes" max="' + total + '" value="' + done
      + '"></progress><button type="button" class="escape-button secondary" data-escape-action="pdf">' + (done === total ? "Descarrega l’informe final (PDF)" : "Descarrega l’informe de progrés (PDF)") + "</button></div>";
  }

  function feedbackSolution(group, puzzle) {
    const problem = puzzle.problem ?? (group === "problemes" || group === "repas"
      ? window.POWER_ESCAPE_BANK.bankFor(group)[puzzle.level]?.find(({ prompt }) => prompt === puzzle.prompt)?.problem
      : undefined);
    return problem ? window.MATH_PROBLEMS.render(problem) : "<p>" + h(puzzle.solution) + "</p>";
  }

  function puzzleView(run) {
    const index = run.index;
    const puzzle = run.puzzles[index];
    const result = run.results[index];
    const tried = run.wrong;
    const attempts = Math.min(tried, 2);
    const badge = '<p class="escape-stage">Prova ' + (index + 1) + " de " + run.puzzles.length + ' <span>'
      + levels[puzzle.level] + "</span></p>";
    const hints = puzzle.hints.slice(0, attempts).map((hint, i) => '<li><strong>Ajuda ' + (i + 1)
      + "</strong><span>" + h(hint) + "</span></li>").join("");
    const help = hints ? '<ol class="escape-hints" aria-label="Ajudes disponibles">' + hints + "</ol>" : "";
    const feedback = result
      ? '<div id="escape-feedback" class="escape-feedback ' + (result.correct ? "is-correct" : "is-incorrect")
        + '" tabindex="-1" role="status"><strong>' + (result.correct ? "Encert!" : "Prova incorrecta")
        + "</strong>" + feedbackSolution(run.group, puzzle) + '</div><button type="button" class="escape-button" data-escape-action="next">'
        + (index + 1 === run.puzzles.length ? "Ves al resultat final" : "Continua a la prova següent") + "</button>"
      : '<form data-escape-form="answer" novalidate><label for="escape-answer">' + h(puzzle.label)
        + '</label><div class="escape-answer-row"><input id="escape-answer" name="answer" type="text" required autocomplete="off" maxlength="48" aria-describedby="escape-answer-error" spellcheck="false">'
        + '<button class="escape-button" type="submit">Comprova</button></div><p class="escape-error" id="escape-answer-error" role="status"'
        + (tried ? "" : " hidden") + ">" + (tried ? "Encara no és correcte. Llegeix l’ajuda " + tried + " i torna-ho a provar." : "") + "</p></form>";
    return scoreboard(run) + '<article class="escape-panel escape-trial escape-comic-layout"><div>' + badge
      + '<h2 id="escape-question" tabindex="-1">' + h(puzzle.prompt) + "</h2>" + help + feedback
      + "</div>" + illustration(roomFor(run.group), "inside") + "</article>";
  }

  function resultsView(run) {
    const info = summary(run);
    const passed = info.status === "Assolit";
    const markers = run.results.map((entry, i) => '<li class="' + (entry.correct ? "is-correct" : "is-incorrect")
      + '" title="Prova ' + (i + 1) + (entry.correct ? ' correcta">' : ' incorrecta">')
      + (i + 1) + '<span class="escape-mark" aria-hidden="true">' + (entry.correct ? "✓" : "×")
      + '</span><span class="escape-sr">' + (entry.correct ? " correcta" : " incorrecta") + "</span></li>").join("");
    return '<section class="escape-panel escape-result escape-comic-layout"><div><p class="escape-block">Informe final · ' + h(run.name)
      + '</p><h2 id="escape-finish" tabindex="-1">' + info.status + '</h2><div class="escape-result-score '
      + (passed ? "is-correct" : "is-incorrect") + '"><strong>' + info.percent + " %</strong><span>"
      + info.correct + " de " + info.total + ' encerts</span></div><p>Llindar d’assoliment: '
      + passFor(info.total) + ' encerts. N’has fet ' + info.withHints + ' amb ajuda.</p>'
      + '<ol class="escape-result-markers" aria-label="Resultat per prova">' + markers + '</ol>'
      + '<div class="escape-result-actions"><button class="escape-button" type="button" data-escape-action="pdf">Descarrega l’informe final (PDF)</button>'
      + '<button class="escape-button secondary" type="button" data-escape-action="restart">Torna a jugar</button></div></div>'
      + illustration(roomFor(run.group), passed ? "victory" : "inside") + "</section>";
  }

  function screen(hash) {
    const route = /^#([a-z]+)\/escape-room$/.exec(hash) ?? /^#escape\/([a-z]+)$/.exec(hash);
    const id = route?.[1];
    return id && getGroup(id) ? {id, title: roomFor(id).title} : null;
  }

  function page(route) {
    const group = route.id;
    const run = getRun(group);
    const body = !run ? intro(group) : run.index === run.puzzles.length ? resultsView(run) : puzzleView(run);
    return '<main id="main" class="shell escape-shell" tabindex="-1"' + themed(group) + ">"
      + roomHeader(group, !run) + body + "</main>";
  }

  function focus(id) {
    document.getElementById(id)?.focus();
  }

  function status(id, message) {
    const element = document.getElementById(id);
    element.textContent = message;
    element.hidden = false;
  }

  function start(group, form) {
    const first = cleanName(form.elements.first.value);
    const last = cleanName(form.elements.last.value);
    const invalid = !validName(first) ? "first" : !validName(last) ? "last" : null;
    if (invalid) {
      status("escape-name-error", invalid === "first" ? "Escriu el teu nom per continuar." : "Escriu almenys un cognom per continuar.");
      for (const field of ["first", "last"]) {
        const input = form.elements[field];
        if (field === invalid) input.setAttribute("aria-invalid", "true");
        else input.removeAttribute("aria-invalid");
      }
      form.elements[invalid].focus();
      return;
    }
    const puzzles = selectPuzzles(group);
    save({group, name: first + " " + last, puzzles, index: 0, wrong: 0, results: []});
    render();
    focus("escape-question");
  }

  function submit(group, form) {
    const run = getRun(group);
    if (!run || run.index >= run.puzzles.length || run.results[run.index]) return;
    const input = form.elements.answer;
    const raw = input.value;
    if (!Number.isFinite(readAnswer(raw))) {
      status("escape-answer-error", "Introdueix un nombre. Si cal, escriu una fracció amb / o :.");
      input.focus();
      return;
    }
    const correct = answerMatches(raw, run.puzzles[run.index].answer);
    if (!correct) run.wrong += 1;
    if (correct || run.wrong === 3) run.results.push({ correct, hints: Math.min(run.wrong, 2) });
    save(run);
    render();
    focus(run.results[run.index] ? "escape-feedback" : "escape-answer");
  }

  function onSubmit(event) {
    const entry = screen(window.location.hash);
    if (!entry?.id || !event.target.dataset.escapeForm) return;
    event.preventDefault();
    if (event.target.dataset.escapeForm === "start") start(entry.id, event.target);
    else submit(entry.id, event.target);
  }

  function onClick(event) {
    const action = event.target.closest("[data-escape-action]")?.dataset.escapeAction;
    const entry = screen(window.location.hash);
    if (!action || !entry?.id) return false;
    const run = getRun(entry.id);
    if (!run) return true;
    if (action === "pdf") {
      window.POWER_ESCAPE_REPORT.download(run, summary(run), groupTitle(getGroup(entry.id)), entry.title, levels);
    } else if (action === "next" && run.results[run.index]) {
      run.index += 1;
      run.wrong = 0;
      save(run);
      render();
      focus(run.index === run.puzzles.length ? "escape-finish" : "escape-question");
    } else if (action === "restart" && run.index === run.puzzles.length) {
      clearRun(entry.id);
      render(true);
    }
    return true;
  }

  return {screen, page, onSubmit, onClick, path, launchCard};
})();

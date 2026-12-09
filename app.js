"use strict";

const { groups, lessons } = window.MATH_CONTENT;
const app = document.getElementById("app");
const mainNav = document.getElementById("main-nav");
const examRoute = "#exercicis/examen";
const activitiesRoute = "#exercicis/activitats";
const byGroup = (id) => lessons.filter((lesson) => lesson.group === id);
const route = (lesson) => "#" + lesson.group + "/" + lesson.id;
const lastLesson = (group) => byGroup(group).at(-1);
const practiceRoute = (group) => route(lastLesson(group)) + "/bateria";
const challengeRoute = (group) => route(lastLesson(group)) + "/repte-final";
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]
));
const current = (condition) => condition ? ' aria-current="page"' : "";
const sectionLinks = [
  ["teoria", "Teoria"], ["exemple", "Exemple resolt"], ["activitats", "Activitats"]
];

const groupNumber = (group) => groups.indexOf(group) + 1;
const groupTitle = (group) => groupNumber(group) + ". " + group.title;

function square(size, label = "") {
  const accessibility = label ? 'role="img" aria-label="' + escapeHtml(label) + '"' : 'aria-hidden="true"';
  return '<span class="grid-square" style="--tiles:' + size + '" ' + accessibility + '>'
    + "<span></span>".repeat(size * size) + "</span>";
}

function mathFigure(graphic, caption) {
  return '<figure class="math-viz">' + graphic + "<figcaption>"
    + escapeHtml(caption) + "</figcaption></figure>";
}

function visualFlow(cards) {
  return '<ol class="visual-flow">' + cards.map(([formula, label]) => '<li>'
    + '<strong class="diagram-formula">' + escapeHtml(formula) + "</strong><span>"
    + escapeHtml(label) + "</span></li>").join("") + "</ol>";
}

function factorRow(count, factor, theme = "") {
  return '<span class="factor-row ' + theme + '">'
    + Array.from({length: count}, () => '<b>' + escapeHtml(factor) + "</b>")
      .join('<span class="factor-dot">·</span>') + "</span>";
}

function labeledSquare(size, label, theme = "") {
  return '<span class="square-example ' + theme + '">' + square(size)
    + "<strong>" + escapeHtml(label) + "</strong></span>";
}

function lessonDiagram(id) {
  switch (id) {
    case "1.1":
      return mathFigure(
        '<div class="base-exponent"><span class="power-label">Base <b>5</b></span>'
        + '<span class="power-label power-exponent">Exponent <b>3</b></span></div>'
        + '<div class="diagram-expansion"><strong class="diagram-formula" aria-label="Cinc elevat a tres">5³</strong>'
        + "<span>=</span>" + factorRow(3, "5") + "</div>",
        "El 5 és el factor que es repeteix. El 3 indica quantes vegades apareix.");
    case "1.2":
      return mathFigure('<div class="square-comparison" role="img" aria-label="Un quadrat de 16 caselles i quatre capes de 16 cubets">'
        + labeledSquare(4, "4² = 16 caselles")
        + '<span class="square-example"><span class="layers">' + square(4).repeat(4)
        + '</span><strong>4³ = 64 cubets</strong></span></div>',
        "El quadrat té 4 files de 4 caselles. El cub es pot desmuntar en 4 capes iguals de 16 cubets.");
    case "1.3":
      return mathFigure(visualFlow([["8²", "Vuit al quadrat"], ["6³", "Sis al cub"], ["5⁴", "Cinc elevat a quatre"]]),
        "Pots anomenar qualsevol exponent explícitament. Els exponents 2 i 3 també tenen una lectura pròpia.");
    case "1.4":
      return mathFigure(visualFlow([["7¹ = 7", "Un factor"], ["7⁰ = 1", "Base diferent de zero"], ["0³ = 0", "Base zero, exponent positiu"]]),
        "La base zero i l’exponent zero es regeixen per propietats diferents.");
    case "1.5":
      return mathFigure(visualFlow([["6,22", "Nombre inicial"], ["6,22 : 1 000", "Tres llocs cap a l’esquerra"], ["0,00622", "Resultat de multiplicar per 10⁻³"]]),
        "Multiplicar per 10⁻³ equival a dividir per 1 000. Afegeix zeros quan calgui completar posicions.");
    case "2.1":
      return mathFigure('<div class="diagram-expansion">' + factorRow(3, "2") + "<span>·</span>"
        + factorRow(4, "2", "accent-tiles") + '<strong class="diagram-formula">= 2⁷</strong></div>',
        "Els tres factors blaus i els quatre verds tenen la mateixa base. Junts són set factors iguals a 2.");
    case "2.2":
      return mathFigure('<div class="diagram-expansion"><span class="diagram-fraction">'
        + '<span><s>3 · 3</s> · 3 · 3 · 3</span><span><s>3 · 3</s></span></span>'
        + '<strong class="diagram-formula">= 3³</strong></div>',
        "En dividir 3⁵ per 3², se simplifiquen dos factors 3 a dalt i dos a baix. En queden tres al numerador.");
    case "2.3":
      return mathFigure('<div class="diagram-expansion">' + factorRow(4, "2³", "accent-tiles")
        + '<strong class="diagram-formula">= 2¹²</strong></div>',
        "Cada bloc conté tres factors 2. Quatre blocs de tres formen dotze factors 2.");
    case "2.4":
      return mathFigure(visualFlow([["(2 · 5)³", "Comencem amb tres parelles"], ["(2 · 5) · (2 · 5) · (2 · 5)", "Desenvolupem la potència"], ["2³ · 5³", "Agrupem els factors iguals"]]),
        "Hi ha tres factors 2 i tres factors 5. El 3 s’aplica a cadascun dels dos factors.");
    case "2.5":
      return mathFigure(visualFlow([["(12 : 3)²", "Elevem el quocient al quadrat"], ["(12 : 3) · (12 : 3)", "Multipliquem dues còpies"], ["12² : 3²", "Agrupem numeradors i denominadors"]]),
        "Els dos 12 queden al numerador i els dos 3, al denominador.");
    case "2.6":
      return mathFigure(visualFlow([["(−3)² = 9", "Els dos signes negatius s’aparellen"], ["(−3)³ = −27", "Queda un signe negatiu sense parella"], ["−3² = −9", "El signe queda fora de la potència"]]),
        "Els parèntesis indiquen si el signe menys forma part de la base.");
    case "3.1":
      return mathFigure('<div class="square-comparison" role="img" aria-label="Quadrats de nou, setze i vint-i-cinc caselles">'
        + labeledSquare(3, "3² = 9") + labeledSquare(4, "4² = 16") + labeledSquare(5, "5² = 25") + "</div>",
        "Un quadrat perfecte es pot repartir en tantes files com columnes, sense que sobri cap casella.");
    case "3.2":
      return mathFigure('<div class="root-blocks" role="img" aria-label="Vint-i-cinc caselles blaves formen un quadrat i sobren quatre caselles verdes">'
        + labeledSquare(5, "5² = 25") + '<strong aria-hidden="true">+</strong>'
        + '<span class="square-example extra-tiles">' + square(2) + '<strong>4 de residu</strong></span></div>',
        "Amb 29 caselles, el quadrat més gran té 5 caselles de costat. En sobren 4 i encara no n’hi ha prou per fer un quadrat de costat 6.");
    case "4.1": {
      const stages = [1, 2, 4, 8, 16].map((count, step) => '<li><span class="pattern-tiles" aria-hidden="true">'
        + "<i></i>".repeat(count) + '</span><strong>Pas ' + step + "</strong><span>"
        + count + (count === 1 ? " peça" : " peces") + "</span></li>").join("");
      return mathFigure('<ol class="growth-pattern">' + stages + "</ol>",
        "A cada pas dupliquem totes les peces. Després de quatre passos, n’hi ha 2⁴ = 16.");
    }
    case "4.2":
      return mathFigure(visualFlow([["2³ · 2² = 2⁵", "Producte · sumem 3 + 2"], ["2³ : 2² = 2¹", "Quocient · restem 3 − 2"], ["(2³)² = 2⁶", "Potència d’una potència · multipliquem 3 · 2"]]),
        "Mira l’operació principal abans de decidir què fas amb els exponents.");
    case "4.3":
      return mathFigure(visualFlow([["(   )", "Parèntesis"], ["a²   √a", "Potències i arrels"], ["·   :", "Multiplicacions i divisions"], ["+   −", "Sumes i restes"]]),
        "Quan dues operacions tenen la mateixa prioritat, fes-les d’esquerra a dreta.");
    case "4.4":
      return mathFigure(visualFlow([["∛216", "Busca el nombre que cal elevar a 3"], ["6 · 6 · 6 = 216", "Comprova el cub"], ["∛216 = 6", "Escriu el resultat"]]),
        "Pots comprovar el resultat d’una arrel cúbica elevant-lo al cub.");
    case "5":
      return mathFigure('<div class="yard-plan" role="img" aria-label="Plànol del pati quadrat de dotze metres de costat amb la tanca marcada al voltant">'
        + '<strong class="yard-top" aria-hidden="true">12 m</strong><strong class="yard-left" aria-hidden="true">12 m</strong>'
        + square(4) + "</div>",
        "Cada casella fa 3 m de costat. El contorn marcat és la tanca: quatre costats de 12 m fan 48 m.");
    default:
      return "";
  }
}

function navigation(activeGroup) {
  mainNav.innerHTML = '<a href="#inici"' + current(!activeGroup) + '>Inici</a>'
    + groups.map((group) => '<a href="' + route(byGroup(group.id)[0]) + '"'
      + current(group.id === activeGroup) + ">" + escapeHtml(group.title) + "</a>").join("")
    + '<a href="' + activitiesRoute + '"' + current(activeGroup === "exercicis") + '>Exercicis</a>';
}

function experiment() {
  const options = (values, selected) => values.map((value) => "<option"
    + (value === selected ? " selected" : "") + ">" + value + "</option>").join("");
  return '<section class="panel explore" aria-labelledby="prova"><h2 id="prova">Prova una potència</h2>'
    + '<div class="demo-controls"><label>Base<select id="demo-base">'
    + options([-3, -2, -1, 0, 1, 2, 3, 4, 5], 2) + '</select></label><label>Exponent<select id="demo-exponent">'
    + options([1, 2, 3, 4, 5], 3) + '</select></label></div>'
    + '<output class="demo-result" id="demo-result" for="demo-base demo-exponent" aria-live="polite"></output></section>';
}

function home() {
  const cards = groups.map((group) => '<article class="card" data-color="' + group.color + '">'
    + "<h3>" + escapeHtml(groupTitle(group)) + "</h3><p>" + escapeHtml(group.summary) + "</p>"
    + '<a href="' + route(byGroup(group.id)[0]) + '">Obre l’apartat</a></article>').join("");
  const art = '<img class="hero-icon" src="icons/potencies-arrels.png?v=20261209" '
    + 'srcset="icons/icon-512.png?v=20261209 512w, icons/potencies-arrels.png?v=20261209 1254w" '
    + 'sizes="(max-width: 650px) calc(100vw - 28px), (max-width: 920px) 45vw, 540px" '
    + 'width="1254" height="1254" fetchpriority="high" decoding="async" '
    + 'alt="Icona de potències i arrels: arrel quadrada daurada, cub blau i exponent dos">';
  return '<main id="main" class="shell home" tabindex="-1"><section class="hero">'
    + '<div><p class="kicker">Matemàtiques · 2n d’ESO · Grup A</p><h1>Potències i arrels<br>pas a pas</h1>'
    + '<p class="lead">Aprèn a interpretar potències i arrels, aplicar-ne les propietats i resoldre problemes.</p>'
    + '<a class="cta" href="' + route(lessons[0]) + '">Comença per base i exponent</a></div>'
    + '<div class="hero-art">' + art + (window.MATH_HAS_COVER
      ? '<img class="cover-image" src="portada.png" alt="Il·lustració de ciència-ficció amb formes geomètriques i símbols matemàtics">' : '')
    + '</div></section><section class="path" aria-labelledby="ruta"><h2 id="ruta">Apartats del tema</h2>'
    + '<div class="card-grid">' + cards
    + '<article class="card" data-color="teal"><h3>6. Exercicis</h3><p>Examen de pràctica i activitats amb resolució pas a pas.</p>'
    + '<a href="' + activitiesRoute + '">Obre l’apartat</a></article></div></section>' + experiment() + '</main>';
}

function sidebar(lesson) {
  const sections = groups.map((group) => {
    const entries = byGroup(group.id);
    const first = entries[0];
    const heading = '<a class="toc-heading" href="' + route(first) + '"'
      + current(first === lesson && entries.length === 1) + '><span>' + groupNumber(group) + '.</span><span>'
      + escapeHtml(group.title) + "</span></a>";
    const pages = entries.length > 1 ? entries.map((entry) => '<li><a href="' + route(entry) + '"'
      + current(entry === lesson) + ">" + escapeHtml(entry.id + " " + entry.title) + "</a></li>").join("") : "";
    const subsections = '<ul class="toc-subsections">' + pages
      + '<li><a class="toc-practice" href="' + practiceRoute(group.id) + '">Bateria d’activitats</a></li>'
      + '<li><a class="toc-challenge" href="' + POWER_ESCAPE.path(group.id) + '">Escape room</a></li></ul>';
    return '<li class="toc-section" data-color="' + group.color + '">' + heading + subsections + "</li>";
  }).join("");
  return '<aside class="sidebar"><details open><summary>Índex del tema</summary>'
    + '<nav aria-label="Apartats del tema"><ul class="toc-list">' + sections
    + '<li class="toc-section" data-color="teal"><a class="toc-heading" href="' + activitiesRoute + '"><span>6.</span><span>Exercicis</span></a>'
    + '<ul class="toc-subsections">' + exerciseLinks(true) + '</ul></li></ul></nav></details></aside>';
}


function practiceMath(value) {
  return escapeHtml(value).replace(/\^(\([^()]+\)|[−-]?\d+|[a-z])/g, (_, exponent) =>
    "<sup>" + exponent.replace(/^\((.*)\)$/, "$1") + "</sup>");
}

function practicePanel(group) {
  const levels = ["Consolida", "Aplica", "Aprofundeix", "Repte"];
  const activities = window.MATH_PRACTICE[group.id];
  const problems = group.id === "problemes" ? window.MATH_PROBLEMS.battery : [];
  return '<section class="panel practice-panel" id="bateria-activitats" tabindex="-1" aria-labelledby="bateria-titol">'
    + '<p class="kicker">Entrena abans de l’escape room</p><h2 id="bateria-titol">Bateria d’activitats</h2>'
    + '<p class="practice-intro">20 activitats de dificultat creixent. Resol-les amb paper i llapis i obre la fletxa de cada apartat per comprovar els passos.</p>'
    + '<nav class="practice-levels" aria-label="Nivells de la bateria">'
    + levels.map((level, i) => '<button type="button" data-jump="practica-' + (i * 5 + 1) + '">' + level + ' · ' + (i * 5 + 1) + '–' + (i * 5 + 5) + '</button>').join("")
    + '</nav><div class="practice-list">' + activities.map((activity, i) =>
      '<article class="practice-activity" id="practica-' + (i + 1) + '" tabindex="-1">'
      + '<div class="practice-heading"><span class="practice-number" aria-hidden="true">' + (i + 1)
      + '</span><h3><span class="sr-only">Activitat ' + (i + 1) + '. </span>' + escapeHtml(activity.title)
      + '</h3><span class="practice-level">' + levels[Math.floor(i / 5)] + '</span></div>'
      + activity.parts.map((part, j) => '<div class="practice-part"><p class="practice-question">'
        + (activity.parts.length > 1 ? '<strong>' + String.fromCharCode(97 + j) + ')</strong> ' : "")
        + practiceMath(part.question) + '</p><details class="practice-solution"><summary>Resolució pas a pas'
        + '<span class="sr-only"> · activitat ' + (i + 1) + (activity.parts.length > 1 ? ', apartat ' + String.fromCharCode(97 + j) : "") + '</span></summary>'
        + (problems[i] ? window.MATH_PROBLEMS.render(problems[i])
          : '<ol class="steps">' + part.steps.map(step => '<li>' + practiceMath(step) + '</li>').join("") + '</ol>')
        + '</details></div>').join("") + '</article>').join("")
    + '</div></section>';
}

function exerciseMath(value) {
  return escapeHtml(value).replace(/\^\{([^{}]+)\}/g, "<sup>$1</sup>");
}

function exerciseLinks(inSidebar = false) {
  const links = [[activitiesRoute, "6.1 Activitats"], [examRoute, "6.2 Examen de pràctica"]];
  return links.map(([href, label]) => {
    const link = '<a href="' + href + '"' + current(window.location.hash === href || (href === activitiesRoute && window.location.hash === "#exercicis")) + ">" + label + "</a>";
    return inSidebar ? "<li>" + link + "</li>" : link;
  }).join("");
}

function exercisePage(hash) {
  const isExam = hash === examRoute;
  const { questions, activities, independentActivities } = window.MATH_EXERCICIS;
  const exam = () => '<section class="panel" aria-labelledby="practice-exam-title">'
    + '<h2 id="practice-exam-title">6.2 Examen de pràctica</h2>'
    + '<p>No es pot fer servir la calculadora. Escriu els passos i justifica el signe quan es demani.</p>'
    + '<div class="exam-actions">'
    + '<a class="cta" href="examen-practica-potencies.pdf" download>Descarrega l’examen (PDF)</a>'
    + '<button class="cta exam-correction-button" type="button" aria-expanded="false" aria-controls="practice-exam-correction" data-exam-correction>Correcció</button></div>'
    + '<aside class="exam-grading" aria-labelledby="practice-exam-grading"><h3 id="practice-exam-grading">Com es puntua</h3>'
    + '<p>Cada pregunta val <strong>2 punts</strong>. El valor de cada apartat és <strong>2 ÷ el nombre d’apartats de la pregunta</strong>. '
    + 'Per exemple, en una pregunta de cinc apartats, cadascun val 0,4 punts.</p>'
    + '<p>La nota sobre 10 és la suma de totes les puntuacions parcials. <strong>La nota és orientativa</strong>: '
    + 'a l’hora d’avaluar, el professor pot tenir en compte altres criteris que no apareixen aquí.</p></aside>'
    + questions.map(({ title, instructions, items }, index) =>
      '<section class="exam-question"><h3>' + (index + 1) + '. ' + escapeHtml(title) + ' <small>2 punts</small></h3>'
      + instructions.map((line) => "<p>" + escapeHtml(line) + "</p>").join("")
      + '<ol type="a">' + items.map(([expression]) => "<li>" + exerciseMath(expression) + "</li>").join("") + "</ol></section>"
    ).join("")
    + '<section class="exam-correction" id="practice-exam-correction" tabindex="-1" hidden>'
    + '<h3>Correcció de l’examen</h3>'
    + questions.map(({ title, items }, index) =>
      '<section class="exam-question"><h4>' + (index + 1) + ". " + escapeHtml(title) + '</h4><ol type="a">'
      + items.map(([expression, solution, explanation]) => '<li>'
        + '<p>' + exerciseMath(expression) + '</p>'
        + (explanation ? '<p>' + escapeHtml(explanation) + '</p>' : "")
        + (solution ? '<ol class="steps">' + solution.split(" = ").map((step) => '<li>' + exerciseMath(step) + '</li>').join("") + "</ol>" : "")
        + '</li>').join("")
      + '</ol></section>').join("") + '</section></section>';
  const activityCard = ([title, question], number, solution = "") =>
    '<article class="practice-activity"><div class="practice-heading"><span class="practice-number" aria-hidden="true">'
    + number + '</span><h4><span class="sr-only">Activitat ' + number + '. </span>' + escapeHtml(title) + '</h4></div>'
    + '<p class="practice-question">' + exerciseMath(question) + '</p>' + solution + '</article>';
  const activityList = () => '<section class="panel practice-panel" aria-labelledby="extra-activities-title">'
    + '<h2 id="extra-activities-title">6.1 Activitats</h2>'
    + '<nav class="lesson-index" aria-label="Parts de les activitats">'
    + '<button type="button" data-jump="activitats-amb-resolucio">1–20 · Amb resolució</button>'
    + '<button type="button" data-jump="activitats-de-practica">21–40 · Pràctica</button>'
    + '<button type="button" data-jump="solucions-de-practica">Solucions 21–40</button></nav>'
    + '<section class="exam-question" id="activitats-amb-resolucio" tabindex="-1" aria-labelledby="titol-amb-resolucio">'
    + '<h3 id="titol-amb-resolucio">1–20 · Activitats amb resolució</h3>'
    + '<p class="practice-intro">Resol cada exercici i obre la fletxa per comprovar els passos.</p>'
    + '<div class="practice-list">' + activities.map((activity, index) =>
      activityCard(activity, index + 1, '<details class="practice-solution"><summary>Resolució pas a pas'
        + '<span class="sr-only"> · activitat ' + (index + 1) + '</span></summary>'
        + (window.MATH_PROBLEMS.extra[index + 1]
          ? window.MATH_PROBLEMS.render(window.MATH_PROBLEMS.extra[index + 1])
          : '<ol class="steps">' + activity[2].map((step) => '<li>' + exerciseMath(step) + '</li>').join("") + '</ol>')
        + '</details>')
    ).join("") + '</div></section>'
    + '<section class="exam-question" id="activitats-de-practica" tabindex="-1" aria-labelledby="titol-practica">'
    + '<h3 id="titol-practica">21–40 · Activitats de pràctica</h3>'
    + '<p class="practice-intro">Fes els exercicis de menys a més dificultat. Trobaràs les respostes al final.</p>'
    + '<div class="practice-list">' + independentActivities.map((activity, index) =>
      activityCard(activity, activities.length + index + 1)
    ).join("") + '</div></section>'
    + '<section class="exam-question" id="solucions-de-practica" tabindex="-1" aria-labelledby="titol-solucions-practica">'
    + '<h3 id="titol-solucions-practica">Solucions de les activitats 21–40</h3>'
    + '<ol start="' + (activities.length + 1) + '">' + independentActivities.map(([, , answer]) =>
      '<li>' + exerciseMath(answer) + '</li>'
    ).join("") + '</ol></section></section>';
  return '<div class="shell layout">' + sidebar()
    + '<main id="main" tabindex="-1"><header class="lesson-head" data-color="teal"><h1>6. Exercicis</h1>'
    + '<nav class="lesson-index exam-nav" aria-label="Exercicis del bloc 6">' + exerciseLinks() + '</nav></header>'
    + (isExam ? exam() : activityList()) + '</main></div>';
}

function lessonPage(lesson) {
  const group = groups.find((entry) => entry.id === lesson.group);
  const index = lessons.indexOf(lesson);
  const subtitle = lesson.id.includes(".")
    ? '<p class="lesson-subtitle">' + escapeHtml(lesson.id + " " + lesson.title) + "</p>"
    : "";
  const links = sectionLinks.map(([id, label]) => '<button type="button" data-jump="' + id + '">' + label + "</button>").join("");
  const explanations = lesson.theory.map((paragraph) => "<p>" + escapeHtml(paragraph) + "</p>").join("");
  const { render: renderProblem, examples, lessons: lessonProblems } = window.MATH_PROBLEMS;
  const example = examples[lesson.id] ? renderProblem(examples[lesson.id])
    : '<ol class="steps">' + lesson.example.map((step) => "<li>" + escapeHtml(step) + "</li>").join("") + '</ol>';
  const exercises = lesson.exercises.map(({question, answer}, number) => {
    const problem = lessonProblems[lesson.id]?.[number];
    return '<article class="exercise"><p class="exercise-question">'
      + String.fromCharCode(97 + number) + ") " + escapeHtml(question) + '</p><details><summary>Mostra la resolució</summary>'
      + (problem ? renderProblem(problem) : '<p class="answer">' + escapeHtml(answer) + '</p>') + '</details></article>';
  }).join("");
  const previous = index ? '<a href="' + route(lessons[index - 1]) + '">Apartat anterior</a>' : '<a href="#inici">Torna a l’inici</a>';
  const next = index + 1 < lessons.length ? '<a href="' + route(lessons[index + 1]) + '">Apartat següent</a>' : '<a href="#inici">Torna a l’inici</a>';
  return '<div class="shell layout">' + sidebar(lesson) + '<main id="main" tabindex="-1"><header class="lesson-head" data-color="'
    + group.color + '"><h1>' + escapeHtml(groupTitle(group)) + "</h1>" + subtitle
    + '<nav class="lesson-index" aria-label="Dins d’aquest apartat">' + links + '</nav></header>'
    + '<section class="panel" id="teoria" tabindex="-1"><h2>Teoria</h2>' + explanations + lessonDiagram(lesson.id) + '</section>'
    + '<section class="panel example" id="exemple" tabindex="-1"><h2>Exemple resolt</h2>' + example + '</section>'
    + '<section class="panel" id="activitats" tabindex="-1"><h2>Activitats d’aplicació</h2>' + exercises + '</section>'
    + (lesson === lastLesson(group.id) ? practicePanel(group) : '')
    + POWER_ESCAPE.launchCard(group.id)
    + '<nav class="lesson-end" aria-label="Pàgines consecutives">' + previous + next + '</nav></main></div>';
}

function showPower() {
  const base = Number(document.getElementById("demo-base").value);
  const exponent = Number(document.getElementById("demo-exponent").value);
  const factor = base < 0 ? "(" + String(base).replace("-", "−") + ")" : String(base);
  const superscripts = ["", "¹", "²", "³", "⁴", "⁵"];
  document.getElementById("demo-result").textContent = factor + superscripts[exponent] + " = "
    + Array(exponent).fill(factor).join(" · ") + " = " + String(base ** exponent).replace("-", "−");
}

function render(moveFocus = false) {
  const hash = window.location.hash || "#inici";
  const exerciseScreen = hash === examRoute || hash === activitiesRoute || hash === "#exercicis";
  const escapeScreen = POWER_ESCAPE.screen(hash);
  const practiceGroup = groups.find((group) => practiceRoute(group.id) === hash);
  const challengeGroup = groups.find((group) => challengeRoute(group.id) === hash);
  const lesson = practiceGroup ? lastLesson(practiceGroup.id) : challengeGroup ? lastLesson(challengeGroup.id) : lessons.find((entry) => route(entry) === hash);
  navigation(exerciseScreen ? "exercicis" : escapeScreen?.id ?? lesson?.group);
  if (exerciseScreen) app.innerHTML = exercisePage(hash);
  else if (escapeScreen) app.innerHTML = POWER_ESCAPE.page(escapeScreen);
  else app.innerHTML = lesson ? lessonPage(lesson) : home();
  const subtitle = exerciseScreen ? (hash === examRoute ? "Examen de pràctica" : "Activitats") : practiceGroup ? "Bateria d’activitats · " + practiceGroup.title : escapeScreen?.title ?? lesson?.title;
  document.title = subtitle ? subtitle + " · Potències i arrels" : "Potències i arrels pas a pas";
  if ((lesson || exerciseScreen) && window.matchMedia("(max-width: 650px)").matches) {
    app.querySelector(".sidebar details").open = false;
  }
  if (!lesson && !escapeScreen && !exerciseScreen) showPower();
  if (practiceGroup) {
    const panel = document.getElementById("bateria-activitats");
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ block: "start" });
  } else if (challengeGroup) {
    const card = document.getElementById("repte-final");
    card.focus({ preventScroll: true });
    card.scrollIntoView({ block: "start" });
  } else if (moveFocus) {
    document.getElementById("main").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

app.addEventListener("change", (event) => {
  if (event.target.id === "demo-base" || event.target.id === "demo-exponent") showPower();
});
app.addEventListener("submit", POWER_ESCAPE.onSubmit);
app.addEventListener("click", (event) => {
  const correctionButton = event.target.closest("[data-exam-correction]");
  if (correctionButton) {
    const correction = document.getElementById(correctionButton.getAttribute("aria-controls"));
    correction.hidden = !correction.hidden;
    correctionButton.setAttribute("aria-expanded", String(!correction.hidden));
    if (!correction.hidden) correction.focus();
    return;
  }
  if (POWER_ESCAPE.onClick(event)) return;
  const button = event.target.closest("[data-jump]");
  if (!button) return;
  const target = document.getElementById(button.dataset.jump);
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: "start" });
});
document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  document.getElementById("main").focus();
});
window.addEventListener("hashchange", () => render(true));
render();

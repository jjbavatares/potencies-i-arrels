"use strict";

window.MATH_PROBLEMS = (() => {
  const problems = {
  "lessons": {
    "5": [
      {
        "data": "225 rajoles iguals formen una paret quadrada sense talls ni buits. Es demanen les rajoles per fila.",
        "steps": [
          "Si cada fila té n rajoles, també hi ha n files. Per tant, n^{2} = 225.",
          "n = √225 = 15, perquè 15^{2} = 225."
        ],
        "answer": "Hi ha 15 rajoles a cada fila.",
        "diagram": {
          "type": "square",
          "label": "225 rajoles",
          "edge": "n rajoles per fila"
        }
      },
      {
        "data": "L’aresta interior de la capsa cúbica fa 6 cm.",
        "steps": [
          "V = a^{3} = 6^{3} = 216 cm³."
        ],
        "answer": "La capsa té un volum interior de 216 cm³."
      },
      {
        "data": "Inicialment hi ha 5 organismes. La colònia es duplica cada hora. Passen 4 hores.",
        "steps": [
          "N(h) = 5 · 2^{h}.",
          "N(4) = 5 · 2^{4} = 5 · 16 = 80."
        ],
        "answer": "Al cap de 4 hores, a la colònia hi ha 80 organismes."
      },
      {
        "data": "El gra de pol·len fa 0,000045 m. Es demana la mesura en notació científica.",
        "steps": [
          "Mou la coma cinc posicions cap a la dreta fins a obtenir 4,5.",
          "Compensa el desplaçament multiplicant per 10^{-5}: 0,000045 m = 4,5 · 10^{-5} m."
        ],
        "answer": "El gra de pol·len fa 4,5 · 10^{-5} m."
      },
      {
        "data": "Hi ha 70 rajoles iguals. Es vol formar el quadrat més gran possible.",
        "steps": [
          "Nombre de rajoles d’un quadrat de n rajoles per costat: n^{2}.",
          "8^{2} = 64 ≤ 70 < 81 = 9^{2}. El quadrat més gran possible té 8 rajoles per costat.",
          "70 − 64 = 6 rajoles sobrants."
        ],
        "answer": "El quadrat té 8 rajoles a cada costat i en sobren 6.",
        "diagram": {
          "type": "square",
          "label": "Fins a 70 rajoles",
          "edge": "Mateix nombre de files i columnes"
        }
      }
    ],
    "1.2": [
      {
        "data": "Un quadrat de costat c = 6 cm. Es demana l’àrea.",
        "steps": [
          "A = c^{2} = 6^{2} = 36 cm²."
        ],
        "answer": "El quadrat té una àrea de 36 cm².",
        "diagram": {
          "type": "square",
          "label": "Àrea = ?",
          "edge": "6 cm"
        }
      },
      {
        "data": "Un quadrat de costat c = 9 m. Es demana l’àrea.",
        "steps": [
          "A = c^{2} = 9^{2} = 81 m²."
        ],
        "answer": "El quadrat té una àrea de 81 m².",
        "diagram": {
          "type": "square",
          "label": "Àrea = ?",
          "edge": "9 m"
        }
      },
      {
        "data": "Un cub d’aresta a = 5 cm. Es demana el volum.",
        "steps": [
          "V = a^{3} = 5^{3} = 125 cm³."
        ],
        "answer": "El cub té un volum de 125 cm³."
      },
      {
        "data": "Un quadrat de costat 8 cm i peces quadrades d’àrea 1 cm².",
        "steps": [
          "Àrea gran: A = 8^{2} = 64 cm².",
          "Nombre de peces: 64 cm² : 1 cm² = 64."
        ],
        "answer": "Hi caben 64 quadrats d’1 cm².",
        "diagram": {
          "type": "square",
          "label": "Peces d’1 cm²",
          "edge": "8 cm"
        }
      },
      {
        "data": "Un cub d’aresta 4 cm i cubets d’1 cm³.",
        "steps": [
          "Volum gran: V = 4^{3} = 64 cm³.",
          "Nombre de cubets: 64 cm³ : 1 cm³ = 64."
        ],
        "answer": "Hi caben 64 cubets d’1 cm³."
      }
    ],
    "3.2": {
      "3": {
        "data": "El quadrat té una àrea A = 49 cm². Es demana el perímetre.",
        "steps": [
          "Com que A = c^{2}, el costat és c = √49 = 7 cm.",
          "P = 4 · c = 4 · 7 = 28 cm."
        ],
        "answer": "El perímetre del quadrat és de 28 cm.",
        "diagram": {
          "type": "square",
          "label": "49 cm²",
          "edge": "Costat = ?"
        }
      }
    },
    "4.1": [
      {
        "data": "Al pas 0 hi ha 1 fitxa. El total es triplica a cada pas. Es demana el pas 5.",
        "steps": [
          "N(n) = 1 · 3^{n}.",
          "N(5) = 3^{5} = 243."
        ],
        "answer": "Al pas 5 hi ha 243 fitxes."
      },
      {
        "data": "Al pas 0 hi ha 1 peça. El total es duplica a cada pas. Es demana el pas 6.",
        "steps": [
          "N(n) = 1 · 2^{n}.",
          "N(6) = 2^{6} = 64."
        ],
        "answer": "Al pas 6 hi ha 64 peces."
      },
      {
        "data": "Al pas 0 hi ha 1 targeta. El total es quadruplica a cada pas. Es demana el pas 4.",
        "steps": [
          "N(n) = 1 · 4^{n}.",
          "N(4) = 4^{4} = 256."
        ],
        "answer": "Al pas 4 hi ha 256 targetes."
      },
      {
        "data": "Al pas 0 hi ha 1 peça. El total es duplica a cada pas. Es busquen 128 peces.",
        "steps": [
          "N(n) = 2^{n}. Busquem el pas en què 2^{n} = 128.",
          "2^{7} = 128, per tant n = 7."
        ],
        "answer": "Al pas 7 hi ha 128 peces."
      },
      {
        "data": "Al pas 0 hi ha 2 fitxes. El total es triplica a cada pas. Es demana el pas 4.",
        "steps": [
          "N(n) = 2 · 3^{n}.",
          "N(4) = 2 · 3^{4} = 2 · 81 = 162."
        ],
        "answer": "Al pas 4 hi ha 162 fitxes."
      }
    ]
  },
  "examples": {
    "5": {
      "data": "El pati és quadrat i té una àrea de 144 m². Cal posar tanca a tot el contorn.",
      "steps": [
        "Àrea: A = c^{2}. Costat: c = √144 = 12 m.",
        "Perímetre: P = 4 · c = 4 · 12 = 48 m."
      ],
      "answer": "Calen 48 m de tanca per envoltar el pati.",
      "diagram": {
        "type": "square",
        "label": "144 m²",
        "edge": "Costat = ?"
      }
    },
    "1.2": {
      "data": "Un quadrat té 4 cm de costat. Un cub té 4 cm d’aresta.",
      "steps": [
        "Àrea del quadrat: A = c^{2} = 4^{2} = 16 cm².",
        "Volum del cub: V = a^{3} = 4^{3} = 64 cm³."
      ],
      "answer": "El quadrat té una àrea de 16 cm² i el cub té un volum de 64 cm³.",
      "diagram": {
        "type": "square",
        "label": "Àrea = ?",
        "edge": "4 cm"
      }
    },
    "4.1": {
      "data": "Al pas 0 hi ha 1 peça. El total es duplica a cada pas. Es demana el total al pas 4.",
      "steps": [
        "N(n) = 2^{n}.",
        "Als passos 1, 2, 3 i 4 hi ha 2, 4, 8 i 16 peces, respectivament.",
        "N(4) = 2^{4} = 16."
      ],
      "answer": "Al pas 4 hi ha 16 peces."
    }
  },
  "battery": [
    {
      "data": "5 prestatges; 5 capses per prestatge; 5 retoladors per capsa.",
      "steps": [
        "Hi ha tres factors iguals: 5 · 5 · 5 = 5^3.",
        "5^3 = 125."
      ],
      "answer": "Hi ha 125 retoladors."
    },
    {
      "data": "14 rajoles per costat i tantes files com columnes.",
      "steps": [
        "Nombre de rajoles: 14 · 14 = 14^2.",
        "14^2 = 196."
      ],
      "answer": "El mosaic conté 196 rajoles.",
      "diagram": {
        "type": "square",
        "label": "Mosaic quadrat",
        "edge": "14 rajoles"
      }
    },
    {
      "data": "6 cubets de llarg, 6 d’ample i 6 d’alt.",
      "steps": [
        "Nombre total: 6 · 6 · 6 = 6^3 = 216."
      ],
      "answer": "Necessitem 216 cubets."
    },
    {
      "data": "àrea A = 625 m²; forma quadrada.",
      "steps": [
        "En un quadrat, A = c^2. Per tant, c = √625.",
        "25^2 = 625; així, c = 25 m."
      ],
      "answer": "El costat fa 25 m.",
      "diagram": {
        "type": "square",
        "label": "625 m²",
        "edge": "Costat = ?"
      }
    },
    {
      "data": "324 butaques; n files i n butaques per fila.",
      "steps": [
        "n · n = n^2 = 324.",
        "n = √324 = 18. Prenem el valor positiu perquè comptem files."
      ],
      "answer": "Hi ha 18 files, amb 18 butaques a cada fila."
    },
    {
      "data": "3 bacteris inicials; sis duplicacions.",
      "steps": [
        "A cada hora multipliquem per 2: N = 3 · 2^6.",
        "2^6 = 64; N = 3 · 64 = 192."
      ],
      "answer": "Al cap de 6 hores hi haurà 192 bacteris segons el model."
    },
    {
      "data": "A = 2 304 m²; 15 €/m; cal tancar els quatre costats.",
      "steps": [
        "Costat: c = √2304 = 48 m, perquè 48^2 = 2304.",
        "Perímetre: P = 4 · 48 = 192 m.",
        "Cost: 192 · 15 = 2 880 €."
      ],
      "answer": "La tanca costarà 2 880 €.",
      "diagram": {
        "type": "square",
        "label": "2 304 m²",
        "edge": "Costat = ?"
      }
    },
    {
      "data": "costat 4,8 m; rajola 40 cm = 0,4 m; preu 2,25 €/rajola.",
      "steps": [
        "Rajoles per costat: 4,8 : 0,4 = 12.",
        "Nombre total: 12^2 = 144 rajoles. Encaixen exactament.",
        "Cost: 144 · 2,25 = 324 €."
      ],
      "answer": "Calen 144 rajoles i costen 324 €.",
      "diagram": {
        "type": "square",
        "label": "Rajoles de 40 cm",
        "edge": "4,8 m"
      }
    },
    {
      "data": "recaptació 3 200 €; preu 8 €; n files i n seients per fila.",
      "steps": [
        "Seients: 3 200 : 8 = 400.",
        "n^2 = 400; n = √400 = 20."
      ],
      "answer": "L’auditori té 20 files, amb 20 seients per fila."
    },
    {
      "data": "8 capses per aresta; 8 peces/capsa; 0,50 €/peça.",
      "steps": [
        "Capses: 8^3 = 512.",
        "Peces: 8^3 · 8 = 8^4 = 4 096.",
        "Valor: 4 096 · 0,50 = 2 048 €."
      ],
      "answer": "Hi ha 4 096 peces i el valor total és 2 048 €."
    },
    {
      "data": "altura inicial 2 m; factor de cada rebot 3/4; quatre rebots.",
      "steps": [
        "h = 2 · (3/4)^4.",
        "(3/4)^4 = 3^4/4^4 = 81/256.",
        "h = 162/256 = 81/128 m = 0,6328125 m."
      ],
      "answer": "Després del quart impacte arribarà a 0,6328125 m."
    },
    {
      "data": "factor 4; tres torns de 5 minuts; receptors diferents.",
      "steps": [
        "Primers 5 minuts: 4^1 = 4 receptors nous.",
        "Als 10 minuts: 4^2 = 16 receptors nous. Als 15 minuts: 4^3 = 64 receptors nous.",
        "Total acumulat: 1 + 4 + 16 + 64 = 85."
      ],
      "answer": "85 persones coneixen el missatge al cap de 15 minuts."
    },
    {
      "data": "gruix 2,4 cm = 0,024 m; 300 pàgines; dues pàgines per full.",
      "steps": [
        "Nombre de fulls: 300 : 2 = 150.",
        "Gruix per full: 0,024 : 150 = 0,00016 m.",
        "En notació científica: 0,00016 m = 1,6 · 10^−4 m."
      ],
      "answer": "El gruix mitjà d’un full és 1,6 · 10^−4 m."
    },
    {
      "data": "36 setmanes; 4 classes/setmana; 55 min/classe; 60 s/min.",
      "steps": [
        "Temps total: 36 · 4 · 55 · 60 = 475 200 s.",
        "Per normalitzar, movem la coma cinc posicions: 475 200 = 4,752 · 10^5."
      ],
      "answer": "Són 4,752 · 10^5 segons de classe."
    },
    {
      "data": "La memòria té 16 GiB. Cada salt de GiB a MiB, de MiB a KiB i de KiB a bytes multiplica la quantitat per 2^{10}.",
      "steps": [
        "Bytes: 2^4 · 2^10 · 2^10 · 2^10 = 2^(4+10+10+10) = 2^34.",
        "2^34 = 17 179 869 184 bytes.",
        "En notació científica exacta: 1,7179869184 · 10^10 bytes."
      ],
      "answer": "La memòria té 2^34 bytes = 1,7179869184 · 10^10 bytes."
    },
    {
      "data": "A = 1 296 m²; el nou costat és tres vegades l’original.",
      "steps": [
        "Costat inicial: c = √1296 = 36 m.",
        "Costat nou: 3 · 36 = 108 m.",
        "Àrea nova: (3 · 36)^2 = 3^2 · 36^2 = 9 · 1 296 = 11 664 m²."
      ],
      "answer": "Els costats són 36 m i 108 m; l’àrea de la segona és 11 664 m².",
      "diagram": {
        "type": "square",
        "label": "Àrea inicial: 1 296 m²",
        "edge": "Costat nou = 3 · costat inicial"
      }
    },
    {
      "data": "850 peces; quadrats complets.",
      "steps": [
        "29^2 = 841 i 30^2 = 900. Per tant, 29^2 ≤ 850 < 30^2.",
        "El quadrat més gran té 29 peces per costat.",
        "Sobren 850 − 841 = 9 peces.",
        "Per arribar al següent, falten 900 − 850 = 50 peces."
      ],
      "answer": "El quadrat tindrà 29 peces per costat. En sobren 9 i en calen 50 més per formar el quadrat següent.",
      "diagram": {
        "type": "square",
        "label": "850 peces disponibles",
        "edge": "Costat enter màxim"
      }
    },
    {
      "data": "V = 3 375 dm³; V = a^3; 10 dm = 1 m.",
      "steps": [
        "a = ∛3375 = 15 dm, perquè 15^3 = 3375.",
        "Aresta: 15 dm = 1,5 m.",
        "Àrea de la base: 1,5^2 = 2,25 m²."
      ],
      "answer": "L’aresta interior fa 1,5 m i la base té 2,25 m²."
    },
    {
      "data": "mosaic inicial de 576 rajoles; una fila nova per cada costat exterior.",
      "steps": [
        "Costat inicial: √576 = 24 rajoles.",
        "El nou costat guanya dues rajoles: 24 + 2 = 26.",
        "Total amb sanefa: 26^2 = 676. Rajoles noves: 26^2 − 24^2 = 676 − 576 = 100."
      ],
      "answer": "Calen 100 rajoles noves per a la sanefa.",
      "diagram": {
        "type": "frame",
        "label": "Mosaic interior: 576 rajoles",
        "edge": "Sanefa: 1 rajola d’amplada"
      }
    },
    {
      "data": "La colònia A comença amb 40 bacteris i es duplica cada hora; la B comença amb 10 i es quadruplica cada hora.",
      "steps": [
        "Igualem: 40 · 2^h = 10 · 4^h. Dividim per 10: 4 · 2^h = 4^h.",
        "Escrivim-ho amb base 2: 2^2 · 2^h = (2^2)^h; així, 2^(h+2) = 2^(2h).",
        "Com que les bases són iguals i positives, els exponents coincideixen: h + 2 = 2h. Per tant, h = 2.",
        "Comprovació: A(2) = 40 · 2^2 = 160; B(2) = 10 · 4^2 = 160. Als instants h = 0 i h = 1 encara no coincideixen."
      ],
      "answer": "Coincideixen per primera vegada a les 2 hores, amb 160 bacteris cadascuna."
    }
  ],
  "extra": {
    "17": {
      "data": "Al pas 0 hi ha 5 peces; el total es triplica a cada pas. Es demana el pas 4.",
      "steps": [
        "N(n) = 5 · 3^{n}.",
        "N(4) = 5 · 3^{4} = 5 · 81 = 405."
      ],
      "answer": "Al pas 4 hi ha 405 peces."
    },
    "18": {
      "data": "El pati és quadrat i té una àrea de 169 m². Es demanen el costat i el perímetre.",
      "steps": [
        "A = c^{2}. Per tant, c = √169 = 13 m.",
        "P = 4 · c = 4 · 13 = 52 m."
      ],
      "answer": "El costat fa 13 m i el perímetre fa 52 m.",
      "diagram": {
        "type": "square",
        "label": "169 m²",
        "edge": "Costat = ?"
      }
    },
    "19": {
      "data": "El primer cub té una aresta de 3 cm. L’aresta del segon és el doble.",
      "steps": [
        "Primer volum: V₁ = 3^{3} = 27 cm³.",
        "Segon volum: V₂ = (2 · 3)^{3} = 6^{3} = 216 cm³.",
        "Relació: V₂ : V₁ = 216 : 27 = 8."
      ],
      "answer": "El primer cub té un volum de 27 cm³ i el segon, de 216 cm³. El volum del segon és 8 vegades el del primer."
    }
  }
};

  const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));
  function math(value) {
    return escape(value).replace(/\^\{([^{}]+)\}|\^(\([^()]+\)|[−-]?\d+|[a-z])/g,
      (_, braces, simple) => "<sup>" + (braces ?? simple.replace(/^\((.*)\)$/, "$1")) + "</sup>");
  }
  function diagram({ type, label, edge }) {
    const drawing = '<div class="problem-shape' + (type === "frame" ? " problem-frame" : "")
      + '" aria-hidden="true"><span>' + math(label) + '</span></div>';
    return '<figure class="problem-diagram">' + drawing + '<figcaption>'
      + math(label) + (edge ? " · " + math(edge) : "") + '</figcaption></figure>';
  }
  function render(problem) {
    return '<div class="problem-solution">'
      + '<div class="problem-dades"><p class="problem-label"><strong>Dades</strong></p><p>' + math(problem.data) + '</p>'
      + (problem.diagram ? diagram(problem.diagram) : "") + '</div>'
      + '<div class="problem-resolucio"><p class="problem-label"><strong>Resolució</strong></p>'
      + '<ol class="steps">' + problem.steps.map((step) => '<li>' + math(step) + '</li>').join("") + '</ol></div>'
      + '<div class="problem-answer"><p class="problem-label"><strong>Solució</strong></p><p>' + math(problem.answer) + '</p></div></div>';
  }
  return { ...problems, render };
})();

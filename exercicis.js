"use strict";

window.MATH_EXERCICIS = {
  "questions": [
    {
      "title": "Valor i signe",
      "instructions": [
        "Calcula el valor de les tres primeres expressions.",
        "A d), e) i f), indica el signe i justifica’l sense calcular el valor."
      ],
      "items": [
        [
          "(-9)^{0}",
          "1",
          "Una base diferent de zero elevada a zero val 1."
        ],
        [
          "(+4)^{2}",
          "4 · 4 = 16",
          ""
        ],
        [
          "(-3)^{3}",
          "-(3 · 3 · 3) = -27",
          ""
        ],
        [
          "(-7)^{10}",
          "",
          "Positiu. La base és negativa i l’exponent és parell."
        ],
        [
          "(-8)^{-5}",
          "",
          "Negatiu. Amb exponent 5 el signe és negatiu i el recíproc el manté."
        ],
        [
          "-(-9)^{-3}",
          "",
          "Positiu. La potència té signe negatiu i el signe de fora l’inverteix."
        ]
      ]
    },
    {
      "title": "Productes i quocients amb la mateixa base",
      "instructions": [
        "Expressa cada resultat en forma d’una sola potència."
      ],
      "items": [
        [
          "4^{3} · 4^{2}",
          "4^{3+2} = 4^{5}",
          "Amb la mateixa base i un producte, suma els exponents."
        ],
        [
          "(-7)^{8} : (-7)^{3}",
          "(-7)^{8-3} = (-7)^{5}",
          "Amb la mateixa base i un quocient, resta els exponents."
        ],
        [
          "5^{2} : 5^{-3}",
          "5^{2-(-3)} = 5^{5}",
          ""
        ],
        [
          "(-6)^{-5} · (-6) : (-6)^{-2}",
          "(-6)^{-5+1-(-2)} = (-6)^{-2}",
          ""
        ],
        [
          "3^{-4} · 3^{3} : 3^{0} · 3",
          "3^{-4+3-0+1} = 3^{0}",
          ""
        ],
        [
          "(-4)^{2} · (-4)^{6} : (-4)^{-3} : (-4)^{-5}",
          "(-4)^{2+6-(-3)-(-5)} = (-4)^{16}",
          ""
        ]
      ]
    },
    {
      "title": "Potències de potències i potències amb el mateix exponent",
      "instructions": [
        "Expressa cada resultat en forma d’una sola potència."
      ],
      "items": [
        [
          "[(-5)^{2}]^{4}",
          "(-5)^{2·4} = (-5)^{8}",
          "Multiplica els exponents d’una potència de potència."
        ],
        [
          "(-4)^{3} · 3^{3}",
          "[(-4) · 3]^{3} = (-12)^{3}",
          "Multiplica les bases i mantén l’exponent comú."
        ],
        [
          "[(-2)^{3}]^{2} : (-2)^{5}",
          "(-2)^{6} : (-2)^{5} = (-2)^{6-5} = (-2)^{1}",
          ""
        ],
        [
          "[(-6)^{5}]^{2} : (-6)^{-3} · (-6)^{-4}",
          "(-6)^{10} : (-6)^{-3} · (-6)^{-4} = (-6)^{10-(-3)-4} = (-6)^{9}",
          ""
        ],
        [
          "[(-3)^{-3}]^{2} : [(-3)^{2}]^{3} : (-3)^{-5}",
          "(-3)^{-6} : (-3)^{6} : (-3)^{-5} = (-3)^{-6-6-(-5)} = (-3)^{-7}",
          ""
        ],
        [
          "(-15)^{10} : [(-3)^{2}]^{5} · (+1)^{10} · [(-2)^{-2}]^{-5}",
          "(-15)^{10} : (-3)^{10} · (+1)^{10} · (-2)^{10} = [(-15) : (-3) · 1 · (-2)]^{10} = (-10)^{10}",
          ""
        ]
      ]
    },
    {
      "title": "Operacions combinades",
      "instructions": [
        "Calcula el valor de cada expressió i mostra l’ordre de les operacions."
      ],
      "items": [
        [
          "(-3)^{2} + (-2)^{3}",
          "9 + (-8) = 1",
          ""
        ],
        [
          "(-4)^{2} - (-4) - (-4)^{0}",
          "16 + 4 - 1 = 19",
          ""
        ],
        [
          "(-18)^{3} : (-3)^{3} : (-6)^{3} + (-1)^{3}",
          "[(-18) : (-3) : (-6)]^{3} + (-1)^{3} = (-1)^{3} + (-1)^{3} = -1 - 1 = -2",
          ""
        ],
        [
          "(-4)^{7} : (-4)^{5} - (-4)^{6} : (-4)^{4}",
          "(-4)^{7-5} - (-4)^{6-4} = (-4)^{2} - (-4)^{2} = 0",
          ""
        ],
        [
          "[(-3)^{2}]^{-2} : [(-3)^{-1}]^{5} + (-3)^{0} : (-3)^{-2} - (-3)^{0}",
          "(-3)^{-4} : (-3)^{-5} + (-3)^{0} : (-3)^{-2} - 1 = (-3)^{1} + (-3)^{2} - 1 = -3 + 9 - 1 = 5",
          ""
        ]
      ]
    },
    {
      "title": "Una sola potència o valor numèric",
      "instructions": [
        "Expressa cada resultat com una sola potència si hi pots aplicar les propietats.",
        "Si no les hi pots aplicar directament, calcula el valor."
      ],
      "items": [
        [
          "(-6)^{7} : (-6)^{4}",
          "(-6)^{7-4} = (-6)^{3}",
          ""
        ],
        [
          "(-1)^{4} + (-1)^{9} - (-1)^{6} - (-1)^{5}",
          "1 + (-1) - 1 - (-1) = 0",
          "Calcula el signe i el valor de cada terme abans de sumar o restar."
        ],
        [
          "[(-3)^{5}]^{2} : [(-3)^{3}]^{-2}",
          "(-3)^{10} : (-3)^{-6} = (-3)^{10-(-6)} = (-3)^{16}",
          ""
        ],
        [
          "[(-7)^{2}]^{0} - [(-7)^{0}]^{-4}",
          "1 - 1^{-4} = 1 - 1 = 0",
          ""
        ],
        [
          "24^{-5} : (+4)^{-5} · (-3)^{-5} : 3^{-5}",
          "[24 : 4 · (-3) : 3]^{-5} = (-6)^{-5}",
          ""
        ]
      ]
    }
  ],
  "activities": [
    [
      "Valor d’una potència",
      "Calcula (+5)^{2}.",
      [
        "El 5 es repeteix com a factor dues vegades.",
        "(+5)^{2} = 5 · 5 = 25."
      ]
    ],
    [
      "Base negativa",
      "Calcula (-4)^{3}.",
      [
        "Els parèntesis indiquen que la base és negativa.",
        "(-4)^{3} = (-4) · (-4) · (-4) = -64."
      ]
    ],
    [
      "Signe i exponent negatiu",
      "Indica el signe de -(-5)^{-2}.",
      [
        "Amb exponent 2, la potència té signe positiu i el recíproc el manté.",
        "El signe menys de fora fa que el resultat sigui negatiu."
      ]
    ],
    [
      "Producte de potències",
      "Expressa 7^{-2} · 7^{5} com una sola potència.",
      [
        "Com que les bases coincideixen, suma els exponents.",
        "7^{-2} · 7^{5} = 7^{-2+5} = 7^{3}."
      ]
    ],
    [
      "Quocients amb la mateixa base",
      "Expressa (-8)^{5} : (-8)^{-2} : (-8)^{3} com una sola potència.",
      [
        "Fes els quocients d’esquerra a dreta i resta cada exponent.",
        "(-8)^{5} : (-8)^{-2} : (-8)^{3} = (-8)^{5-(-2)-3} = (-8)^{4}."
      ]
    ],
    [
      "Bases diferents, mateix exponent",
      "Expressa 16^{-2} : (-4)^{-2} · 2^{-2} com una sola potència.",
      [
        "Agrupa les bases amb el mateix exponent.",
        "[16 : (-4) · 2]^{-2} = (-8)^{-2}."
      ]
    ],
    [
      "Potències combinades",
      "Expressa [(-2)^{4}]^{-2} : (-2)^{-5} · (-2)^{2} com una sola potència.",
      [
        "Multiplica els exponents de la potència interior: 4 · (-2) = -8.",
        "(-2)^{-8} : (-2)^{-5} · (-2)^{2} = (-2)^{-8-(-5)+2} = (-2)^{-1}."
      ]
    ],
    [
      "Càlcul amb potències",
      "Calcula (-5)^{4} : (-5)^{2} - (-5)^{3} : (-5)^{2}.",
      [
        "Resol els quocients abans de la resta.",
        "(-5)^{4-2} - (-5)^{3-2} = 25 - (-5) = 30."
      ]
    ],
    [
      "Arrel quadrada exacta",
      "Calcula √121.",
      [
        "Busca el nombre no negatiu que al quadrat dona 121.",
        "Com que 11^{2} = 121, √121 = 11."
      ]
    ],
    [
      "Entre dos enters",
      "Entre quins dos enters consecutius es troba √53?",
      [
        "Els quadrats perfectes més propers són 7^{2} = 49 i 8^{2} = 64.",
        "Com que 49 < 53 < 64, tenim 7 < √53 < 8."
      ]
    ],
    [
      "Arrel amb residu",
      "Troba l’arrel quadrada entera de 38 i el residu.",
      [
        "6^{2} = 36 i 7^{2} = 49. El quadrat més gran que no supera 38 és 36.",
        "L’arrel entera és 6 i el residu és 38 - 36 = 2."
      ]
    ],
    [
      "Arrels i jerarquia",
      "Calcula 3^{2} + √64 : 2 - √9.",
      [
        "Calcula primer les potències i arrels: 3^{2} = 9, √64 = 8 i √9 = 3.",
        "Fes la divisió abans de sumar i restar: 9 + 8 : 2 - 3 = 9 + 4 - 3 = 10."
      ]
    ],
    [
      "Lectura i escriptura de potències",
      "Escriu «nou elevat a quatre», indica’n la base i l’exponent i desenvolupa la potència.",
      [
        "La base, 9, és el factor que es repeteix. L’exponent, 4, indica quantes vegades.",
        "9^{4} = 9 · 9 · 9 · 9."
      ]
    ],
    [
      "Notació científica amb exponent negatiu",
      "Escriu 0,00058 en notació científica.",
      [
        "Desplaça la coma quatre llocs cap a la dreta per obtenir 5,8.",
        "Per recuperar el valor inicial, multiplica per 10^{-4}: 0,00058 = 5,8 · 10^{-4}."
      ]
    ],
    [
      "Producte en notació científica",
      "Calcula (2,4 · 10^{5}) · (3 · 10^{-2}) i expressa el resultat en notació científica.",
      [
        "Multiplica els coeficients: 2,4 · 3 = 7,2.",
        "Suma els exponents de les potències de 10: 5 + (-2) = 3.",
        "El resultat és 7,2 · 10^{3}."
      ]
    ],
    [
      "Detecta l’error amb el signe",
      "Un company afirma que -6^{2} = 36. Corregeix l’error i compara-ho amb (-6)^{2}.",
      [
        "A -6^{2}, el signe menys és fora de la potència: -(6^{2}) = -36.",
        "A (-6)^{2}, els parèntesis inclouen el signe menys a la base: (-6) · (-6) = 36."
      ]
    ],
    [
      "Arrel cúbica",
      "Calcula ∛343 i comprova el resultat.",
      [
        "Busca el nombre que, elevat al cub, dona 343.",
        "7 · 7 · 7 = 343. Per tant, ∛343 = 7."
      ]
    ],
    [
      "Patró de creixement",
      "Al pas 0 hi ha 5 peces. A cada pas es triplica el nombre de peces. Quantes n’hi ha al pas 4?",
      [
        "Del pas 0 al pas 4 hi ha quatre multiplicacions per 3.",
        "5 · 3^{4} = 5 · 81 = 405 peces."
      ]
    ],
    [
      "Àrea i perímetre d’un quadrat",
      "Un pati quadrat té una àrea de 169 m². Calcula la llargada del costat i el perímetre.",
      [
        "El costat és √169 = 13 m, perquè 13^{2} = 169.",
        "El perímetre té quatre costats iguals: 4 · 13 = 52 m."
      ]
    ],
    [
      "Volum d’un cub i canvi d’aresta",
      "Un cub fa 3 cm d’aresta. Un altre té l’aresta doble. Calcula els dos volums i digues quantes vegades més gran és el segon.",
      [
        "El primer cub té un volum de 3^{3} = 27 cm³.",
        "L’aresta del segon és 6 cm i el volum és 6^{3} = 216 cm³.",
        "La proporció és 216 : 27 = 8. El volum del segon és 8 vegades el del primer."
      ]
    ]
  ],
  "independentActivities": [
    [
      "Base i exponent",
      "Indica la base i l’exponent de 6^{4} i llegeix la potència.",
      "Base 6, exponent 4. Sis elevat a quatre."
    ],
    [
      "Exponents zero i u",
      "Calcula (-8)^{0} + 0^{4} + (-5)^{1}.",
      "-4."
    ],
    [
      "Notació científica",
      "Escriu 0,00072 en notació científica.",
      "7,2 · 10^{-4}."
    ],
    [
      "Signe de les potències",
      "Indica, en el mateix ordre, el signe de (-7)^{-2} i de -(-2)^{-4}.",
      "Positiu i negatiu."
    ],
    [
      "Arrel quadrada i arrel cúbica",
      "Calcula √196 i ∛125.",
      "14 i 5."
    ],
    [
      "Arrel entera i residu",
      "Troba l’arrel quadrada entera de 82 i el residu.",
      "Arrel entera: 9. Residu: 1."
    ],
    [
      "Producte i quocient",
      "Expressa 5^{3} · 5^{-1} : 5^{4} com una sola potència de base 5.",
      "5^{-2}."
    ],
    [
      "Potències amb el mateix exponent",
      "Expressa 24^{-2} : 6^{-2} · (-2)^{-2} com una sola potència d’exponent -2.",
      "(-8)^{-2}."
    ],
    [
      "Potència d’una potència",
      "Expressa [(-3)^{-2}]^{3} : (-3)^{-4} com una sola potència de base (-3).",
      "(-3)^{-2}."
    ],
    [
      "Jerarquia d’operacions",
      "Calcula 2^{3} + √81 : ∛27 - (-2)^{2}.",
      "7."
    ],
    [
      "Producte en notació científica",
      "Calcula (4,8 · 10^{6}) · (3 · 10^{-4}) i dona el resultat en notació científica.",
      "1,44 · 10^{3}."
    ],
    [
      "Rajoles i superfície",
      "Amb 169 rajoles quadrades de 20 cm de costat es forma un quadrat, sense juntes ni espais. Calcula el costat i l’àrea del quadrat gran en metres i metres quadrats.",
      "El quadrat gran fa 2,6 m de costat i té una àrea de 6,76 m²."
    ],
    [
      "Patró que es duplica",
      "Al pas 0 hi ha 3 fitxes i a cada pas se’n duplica el nombre. Quantes fitxes hi ha al pas 6?",
      "Al pas 6 hi ha 192 fitxes."
    ],
    [
      "Potències, arrels i jerarquia",
      "Calcula √144 - ∛216 + (-2)^{3} : 4 + (-3)^{0}.",
      "5."
    ],
    [
      "Potències amb exponents negatius",
      "Expressa [(-3)^{-2}]^{2} : [(-3)^{1}]^{-3} · (-3)^{4} com una sola potència de base (-3).",
      "(-3)^{3}."
    ],
    [
      "Potències amb bases i exponents diferents",
      "Expressa (-12)^{4} : [(-2)^{2}]^{2} · [(-3)^{-2}]^{-2} com una sola potència d’exponent 4.",
      "(-18)^{4}, o bé 18^{4}."
    ],
    [
      "Resta en notació científica",
      "Calcula 6,2 · 10^{7} - 8 · 10^{6}. Expressa el resultat en notació científica.",
      "5,4 · 10^{7}."
    ],
    [
      "El quadrat més gran possible",
      "Tens 250 fitxes. Quantes en sobren quan formes el quadrat més gran? Quantes n’has d’afegir a les 250 per formar el quadrat següent?",
      "Sobren 25 fitxes en formar el quadrat més gran, i cal afegir-ne 6 a les 250 per formar el següent."
    ],
    [
      "Cadena de quocients, potències i arrels",
      "Calcula (-20)^{5} : (-5)^{5} : (-4)^{5} + [(-2)^{2}]^{-2} : [(-2)^{-1}]^{5} - √16.",
      "-7."
    ],
    [
      "Capes d’un cub",
      "Amb 729 cubets iguals es forma un cub. Se’n retira tota la capa superior. Després, de la figura que queda, es retira una capa vertical lateral completa. Quants cubets queden?",
      "Després de retirar les dues capes, queden 576 cubets."
    ]
  ]
};

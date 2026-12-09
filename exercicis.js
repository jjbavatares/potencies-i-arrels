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
    ]
  ]
};

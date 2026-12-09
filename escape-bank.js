
"use strict";

window.POWER_ESCAPE_BANK = (() => {
  const superscript = (n) => String(n).replace(/./g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c] ?? "⁻");
  const power = (base, exp) => `${base < 0 ? "(" + minus(base) + ")" : base}${superscript(exp)}`;
  const minus = (n) => String(n).replace("-", "−");
  const fmt = (n) => new Intl.NumberFormat("ca-ES", {useGrouping: false, maximumFractionDigits: 9}).format(n);
  const question = (prompt, answer, hint1, hint2, solution, label = "Resposta numèrica", problem) => ({
    prompt, answer, hints: [hint1, hint2], solution, label, ...(problem ? { problem } : {})
  });
  const q = question;
  const blocks = {
    potencies: [
      [
        (r) => { const b = r(2, 32), n = r(2, 5); return q(`Quin valor té ${power(b,n)}?`, b**n, "La base indica el factor que es repeteix.", `Multiplica ${b} per si mateix fins a tenir ${n} factors.`, `${Array(n).fill(b).join(" · ")} = ${b**n}.`); },
        (r) => { const b = r(3, 40), n = r(2, 12); return q(`Escrivim una potència amb base ${b} i exponent ${n}. Quants factors hi ha en el producte desenvolupat?`, n, "Busca quin nombre diu les vegades que apareix la base.", "Compta els factors, incloent-hi el primer.", `A ${power(b,n)}, l’exponent és ${n}, de manera que el producte té ${n} factors.`); }
      ],
      [
        (r) => { const b = r(12, 32), n = r(2, 3), d = r(2, 7); return q(`Quina diferència hi ha entre ${power(b,n)} i ${power(b-d,n)}? Resta el segon valor del primer.`, b**n-(b-d)**n, "Calcula primer cada potència.", `Multiplica ${b} i ${minus(b-d)} per si mateixos amb ${n} factors a cada producte.`, `${b**n} − (${minus((b-d)**n)}) = ${b**n-(b-d)**n}.`); },
        (r) => { const x = r(11, 99), e = r(2, 6); return q(`El nombre ${fmt(x * 10**(-e-1))} s’escriu en notació científica. Quin exponent té la potència de 10?`, -e, "El coeficient ha de quedar entre 1 i 10.", `Mou la coma fins a obtenir ${fmt(x/10)}. L’exponent és negatiu.`, `${fmt(x * 10**(-e-1))} = ${fmt(x/10)} · 10${superscript(-e)}.`, "Exponent enter"); },
        (r) => { const a = r(8, 48), b = r(2, 10); return q(`Calcula ${power(-a,0)} + ${power(a,1)} − ${power(0,b)}.`, a+1, "Calcula els tres termes per separat.", `La primera potència val 1 i la tercera val 0. Què passa quan l’exponent és 1?`, `1 + ${a} − 0 = ${a+1}.`); }
      ],
      [
        (r) => { const a = r(11, 98), b = r(2, 8), e = r(3, 7); return q(`Escriu en notació usual ${fmt(a/10)} · 10${superscript(e)} + ${b} · 10${superscript(e-2)}.`, a*10**(e-1)+b*10**(e-2), "Desplaça la coma a cada terme segons el seu exponent.", `El primer terme és ${a * 10**(e-1)}. Calcula el segon i suma’ls.`, `${a*10**(e-1)} + ${b*10**(e-2)} = ${a*10**(e-1)+b*10**(e-2)}.`); },
        (r) => { const a = r(3,17), b = r(2,9), n = r(2,5); return q(`Calcula ${power(-a,1)} + ${power(-a,0)} + ${power(-1,n)} · ${power(b,2)}.`, -a+1+(-1)**n*b*b, "Determina el signe de la potència de base −1.", `Els dos primers termes sumen ${1-a}. El quadrat és ${b*b}.`, `${minus(-a)} + 1 + (${minus((-1)**n)}) · ${b*b} = ${minus(-a+1+(-1)**n*b*b)}.`); },
        (r) => { const a = r(2,9), n = r(3,7), e = r(2,6); return q(`Quin exponent n fa certa la igualtat ${a} · 10ⁿ = ${a*10**e} · 10${superscript(-n)}?`, e-n, "Simplifica els factors iguals als dos costats.", `Divideix els dos costats per ${a}. Mou la coma de ${10**e} ${n} posicions a l’esquerra.`, `${10**e} · 10${superscript(-n)} = 10${superscript(e-n)}, per tant n = ${minus(e-n)}.`, "Exponent enter"); }
      ],
      [
        (r) => { const a = r(77,98), b = r(23,67), e = r(4,9); return q(`Suma ${fmt(a/10)} · 10${superscript(e)} i ${fmt(b/10)} · 10${superscript(e)}. Quin exponent queda en escriure el resultat en notació científica?`, e+1, "Els termes tenen la mateixa potència de 10.", `Els coeficients sumen ${fmt((a+b)/10)}. Desplaça la coma perquè el coeficient sigui menor que 10.`, `${fmt((a+b)/10)} · 10${superscript(e)} = ${fmt((a+b)/100)} · 10${superscript(e+1)}. L’exponent és ${e+1}.`, "Exponent enter"); },
        (r) => { const a = r(20,89), b = a-r(3,9), e = r(4,8), d = (a-b)/10; return q(`Resta ${fmt(a/10)} · 10${superscript(-e)} − ${fmt(b/10)} · 10${superscript(-e)}. Quin exponent queda en notació científica?`, -e-1, "Resta els coeficients perquè la potència de 10 és comuna.", `El coeficient provisional és ${fmt(d)}. Com que és menor que 1, mou la coma una posició a la dreta.`, `${fmt(d)} · 10${superscript(-e)} = ${fmt(10*d)} · 10${superscript(-e-1)}. L’exponent és ${minus(-e-1)}.`, "Exponent enter"); },
        (r) => { const a = r(13,82), b = r(2,8), e = r(4,7), n = r(2,6); return q(`Expressa ${fmt(a/10)} · 10${superscript(e)} − ${b} · 10${superscript(e-1)} + ${power(-1,n)} en notació usual.`, (a-b)*10**(e-1)+(-1)**n, "Converteix primer els dos termes de base 10 al mateix ordre.", `Cada dècima del primer coeficient equival a 10${superscript(e-1)}. Resta ${b} d’aquestes unitats i revisa la paritat de ${n}.`, `(${a} − ${b}) · 10${superscript(e-1)} + (${minus((-1)**n)}) = ${(a-b)*10**(e-1)+(-1)**n}.`); }
      ]
    ],

    operacions: [
      [
        (r) => { const a = r(2,18), m = r(2,12), n = r(2,10); return q(`Amb quin exponent queda ${power(a,m)} · ${power(a,n)} si l’escrivim com una sola potència de base ${a}?`, m+n, "Les bases són iguals.", "En un producte, suma els exponents.", `${m} + ${n} = ${m+n}.`, "Exponent enter"); },
        (r) => { const a = r(2,21), m = r(6,18), n = r(2,6); return q(`Amb quin exponent queda ${power(a,m)} : ${power(a,n)} si l’escrivim com una sola potència de base ${a}?`, m-n, "La base es manté.", "Resta l’exponent de baix al de dalt.", `${m} − ${n} = ${m-n}.`, "Exponent enter"); }
      ],
      [
        (r) => { const a = r(2,11), m = r(2,9), n = r(m+1,m+10); return q(`Quin exponent té el resultat de ${power(a,m)} : ${power(a,n)}, expressat com a potència de base ${a}?`, m-n, "El numerador té menys factors que el denominador.", "Mantén la base i resta el segon exponent del primer.", `${m} − ${n} = ${minus(m-n)}, així que queda ${power(a,m-n)}.`, "Exponent enter"); },
        (r) => { const a = r(2,7), m = r(2,8), n = r(2,7), p = r(2,8); return q(`Quin exponent queda a (${power(a,m)})${superscript(n)} · ${power(a,p)} si ho escrivim com a potència de base ${a}?`, m*n+p, "Resol primer la potència de la potència.", `La primera dona ${power(a,m*n)}. Què fas ara amb l’exponent ${p}?`, `${m} · ${n} + ${p} = ${m*n+p}.`, "Exponent enter"); },
        (r) => { const a = r(2,5), b = r(2,6), e = r(2,4); return q(`Calcula ${power(-a,e)} · ${power(b,e)}.`, (-a*b)**e, "Quan els exponents coincideixen, pots agrupar les bases.", `El resultat és ${power(-a*b,e)}. Revisa la paritat de ${e}.`, `${power(-a,e)} · ${power(b,e)} = ${power(-a*b,e)} = ${minus((-a*b)**e)}.`); }
      ],
      [
        (r) => { const a = r(2,8), n = r(3,7), m = r(2,5), p = r(2,18); return q(`Quin exponent queda a [${power(a,n)} · ${power(a,-m)}]² : ${power(a,p)} si ho escrivim com a potència de base ${a}?`, 2*(n-m)-p, "Dins dels claudàtors suma els exponents, amb el signe corresponent.", `Dins dels claudàtors queda ${power(a,n-m)}. Eleva a 2 i després divideix.`, `2 · (${n} − ${m}) − ${p} = ${minus(2*(n-m)-p)}.`, "Exponent enter"); },
        (r) => { const a = r(2,9), b = r(2,9), n = r(2,4); return q(`Calcula [(${a*b} : ${a})${superscript(-n)}] · ${power(b,n-1)}.`, 1/b, "Simplifica la base del primer terme abans de tractar l’exponent negatiu.", `La base simplificada és ${b}. Suma ${minus(-n)} i ${n-1}.`, `${power(b,-n)} · ${power(b,n-1)} = ${power(b,-1)} = 1 : ${b}.`, "Fracció o decimal"); },
        (r) => { const b = r(2,7), n = 2*r(1,3)+1, p = r(2,6); return q(`Calcula ${power(-b,n)} : ${power(b,n-1)} + ${power(-1,p)}.`, -b+(-1)**p, "Separa el signe i el valor absolut de la primera potència.", `L’exponent ${n} és senar. La magnitud del quocient és ${b}${superscript(n)} : ${b}${superscript(n-1)} = ${b}.`, `${minus(-b)} + (${minus((-1)**p)}) = ${minus(-b+(-1)**p)}.`); }
      ],
      [
        (r) => { const a = r(2,9), m = r(3,9), n = r(2,6), k = r(2,8), p = m*n-k; return q(`Quin enter x fa certa la igualtat (${power(a,m)})${superscript(n)} : ${a}ˣ = ${power(a,p)}?`, k, "Aplica la potència d’una potència i escriu l’exponent obtingut.", `Iguala els exponents: ${m*n} − x = ${minus(p)}.`, `x = ${m*n} − (${minus(p)}) = ${k}.`, "Exponent enter"); },
        (r) => { const b = r(2,8), n = r(2,9), m = r(2,6), k = r(1,7); return q(`Quin exponent amb base ${b} queda en (${b}² · ${b}³)${superscript(-n)} : (${power(b,-m)})${superscript(k)}?`, -5*n+m*k, "Agrupa primer les bases dins de cada parèntesi.", `El numerador té exponent ${minus(-5*n)} i el denominador, ${minus(-m*k)}.`, `${minus(-5*n)} − (${minus(-m*k)}) = ${minus(-5*n+m*k)}.`, "Exponent enter"); },
        (r) => { const a = r(2,7), b = r(2,6), n = 2*r(1,3)+1; return q(`Calcula [${power(-a*b,n)} : ${power(b,n)}] : ${power(a,n+1)}.`, -1/a, "El primer quocient té el mateix exponent a dalt i a baix.", `Dins dels claudàtors queda ${power(-a,n)}. Separa el signe perquè ${n} és senar.`, `−(${power(a,n)} : ${power(a,n+1)}) = −(1 : ${a}).`, "Fracció o decimal"); }
      ]
    ],
    arrels: [
      [
        (r) => { const a = r(6,100); return q(`Calcula √${a*a}.`, a, "L’arrel quadrada és no negativa.", "Busca dos factors enters iguals amb aquest producte.", `${a} · ${a} = ${a*a}, per tant √${a*a} = ${a}.`); },
        (r) => { const a = r(7,80), d = r(1,10); return q(`Quina és l’arrel quadrada entera de ${a*a+d}?`, a, "Busca el quadrat perfecte més gran que no passi del radicand.", `Prova el quadrat immediatament anterior a ${(a+1)**2}.`, `${a*a} ≤ ${a*a+d} < ${(a+1)**2}. L’arrel entera és ${a}.`); }
      ],
      [
        (r) => { const a = r(12,78), d = r(5,a); return q(`Quin residu té l’arrel quadrada entera de ${a*a+d}?`, d, "La resta es fa en relació amb el quadrat perfecte inferior.", `L’arrel entera és ${a}. Troba el seu quadrat i resta’l del radicand.`, `${a*a+d} − ${a*a} = ${d}.`); },
        (r) => { const a = r(14,53), d = r(1,12); return q(`Quin és el nombre natural més petit que cal sumar a ${a*a-d} perquè sigui un quadrat perfecte?`, d, "Busca el primer quadrat perfecte més gran que el nombre.", `El quadrat que et cal és ${power(a,2)}.`, `${a*a} − ${a*a-d} = ${d}.`); },
        (r) => { const a = r(10,35), b = r(2,9); return q(`Calcula √(${a*a+b} − ${b}) + √${(a-b)**2}.`, 2*a-b, "Resol l’operació de dins del primer radical.", `El primer radical es redueix a √${a*a}. Troba les dues arrels per separat.`, `${a} + ${a-b} = ${2*a-b}.`); }
      ],
      [
        (r) => { const a = r(8,55); return q(`Quin és el màxim residu possible per a un nombre amb arrel quadrada entera igual a ${a}?`, 2*a, "El radicand màxim queda just abans del quadrat següent.", `Resta ${a*a} a ${(a+1)**2-1}.`, `(${(a+1)**2} − 1) − ${a*a} = ${2*a}.`); },
        (r) => { const a = r(8,36), d = r(5,15); return q(`Entre ${a*a-d} i ${(a+1)**2+d}, tots dos inclosos, quin és el més gran dels quadrats perfectes?`, (a+1)**2, "Busca primer l’arrel entera de l’extrem superior.", `Compara’l amb ${power(a+1,2)} i ${power(a+2,2)}.`, `${(a+1)**2} ≤ ${(a+1)**2+d} < ${(a+2)**2}. El quadrat és ${(a+1)**2}.`); },
        (r) => { const a = r(8,26), b = r(3,9); return q(`Calcula √[${a*a*b*b} : ${b*b}] − √${(a-2)**2}.`, 2, "Fes la divisió de dins del radical abans de calcular l’arrel.", `El primer radicand és ${a*a}. El segon és el quadrat de ${a-2}.`, `${a} − ${a-2} = 2.`); }
      ],
      [
        (r) => { const a = r(14,57), k = r(2,12); return q(`Quants nombres enters tenen arrel quadrada entera ${a} i residu més gran que ${k}?`, 2*a-k, "Els residus possibles van de 0 fins al que correspon al nombre anterior al quadrat següent.", `El residu màxim és ${2*a}. Compta des de ${k+1} fins a ${2*a}, inclosos.`, `${2*a} − ${k} = ${2*a-k} nombres.`); },
        (r) => { const a = r(7,31), k = r(2,11); return q(`Un nombre N té arrel quadrada entera ${a} i li falten ${k} unitats per arribar al quadrat perfecte següent. Quin és el residu de l’arrel entera de N?`, 2*a+1-k, "Troba N restant el que li falta al quadrat següent.", `N val ${(a+1)**2-k}. El quadrat inferior és ${a*a}.`, `${(a+1)**2-k} − ${a*a} = ${2*a+1-k}.`); },
        (r) => { const a = r(7,33), d = r(2,8); return q(`Quants quadrats perfectes hi ha entre ${a*a+1} i ${(a+d)**2}, tots dos inclosos?`, d, "Identifica el primer enter que, al quadrat, entra en l’interval.", `Les arrels dels quadrats vàlids van de ${a+1} fins a ${a+d}.`, `${a+d} − ${a+1} + 1 = ${d} quadrats perfectes.`); }
      ]
    ],

    repas: [
      [
        (r) => { const a = r(2,20), b = r(1,12); return q(`Calcula ${power(a,2)} − √${b*b}.`, a*a-b, "Fes la potència i l’arrel abans de la resta.", `Eleva ${a} al quadrat i busca l’enter que al quadrat fa ${b*b}.`, `${a*a} − ${b} = ${a*a-b}.`); },
        (r) => { const a = r(2,9), b = r(2,9), c = r(1,10); return q(`Calcula ${a} + ${b} · (${c} + 1).`, a+b*(c+1), "Comença pels parèntesis.", `Multiplica ${b} per ${c+1} abans de sumar.`, `${a} + ${b*(c+1)} = ${a+b*(c+1)}.`); }
      ],
      [
        (r) => { const a = r(3,14), b = r(2,a-1), c = r(2,6); return q(`Calcula ${power(-a,2)} − ${c} · √(${b*b+c} − ${c}).`, a*a-c*b, "Resolt el parèntesi del radical, calcula arrel i potència.", `L’arrel val ${b}. Multiplica-la per ${c} abans de restar.`, `${a*a} − ${c} · ${b} = ${minus(a*a-c*b)}.`); },
        (r) => { const a = r(3,17), b = r(2,8), c = r(2,7); return q(`Calcula ${a*b} : ${b} · ${c} − √${a*a}.`, a*c-a, "Multiplicació i divisió tenen la mateixa prioritat.", `Fes primer ${a*b} : ${b}, multiplica per ${c} i resta l’arrel.`, `${a} · ${c} − ${a} = ${a*c-a}.`); },
        (r) => { const a = r(2,4), b = r(2,9), n = r(3,7); return q(`Al pas 0 hi ha ${b} fitxes. A cada pas el total es multiplica per ${a}. Quantes fitxes hi haurà al pas ${n}?`, b*a**n, "No comptis el pas 0 com una multiplicació.", `Fes ${n} multiplicacions per ${a} a partir de ${b} fitxes.`, `${b} · ${power(a,n)} = ${b*a**n}.`, undefined, {data: `Al pas 0 hi ha ${b} fitxes. El factor de creixement és ${a}. Es demana el pas ${n}.`, steps: [`N(k) = ${b} · ${a}^{k}.`, `N(${n}) = ${b} · ${a}^{${n}} = ${b*a**n}.`], answer: `Al pas ${n} hi haurà ${b*a**n} fitxes.`}); }
      ],
      [
        (r) => { const a = r(2,8), b = r(2,7), c = r(2,15); return q(`Calcula [${power(-a,2)} − √${b*b}]² : ${c} · ${c}.`, (a*a-b)**2, "Resol primer la diferència dins dels claudàtors.", "La divisió i la multiplicació pel mateix nombre es compensen. Revisa l’ordre d’esquerra a dreta.", `El claudàtor val ${minus(a*a-b)}. El seu quadrat és ${(a*a-b)**2}.`); },
        (r) => { const a = r(2,4), b = r(2,9), n = r(2,5); return q(`Una seqüència comença amb ${b} fitxes al pas 0 i multiplica el total per ${a} cada pas. Quantes fitxes guanya entre els passos ${n} i ${n+1}?`, b*a**n*(a-1), "Compara el total dels dos passos, no el total final sol.", `Calcula primer ${b} · ${power(a,n)}. La diferència és aquest total multiplicat per ${a-1}.`, `${b*a**(n+1)} − ${b*a**n} = ${b*a**n*(a-1)}.`, undefined, {data: `Al pas 0 hi ha ${b} fitxes. El total es multiplica per ${a} a cada pas. Cal comparar els passos ${n} i ${n+1}.`, steps: [`N(k) = ${b} · ${a}^{k}.`, `N(${n+1}) − N(${n}) = ${b*a**(n+1)} − ${b*a**n} = ${b*a**n*(a-1)}.`], answer: `Entre els passos ${n} i ${n+1}, la seqüència guanya ${b*a**n*(a-1)} fitxes.`}); },
        (r) => { const a = r(2,8), b = r(3,14), m = r(2,5); return q(`Calcula ${power(-a,m)} : ${power(a,m-1)} + √(${b*b+a} − ${a}).`, (-1)**m*a+b, "El quocient té bases amb el mateix valor absolut. Revisa el signe amb la paritat.", `En restar els exponents queda exponent 1. L’arrel val ${b}.`, `${minus((-1)**m*a)} + ${b} = ${minus((-1)**m*a+b)}.`); }
      ],
      [
        (r) => { const a = r(3,12), b = r(4,12), c = r(2,5), x = r(3,12); return q(`Quin enter x fa certa la igualtat (${power(-a,2)} − √${b*b}) · ${c} + x = ${(a*a-b)*c+x}?`, x, "Calcula primer la part coneguda de l’expressió.", `El parèntesi val ${minus(a*a-b)}. Resta al resultat el producte d’aquest valor per ${c}.`, `x = ${minus((a*a-b)*c+x)} − (${minus((a*a-b)*c)}) = ${x}.`, "Enter que falta"); },
        (r) => { const a = r(2,7), b = r(2,6), n = r(2,5); return q(`Calcula [${power(-a,2*n)} : ${power(a,2*n-2)} − √${b*b}] · ${power(b,-1)}.`, (a*a-b)/b, "Simplifica el quocient de potències i l’arrel dins dels claudàtors.", `Dins dels claudàtors queda ${a*a} − ${b}. Multiplicar per ${power(b,-1)} equival a dividir per ${b}.`, `(${a*a} − ${b}) : ${b} = ${minus(a*a-b)} : ${b}.`, "Fracció o decimal"); },
        (r) => { const a = r(2,8), b = r(3,10), n = r(2,5); return q(`Calcula ${power(-a,2*n+1)} : ${power(a,2*n-1)} + [√${b*b} − ${power(a,0)}]².`, -a*a+(b-1)**2, "Calcula el primer quocient i el claudàtor per separat.", `El quocient és negatiu i la diferència d’exponents és 2. El claudàtor val ${b-1}.`, `${minus(-a*a)} + ${(b-1)**2} = ${minus(-a*a+(b-1)**2)}.`); }
      ]
    ],
    problemes: [
      [
        (r) => { const a = r(8,120); return q(`Un pati quadrat té una àrea de ${a*a} m². Quants metres de tanca calen per envoltar-lo completament?`, 4*a, "Troba primer la llargada d’un costat.", "Calcula l’arrel quadrada de l’àrea i multiplica-la per quatre.", `Costat: √${a*a} = ${a} m. Tanca: 4 · ${a} = ${4*a} m.`, "Metres (només el nombre)", {data: `El pati és quadrat i té una àrea de ${a*a} m².`, steps: [`A = c^{2}; c = √${a*a} = ${a} m.`, `P = 4 · c = 4 · ${a} = ${4*a} m.`], answer: `Calen ${4*a} m de tanca per envoltar el pati.`, diagram: {type: "square", label: `${a*a} m²`, edge: `Costat = ?`}}); },
        (r) => { const a = r(6,35), b = r(2,5); return q(`Una capsa cúbica té ${a} capes. A cada capa hi ha ${a} files de ${a} cubets. Quants cubets hi ha en ${b} capses iguals?`, b*a**3, "Calcula quants cubets conté una capsa.", `Per capsa, desenvolupa ${power(a,3)}. Després multiplica pel nombre de capses.`, `${b} · ${power(a,3)} = ${b*a**3} cubets.`, "Nombre de cubets", {data: `Cada capsa té ${a} capes, amb ${a} files de ${a} cubets a cada capa. Hi ha ${b} capses.`, steps: [`Per capsa: ${a}^{3} = ${a**3} cubets.`, `En total: ${b} · ${a}^{3} = ${b*a**3} cubets.`], answer: `En les ${b} capses hi ha ${b*a**3} cubets.`}); }
      ],
      [
        (r) => { const a = r(11,42), d = r(2,7); return q(`Tenim ${a*a+d} rajoles quadrades. En volem col·locar tantes com puguem per fer un mosaic quadrat. Quantes rajoles sobraran?`, d, "En un quadrat hi ha tantes files com columnes.", `Troba el quadrat perfecte just per sota de ${a*a+d}. Prova amb ${a} files.`, `${a*a+d} − ${a*a} = ${d} rajoles sense col·locar.`, "Nombre de rajoles", {data: `Hi ha ${a*a+d} rajoles. El mosaic ha de ser quadrat i tan gran com sigui possible.`, steps: [`${a}^{2} = ${a*a} i ${a+1}^{2} = ${(a+1)**2}.`, `Com que ${a*a} ≤ ${a*a+d} < ${(a+1)**2}, usem ${a*a} rajoles.`, `Rajoles sobrants: ${a*a+d} − ${a*a} = ${d}.`], answer: `Sobren ${d} rajoles.`}); },
        (r) => { const a = r(2,5), b = r(3,9), n = r(3,6), d = r(2,9); return q(`Un equip comença amb ${b} segells. A cada ronda multiplica el total per ${a}. Després de ${n} rondes en regala ${d}. Quants n’hi queden?`, b*a**n-d, "Separa les rondes del regal final.", `El total després de les rondes és ${b} · ${power(a,n)}.`, `${b*a**n} − ${d} = ${b*a**n-d} segells.`, "Nombre de segells", {data: `Inicialment hi ha ${b} segells. El total es multiplica per ${a} durant ${n} rondes i al final es regalen ${d} segells.`, steps: [`Després de les rondes hi ha ${b} · ${a}^{${n}} = ${b*a**n} segells.`, `Restem el regal: ${b*a**n} − ${d} = ${b*a**n-d}.`], answer: `A l’equip li queden ${b*a**n-d} segells.`}); },
        (r) => { const a = r(11,34), d = r(2,8), b = r(2,6); return q(`Encerclarem un hort quadrat d’àrea ${a*a} m² amb una tanca, deixant una obertura de ${d} m. Si cada metre de tanca costa ${b} €, quant costarà?`, (4*a-d)*b, "Calcula el costat a partir de l’àrea i després el perímetre.", `Hi ha ${4*a} metres de perímetre. Descompta l’obertura abans de calcular el preu.`, `(${4*a} − ${d}) · ${b} = ${(4*a-d)*b} €.`, "Euros (només el nombre)", {data: `L’hort quadrat té una àrea de ${a*a} m². L’obertura fa ${d} m i la tanca costa ${b} € per metre.`, steps: [`c = √${a*a} = ${a} m. P = 4 · ${a} = ${4*a} m.`, `Llargada de tanca = ${4*a} − ${d} = ${4*a-d} m.`, `Cost = ${4*a-d} · ${b} = ${(4*a-d)*b} €.`], answer: `La tanca costarà ${(4*a-d)*b} €.`, diagram: {type: "square", label: `${a*a} m²`, edge: `Obertura: ${d} m`}}); }
      ],
      [
        (r) => { const a = r(8,28), b = r(2,5), c = r(2,7); return q(`Un jardí quadrat de ${a*a} m² s’amplia i el nou costat fa ${b} m més que l’antic. Cada metre quadrat nou es cobreix amb ${c} lloses. Quantes lloses calen per cobrir només l’ampliació?`, ((a+b)**2-a*a)*c, "Troba la mida original del costat amb una arrel.", `Resta l’àrea original a l’àrea del quadrat de costat ${a+b} m.`, `(${(a+b)**2} − ${a*a}) · ${c} = ${((a+b)**2-a*a)*c} lloses.`, "Nombre de lloses", {data: `L’àrea inicial és ${a*a} m². El nou costat fa ${b} m més i cada metre quadrat nou necessita ${c} lloses.`, steps: [`Costat inicial: √${a*a} = ${a} m. Costat nou: ${a} + ${b} = ${a+b} m.`, `Àrea afegida: ${a+b}^{2} − ${a}^{2} = ${(a+b)**2-a*a} m².`, `Nombre de lloses: ${((a+b)**2-a*a)} · ${c} = ${((a+b)**2-a*a)*c}.`], answer: `Calen ${((a+b)**2-a*a)*c} lloses per cobrir només l’ampliació.`}); },
        (r) => { const a = r(15,36), b = r(2,7), k = r(2,8); return q(`Tenim ${a*a+k} rajoles. Fem el quadrat més gran possible i després volem afegir ${b} files i ${b} columnes per continuar tenint un quadrat. Quantes rajoles noves cal comprar si aprofitem les que ja tenim?`, (a+b)**2-(a*a+k), "Troba el costat del primer quadrat amb l’arrel entera.", `El quadrat nou té ${a+b} files. Resta del total nou totes les rajoles disponibles.`, `${(a+b)**2} − ${a*a+k} = ${(a+b)**2-(a*a+k)} rajoles.`, "Nombre de rajoles", {data: `Hi ha ${a*a+k} rajoles. Al quadrat més gran possible s’hi afegeixen ${b} files i ${b} columnes.`, steps: [`${a}^{2} ≤ ${a*a+k} < ${a+1}^{2}, així que el costat inicial és de ${a} rajoles.`, `El mosaic nou té (${a} + ${b})^{2} = ${(a+b)**2} rajoles.`, `Restem les rajoles disponibles: ${(a+b)**2} − ${a*a+k} = ${(a+b)**2-(a*a+k)}.`], answer: `Cal comprar ${(a+b)**2-(a*a+k)} rajoles noves.`}); },
        (r) => { const b = r(2,5), n = r(3,6), p = r(11,98); return q(`Un sistema crea ${power(b,n)} carpetes. Cada carpeta desa ${fmt(p/10)} · 10⁴ octets. Quants octets es desen en total, en notació usual?`, b**n*p*1000, "Calcula a part el nombre de carpetes i els octets de cadascuna.", `Hi ha ${b**n} carpetes i cadascuna desa ${p*1000} octets.`, `${b**n} · ${p*1000} = ${b**n*p*1000} octets.`, "Octets (només el nombre)", {data: `Es creen ${b}^{${n}} carpetes. Cada carpeta conté ${fmt(p/10)} · 10^{4} octets.`, steps: [`Nombre de carpetes: ${b}^{${n}} = ${b**n}.`, `Octets per carpeta: ${fmt(p/10)} · 10^{4} = ${p*1000}.`, `Total = ${b**n} · ${p*1000} = ${b**n*p*1000} octets.`], answer: `En total es desen ${b**n*p*1000} octets.`}); }
      ],
      [
        (r) => { const a = r(11,32), d = r(2,7); return q(`Un recinte quadrat d’àrea ${a*a} m² s’amplia fins que el costat fa ${d} m més. Farem servir la tanca antiga i deixarem una porta de ${d} m al nou recinte. Quants metres de tanca addicionals haurem de comprar?`, 3*d, "Calcula els dos perímetres i aplica la mida de la porta al nou.", `El recinte nou fa ${4*(a+d)} m de perímetre. Descompta ${d} m de la porta i ${4*a} m de tanca antiga.`, `${4*(a+d)} − ${d} − ${4*a} = ${3*d} m de tanca.`, "Metres (només el nombre)", {data: `L’àrea inicial és ${a*a} m². El nou costat fa ${d} m més i la porta fa ${d} m. Es reaprofita tota la tanca antiga.`, steps: [`Costat inicial: √${a*a} = ${a} m. Perímetre antic: 4 · ${a} = ${4*a} m.`, `Perímetre nou: 4 · (${a} + ${d}) = ${4*(a+d)} m.`, `Tanca addicional = ${4*(a+d)} − ${d} − ${4*a} = ${3*d} m.`], answer: `Cal comprar ${3*d} m de tanca addicional.`, diagram: {type: "square", label: `Àrea inicial: ${a*a} m²`, edge: `Costat nou: costat inicial + ${d} m`}}); },
        (r) => { const a = r(2,6), b = r(3,7), n = r(3,7), d = r(1,10), total = b*a**n; return q(`Una cadena comença amb ${b} paquets i els multiplica per ${a} a cada ronda. En acabar es descarten ${d} paquets i en queden ${total-d}. Quantes rondes s’han fet?`, n, "Recupera el total anterior al descart.", `Abans del descart hi havia ${total} paquets. Divideix per ${b} i busca amb quin exponent de base ${a} s’obté el quocient.`, `(${total-d} + ${d}) : ${b} = ${power(a,n)}, així que s’han fet ${n} rondes.`, "Nombre de rondes", {data: `Es comença amb ${b} paquets. A cada ronda el total es multiplica per ${a}. Es descarten ${d} paquets i en queden ${total-d}.`, steps: [`Abans del descart: ${total-d} + ${d} = ${total} paquets.`, `Si h és el nombre de rondes, ${b} · ${a}^{h} = ${total}.`, `${total} : ${b} = ${a**n} = ${a}^{${n}}. Per tant, h = ${n}.`], answer: `S’han fet ${n} rondes.`}); },
        (r) => { const a = r(12,38), b = r(2,8), cost = r(3,9), d = r(2,11); return q(`Hi ha ${a*a+d} peces per fer un mosaic quadrat. Muntem primer el quadrat més gran possible. Volem ampliar-lo fins que el costat tingui ${b} peces més i aprofitarem també les peces que han sobrat. Les peces noves costen ${cost} € cadascuna. Quin serà el cost de l’ampliació?`, ((a+b)**2-a*a-d)*cost, "Troba l’arrel entera per saber el costat de sortida.", `Calcula ${power(a+b,2)} per al mosaic ampliat i resta les ${a*a+d} peces que ja tens.`, `(${(a+b)**2} − ${a*a+d}) · ${cost} = ${((a+b)**2-a*a-d)*cost} €.`, "Euros (només el nombre)", {data: `Hi ha ${a*a+d} peces. El costat del mosaic augmenta en ${b} peces. Cada peça nova costa ${cost} €.`, steps: [`${a}^{2} ≤ ${a*a+d} < ${a+1}^{2}. El costat inicial és de ${a} peces.`, `El mosaic nou necessita (${a} + ${b})^{2} = ${(a+b)**2} peces.`, `Cal comprar ${(a+b)**2} − ${a*a+d} = ${(a+b)**2-a*a-d} peces.`, `Cost = ${(a+b)**2-a*a-d} · ${cost} = ${((a+b)**2-a*a-d)*cost} €.`], answer: `L’ampliació costarà ${((a+b)**2-a*a-d)*cost} €.`}); },
        (r) => { const a = r(8,30), b = r(2,8), c = r(2,6); return q(`Una capsa cúbica amb ${a} cubets a cada aresta està plena. En passem tots els cubets a ${c} capses cúbiques noves, cada una amb ${a+b} cubets de capacitat per aresta. Quants cubets més caldran per omplir totes les capses noves?`, c*(a+b)**3-a**3, "El total que hi cap en una capsa cúbica és el cub de l’aresta.", `Calcula la capacitat de les ${c} capses noves juntes. Resta només els cubets de l’única capsa antiga.`, `${c} · ${power(a+b,3)} − ${power(a,3)} = ${c*(a+b)**3-a**3} cubets.`, "Nombre de cubets", {data: `La capsa antiga és plena i té ${a} cubets per aresta. Hi ha ${c} capses noves de ${a+b} cubets per aresta.`, steps: [`La capsa antiga conté ${a}^{3} = ${a**3} cubets.`, `Les capses noves poden contenir ${c} · ${a+b}^{3} = ${c*(a+b)**3} cubets.`, `En falten ${c*(a+b)**3} − ${a**3} = ${c*(a+b)**3-a**3} cubets.`], answer: `Calen ${c*(a+b)**3-a**3} cubets més per omplir les capses noves.`}); }
      ]
    ]
  };

  function seededRandom(seed) {
    return (min, max) => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return min + Math.floor(seed / 4294967296 * (max - min + 1));
    };
  }

  const perTemplate = 48;
  const cache = new Map();
  function bankFor(group) {
    if (cache.has(group)) return cache.get(group);
    const config = blocks[group];
    if (!config) return [];
    const groupSeed = Object.keys(blocks).indexOf(group) + 1;
    const tiers = config.map((factories, level) => {
      const prompts = new Set();
      return factories.flatMap((make, family) => {
        const r = seededRandom(groupSeed * 1000003 + level * 97003 + family * 37003);
        const variants = [];
        for (let tries = 0; tries < 15000 && variants.length < perTemplate; tries++) {
          const puzzle = make(r);
          if (prompts.has(puzzle.prompt)) continue;
          prompts.add(puzzle.prompt);
          variants.push({...puzzle, key: `${level}-${family}-${variants.length}`, level, family});
        }
        return variants;
      });
    });
    cache.set(group, tiers);
    return tiers;
  }

  return { bankFor };
})();

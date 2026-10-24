/**
 * Bench content translations — auto-generated.
 * Structure: { [benchId]: { [lang]: { predict, breaks, derive, research, notePlaceholder } } }
 * Falls back to English (info object) for any missing key or bench.
 */
export const BENCH_TRANSLATIONS = {
'pendulum': {
    de: {
      predict: [
        'Beide von 10° loslassen. Kann man sie nach einer Minute noch voneinander unterscheiden?',
        'Bei 150°: Welches Pendel braucht länger zum Zurückschwingen – das exakte oder das vereinfachte?',
        'Ändert ein schwererer Pendelkörper irgendetwas? Schau erst in der Formel nach.',
      ],
      breaks: [
        'Die Näherung sin θ ≈ θ gilt nur unterhalb von etwa 20°. Die bekannte Formel T₀ = 2π√(L/g) setzt das stillschweigend voraus.',
        'Echte Pendel haben eine Stange mit Masse, Luftwiderstand der mit der Geschwindigkeit zum Quadrat wächst und Lagerreibung. Dieses Modell hat nur einen einfachen Dämpfungsterm.',
      ],
      derive: [
        'Die Schwerkraft zieht den Pendelkörper nach unten mit der Kraft m·g. Nur der Anteil entlang des Bogens bewegt ihn.',
        'Der Körper bewegt sich auf einem Bogen der Länge s = L·θ, also ist seine Beschleunigung entlang des Bogens L·θ″.',
        'Die Masse kürzt sich heraus. Deshalb spielt das Gewicht des Pendelkörpers keine Rolle.',
        'Für kleine Winkel gilt sin θ ≈ θ (in Bogenmaß). Die Gleichung wird zu einem einfachen harmonischen Oszillator mit fester Periode.',
        'Ohne die Näherung führt die Energieerhaltung auf ein elliptisches Integral. Das arithmetisch-geometrische Mittel von Gauß wertet es exakt in wenigen Schritten aus.',
        'Es gibt keine einfache Formel für θ(t) selbst, daher schreitet der Computer in kleinen Zeitschritten mit Runge–Kutta (RK4) voran, das die Steigung viermal pro Schritt abtastet.',
      ],
      research: {
        questions: [
          'Warum wächst die Periode unbegrenzt, wenn sich der Auslenkungswinkel 180° nähert?',
          'Hänge ein zweites Pendel an das erste. Warum wird das Doppelpendel chaotisch, während dieses es nie wird?',
        ],
        challenge: 'Füge eine Antriebskraft F·cos(ωt) mit einem Regler für ω hinzu. Finde die Resonanz, dann treibe den Antrieb stark genug, um Chaos zu sehen.',
      },
      notePlaceholder: 'Die Näherung fällt bei großen Winkeln zurück, weil…',
    },
    fr: {
      predict: [
        'Lâcher les deux depuis 10°. Pourrez-vous les distinguer après une minute ?',
        'À 150°, lequel prend plus de temps à revenir — le pendule exact ou l\'approximation ?',
        'Un pendule plus lourd change-t-il quelque chose ? Vérifiez la formule avant de répondre.',
      ],
      breaks: [
        'L\'approximation sin θ ≈ θ n\'est valable que sous environ 20°. La célèbre formule T₀ = 2π√(L/g) la suppose implicitement.',
        'Les vrais pendules ont une tige avec une masse, un frottement de l\'air qui croît avec le carré de la vitesse et une friction au pivot. Ce modèle a un seul terme d\'amortissement simple.',
      ],
      derive: [
        'La gravité tire le pendule vers le bas avec la force m·g. Seule la composante le long de l\'arc le met en mouvement.',
        'Le pendule parcourt un arc de longueur s = L·θ, donc son accélération le long de l\'arc est L·θ″.',
        'La masse se simplifie. C\'est pourquoi le poids du pendule n\'a pas d\'importance.',
        'Pour de petits angles sin θ ≈ θ (en radians). L\'équation devient un oscillateur harmonique simple avec une période fixe.',
        'Sans l\'approximation, la conservation de l\'énergie mène à une intégrale elliptique. La moyenne arithmético-géométrique de Gauss l\'évalue exactement en quelques étapes.',
        'Il n\'existe pas de formule simple pour θ(t) lui-même, donc l\'ordinateur avance par petits pas de temps avec Runge–Kutta (RK4), qui échantillonne la pente quatre fois par pas.',
      ],
      research: {
        questions: [
          'Pourquoi la période croît-elle sans limite quand l\'angle de lâcher s\'approche de 180° ?',
          'Accrocher un second pendule au premier. Pourquoi le double pendule devient-il chaotique alors que celui-ci ne le devient jamais ?',
        ],
        challenge: 'Ajouter une force motrice F·cos(ωt) avec un curseur pour ω. Trouver la résonance, puis pousser assez fort pour voir le chaos.',
      },
      notePlaceholder: 'L\'approximation prend du retard à grands angles parce que…',
    },
    es: {
      predict: [
        'Suelta ambos desde 10°. ¿Podrás distinguirlos después de un minuto?',
        'A 150°, ¿cuál tarda más en volver: el péndulo exacto o la aproximación?',
        '¿Cambia algo un péndulo más pesado? Comprueba la fórmula antes de responder.',
      ],
      breaks: [
        'La aproximación sin θ ≈ θ solo es válida por debajo de unos 20°. La famosa fórmula T₀ = 2π√(L/g) la asume silenciosamente.',
        'Los péndulos reales tienen una varilla con masa, resistencia del aire que crece con el cuadrado de la velocidad y fricción en el pivote. Este modelo tiene un único término de amortiguamiento simple.',
      ],
      derive: [
        'La gravedad atrae el pendulo hacia abajo con la fuerza m·g. Solo la componente a lo largo del arco lo mueve.',
        'El pendulo recorre un arco de longitud s = L·θ, por lo que su aceleración a lo largo del arco es L·θ″.',
        'La masa se cancela. Por eso el peso del pendulo no importa.',
        'Para ángulos pequeños sin θ ≈ θ (en radianes). La ecuación se convierte en un oscilador armónico simple con periodo fijo.',
        'Sin la aproximación, la conservación de energía lleva a una integral elíptica. La media aritmético-geométrica de Gauss la evalúa exactamente en pocos pasos.',
        'No existe una fórmula simple para θ(t) en sí mismo, por lo que el ordenador avanza en pequeños intervalos de tiempo con Runge–Kutta (RK4), que muestrea la pendiente cuatro veces por paso.',
      ],
      research: {
        questions: [
          '¿Por qué crece el período sin límite cuando el ángulo de lanzamiento se acerca a 180°?',
          'Cuelga un segundo péndulo del primero. ¿Por qué el péndulo doble se vuelve caótico mientras que este nunca lo hace?',
        ],
        challenge: 'Añade una fuerza motriz F·cos(ωt) con un control deslizante para ω. Encuentra la resonancia, luego impulsa el motor lo suficientemente fuerte para ver el caos.',
      },
      notePlaceholder: 'La aproximación se queda atrás a grandes ángulos porque…',
    },
    nl: {
      predict: [
        'Laat beide los vanaf 10°. Kun je ze na een minuut nog van elkaar onderscheiden?',
        'Bij 150°: welke duurt langer om terug te komen – het exacte of het vereenvoudigde slinger?',
        'Verandert een zwaardere slingerkogel iets? Bekijk de formule voordat je antwoordt.',
      ],
      breaks: [
        'De benadering sin θ ≈ θ is alleen goed onder ongeveer 20°. De bekende formule T₀ = 2π√(L/g) veronderstelt dit stilzwijgend.',
        'Echte slingers hebben een stang met massa, luchtwrijving die kwadratisch toeneemt met de snelheid en wrijving in het scharnierpunt. Dit model heeft één eenvoudige dempingsterm.',
      ],
      derive: [
        'De zwaartekracht trekt de slingerkogel naar beneden met kracht m·g. Alleen het gedeelte langs de boog beweegt hem.',
        'De kogel beweegt langs een boog van lengte s = L·θ, dus zijn versnelling langs de boog is L·θ″.',
        'De massa valt weg. Dat is waarom het gewicht van de slingerkogel er niet toe doet.',
        'Voor kleine hoeken geldt sin θ ≈ θ (in radialen). De vergelijking wordt een eenvoudige harmonische oscillator met vaste periode.',
        'Zonder de benadering leidt energiebehoud tot een elliptische integraal. Het rekenkundig-meetkundig gemiddelde van Gauss evalueert het exact in een paar stappen.',
        'Er is geen eenvoudige formule voor θ(t) zelf, dus stapt de computer vooruit in kleine tijdschijfjes met Runge–Kutta (RK4), dat de helling vier keer per stap bemonstert.',
      ],
      research: {
        questions: [
          'Waarom groeit de periode zonder grens wanneer de beginhoek 180° nadert?',
          'Hang een tweede slinger aan de eerste. Waarom wordt de dubbele slinger chaotisch terwijl deze dat nooit doet?',
        ],
        challenge: 'Voeg een aandrijfkracht F·cos(ωt) toe met een schuifregelaar voor ω. Vind resonantie, duw dan de aandrijving hard genoeg om chaos te zien.',
      },
      notePlaceholder: 'De benadering loopt achter bij grote hoeken omdat…',
    },
  },

  'oscillators': {
    de: {
      predict: [
        'Wenn γ=0,3ω₀ und ω₀=1: Bei welcher Frequenz erreicht die angetriebene Amplitude ihren Höhepunkt – bei ω₀ oder darunter?',
        'Q=5 für einen getriebenen Oszillator. Wie groß ist die Spitzenamplitude A(ω_r) verglichen mit der statischen Antwort F₀/ω₀²?',
        'Ist kritische Dämpfung der schnellste Weg, um die Nulllage zu erreichen?',
      ],
      breaks: [
        'Nur lineare Dämpfung; trockene (Coulomb-) Reibung und nichtlineare Steifigkeit sind nicht modelliert.',
        'Die stationäre Amplitude ignoriert Transienten; Anfangsbedingungen wirken bei großem Q lange nach.',
        '„Kritische Dämpfung ist am schnellsten" ist falsch für ein 2%-Einstellkriterium; es ist die schnellste nicht-oszillierende Rückkehr zur Ruhelage.',
        'Keine gekoppelten Oszillatoren, keine Modenaufspaltung.',
      ],
      derive: [
        'Zweites Newtonsches Gesetz (pro Einheitsmasse): ẍ = −ω₀²x − 2γẋ + F₀cos(ωt).',
        'Ansatzlösung x=Ae^(iωt): (−ω²+2iγω+ω₀²)A = F₀ → A = F₀/(ω₀²−ω²+2iγω).',
        '|A| = F₀/√((ω₀²−ω²)²+(2γω)²).',
        'd|A|²/dω = 0 → ω² = ω₀²−2γ² → ω_r = √(ω₀²−2γ²) (existiert nur wenn γ < ω₀/√2).',
        'Phase: φ = atan2(2γω, ω₀²−ω²) → π/2 bei ω=ω₀.',
        'Gütefaktor Q = ω₀/(2γ); bei Resonanz A(ω_r) ≈ F₀·Q/ω₀² für Q>>1.',
      ],
      research: {
        questions: [
          'Warum erreicht die Geschwindigkeitsamplitude genau bei ω₀ ihr Maximum, während das Verschiebungsmaximum unterhalb ω₀ liegt?',
          'Wie hängt der Gütefaktor Q mit der Breite des Resonanzpeaks zusammen?',
        ],
        challenge: 'Leite die Impedanz Z(ω) = iω/(−ω²+2iγω+ω₀²) ab und zeige, dass |Z| bei ω₀ ein Maximum hat.',
      },
      notePlaceholder: 'Wie hängt die Breite des Resonanzpeaks mit dem Gütefaktor Q zusammen?',
    },
    fr: {
      predict: [
        'Si γ=0,3ω₀ et ω₀=1, à quelle fréquence l\'amplitude entraînée atteint-elle son maximum — à ω₀ ou en dessous ?',
        'Q=5 pour un oscillateur forcé. Quelle est l\'amplitude de crête A(ω_r) relative à la réponse statique F₀/ω₀² ?',
        'L\'amortissement critique est-il le moyen le plus rapide d\'atteindre le déplacement nul ?',
      ],
      breaks: [
        'Amortissement linéaire uniquement ; frottement sec (Coulomb) et raideur non linéaire ne sont pas modélisés.',
        'L\'amplitude en régime permanent ignore les transitoires ; les effets des conditions initiales persistent pour Q élevé.',
        '« L\'amortissement critique est le plus rapide » est faux pour un critère d\'établissement à 2 % ; c\'est le retour non oscillatoire le plus rapide à zéro.',
        'Pas d\'oscillateurs couplés, pas de séparation de modes.',
      ],
      derive: [
        'Deuxième loi de Newton (par unité de masse) : ẍ = −ω₀²x − 2γẋ + F₀cos(ωt).',
        'Solution d\'essai x=Ae^(iωt) : (−ω²+2iγω+ω₀²)A = F₀ → A = F₀/(ω₀²−ω²+2iγω).',
        '|A| = F₀/√((ω₀²−ω²)²+(2γω)²).',
        'd|A|²/dω = 0 → ω² = ω₀²−2γ² → ω_r = √(ω₀²−2γ²) (n\'existe que si γ < ω₀/√2).',
        'Phase : φ = atan2(2γω, ω₀²−ω²) → π/2 à ω=ω₀.',
        'Facteur de qualité Q = ω₀/(2γ) ; à la résonance A(ω_r) ≈ F₀·Q/ω₀² pour Q>>1.',
      ],
      research: {
        questions: [
          'Pourquoi l\'amplitude de la vitesse atteint-elle son maximum exactement à ω₀ alors que le maximum du déplacement est décalé en dessous de ω₀ ?',
          'Comment le facteur Q est-il lié à la largeur du pic de résonance ?',
        ],
        challenge: 'Dériver l\'impédance Z(ω) = iω/(−ω²+2iγω+ω₀²) et montrer que |Z| est maximum à ω₀.',
      },
      notePlaceholder: 'Comment la largeur du pic de résonance est-elle liée au facteur de qualité Q ?',
    },
    es: {
      predict: [
        'Si γ=0,3ω₀ y ω₀=1, ¿a qué frecuencia alcanza su máximo la amplitud impulsada — en ω₀ o por debajo?',
        'Q=5 para un oscilador forzado. ¿Cuál es la amplitud de pico A(ω_r) en relación con la respuesta estática F₀/ω₀²?',
        '¿Es el amortiguamiento crítico la forma más rápida de alcanzar el desplazamiento cero?',
      ],
      breaks: [
        'Solo amortiguamiento lineal; la fricción seca (Coulomb) y la rigidez no lineal no están modeladas.',
        'La amplitud en estado estacionario ignora los transitorios; los efectos de las condiciones iniciales persisten para Q grande.',
        '«El amortiguamiento crítico es el más rápido» es falso para un criterio de establecimiento del 2%; es el retorno no oscilatorio más rápido a cero.',
        'Sin osciladores acoplados, sin separación de modos.',
      ],
      derive: [
        'Segunda ley de Newton (por unidad de masa): ẍ = −ω₀²x − 2γẋ + F₀cos(ωt).',
        'Solución de prueba x=Ae^(iωt): (−ω²+2iγω+ω₀²)A = F₀ → A = F₀/(ω₀²−ω²+2iγω).',
        '|A| = F₀/√((ω₀²−ω²)²+(2γω)²).',
        'd|A|²/dω = 0 → ω² = ω₀²−2γ² → ω_r = √(ω₀²−2γ²) (solo existe si γ < ω₀/√2).',
        'Fase: φ = atan2(2γω, ω₀²−ω²) → π/2 en ω=ω₀.',
        'Factor de calidad Q = ω₀/(2γ); en resonancia A(ω_r) ≈ F₀·Q/ω₀² para Q>>1.',
      ],
      research: {
        questions: [
          '¿Por qué la amplitud de velocidad alcanza su máximo exactamente en ω₀ mientras que el máximo de desplazamiento está desplazado por debajo de ω₀?',
          '¿Cómo se relaciona el factor Q con el ancho del pico de resonancia?',
        ],
        challenge: 'Deriva la impedancia Z(ω) = iω/(−ω²+2iγω+ω₀²) y demuestra que |Z| tiene un máximo en ω₀.',
      },
      notePlaceholder: '¿Cómo se relaciona el ancho del pico de resonancia con el factor de calidad Q?',
    },
    nl: {
      predict: [
        'Als γ=0,3ω₀ en ω₀=1, bij welke frequentie bereikt de aangedreven amplitude zijn piek — bij ω₀ of eronder?',
        'Q=5 voor een aangedreven oscillator. Wat is de piekamplitude A(ω_r) ten opzichte van de statische respons F₀/ω₀²?',
        'Is kritieke demping de snelste manier om nulverplaatsing te bereiken?',
      ],
      breaks: [
        'Alleen lineaire demping; droge (Coulomb-)wrijving en niet-lineaire stijfheid zijn niet gemodelleerd.',
        'De stationaire amplitude negeert transiënten; beginconditie-effecten blijven aanhouden voor grote Q.',
        '„Kritieke demping is het snelst" is onjuist voor een 2%-inregelcriterium; het is de snelste niet-oscillerende terugkeer naar nul.',
        'Geen gekoppelde oscillatoren, geen modusopsplitsing.',
      ],
      derive: [
        'Tweede wet van Newton (per eenheidsmassa): ẍ = −ω₀²x − 2γẋ + F₀cos(ωt).',
        'Proefoplossing x=Ae^(iωt): (−ω²+2iγω+ω₀²)A = F₀ → A = F₀/(ω₀²−ω²+2iγω).',
        '|A| = F₀/√((ω₀²−ω²)²+(2γω)²).',
        'd|A|²/dω = 0 → ω² = ω₀²−2γ² → ω_r = √(ω₀²−2γ²) (bestaat alleen als γ < ω₀/√2).',
        'Fase: φ = atan2(2γω, ω₀²−ω²) → π/2 bij ω=ω₀.',
        'Kwaliteitsfactor Q = ω₀/(2γ); bij resonantie A(ω_r) ≈ F₀·Q/ω₀² voor Q>>1.',
      ],
      research: {
        questions: [
          'Waarom bereikt de snelheidsamplitude precies bij ω₀ zijn maximum, terwijl het verplaatsingsmaximum verschoven ligt onder ω₀?',
          'Hoe houdt de Q-factor verband met de breedte van de resonantiepiek?',
        ],
        challenge: 'Leid de impedantie Z(ω) = iω/(−ω²+2iγω+ω₀²) af en laat zien dat |Z| een maximum heeft bij ω₀.',
      },
      notePlaceholder: 'Hoe houdt de breedte van de resonantiepiek verband met de kwaliteitsfactor Q?',
    },
  },

  'orbits': {
    de: {
      predict: [
        'Ein Komet hat eine große Halbachse von 4 AE. Wie groß ist seine Umlaufzeit (in Jahren)?',
        'Ändert eine höhere Exzentrizität die Umlaufzeit (bei festem a)?',
        'Warum hält ein Verlet-Integrator eine Umlaufbahn über Hunderte von Perioden stabil, während RK4 das nicht schafft?',
      ],
      breaks: [
        'Nur Zweikörperproblem; keine N-Körper-Störungen, keine relativistische Präzession.',
        'Symplektisches Verlet ist für variable Schrittweiten nicht zeitumkehrbar; festes dt verwenden.',
        'Punktmassen; keine Gezeitenkräfte, Abplattung oder Strahlungsdruck der Sonne.',
      ],
      derive: [
        'F = GMm/r²; Zentripetalbeschleunigung: v²/r = GM/r² → v_kreis = √(GM/r).',
        'Kepler III: Ellipsenfläche πab wird mit Rate L/2 überstrichen; T = 2πab/L mit L=√(GMa(1−e²)) → T = 2π√(a³/GM).',
        'Vis-viva: Energieerhaltung E = ½v²−GM/r = −GM/(2a) → v²=GM(2/r−1/a).',
        'Fluchtgeschwindigkeit: setze E=0 → v_esc = √(2GM/r).',
      ],
      research: {
        questions: [
          'Warum heißt der Verlet-Integrator „symplektisch" und warum ist das wichtig für lange Integrationen?',
          'Was ist der Runge-Lenz-Vektor und warum ist er im Kepler-Problem erhalten?',
        ],
        challenge: 'Zeige, dass die Periodenformel T=2π√(a³/GM) unverändert bleibt, wenn e bei festem a variiert wird, indem du die Ellipsenfläche und den Drehimpuls berechnest.',
      },
      notePlaceholder: 'Warum erhält Verlet die Energie besser als RK4 über lange Zeiten?',
    },
    fr: {
      predict: [
        'Une comète a un demi-grand axe de 4 UA. Quelle est sa période (en années) ?',
        'Augmenter l\'excentricité d\'une orbite change-t-il la période (à a fixé) ?',
        'Pourquoi un intégrateur de Verlet maintient-il une orbite stable pendant des centaines de périodes alors que RK4 ne le fait pas ?',
      ],
      breaks: [
        'Problème à deux corps seulement ; pas de perturbations à N corps, pas de précession relativiste générale.',
        'Le Verlet symplectique n\'est pas réversible dans le temps pour une intégration à pas variable ; utiliser dt fixe.',
        'Masses ponctuelles ; pas de forces de marée, d\'aplatissement ou de pression de radiation solaire.',
      ],
      derive: [
        'F = GMm/r² ; centripète : v²/r = GM/r² → v_circ = √(GM/r).',
        'Kepler III : aire de l\'ellipse πab balayée au taux L/2 ; T = 2πab/L avec L=√(GMa(1−e²)) → T = 2π√(a³/GM).',
        'Vis-viva : conservation de l\'énergie E = ½v²−GM/r = −GM/(2a) → v²=GM(2/r−1/a).',
        'Vitesse de libération : poser E=0 → v_esc = √(2GM/r).',
      ],
      research: {
        questions: [
          'Pourquoi l\'intégrateur de Verlet est-il dit « symplectique » et pourquoi est-ce important pour les intégrations longues ?',
          'Qu\'est-ce que le vecteur de Runge-Lenz et pourquoi est-il conservé dans le problème de Kepler ?',
        ],
        challenge: 'Montrer que la formule de période T=2π√(a³/GM) est inchangée lorsque e varie à a fixé, en calculant l\'aire de l\'ellipse et le moment cinétique.',
      },
      notePlaceholder: 'Pourquoi Verlet préserve-t-il mieux l\'énergie que RK4 sur de longues durées ?',
    },
    es: {
      predict: [
        'Un cometa tiene semieje mayor de 4 AU. ¿Cuál es su período (en años)?',
        '¿Cambiar la excentricidad de una órbita modifica el período (a a fijo)?',
        '¿Por qué un integrador de Verlet mantiene una órbita estable durante cientos de períodos cuando RK4 no lo hace?',
      ],
      breaks: [
        'Solo problema de dos cuerpos; sin perturbaciones de N cuerpos, sin precesión relativista general.',
        'El Verlet simpléctico no es reversible en el tiempo para integración de paso variable; usar dt fijo.',
        'Masas puntuales; sin fuerzas de marea, achatamiento ni presión de radiación solar.',
      ],
      derive: [
        'F = GMm/r²; centrípeto: v²/r = GM/r² → v_circ = √(GM/r).',
        'Kepler III: el área de la elipse πab se barre a una tasa L/2; T = 2πab/L con L=√(GMa(1−e²)) → T = 2π√(a³/GM).',
        'Vis-viva: conservación de energía E = ½v²−GM/r = −GM/(2a) → v²=GM(2/r−1/a).',
        'Velocidad de escape: establece E=0 → v_esc = √(2GM/r).',
      ],
      research: {
        questions: [
          '¿Por qué el integrador de Verlet se llama "simpléctico" y por qué importa esto para integraciones largas?',
          '¿Qué es el vector de Runge-Lenz y por qué se conserva en el problema de Kepler?',
        ],
        challenge: 'Demuestra que la fórmula del período T=2π√(a³/GM) no cambia cuando e varía a a fijo, calculando el área de la elipse y el momento angular.',
      },
      notePlaceholder: '¿Por qué Verlet preserva mejor la energía que RK4 a lo largo del tiempo?',
    },
    nl: {
      predict: [
        'Een komeet heeft een halve grote as van 4 AE. Wat is zijn omlooptijd (in jaren)?',
        'Verandert een hogere excentriciteit de omlooptijd (bij vaste a)?',
        'Waarom houdt een Verlet-integrator een baan stabiel over honderden omlooptijden wanneer RK4 dat niet doet?',
      ],
      breaks: [
        'Alleen tweelicherprobleem; geen N-lichaamsstoringen, geen algemeen-relativistische precessie.',
        'Symplectisch Verlet is niet tijdreversibel bij variabele stapgrootte; gebruik vaste dt.',
        'Puntmassa\'s; geen getijdenkrachten, afplatting of zonnestraaldruk.',
      ],
      derive: [
        'F = GMm/r²; centripetaal: v²/r = GM/r² → v_cirkel = √(GM/r).',
        'Kepler III: ellipsoppervlak πab bestreken met snelheid L/2; T = 2πab/L met L=√(GMa(1−e²)) → T = 2π√(a³/GM).',
        'Vis-viva: energiebehoud E = ½v²−GM/r = −GM/(2a) → v²=GM(2/r−1/a).',
        'Ontsnappingssnelheid: stel E=0 → v_esc = √(2GM/r).',
      ],
      research: {
        questions: [
          'Waarom wordt de Verlet-integrator "symplectisch" genoemd en waarom is dat belangrijk bij lange integraties?',
          'Wat is de Runge-Lenz-vector en waarom is deze behouden in het Kepler-probleem?',
        ],
        challenge: 'Laat zien dat de periodevorm T=2π√(a³/GM) onveranderd blijft wanneer e bij vaste a wordt gevarieerd, door het oppervlak van de ellips en het impulsmoment te berekenen.',
      },
      notePlaceholder: 'Waarom behoudt Verlet de energie beter dan RK4 over lange tijden?',
    },
  },

  'particle-in-box': {
    de: {
      predict: [
        'Den L-Regler von 1 nm auf 2 nm ziehen. Um welchen Faktor ändert sich E₁?',
        'n=1 und n=2 auswählen. Ist der Abstand E₂−E₁ gleich E₃−E₂?',
        'Auf n=2 wechseln. Wie groß ist die Aufenthaltswahrscheinlichkeit im linken Drittel der Box?',
      ],
      breaks: [
        'Unendlich hohe Potenzialwände: Echte Quantenpunkte haben endliche Barrieren und effektive Masse m* ≠ m_e.',
        'Einzelnes, nicht wechselwirkendes Elektron: Coulomb-Wechselwirkungen zwischen Elektronen werden ignoriert.',
        'Nur 1D: Die 3D-Box hat entartete Niveaus, die hier fehlen.',
      ],
      derive: [
        'Schrödinger-Gleichung: −(ℏ²/2m)(d²ψ/dx²) = Eψ mit ψ(0)=ψ(L)=0.',
        'Allgemeine Lösung: ψ=A sin(kx), Randbedingung → k=nπ/L. Normierung: A=√(2/L).',
        'E_n = ℏ²k²/(2m) = n²π²ℏ²/(2mL²). Die Niveaus skalieren mit n².',
        '⟨x⟩=L/2 aus Symmetriegründen; ⟨x²⟩ aus ∫x²ψ² dx (zweimal partiell integrieren).',
      ],
      research: {
        questions: [
          'Wie ändern sich die Energieniveaus in einer 3D-Würfelbox der Seitenlänge L?',
          'Was ist der klassische Grenzwert von ⟨x²⟩ für n→∞?',
        ],
        challenge: 'Zeige, dass ⟨x²⟩_n → L²/3 für n→∞, was einer gleichmäßigen Verteilung entspricht.',
      },
      notePlaceholder: 'Warum skaliert E_n mit n²?',
    },
    fr: {
      predict: [
        'Faire glisser le curseur L de 1 nm à 2 nm. Par quel facteur E₁ change-t-il ?',
        'Sélectionner n=1 et n=2. L\'espacement E₂−E₁ est-il égal à E₃−E₂ ?',
        'Passer à n=2. Quelle est la probabilité de trouver la particule dans le tiers gauche de la boîte ?',
      ],
      breaks: [
        'Parois de potentiel infinies : les vrais boîtes quantiques ont des barrières finies et une masse effective m* ≠ m_e.',
        'Électron unique non interagissant : les interactions de Coulomb entre électrons sont ignorées.',
        'Seulement 1D : une boîte 3D a des niveaux dégénérés absents ici.',
      ],
      derive: [
        'Équation de Schrödinger : −(ℏ²/2m)(d²ψ/dx²) = Eψ avec ψ(0)=ψ(L)=0.',
        'Solution générale : ψ=A sin(kx), condition aux limites → k=nπ/L. Normalisation : A=√(2/L).',
        'E_n = ℏ²k²/(2m) = n²π²ℏ²/(2mL²). Les niveaux s\'échellent en n².',
        '⟨x⟩=L/2 par symétrie ; ⟨x²⟩ depuis ∫x²ψ² dx (intégrer par parties deux fois).',
      ],
      research: {
        questions: [
          'Comment les niveaux d\'énergie changent-ils dans une boîte cubique 3D de côté L ?',
          'Quelle est la limite classique de ⟨x²⟩ quand n→∞ ?',
        ],
        challenge: 'Montrer que ⟨x²⟩_n → L²/3 pour n→∞, ce qui est cohérent avec une distribution uniforme.',
      },
      notePlaceholder: 'Pourquoi E_n est-il proportionnel à n² ?',
    },
    es: {
      predict: [
        'Arrastra el control L de 1 nm a 2 nm. ¿Por qué factor cambia E₁?',
        'Selecciona n=1 y n=2. ¿Es el espaciado E₂−E₁ igual a E₃−E₂?',
        'Cambia a n=2. ¿Cuál es la probabilidad de encontrar la partícula en el tercio izquierdo de la caja?',
      ],
      breaks: [
        'Paredes de potencial infinitas: los puntos cuánticos reales tienen barreras finitas y masa efectiva m* ≠ m_e.',
        'Electrón único no interactuante: las interacciones de Coulomb entre electrones son ignoradas.',
        'Solo 1D: la caja 3D tiene niveles degenerados ausentes aquí.',
      ],
      derive: [
        'Ecuación de Schrödinger: −(ℏ²/2m)(d²ψ/dx²) = Eψ con ψ(0)=ψ(L)=0.',
        'Solución general: ψ=A sin(kx), condición de frontera → k=nπ/L. Normalización: A=√(2/L).',
        'E_n = ℏ²k²/(2m) = n²π²ℏ²/(2mL²). Los niveles escalan como n².',
        '⟨x⟩=L/2 por simetría; ⟨x²⟩ a partir de ∫x²ψ² dx (integrar por partes dos veces).',
      ],
      research: {
        questions: [
          '¿Cómo cambian los niveles de energía en una caja cúbica 3D de lado L?',
          '¿Cuál es el límite clásico de ⟨x²⟩ cuando n→∞?',
        ],
        challenge: 'Demostrar que ⟨x²⟩_n → L²/3 para n→∞, coherente con una distribución uniforme.',
      },
      notePlaceholder: '¿Por qué E_n escala como n²?',
    },
    nl: {
      predict: [
        'Schuif de L-regelaar van 1 nm naar 2 nm. Met welke factor verandert E₁?',
        'Selecteer n=1 en n=2. Is de afstand E₂−E₁ gelijk aan E₃−E₂?',
        'Schakel naar n=2. Hoe groot is de kans om het deeltje in het linker derde van de doos te vinden?',
      ],
      breaks: [
        'Oneindige potentiaalwanden: echte kwantumstippen hebben eindige barrières en effectieve massa m* ≠ m_e.',
        'Enkel niet-wisselwerkend elektron: Coulomb-wisselwerkingen tussen elektronen worden genegeerd.',
        'Alleen 1D: de 3D-doos heeft ontaarde niveaus die hier ontbreken.',
      ],
      derive: [
        'Schrödinger-vergelijking: −(ℏ²/2m)(d²ψ/dx²) = Eψ met ψ(0)=ψ(L)=0.',
        'Algemene oplossing: ψ=A sin(kx), randvoorwaarde → k=nπ/L. Normering: A=√(2/L).',
        'E_n = ℏ²k²/(2m) = n²π²ℏ²/(2mL²). Niveaus schalen als n².',
        '⟨x⟩=L/2 door symmetrie; ⟨x²⟩ uit ∫x²ψ² dx (twee keer partieel integreren).',
      ],
      research: {
        questions: [
          'Hoe veranderen de energieniveaus in een 3D-kubusdoos met zijde L?',
          'Wat is de klassieke limiet van ⟨x²⟩ voor n→∞?',
        ],
        challenge: 'Toon aan dat ⟨x²⟩_n → L²/3 voor n→∞, wat consistent is met een uniforme verdeling.',
      },
      notePlaceholder: 'Waarom schaalt E_n als n²?',
    },
  },

  'quarks': {
    de: {
      predict: [
        'Proton (uud) und Neutron (udd) unterscheiden sich durch ein Quark. Wie unterschiedlich sind ihre Massen?',
        'Quarkladungen kommen in Dritteln vor. Warum hat jedes aufbaubare Teilchen am Ende eine ganzzahlige Ladung?',
        'Schätze, welcher Bruchteil der Protonenmasse von seinen drei Quarks stammt, bevor du eines aufbaust.',
      ],
      breaks: [
        '„Drei Quarks" ist ein vereinfachtes Bild. Im Inneren eines Protons brodelt ein Meer aus Gluonen und kurzlebigen Quark-Antiquark-Paaren.',
        'Das Proton (uud) und das Δ⁺ (ebenfalls uud) sind hier nicht zu unterscheiden: dieses Modell ignoriert den Spin, der entscheidet, welches du bekommst.',
      ],
      derive: [
        'In den 1950er und 60er Jahren fanden Beschleuniger Dutzende von „Elementarteilchen". Gell-Mann und Zweig bemerkten, dass sie in symmetrische Muster von acht und zehn passen.',
        'Die Muster folgen automatisch, wenn diese Teilchen aus drei Arten kleinerer Objekte mit Ladungen in Dritteln aufgebaut sind.',
        'Das Δ⁺⁺ (uuu) hat drei identische Quarks mit ausgerichteten Spins, was das Pauli-Prinzip verbietet. Die Lösung: eine neue dreiwertige Eigenschaft namens Farbe. Jedes Quark in einem Baryon trägt eine andere Farbe, und die Gesamtfarbe ist farbneutral.',
        'Die Farbkraft (Quantenchromodynamik) nimmt mit dem Abstand wie ein gedehntes Gummiband zu. Zieht man hart genug, erzeugt die Energie ein neues Quark-Antiquark-Paar anstatt eines freien Quarks. Das ist Confinement.',
        'Masse und Energie sind dasselbe. Die Energie im Gluonenfeld und die Bewegung der Quarks machen den größten Teil der Protonenmasse aus. Supercomputer-Berechnungen (Gitter-QCD) reproduzieren sie auf wenige Prozent genau.',
      ],
      research: {
        questions: [
          'Warum ist das Neutron etwas schwerer als das Proton, und wie würde das Universum aussehen, wenn es andersherum wäre?',
          'Proton und Δ⁺ sind beide uud. Was genau ist der Unterschied zwischen ihnen?',
        ],
        challenge: 'Füge das Charm-Quark (c, +2/3, etwa 1270 MeV) und das J/ψ-Meson (cc̄, 3097 MeV) hinzu. Welcher Anteil seiner Masse kommt von den Quarks, und warum sind schwere Quarks anders?',
      },
      notePlaceholder: 'Der größte Teil meiner Masse kommt von…',
    },
    fr: {
      predict: [
        'Le proton (uud) et le neutron (udd) diffèrent d\'un quark. Quelle est la différence de masse ?',
        'Les charges des quarks viennent en tiers. Pourquoi chaque particule que l\'on peut construire finit-elle avec une charge entière ?',
        'Deviner quelle fraction de la masse d\'un proton provient de ses trois quarks avant d\'en construire un.',
      ],
      breaks: [
        '« Trois quarks » est un dessin animé. À l\'intérieur d\'un proton bouillonne une mer de gluons et de paires quark–antiquark de courte durée de vie.',
        'Le proton (uud) et le Δ⁺ (aussi uud) sont indiscernables ici : ce modèle ignore le spin, qui décide lequel on obtient.',
      ],
      derive: [
        'Dans les années 1950 et 60, les accélérateurs ont trouvé des dizaines de particules « élémentaires ». Gell-Mann et Zweig ont remarqué qu\'elles s\'inscrivaient dans des motifs symétriques de huit et dix.',
        'Les motifs se déduisent automatiquement si ces particules sont construites à partir de trois sortes d\'objets plus petits avec des charges en tiers.',
        'Le Δ⁺⁺ (uuu) a trois quarks identiques avec des spins alignés, ce que le principe de Pauli interdit. La solution : une nouvelle propriété à trois valeurs appelée couleur. Chaque quark dans un baryon porte une couleur différente, et le total est incolore.',
        'La force de couleur (chromodynamique quantique) croît avec la distance comme un élastique étiré. Tirer assez fort et l\'énergie crée une nouvelle paire quark–antiquark au lieu d\'un quark libre. C\'est le confinement.',
        'Masse et énergie sont la même chose. L\'énergie dans le champ de gluons et le mouvement des quarks constituent la majeure partie de la masse du proton. Des calculs sur supercalculateurs (QCD sur réseau) la reproduisent à quelques pourcents près.',
      ],
      research: {
        questions: [
          'Pourquoi le neutron est-il légèrement plus lourd que le proton, et à quoi ressemblerait l\'univers si c\'était l\'inverse ?',
          'Le proton et le Δ⁺ sont tous deux uud. Quelle est la différence exacte entre eux ?',
        ],
        challenge: 'Ajouter le quark charm (c, +2/3, environ 1270 MeV) et le méson J/ψ (cc̄, 3097 MeV). Quelle fraction de sa masse les quarks fournissent-ils maintenant, et pourquoi les quarks lourds sont-ils différents ?',
      },
      notePlaceholder: 'La majeure partie de ma masse vient de…',
    },
    es: {
      predict: [
        'El protón (uud) y el neutrón (udd) difieren en un quark. ¿Cuán diferentes son sus masas?',
        'Las cargas de los quarks vienen en tercios. ¿Por qué cada partícula que puedes construir termina con carga entera?',
        'Adivina qué fracción de la masa de un protón proviene de sus tres quarks antes de construir uno.',
      ],
      breaks: [
        '«Tres quarks» es un dibujo animado. Dentro de un protón hierve un mar de gluones y pares quark-antiquark de corta vida.',
        'El protón (uud) y el Δ⁺ (también uud) no se pueden distinguir aquí: este modelo ignora el espín, que decide cuál obtienes.',
      ],
      derive: [
        'En las décadas de 1950 y 60, los aceleradores encontraron docenas de partículas «elementales». Gell-Mann y Zweig notaron que encajaban en patrones simétricos de ocho y diez.',
        'Los patrones se deducen automáticamente si estas partículas están construidas de tres tipos de objetos más pequeños con cargas en tercios.',
        'El Δ⁺⁺ (uuu) tiene tres quarks idénticos con espines alineados, lo que el principio de Pauli prohíbe. La solución: una nueva propiedad de tres valores llamada color. Cada quark en un barión lleva un color diferente, y el total es incoloro.',
        'La fuerza de color (cromodinámica cuántica) crece con la distancia como una banda de goma estirada. Tira con suficiente fuerza y la energía crea un nuevo par quark-antiquark en lugar de un quark libre. Esto es el confinamiento.',
        'Masa y energía son lo mismo. La energía en el campo de gluones y el movimiento de los quarks constituye la mayor parte de la masa del protón. Los cálculos en superordenadores (QCD en red) la reproducen con pocos por ciento de precisión.',
      ],
      research: {
        questions: [
          '¿Por qué el neutrón es ligeramente más pesado que el protón, y cómo sería el universo si fuera al revés?',
          'El protón y el Δ⁺ son ambos uud. ¿Qué es exactamente lo que es diferente entre ellos?',
        ],
        challenge: 'Añade el quark charm (c, +2/3, alrededor de 1270 MeV) y el mesón J/ψ (cc̄, 3097 MeV). ¿Qué fracción de su masa aportan los quarks ahora, y por qué los quarks pesados son diferentes?',
      },
      notePlaceholder: 'La mayor parte de mi masa proviene de…',
    },
    nl: {
      predict: [
        'Proton (uud) en neutron (udd) verschillen door één quark. Hoe verschillend zijn hun massa\'s?',
        'Quarkladingen komen in derden. Waarom eindigt elke deeltje dat je kunt bouwen met een gehele lading?',
        'Raad welke fractie van de protonmassa van zijn drie quarks afkomstig is voordat je er een bouwt.',
      ],
      breaks: [
        '«Drie quarks» is een vereenvoudiging. Binnen een proton kookt een zee van gluonen en kortlevende quark-antiquarkparen.',
        'Het proton (uud) en het Δ⁺ (ook uud) zijn hier niet te onderscheiden: dit model negeert spin, die bepaalt welk deeltje je krijgt.',
      ],
      derive: [
        'In de jaren 1950 en \'60 vonden versnellers tientallen «elementaire» deeltjes. Gell-Mann en Zweig merkten dat ze in symmetrische patronen van acht en tien pasten.',
        'De patronen volgen automatisch als deze deeltjes zijn opgebouwd uit drie soorten kleinere objecten met ladingen in derden.',
        'Het Δ⁺⁺ (uuu) heeft drie identieke quarks met uitgelijnde spins, wat het Pauli-principe verbiedt. De oplossing: een nieuwe eigenschap met drie waarden, kleur genaamd. Elk quark in een baryon draagt een andere kleur, en het totaal is kleurloos.',
        'De kleurkracht (kwantumchromodynamica) neemt toe met de afstand als een uitgerekte elastiek. Trek hard genoeg en de energie maakt een nieuw quark-antiquarkpaar in plaats van een vrij quark. Dit is confinement.',
        'Massa en energie zijn hetzelfde. De energie in het gluonenveld en de beweging van de quarks vormen het grootste deel van de protonmassa. Supercomputerberekeningen (rooster-QCD) reproduceren het tot op een paar procent.',
      ],
      research: {
        questions: [
          'Waarom is het neutron iets zwaarder dan het proton, en hoe zou het universum eruitzien als het andersom was?',
          'Proton en Δ⁺ zijn beide uud. Wat is er precies anders tussen hen?',
        ],
        challenge: 'Voeg het charm-quark toe (c, +2/3, ongeveer 1270 MeV) en het J/ψ-meson (cc̄, 3097 MeV). Welk deel van zijn massa leveren de quarks nu, en waarom zijn zware quarks anders?',
      },
      notePlaceholder: 'Het grootste deel van mijn massa komt van…',
    },
  },

  'rc-circuit': {
    de: {
      predict: [
        'Welchen Bruchteil von V₀ erreicht C nach einer Zeitkonstante τ?',
        'Ist der Kondensator nach 5τ praktisch „vollständig geladen"? Wie würdest du das definieren?',
        'Wenn du R verdoppelst und C konstant hälst, wie ändert sich die Zeit, um 50 % von V₀ zu erreichen?',
      ],
      breaks: [
        'Nimmt ideales R und C an: kein äquivalenter Serienwiderstand, keine parasitäre Induktivität, kein Leckstrom.',
        'Momentaner Schalter: echte Kontakte prellen und lichtbogen, was Transienten erzeugt.',
        'Frequenzbereichsverhalten (Impedanz Z_C = 1/(jωC), RC-Filter) wird nicht gezeigt.',
      ],
      derive: [
        'KVL: Die Versorgungsspannung entspricht der Spannung an R plus der Spannung an C.',
        'Einsetzen von I = C·dV_C/dt: V₀ = R·C·dV_C/dt + V_C → τ·dV_C/dt = V₀ − V_C.',
        'Trennen und integrieren: dV_C/(V₀−V_C) = dt/τ → ln(V₀−V_C) = −t/τ + const.',
        'Anfangsbedingung V_C(0) = 0 einsetzen: V_C(t) = V₀·(1 − e^(−t/τ)). Ableiten für I(t).',
        'Energiebilanz: Die vom Netz entnommene Gesamtenergie = ½CV₀² (gespeichert) + ½CV₀² (in R dissipiert), unabhängig von R.',
      ],
      research: {
        questions: [
          'Warum ist die in R dissipierte Energie gleich ½CV₀², unabhängig von R?',
          'Wie wirkt ein RC-Kreis als Tiefpassfilter? Was ist seine −3-dB-Frequenz?',
        ],
        challenge: 'Leite die Impedanz Z(ω) = R + 1/(jωC) aus den Zeitbereichsgleichungen ab und zeige, dass |H(ω)| = 1/√(1+(ωτ)²).',
      },
      notePlaceholder: 'Warum hängt die in R dissipierte Energie nicht von R ab?',
    },
    fr: {
      predict: [
        'Quelle fraction de V₀ C atteint-il après une constante de temps τ ?',
        'Après 5τ, le condensateur est-il pratiquement « entièrement chargé » ? Comment définiriez-vous cela ?',
        'Si vous doublez R en gardant C constant, comment change le temps pour atteindre 50 % de V₀ ?',
      ],
      breaks: [
        'Suppose R et C idéaux : pas de résistance série équivalente, pas d\'inductance parasite, pas de courant de fuite.',
        'Commutateur instantané : les vrais contacts rebondissent et produisent des arcs, introduisant des transitoires.',
        'Le comportement en fréquence (impédance Z_C = 1/(jωC), filtre RC) n\'est pas montré.',
      ],
      derive: [
        'KVL : la tension d\'alimentation est égale à la tension aux bornes de R plus la tension aux bornes de C.',
        'Substituer I = C·dV_C/dt : V₀ = R·C·dV_C/dt + V_C → τ·dV_C/dt = V₀ − V_C.',
        'Séparer et intégrer : dV_C/(V₀−V_C) = dt/τ → ln(V₀−V_C) = −t/τ + const.',
        'Appliquer V_C(0) = 0 : V_C(t) = V₀·(1 − e^(−t/τ)). Dériver pour I(t).',
        'Bilan énergétique : l\'énergie totale tirée de la source = ½CV₀² (stockée) + ½CV₀² (dissipée dans R), indépendant de R.',
      ],
      research: {
        questions: [
          'Pourquoi l\'énergie dissipée dans R est-elle égale à ½CV₀² quelle que soit la valeur de R ?',
          'Comment un circuit RC agit-il comme un filtre passe-bas ? Quelle est sa fréquence à −3 dB ?',
        ],
        challenge: 'Dériver l\'impédance Z(ω) = R + 1/(jωC) à partir des équations temporelles et montrer que |H(ω)| = 1/√(1+(ωτ)²).',
      },
      notePlaceholder: 'Pourquoi l\'énergie dissipée dans R ne dépend-elle pas de R ?',
    },
    es: {
      predict: [
        '¿Qué fracción de V₀ alcanza C después de una constante de tiempo τ?',
        'Después de 5τ, ¿está el condensador prácticamente «completamente cargado»? ¿Cómo lo definiríais?',
        'Si duplicas R manteniendo C constante, ¿cómo cambia el tiempo para alcanzar el 50 % de V₀?',
      ],
      breaks: [
        'Asume R y C ideales: sin resistencia serie equivalente, sin inductancia parásita, sin corriente de fuga.',
        'Interruptor instantáneo: los contactos reales rebotan y producen arcos, introduciendo transitorios.',
        'El comportamiento en el dominio de frecuencia (impedancia Z_C = 1/(jωC), filtro RC) no se muestra.',
      ],
      derive: [
        'KVL: la tensión de alimentación es igual a la tensión en R más la tensión en C.',
        'Sustituir I = C·dV_C/dt: V₀ = R·C·dV_C/dt + V_C → τ·dV_C/dt = V₀ − V_C.',
        'Separar e integrar: dV_C/(V₀−V_C) = dt/τ → ln(V₀−V_C) = −t/τ + const.',
        'Aplicar V_C(0) = 0: V_C(t) = V₀·(1 − e^(−t/τ)). Derivar para I(t).',
        'Balance de energía: la energía total extraída de la fuente = ½CV₀² (almacenada) + ½CV₀² (disipada en R), independiente de R.',
      ],
      research: {
        questions: [
          '¿Por qué la energía disipada en R es igual a ½CV₀² independientemente de R?',
          '¿Cómo actúa un circuito RC como filtro de paso bajo? ¿Cuál es su frecuencia de −3 dB?',
        ],
        challenge: 'Deriva la impedancia Z(ω) = R + 1/(jωC) a partir de las ecuaciones en el dominio temporal y demuestra que |H(ω)| = 1/√(1+(ωτ)²).',
      },
      notePlaceholder: '¿Por qué la energía disipada en R no depende de R?',
    },
    nl: {
      predict: [
        'Welk deel van V₀ bereikt C na één tijdconstante τ?',
        'Na 5τ, is de condensator praktisch «volledig geladen»? Hoe zou je dat definiëren?',
        'Als je R verdubbelt terwijl C constant blijft, hoe verandert dan de tijd om 50% V₀ te bereiken?',
      ],
      breaks: [
        'Neemt ideale R en C aan: geen equivalente serieweerstand, geen parasitaire inductantie, geen lekstroom.',
        'Momentane schakelaar: echte contacten stuiteren en bogen, waardoor transiënten ontstaan.',
        'Frequentiedomeinsgedrag (impedantie Z_C = 1/(jωC), RC-filter) wordt niet getoond.',
      ],
      derive: [
        'KVL: de voedingsspanning is gelijk aan de spanning over R plus de spanning over C.',
        'Vervang I = C·dV_C/dt: V₀ = R·C·dV_C/dt + V_C → τ·dV_C/dt = V₀ − V_C.',
        'Scheiden en integreren: dV_C/(V₀−V_C) = dt/τ → ln(V₀−V_C) = −t/τ + const.',
        'Pas V_C(0) = 0 toe: V_C(t) = V₀·(1 − e^(−t/τ)). Differentieer voor I(t).',
        'Energiebalans: totale energie onttrokken aan de bron = ½CV₀² (opgeslagen) + ½CV₀² (gedissipeerd in R), onafhankelijk van R.',
      ],
      research: {
        questions: [
          'Waarom is de energie gedissipeerd in R gelijk aan ½CV₀² ongeacht R?',
          'Hoe werkt een RC-kring als laagdoorlaatfilter? Wat is zijn −3 dB-frequentie?',
        ],
        challenge: 'Leid de impedantie Z(ω) = R + 1/(jωC) af uit de tijddomeinvergelijkingen en laat zien dat |H(ω)| = 1/√(1+(ωτ)²).',
      },
      notePlaceholder: 'Waarom hangt de energie gedissipeerd in R niet af van R?',
    },
  },

  'lc-oscillator': {
    de: {
      predict: [
        'Was passiert mit dem Überschwingen der Sprungantwort, wenn Q über 1 steigt?',
        'Bei welchem Wert von R wird der Stromkreis kritisch gedämpft?',
        'Warum gibt es drei verschiedene charakteristische Frequenzen (ωd, ω₀, ωC) und nicht eine?',
      ],
      breaks: [
        'Setzt ideales L (keine Kernverluste) und ideales C (kein ESR/Leckstrom) voraus.',
        'Parasitäre Kopplung zwischen L- und C-Wicklungen wird ignoriert.',
        'Nichtlineare Effekte (ferromagnetische Sättigung, spannungsabhängige Kapazität) werden nicht modelliert.',
      ],
      derive: [
        'KVL: V_ein = V_R + V_L + V_C = R·I + L·dI/dt + V_C.',
        'Mit I = C·dV_C/dt: L·C·d²V_C/dt² + R·C·dV_C/dt + V_C = V_ein.',
        'Charakteristische Gleichung: s² + 2α·s + ω₀² = 0, Wurzeln s = −α ± √(α²−ω₀²).',
        'Unterdämpft (α<ω₀): komplexe Wurzeln −α±jωd; Lösung ist gedämpfte Sinusschwingung.',
        'Laplace anwenden: H_C(s) = ω₀²/(s²+2αs+ω₀²); s=jω einsetzen für |H_C(jω)|.',
      ],
      research: {
        questions: [
          'Warum liegt der Spannungsresonanzpeak ωC unterhalb des Stromresonanzpeaks ω₀?',
          'Zeige, dass Energie bei der gedämpften Frequenz ωd zwischen L und C oszilliert.',
        ],
        challenge: 'Leite den Gütefaktor aus dem Verhältnis von gespeicherter Energie zu dissipierter Energie pro Radian ab.',
      },
      notePlaceholder: 'Warum oszilliert die in L und C gespeicherte Energie, während die Energie in R immer dissipiert wird?',
    },
    fr: {
      predict: [
        'Que se passe-t-il pour le dépassement de la réponse indicielle lorsque Q augmente au-dessus de 1 ?',
        'Pour quelle valeur de R le circuit est-il critiquement amorti ?',
        'Pourquoi y a-t-il trois fréquences caractéristiques différentes (ωd, ω₀, ωC) et pas une seule ?',
      ],
      breaks: [
        'Suppose L idéal (pas de pertes dans le noyau) et C idéal (pas d\'ESR/fuite).',
        'Le couplage parasite entre les enroulements de L et C est ignoré.',
        'Les effets non linéaires (saturation ferromagnétique, capacité dépendant de la tension) ne sont pas modélisés.',
      ],
      derive: [
        'KVL : V_in = V_R + V_L + V_C = R·I + L·dI/dt + V_C.',
        'Avec I = C·dV_C/dt : L·C·d²V_C/dt² + R·C·dV_C/dt + V_C = V_in.',
        'Équation caractéristique : s² + 2α·s + ω₀² = 0, racines s = −α ± √(α²−ω₀²).',
        'Sous-amorti (α<ω₀) : racines complexes −α±jωd ; la solution est un sinusoïde amorti.',
        'Appliquer Laplace : H_C(s) = ω₀²/(s²+2αs+ω₀²) ; substituer s=jω pour |H_C(jω)|.',
      ],
      research: {
        questions: [
          'Pourquoi le pic de résonance en tension ωC se situe-t-il en dessous du pic de résonance en courant ω₀ ?',
          'Montrer que l\'énergie oscille entre L et C à la fréquence amortie ωd.',
        ],
        challenge: 'Dériver le facteur Q à partir du rapport entre l\'énergie stockée et l\'énergie dissipée par radian.',
      },
      notePlaceholder: 'Pourquoi l\'énergie stockée dans L et C oscille-t-elle, alors que l\'énergie dans R est toujours dissipée ?',
    },
    es: {
      predict: [
        '¿Qué ocurre con el sobredisparo de la respuesta al escalón cuando Q aumenta por encima de 1?',
        '¿Para qué valor de R el circuito se vuelve críticamente amortiguado?',
        '¿Por qué hay tres frecuencias características diferentes (ωd, ω₀, ωC) y no una sola?',
      ],
      breaks: [
        'Asume L ideal (sin pérdidas en el núcleo) y C ideal (sin ESR/fuga).',
        'El acoplamiento parásito entre los devanados de L y C es ignorado.',
        'Los efectos no lineales (saturación ferromagnética, capacitancia dependiente de la tensión) no se modelan.',
      ],
      derive: [
        'KVL: V_ent = V_R + V_L + V_C = R·I + L·dI/dt + V_C.',
        'Con I = C·dV_C/dt: L·C·d²V_C/dt² + R·C·dV_C/dt + V_C = V_ent.',
        'Ecuación característica: s² + 2α·s + ω₀² = 0, raíces s = −α ± √(α²−ω₀²).',
        'Subamortiguado (α<ω₀): raíces complejas −α±jωd; la solución es una sinusoide amortiguada.',
        'Aplicar Laplace: H_C(s) = ω₀²/(s²+2αs+ω₀²); sustituir s=jω para |H_C(jω)|.',
      ],
      research: {
        questions: [
          '¿Por qué el pico de resonancia en tensión ωC ocurre por debajo del pico de resonancia en corriente ω₀?',
          'Demuestra que la energía oscila entre L y C a la frecuencia amortiguada ωd.',
        ],
        challenge: 'Deriva el factor Q a partir de la relación entre la energía almacenada y la energía disipada por radián.',
      },
      notePlaceholder: '¿Por qué la energía almacenada en L y C oscila, mientras que la energía en R siempre se disipa?',
    },
    nl: {
      predict: [
        'Wat gebeurt er met de overshoot van de staprespons naarmate Q boven 1 stijgt?',
        'Bij welke waarde van R wordt het circuit kritisch gedempt?',
        'Waarom zijn er drie verschillende karakteristieke frequenties (ωd, ω₀, ωC) en niet één?',
      ],
      breaks: [
        'Neemt ideale L (geen kernverliezen) en ideale C (geen ESR/lekkage) aan.',
        'Parasitaire koppeling tussen de wikkelingen van L en C wordt genegeerd.',
        'Niet-lineaire effecten (ferromagnetische verzadiging, spanningsafhankelijke capaciteit) worden niet gemodelleerd.',
      ],
      derive: [
        'KVL: V_in = V_R + V_L + V_C = R·I + L·dI/dt + V_C.',
        'Met I = C·dV_C/dt: L·C·d²V_C/dt² + R·C·dV_C/dt + V_C = V_in.',
        'Karakteristieke vergelijking: s² + 2α·s + ω₀² = 0, wortels s = −α ± √(α²−ω₀²).',
        'Ondergedempt (α<ω₀): complexe wortels −α±jωd; oplossing is een gedempte sinusoïde.',
        'Laplace toepassen: H_C(s) = ω₀²/(s²+2αs+ω₀²); s=jω invullen voor |H_C(jω)|.',
      ],
      research: {
        questions: [
          'Waarom ligt de spanningsresonatiepiek ωC onder de stroomresonatiepiek ω₀?',
          'Laat zien dat energie oscilleert tussen L en C op de gedempte frequentie ωd.',
        ],
        challenge: 'Leid de Q-factor af uit de verhouding van opgeslagen energie tot gedissipeerde energie per radiaal.',
      },
      notePlaceholder: 'Waarom oscilleert de energie opgeslagen in L en C, terwijl de energie in R altijd wordt gedissipeerd?',
    },
  },

  'wave-interference': {
    de: {
      predict: [
        'Wenn du den Spaltabstand d verdoppelst, was passiert mit dem Streifenabstand Δy?',
        'Wenn du rotes Licht (700 nm) statt violettem (400 nm) verwendest, wie ändert sich das Muster?',
        'Bei welcher Schirmposition befindet sich der erste dunkle Streifen für die Standardeinstellungen?',
      ],
      breaks: [
        'Die Paraxialnäherung setzt θ ≪ 1 voraus (y ≪ L). Der Fehler ≈ θ²/2 wächst bei großem y oder kleinem L.',
        'Echte Fraunhofer-Bedingung: Die Spaltbreite a muss a²/(λL) ≪ 1 erfüllen für Fernfeldbeugung.',
        'Die Einfachspalt-Beugungshülle moduliert das Muster, wenn die Spaltbreite a nicht vernachlässigbar ist.',
        'Zeitliche Kohärenz: Laser gibt stabile Streifen; weißes Licht gibt farbige Streifen, die verwischen.',
      ],
      derive: [
        'Wegunterschied von zwei Spalten zu Punkt y auf dem Schirm (paraxial).',
        'Konstruktive Interferenz, wenn der Wegunterschied eine ganze Wellenlänge beträgt.',
        'Destruktive Interferenz (dunkler Streifen) bei Halbwellenlängen-Schritten.',
        'Intensität als Funktion der Position (I₀ = Spitzenintensität).',
        'Streifenabstand (Abstand zwischen benachbarten hellen Streifen).',
      ],
      research: {
        questions: [
          'Das Experiment von Young (1804, nicht verifiziert) demonstrierte den Wellencharakter des Lichts. Was war der Stand der Debatte Korpuskel vs. Welle zu dieser Zeit?',
          'Wie ändert sich das Interferenzmuster, wenn ein Spalt abgedeckt wird? Wenn beide Spalte offen sind, aber ein Photon nach dem anderen gesendet wird?',
        ],
        challenge: 'Erweitere das Modell um die Einfachspalt-Beugungshülle: I(y) = I₀ · sinc²(πay/λL) · cos²(πdy/λL). Bei welchen y-Werten löscht die Hülle einen Streifen aus?',
      },
      notePlaceholder: 'Was passiert mit dem Streifenmuster, wenn du λ änderst…',
    },
    fr: {
      predict: [
        'Si vous doublez la séparation des fentes d, qu\'arrive-t-il à l\'espacement des franges Δy ?',
        'Si vous utilisez de la lumière rouge (700 nm) au lieu de la violette (400 nm), comment le motif change-t-il ?',
        'À quelle position de l\'écran se trouve la première frange sombre avec les paramètres par défaut ?',
      ],
      breaks: [
        'L\'approximation paraxiale suppose θ ≪ 1 (y ≪ L). L\'erreur ≈ θ²/2 croît pour y grand ou L petit.',
        'Condition de Fraunhofer réelle : la largeur de fente a doit satisfaire a²/(λL) ≪ 1 pour la diffraction en champ lointain.',
        'L\'enveloppe de diffraction par une seule fente module le motif quand la largeur de fente a n\'est pas négligeable.',
        'Cohérence temporelle : un laser donne des franges stables ; la lumière blanche donne des franges colorées qui se brouillent.',
      ],
      derive: [
        'Différence de chemin de deux fentes au point y sur l\'écran (paraxial).',
        'Interférence constructive quand la différence de chemin est un nombre entier de longueurs d\'onde.',
        'Interférence destructive (frange sombre) à des demi-longueurs d\'onde.',
        'Intensité en fonction de la position (I₀ = intensité de crête).',
        'Espacement des franges (distance entre deux franges brillantes adjacentes).',
      ],
      research: {
        questions: [
          'L\'expérience de Young (1804, non vérifiée) a démontré la nature ondulatoire de la lumière. Quel était l\'état du débat corpusculaire vs ondulatoire à l\'époque ?',
          'Comment le motif d\'interférence change-t-il quand on couvre une fente ? Quand les deux sont ouvertes mais qu\'un photon à la fois est envoyé ?',
        ],
        challenge: 'Étendre le modèle pour inclure l\'enveloppe de diffraction par une seule fente : I(y) = I₀ · sinc²(πay/λL) · cos²(πdy/λL). Pour quelles valeurs de y l\'enveloppe annule-t-elle une frange ?',
      },
      notePlaceholder: 'Que se passe-t-il pour le motif de franges si vous changez λ…',
    },
    es: {
      predict: [
        'Si duplicas la separación de ranuras d, ¿qué ocurre con el espaciado de franjas Δy?',
        'Si usas luz roja (700 nm) en lugar de violeta (400 nm), ¿cómo cambia el patrón?',
        '¿En qué posición de pantalla está la primera franja oscura con los ajustes predeterminados?',
      ],
      breaks: [
        'La aproximación paraxial supone θ ≪ 1 (y ≪ L). El error ≈ θ²/2 crece para y grande o L pequeño.',
        'Condición real de Fraunhofer: el ancho de ranura a debe satisfacer a²/(λL) ≪ 1 para difracción de campo lejano.',
        'La envolvente de difracción de ranura simple modula el patrón cuando el ancho de ranura a no es despreciable.',
        'Coherencia temporal: el láser da franjas estables; la luz blanca da franjas coloreadas que se desvanecen.',
      ],
      derive: [
        'Diferencia de camino de dos ranuras al punto y en la pantalla (paraxial).',
        'Interferencia constructiva cuando la diferencia de camino es un número entero de longitudes de onda.',
        'Interferencia destructiva (franja oscura) a pasos de media longitud de onda.',
        'Intensidad en función de la posición (I₀ = intensidad de pico).',
        'Espaciado de franjas (distancia entre franjas brillantes adyacentes).',
      ],
      research: {
        questions: [
          'El experimento de Young (1804, no verificado) demostró la naturaleza ondulatoria de la luz. ¿Cuál era el estado del debate corpuscular vs. ondulatorio en aquel entonces?',
          '¿Cómo cambia el patrón de interferencia cuando se tapa una ranura? ¿Cuando ambas ranuras están abiertas pero se envía un fotón a la vez?',
        ],
        challenge: 'Extiende el modelo para incluir la envolvente de difracción de ranura simple: I(y) = I₀ · sinc²(πay/λL) · cos²(πdy/λL). ¿En qué valores de y anula la envolvente una franja?',
      },
      notePlaceholder: '¿Qué ocurre con el patrón de franjas si cambias λ…',
    },
    nl: {
      predict: [
        'Als je de spleetafstand d verdubbelt, wat gebeurt er dan met de franjeafstand Δy?',
        'Als je rood licht (700 nm) gebruikt in plaats van violet (400 nm), hoe verandert het patroon dan?',
        'Op welke schermposities bevindt zich de eerste donkere franje bij de standaardinstellingen?',
      ],
      breaks: [
        'De paraxiale benadering veronderstelt θ ≪ 1 (y ≪ L). De fout ≈ θ²/2 groeit voor grote y of kleine L.',
        'Echte Fraunhofer-conditie: spleetbreedte a moet voldoen aan a²/(λL) ≪ 1 voor verre-velddiffractie.',
        'De enkelspleet-diffractie-envelop moduleert het patroon wanneer spleetbreedte a niet verwaarloosbaar is.',
        'Tijdelijke coherentie: laser geeft stabiele franjes; wit licht geeft gekleurde franjes die uitwissen.',
      ],
      derive: [
        'Wegverschil van twee spleten naar punt y op het scherm (paraxiaal).',
        'Constructieve interferentie wanneer het wegverschil een geheel aantal golflengten bedraagt.',
        'Destructieve interferentie (donkere franje) bij stappen van een halve golflengte.',
        'Intensiteit als functie van positie (I₀ = piekintensiteit).',
        'Franjeafstand (afstand tussen aangrenzende heldere franjes).',
      ],
      research: {
        questions: [
          'Het experiment van Young (1804, niet geverifieerd) demonstreerde de golfaard van licht. Wat was de stand van de corpusculaire vs. golf-discussie destijds?',
          'Hoe verandert het interferentiepatroon wanneer één spleet wordt afgedekt? Wanneer beide spleten open zijn maar één foton tegelijk wordt gezonden?',
        ],
        challenge: 'Breid het model uit om de enkelspleet-diffractie-envelop te bevatten: I(y) = I₀ · sinc²(πay/λL) · cos²(πdy/λL). Bij welke y-waarden legt de envelop een franje nul?',
      },
      notePlaceholder: 'Wat gebeurt er met het franjepatroon als je λ verandert…',
    },
  },

  'standing-waves': {
    de: {
      predict: [
        'Für eine 1-m-Saite bei v=343 m/s: Was ist die Grundfrequenz?',
        'Wie ändert sich die Anzahl der Knoten beim Übergang von n=1 zu n=3?',
        'Warum hat eine geschlossene Röhre nur ungerade Obertöne?',
      ],
      breaks: [
        'Endkorrektur: echte Röhren haben eine effektive Länge L + 0,6r (r = Bohrungsradius). v_Luft bei 20°C ≈ 343 m/s (nicht verifiziert; tatsächlicher Wert hängt von Feuchtigkeit und Temperatur ab).',
        'Druck vs. Auslenkung: Bei Röhren befinden sich Druckknoten an Auslenkungsbäuchen und umgekehrt.',
        'Inharmonizität: Echte Saiten sind steif, was höhere Moden über ganzzahlige Vielfache anhebt.',
      ],
      derive: [
        'Saite, die an beiden Enden befestigt ist: Randbedingungen y(0,t)=y(L,t)=0 erfordern ganzzahlige halbe Wellenlängen.',
        'Offene Röhre (Druckbäuche an beiden Enden).',
        'Geschlossene Röhre (geschlossenes Ende = Druckbauch, offenes Ende = Druckknoten).',
        'Knotenpositionen für den Oberton n (Saite).',
      ],
      research: {
        questions: [
          'Warum spielt eine Klarinette (zylindrisch, ein geschlossenes Ende) hauptsächlich ungerade Obertöne, während ein Saxophon (konisch, beide offen) alle Obertöne spielt?',
          'Was bestimmt das Timbre (die Klangfarbe) eines Instruments?',
        ],
        challenge: 'Füge die Endkorrektur zur Formel für die geschlossene Röhre hinzu: L_eff = L + 0,6r. Wie verändert die Korrektur die Tonhöhe für eine Röhre mit 1 cm Radius?',
      },
      notePlaceholder: 'Warum erzeugen geschlossene Röhren nur ungerade Obertöne…',
    },
    fr: {
      predict: [
        'Pour une corde de 1 m à v=343 m/s, quelle est la fréquence fondamentale ?',
        'Comment le nombre de nœuds change-t-il quand on passe de n=1 à n=3 ?',
        'Pourquoi un tuyau fermé n\'a-t-il que des harmoniques impaires ?',
      ],
      breaks: [
        'Correction d\'extrémité : les vrais tuyaux ont une longueur effective L + 0,6r (r = rayon de l\'alésage). v_air à 20°C ≈ 343 m/s (non vérifié ; la valeur réelle dépend de l\'humidité et de la température).',
        'Pression vs déplacement : pour les tuyaux, les nœuds de pression se trouvent aux ventres de déplacement et vice versa.',
        'Inharmonicité : les cordes réelles sont rigides, ce qui élève les modes supérieurs au-dessus des multiples entiers.',
      ],
      derive: [
        'Corde fixée aux deux extrémités : les conditions aux limites y(0,t)=y(L,t)=0 exigent des demi-longueurs d\'onde entières.',
        'Tuyau ouvert (ventres de pression aux deux extrémités).',
        'Tuyau fermé (extrémité fermée = ventre de pression, extrémité ouverte = nœud de pression).',
        'Positions des nœuds pour l\'harmonique n (corde).',
      ],
      research: {
        questions: [
          'Pourquoi une clarinette (cylindrique, une extrémité fermée) joue-t-elle principalement des harmoniques impaires, alors qu\'un saxophone (conique, deux extrémités ouvertes) joue toutes les harmoniques ?',
          'Qu\'est-ce qui détermine le timbre (la couleur tonale) d\'un instrument ?',
        ],
        challenge: 'Ajouter la correction d\'extrémité à la formule du tuyau fermé : L_eff = L + 0,6r. Comment la correction change-t-elle la hauteur pour un tuyau de rayon 1 cm ?',
      },
      notePlaceholder: 'Pourquoi les tuyaux fermés ne produisent-ils que des harmoniques impaires…',
    },
    es: {
      predict: [
        '¿Cuál es la frecuencia fundamental para una cuerda de 1 m a v=343 m/s?',
        '¿Cómo cambia el número de nodos al pasar de n=1 a n=3?',
        '¿Por qué un tubo cerrado solo tiene armónicos impares?',
      ],
      breaks: [
        'Corrección de extremo: los tubos reales tienen longitud efectiva L + 0,6r (r = radio del orificio). v_aire a 20°C ≈ 343 m/s (no verificado; el valor real depende de humedad y temperatura).',
        'Presión vs desplazamiento: en los tubos, los nodos de presión ocurren en los vientres de desplazamiento y viceversa.',
        'Inharmonicidad: las cuerdas reales son rígidas, elevando los modos superiores por encima de los múltiplos enteros.',
      ],
      derive: [
        'Cuerda sujeta en ambos extremos: las condiciones de frontera y(0,t)=y(L,t)=0 requieren semilongitudes de onda enteras.',
        'Tubo abierto (vientres de presión en ambos extremos).',
        'Tubo cerrado (extremo cerrado = vientre de presión, extremo abierto = nodo de presión).',
        'Posiciones de los nodos para el armónico n (cuerda).',
      ],
      research: {
        questions: [
          '¿Por qué un clarinete (cilíndrico, un extremo cerrado) toca principalmente armónicos impares, mientras que un saxofón (cónico, ambos abiertos) toca todos los armónicos?',
          '¿Qué determina el timbre (el color tonal) de un instrumento?',
        ],
        challenge: 'Agrega la corrección de extremo a la fórmula del tubo cerrado: L_eff = L + 0,6r. ¿Cómo cambia la corrección el tono para un tubo de radio 1 cm?',
      },
      notePlaceholder: '¿Por qué los tubos cerrados solo producen armónicos impares…',
    },
    nl: {
      predict: [
        'Voor een snaar van 1 m bij v=343 m/s, wat is de grondfrequentie?',
        'Hoe verandert het aantal knopen wanneer je van n=1 naar n=3 gaat?',
        'Waarom heeft een gesloten pijp alleen oneven harmonischen?',
      ],
      breaks: [
        'Eindcorrectie: echte pijpen hebben een effectieve lengte L + 0,6r (r = boorradi). v_lucht bij 20°C ≈ 343 m/s (niet geverifieerd; werkelijke waarde hangt af van vochtigheid en temperatuur).',
        'Druk vs verplaatsing: bij pijpen bevinden drukknopen zich bij verplaatsingsbuksen en vice versa.',
        'Inharmoniciteit: echte snaren zijn stijf, waardoor hogere modi boven gehele veelvouden worden verheven.',
      ],
      derive: [
        'Snaar vastgezet aan beide uiteinden: randvoorwaarden y(0,t)=y(L,t)=0 vereisen gehele halve golflengten.',
        'Open pijp (drukbuiken aan beide uiteinden).',
        'Gesloten pijp (gesloten einde = drukbuik, open einde = drukknoop).',
        'Knoopposities voor harmonische n (snaar).',
      ],
      research: {
        questions: [
          'Waarom speelt een klarinet (cilindrisch, één gesloten einde) voornamelijk oneven harmonischen, terwijl een saxofoon (conisch, beide open) alle harmonischen speelt?',
          'Wat bepaalt het timbre (de klankkleur) van een instrument?',
        ],
        challenge: 'Voeg eindcorrectie toe aan de formule voor de gesloten pijp: L_eff = L + 0,6r. Hoe verandert de correctie de toonhoogte voor een pijp met straal 1 cm?',
      },
      notePlaceholder: 'Waarom produceren gesloten pijpen alleen oneven harmonischen…',
    },
  },

  'carnot': {
    de: {
      predict: [
        'T_h=873 K einstellen und T_c finden, das η=0,33 ergibt. Was ist das minimale T_c?',
        'T_c nahe an T_h setzen. Gegen welchen Wert geht COP_hp? T_c=0 setzen: Was ist dann COP_hp?',
        'T_c von 100 K auf 200 K erhöhen, dann 200→300 K. Ist der Abfall von η gleich groß?',
      ],
      breaks: [
        'Setzt reversible, quasi-statische Prozesse voraus. Echte Motoren sind irreversibel.',
        'T muss in Kelvin sein. Celsius-Eingaben liefern falsche Ergebnisse.',
        'Echte Arbeitsmittel haben keine rechtwinkligen T-S-Kurven.',
      ],
      derive: [
        'Isotherme Expansion bei T_h nimmt Q_h = T_h·ΔS auf.',
        'Isotherme Kompression bei T_c gibt Q_c = T_c·ΔS ab.',
        'Arbeit W = Q_h − Q_c; Wirkungsgrad η = W/Q_h = 1 − T_c/T_h.',
        'COP_hp = Q_h/W = 1/η; COP_ref = Q_c/W; COP_hp − COP_ref = 1 (immer).',
      ],
      research: {
        questions: [
          'Warum ist kein realer Motor effizienter als der Carnot-Zyklus zwischen denselben Wärmereservoirs?',
          'Ein Dampfkraftwerk hat T_h=600°C, T_c=30°C. Was ist die Carnot-Grenze?',
        ],
        challenge: 'Beweise mit Entropieüberlegungen, dass jeder irreversible Kreisprozess η < η_Carnot hat.',
      },
      notePlaceholder: 'Warum kann kein Motor den Carnot-Wirkungsgrad überschreiten?',
    },
    fr: {
      predict: [
        'Régler T_h=873 K et trouver T_c donnant η=0,33. Quel est le T_c minimum ?',
        'Régler T_c proche de T_h. Vers quelle valeur tend COP_hp ? Régler T_c=0 : que vaut COP_hp ?',
        'Augmenter T_c de 100 K à 200 K, puis de 200 à 300 K. La chute de η est-elle la même ?',
      ],
      breaks: [
        'Suppose des processus réversibles et quasi-statiques. Les vrais moteurs sont irréversibles.',
        'T doit être en Kelvin. Les entrées en Celsius produisent de mauvais résultats.',
        'Les fluides de travail réels ont des courbes T-S non rectangulaires.',
      ],
      derive: [
        'L\'expansion isotherme à T_h absorbe Q_h = T_h·ΔS.',
        'La compression isotherme à T_c rejette Q_c = T_c·ΔS.',
        'Travail W = Q_h − Q_c ; efficacité η = W/Q_h = 1 − T_c/T_h.',
        'COP_hp = Q_h/W = 1/η ; COP_ref = Q_c/W ; COP_hp − COP_ref = 1 (toujours).',
      ],
      research: {
        questions: [
          'Pourquoi aucun moteur réel n\'est-il plus efficace que le cycle de Carnot entre les mêmes réservoirs ?',
          'Une centrale à vapeur a T_h=600°C, T_c=30°C. Quelle est la limite de Carnot ?',
        ],
        challenge: 'Prouver à l\'aide de considérations d\'entropie que tout cycle irréversible a η < η_Carnot.',
      },
      notePlaceholder: 'Pourquoi aucun moteur ne peut-il dépasser l\'efficacité de Carnot ?',
    },
    es: {
      predict: [
        'Establecer T_h=873 K y encontrar T_c que dé η=0,33. ¿Cuál es el T_c mínimo?',
        'Establecer T_c cerca de T_h. ¿Hacia qué valor tiende COP_hp? Establecer T_c=0: ¿cuánto es COP_hp?',
        'Aumentar T_c de 100 K a 200 K, luego 200→300 K. ¿Es la caída de η la misma?',
      ],
      breaks: [
        'Asume procesos reversibles y cuasi-estáticos. Los motores reales son irreversibles.',
        'T debe estar en Kelvin. Las entradas en Celsius producen resultados erróneos.',
        'Los fluidos de trabajo reales tienen curvas T-S no rectangulares.',
      ],
      derive: [
        'La expansión isotérmica a T_h absorbe Q_h = T_h·ΔS.',
        'La compresión isotérmica a T_c rechaza Q_c = T_c·ΔS.',
        'Trabajo W = Q_h − Q_c; eficiencia η = W/Q_h = 1 − T_c/T_h.',
        'COP_hp = Q_h/W = 1/η; COP_ref = Q_c/W; COP_hp − COP_ref = 1 (siempre).',
      ],
      research: {
        questions: [
          '¿Por qué ningún motor real es más eficiente que el ciclo de Carnot entre los mismos depósitos?',
          'Una central de vapor tiene T_h=600°C, T_c=30°C. ¿Cuál es el límite de Carnot?',
        ],
        challenge: 'Demostrar usando consideraciones de entropía que cualquier ciclo irreversible tiene η < η_Carnot.',
      },
      notePlaceholder: '¿Por qué ningún motor puede superar la eficiencia de Carnot?',
    },
    nl: {
      predict: [
        'Stel T_h=873 K in en vind T_c dat η=0,33 geeft. Wat is de minimale T_c?',
        'Stel T_c dicht bij T_h in. Waartoe nadert COP_hp? Stel T_c=0 in: wat is COP_hp?',
        'Vergroot T_c van 100 K naar 200 K, dan 200→300 K. Is de daling van η hetzelfde?',
      ],
      breaks: [
        'Neemt reversibele, quasi-statische processen aan. Echte motoren zijn irreversibel.',
        'T moet in Kelvin zijn. Celsius-invoer geeft verkeerde resultaten.',
        'Echte werkmediums hebben niet-rechthoekige T-S-curves.',
      ],
      derive: [
        'Isotherme expansie bij T_h absorbeert Q_h = T_h·ΔS.',
        'Isotherme compressie bij T_c verwerpt Q_c = T_c·ΔS.',
        'Arbeid W = Q_h − Q_c; rendement η = W/Q_h = 1 − T_c/T_h.',
        'COP_hp = Q_h/W = 1/η; COP_ref = Q_c/W; COP_hp − COP_ref = 1 (altijd).',
      ],
      research: {
        questions: [
          'Waarom is geen enkele echte motor efficiënter dan de Carnot-cyclus tussen dezelfde reservoirs?',
          'Een stoomcentrale heeft T_h=600°C, T_c=30°C. Wat is de Carnot-limiet?',
        ],
        challenge: 'Bewijs met behulp van entropie-overwegingen dat elke irreversibele cyclus η < η_Carnot heeft.',
      },
      notePlaceholder: 'Waarom kan geen enkele motor het Carnot-rendement overschrijden?',
    },
  },

  'ideal-gas': {
    de: {
      predict: [
        'Wenn du T verdoppelst, wie ändert sich P (bei festem N und V)?',
        'Wenn du N verdoppelst, wie ändert sich P?',
        'Welche Teilchen sind rot gefärbt? Welche sind blau?',
      ],
      breaks: [
        'Reduzierte Einheiten: k_B = 1, m = 1. Die angezeigte „Temperatur" ist in Einheiten von k_B·K.',
        'Keine Teilchen-Teilchen-Stöße — das ist ein ideales (nicht wechselwirkendes) Gas.',
        'Der Druck wird aus dem idealen Gasgesetz P = N·T/V geschätzt; direkte Messung aus dem Wandimpuls wird ebenfalls gezeigt.',
        '2D-Projektion: Alle Teilchen werden auf der XY-Ebene gezeichnet, unabhängig von z; Tiefe wird durch Opazität gezeigt.',
      ],
      derive: [
        'Jedes Teilchen hat 3 Translationsfreiheitsgrade. Äquipartition: jeder trägt (1/2)k_BT bei, also ⟨KE⟩ = (3/2)k_BT.',
        'Druck ist Kraft pro Fläche; Kraft ist die Rate des Impulsübertrags auf die Wände. Für elastische Reflexionen überträgt jeder Wandstoß 2m|v_⊥|. Summierung über alle Teilchen ergibt P = NkT/V.',
      ],
      research: {
        questions: [
          'Bei welchem Druck und welcher Temperatur weicht ein reales Gas erheblich von PV = NkT ab?',
          'Wie hängt die Geschwindigkeitsverteilung der Teilchen mit der Maxwell-Boltzmann-Verteilung zusammen?',
        ],
        challenge: 'Leite P = NkT/V aus der kinetischen Theorie ab, indem du die zeitgemittelte Kraft auf eine Wand berechnest.',
      },
      notePlaceholder: 'Wie ändert sich der Druck, wenn du T erhöhst? Ist die Beziehung linear?',
    },
    fr: {
      predict: [
        'Si vous doublez T, comment P change-t-il (à N et V fixes) ?',
        'Si vous doublez N, comment P change-t-il ?',
        'Quelles particules sont colorées en rouge ? Lesquelles sont en bleu ?',
      ],
      breaks: [
        'Unités réduites : k_B = 1, m = 1. La « température » affichée est en unités de k_B·K.',
        'Pas de collisions entre particules — c\'est un gaz idéal (sans interaction).',
        'La pression est estimée à partir de la loi des gaz parfaits P = N·T/V ; la mesure directe par impulsion sur les parois est également montrée.',
        'Projection 2D : toutes les particules sont dessinées sur le plan XY indépendamment de z ; la profondeur est montrée par opacité.',
      ],
      derive: [
        'Chaque particule a 3 degrés de liberté translationnels. Équipartition : chacun contribue (1/2)k_BT, donnant ⟨KE⟩ = (3/2)k_BT.',
        'La pression est la force par unité de surface ; la force est le taux de transfert de quantité de mouvement aux parois. Pour des réflexions élastiques, chaque collision avec la paroi transfère 2m|v_⊥|. Sommer sur toutes les particules reproduit P = NkT/V.',
      ],
      research: {
        questions: [
          'À quelle pression et température un gaz réel s\'écarte-t-il significativement de PV = NkT ?',
          'Comment la distribution de vitesses des particules est-elle liée à la distribution de Maxwell-Boltzmann ?',
        ],
        challenge: 'Dériver P = NkT/V à partir de la théorie cinétique en calculant la force moyenne dans le temps sur une paroi.',
      },
      notePlaceholder: 'Comment la pression change-t-elle lorsque vous augmentez T ? La relation est-elle linéaire ?',
    },
    es: {
      predict: [
        'Si doblas T, ¿cómo cambia P (a N y V fijos)?',
        'Si doblas N, ¿cómo cambia P?',
        '¿Qué partículas están coloreadas de rojo? ¿Cuáles de azul?',
      ],
      breaks: [
        'Unidades reducidas: k_B = 1, m = 1. La «temperatura» mostrada está en unidades de k_B·K.',
        'Sin colisiones entre partículas — esto es un gas ideal (no interactuante).',
        'La presión se estima a partir de la ley del gas ideal P = N·T/V; también se muestra la medición directa del impulso en la pared.',
        'Proyección 2D: todas las partículas se dibujan en el plano XY independientemente de z; la profundidad se muestra por opacidad.',
      ],
      derive: [
        'Cada partícula tiene 3 grados de libertad traslacionales. Equipartición: cada uno contribuye (1/2)k_BT, dando ⟨KE⟩ = (3/2)k_BT.',
        'La presión es fuerza por área; la fuerza es la tasa de transferencia de impulso a las paredes. Para reflexiones elásticas, cada colisión con la pared transfiere 2m|v_⊥|. Sumar sobre todas las partículas reproduce P = NkT/V.',
      ],
      research: {
        questions: [
          '¿A qué presión y temperatura se desvía significativamente un gas real de PV = NkT?',
          '¿Cómo se relaciona la distribución de velocidades de las partículas con la distribución de Maxwell-Boltzmann?',
        ],
        challenge: 'Deriva P = NkT/V a partir de la teoría cinética calculando la fuerza promedio en el tiempo sobre una pared.',
      },
      notePlaceholder: '¿Cómo cambia la presión al aumentar T? ¿Es la relación lineal?',
    },
    nl: {
      predict: [
        'Als je T verdubbelt, hoe verandert P dan (bij vaste N en V)?',
        'Als je N verdubbelt, hoe verandert P dan?',
        'Welke deeltjes zijn rood gekleurd? Welke zijn blauw?',
      ],
      breaks: [
        'Gereduceerde eenheden: k_B = 1, m = 1. De weergegeven «temperatuur» is in eenheden van k_B·K.',
        'Geen deeltjes-deeltjesbotsingen — dit is een ideaal (niet-wisselwerkend) gas.',
        'Druk wordt geschat uit de ideale gaswet P = N·T/V; directe meting van wandimpuls wordt ook getoond.',
        '2D-projectie: alle deeltjes worden op het XY-vlak getekend, ongeacht z; diepte wordt weergegeven door opaciteit.',
      ],
      derive: [
        'Elk deeltje heeft 3 translationele vrijheidsgraden. Equipartitie: elk draagt (1/2)k_BT bij, dus ⟨KE⟩ = (3/2)k_BT.',
        'Druk is kracht per oppervlak; kracht is de snelheid van impulsoverdracht naar de wanden. Voor elastische reflecties draagt elke wandbotsing 2m|v_⊥| over. Sommeren over alle deeltjes reproduceert P = NkT/V.',
      ],
      research: {
        questions: [
          'Bij welke druk en temperatuur wijkt een echt gas significant af van PV = NkT?',
          'Hoe houdt de snelheidsverdeling van de deeltjes verband met de Maxwell-Boltzmann-verdeling?',
        ],
        challenge: 'Leid P = NkT/V af uit de kinetische theorie door de tijdsgemiddelde kracht op één wand te berekenen.',
      },
      notePlaceholder: 'Hoe verandert de druk wanneer je T verhoogt? Is de relatie lineair?',
    },
  },

  'maxwell-boltzmann': {
    de: {
      predict: [
        'Welches Gas hat bei 300 K die höchste mittlere Geschwindigkeit — He oder CO₂?',
        'Wenn du T verdoppelst, um welchen Faktor steigt v_p?',
        'Warum gilt v_rms > v̄ > v_p? Was sagt das über die Form von f(v) aus?',
      ],
      breaks: [
        'Nur gültig für ideale (nicht wechselwirkende) Gase im thermischen Gleichgewicht.',
        'Korrekturen für reale Gase (intermolekulare Kräfte) sind in der Nähe des Siedepunkts wichtig.',
        'Molmassen aus abgekürzten CIAAW-2024-Atomgewichten; Ar hat einen ungewöhnlich weiten Isotopenbereich (39,792–39,963 g/mol).',
        'Die Verteilung gilt für Translationsgeschwindigkeit; Rotations- und Schwingungsfreiheitsgrade werden nicht gezeigt.',
      ],
      derive: [
        'f(v) wird aus der 3D-Geschwindigkeitsverteilung abgeleitet: jede Komponente vx,vy,vz folgt einer Gaußverteilung. Die Geschwindigkeitsverteilung ergibt sich durch Integration über eine Kugelschale im Geschwindigkeitsraum.',
        'v_p ergibt sich aus df/dv = 0. v_mean aus ∫₀^∞ v·f(v)dv. v_rms aus √(∫₀^∞ v²·f(v)dv), was via Äquipartition √(3RT/M) ergibt.',
      ],
      research: {
        questions: [
          'Wie würde man die Geschwindigkeitsverteilung experimentell messen?',
          'Bei welcher Temperatur entspricht die mittlere Geschwindigkeit von N₂ der Fluchtgeschwindigkeit von der Erde (≈11,2 km/s)?',
        ],
        challenge: 'Zeige, dass ∫₀^∞ f(v)dv = 1, indem u = v√(M/2RT) substituiert und das Gauß-Integral ∫₀^∞ u² e^(−u²) du = √π/4 verwendet wird.',
      },
      notePlaceholder: 'Wie würde f(v) für ein sehr kaltes gegenüber einem sehr heißen Gas aussehen? Ändert sich die Fläche unter der Kurve?',
    },
    fr: {
      predict: [
        'Quel gaz a la vitesse moyenne la plus élevée à 300 K — He ou CO₂ ?',
        'Si vous doublez T, par quel facteur v_p augmente-t-il ?',
        'Pourquoi v_rms > v̄ > v_p ? Qu\'est-ce que cela dit de la forme de f(v) ?',
      ],
      breaks: [
        'Valide uniquement pour les gaz idéaux (sans interaction) en équilibre thermique.',
        'Les corrections pour les gaz réels (forces intermoléculaires) sont importantes près du point d\'ébullition.',
        'Masses molaires d\'après les poids atomiques abrégés de la CIAAW 2024 ; Ar a une plage isotopique inhabituellement large (39,792–39,963 g/mol).',
        'La distribution est pour la vitesse de translation ; les degrés de liberté de rotation et de vibration ne sont pas montrés.',
      ],
      derive: [
        'f(v) est dérivé de la distribution de vitesse en 3D : chaque composante vx,vy,vz suit une gaussienne. La distribution de vitesse s\'obtient par intégration sur une coquille sphérique dans l\'espace des vitesses.',
        'v_p vient de df/dv = 0. v_moyen de ∫₀^∞ v·f(v)dv. v_rms de √(∫₀^∞ v²·f(v)dv), qui vaut √(3RT/M) via l\'équipartition.',
      ],
      research: {
        questions: [
          'Comment mesureriez-vous expérimentalement la distribution de vitesses ?',
          'À quelle température la vitesse moyenne de N₂ correspond-elle à la vitesse de libération de la Terre (≈11,2 km/s) ?',
        ],
        challenge: 'Montrer que ∫₀^∞ f(v)dv = 1 en substituant u = v√(M/2RT) et en utilisant l\'intégrale gaussienne ∫₀^∞ u² e^(−u²) du = √π/4.',
      },
      notePlaceholder: 'À quoi ressemblerait f(v) pour un gaz très froid vs très chaud ? L\'aire sous la courbe change-t-elle ?',
    },
    es: {
      predict: [
        '¿Qué gas tiene la mayor velocidad media a 300 K — He o CO₂?',
        'Si doblas T, ¿en qué factor aumenta v_p?',
        '¿Por qué v_rms > v̄ > v_p? ¿Qué dice esto sobre la forma de f(v)?',
      ],
      breaks: [
        'Solo válido para gases ideales (no interactuantes) en equilibrio térmico.',
        'Las correcciones para gases reales (fuerzas intermoleculares) son importantes cerca del punto de ebullición.',
        'Masas molares de los pesos atómicos abreviados de la CIAAW 2024; el Ar tiene un rango isotópico inusualmente amplio (39,792–39,963 g/mol).',
        'La distribución es para velocidad traslacional; los grados de libertad de rotación y vibración no se muestran.',
      ],
      derive: [
        'f(v) se deriva de la distribución de velocidad en 3D: cada componente vx,vy,vz sigue una gaussiana. La distribución de velocidad se obtiene integrando sobre una capa esférica en el espacio de velocidades.',
        'v_p proviene de df/dv = 0. v_medio de ∫₀^∞ v·f(v)dv. v_rms de √(∫₀^∞ v²·f(v)dv), que equivale a √(3RT/M) via equipartición.',
      ],
      research: {
        questions: [
          '¿Cómo medirías la distribución de velocidades experimentalmente?',
          '¿A qué temperatura la velocidad media del N₂ coincide con la velocidad de escape de la Tierra (≈11,2 km/s)?',
        ],
        challenge: 'Demostrar que ∫₀^∞ f(v)dv = 1 sustituyendo u = v√(M/2RT) y usando la integral gaussiana ∫₀^∞ u² e^(−u²) du = √π/4.',
      },
      notePlaceholder: '¿Cómo se vería f(v) para un gas muy frío vs uno muy caliente? ¿Cambia el área bajo la curva?',
    },
    nl: {
      predict: [
        'Welk gas heeft de hoogste gemiddelde snelheid bij 300 K — He of CO₂?',
        'Als je T verdubbelt, met welke factor neemt v_p toe?',
        'Waarom geldt v_rms > v̄ > v_p? Wat zegt dit over de vorm van f(v)?',
      ],
      breaks: [
        'Alleen geldig voor ideale (niet-wisselwerkende) gassen in thermisch evenwicht.',
        'Correcties voor echte gassen (intermoleculaire krachten) zijn belangrijk nabij het kookpunt.',
        'Molaire massa\'s uit de afgekorte standaard atoomgewichten van CIAAW 2024; Ar heeft een ongewoon breed isotopengebied (39,792–39,963 g/mol).',
        'De verdeling geldt voor translatiesnelheid; rotationele en vibrationele vrijheidsgraden worden niet getoond.',
      ],
      derive: [
        'f(v) wordt afgeleid uit de 3D-snelheidsverdeling: elke component vx,vy,vz volgt een Gauss-verdeling. De snelheidsverdeling volgt uit integratie over een bolvormige schil in de snelheidsruimte.',
        'v_p komt uit df/dv = 0. v_gemiddeld uit ∫₀^∞ v·f(v)dv. v_rms uit √(∫₀^∞ v²·f(v)dv), wat via equipartitie √(3RT/M) geeft.',
      ],
      research: {
        questions: [
          'Hoe zou je de snelheidsverdeling experimenteel meten?',
          'Bij welke temperatuur stemt de gemiddelde snelheid van N₂ overeen met de ontsnappingssnelheid van de Aarde (≈11,2 km/s)?',
        ],
        challenge: 'Laat zien dat ∫₀^∞ f(v)dv = 1 door u = v√(M/2RT) te substitueren en de Gauss-integraal ∫₀^∞ u² e^(−u²) du = √π/4 te gebruiken.',
      },
      notePlaceholder: 'Hoe zou f(v) eruitzien voor een zeer koud versus een zeer heet gas? Verandert het oppervlak onder de curve?',
    },
  },

  'van-der-waals': {
    de: {
      predict: [
        'Was stellt der „S-förmige" Teil der subkritischen Isotherme physikalisch dar?',
        'Warum ist Z_c(VdW) = 0,375 eine universelle Konstante, unabhängig von a und b?',
        'Wie nähert sich die VdW-Isotherme für T_r → ∞ der idealen Gasisotherme an?',
      ],
      breaks: [
        'Die VdW-Gleichung ist qualitativ korrekt, aber quantitativ ungenau; Z_c = 0,375 überschätzt reale Gase (die meisten liegen bei 0,23–0,29).',
        'CO₂-a und b werden aus NIST-T_c und P_c über inverse Kritikalpunktbeziehungen abgeleitet — nicht direkt an PVT-Daten angepasst.',
        'Der subkritische „S-Loop" (VdW-Schleife) ist unphysikalisch; der wahre Gleichgewichtspfad ist horizontal (Maxwell-Flächengleichheitsregel), der hier nicht gezeigt wird.',
        'Bei sehr hohen Drücken oder sehr kleinem V_m versagt die VdW-Gleichung stark (b muss von V_m subtrahiert werden, nicht nur eine kleine Korrektur).',
      ],
      derive: [
        'Das Setzen von (∂P/∂V_m)_T = 0 und (∂²P/∂V_m²)_T = 0 am Kritikalpunkt ergibt V_c = 3b, T_c = 8a/(27Rb), P_c = a/(27b²).',
        'Z_c = P_c·V_c/(R·T_c) = (a/27b²)·3b / (R·8a/27Rb) = 3/8, unabhängig von a und b — das Gesetz der korrespondierenden Zustände.',
        'In reduzierten Variablen P_r, V_r, T_r hat die VdW-Gleichung keine freien Parameter.',
      ],
      research: {
        questions: [
          'Warum haben reale Gase Z_c < 0,375? Welche molekularen Effekte vermisst VdW?',
          'Wie verbessert die Peng-Robinson-Gleichung VdW für Kohlenwasserstoffe?',
        ],
        challenge: 'Wende die Maxwell-Flächengleichheitsregel an, um den Gleichgewichtsdampfdruck von CO₂ bei T_r = 0,9 aus der VdW-Gleichung zu finden.',
      },
      notePlaceholder: 'Vergleiche die T_r = 0,9-Isotherme mit T_r = 1,1. Wo erscheint die VdW-Schleife? Was bedeutet das?',
    },
    fr: {
      predict: [
        'Que représente physiquement la partie en « S » de l\'isotherme sous-critique ?',
        'Pourquoi Z_c(VdW) = 0,375 est-il une constante universelle, indépendante de a et b ?',
        'Pour T_r → ∞, comment l\'isotherme VdW se rapproche-t-elle de l\'isotherme du gaz parfait ?',
      ],
      breaks: [
        'L\'équation VdW est qualitativement correcte mais quantitativement inexacte ; Z_c = 0,375 surestime les gaz réels (la plupart sont dans 0,23–0,29).',
        'Les paramètres a et b du CO₂ sont dérivés de T_c et P_c NIST via les relations inverses au point critique — non ajustés directement aux données PVT.',
        'La « boucle en S » sous-critique (boucle VdW) est non physique ; le chemin d\'équilibre vrai est horizontal (règle des aires de Maxwell), non montré ici.',
        'À très haute pression ou très petit V_m, l\'équation VdW échoue fortement.',
      ],
      derive: [
        'Imposer (∂P/∂V_m)_T = 0 et (∂²P/∂V_m²)_T = 0 au point critique donne V_c = 3b, T_c = 8a/(27Rb), P_c = a/(27b²).',
        'Z_c = P_c·V_c/(R·T_c) = 3/8, indépendant de a et b — la loi des états correspondants.',
        'En variables réduites P_r, V_r, T_r, l\'équation VdW n\'a pas de paramètres libres.',
      ],
      research: {
        questions: [
          'Pourquoi les gaz réels ont-ils Z_c < 0,375 ? Quels effets moléculaires VdW manque-t-il ?',
          'Comment l\'équation de Peng-Robinson améliore-t-elle VdW pour les hydrocarbures ?',
        ],
        challenge: 'Appliquer la règle des aires égales de Maxwell pour trouver la pression de vapeur d\'équilibre du CO₂ à T_r = 0,9 à partir de l\'équation VdW.',
      },
      notePlaceholder: 'Comparer l\'isotherme T_r = 0,9 avec T_r = 1,1. Où apparaît la boucle VdW ? Que signifie-t-elle ?',
    },
    es: {
      predict: [
        '¿Qué representa físicamente la parte «en S» de la isoterma subcrítica?',
        '¿Por qué Z_c(VdW) = 0,375 es una constante universal, independiente de a y b?',
        'Para T_r → ∞, ¿cómo se aproxima la isoterma VdW a la isoterma del gas ideal?',
      ],
      breaks: [
        'La ecuación VdW es cualitativamente correcta pero cuantitativamente inexacta; Z_c = 0,375 sobreestima los gases reales (la mayoría se encuentran en 0,23–0,29).',
        'Los parámetros a y b del CO₂ se derivan del T_c y P_c del NIST mediante relaciones inversas del punto crítico, no ajustados directamente a datos PVT.',
        'El «lazo en S» subcrítico (lazo VdW) es no físico; el verdadero camino de equilibrio es horizontal (regla de áreas iguales de Maxwell), no mostrado aquí.',
        'A presiones muy altas o V_m muy pequeño, la ecuación VdW falla gravemente.',
      ],
      derive: [
        'Establecer (∂P/∂V_m)_T = 0 y (∂²P/∂V_m²)_T = 0 en el punto crítico da V_c = 3b, T_c = 8a/(27Rb), P_c = a/(27b²).',
        'Z_c = P_c·V_c/(R·T_c) = 3/8, independiente de a y b — la ley de estados correspondientes.',
        'En variables reducidas P_r, V_r, T_r, la ecuación VdW no tiene parámetros libres.',
      ],
      research: {
        questions: [
          '¿Por qué los gases reales tienen Z_c < 0,375? ¿Qué efectos moleculares omite VdW?',
          '¿Cómo mejora la ecuación de Peng-Robinson sobre VdW para hidrocarburos?',
        ],
        challenge: 'Aplica la regla de áreas iguales de Maxwell para encontrar la presión de vapor de equilibrio del CO₂ a T_r = 0,9 a partir de la ecuación VdW.',
      },
      notePlaceholder: 'Compara la isoterma T_r = 0,9 con T_r = 1,1. ¿Dónde aparece el lazo VdW? ¿Qué significa?',
    },
    nl: {
      predict: [
        'Wat stelt het «S-vormige» deel van de subcritische isotherm fysisch voor?',
        'Waarom is Z_c(VdW) = 0,375 een universele constante, onafhankelijk van a en b?',
        'Voor T_r → ∞, hoe benadert de VdW-isotherm de ideale-gasisotherm?',
      ],
      breaks: [
        'De VdW-vergelijking is kwalitatief correct maar kwantitatief onnauwkeurig; Z_c = 0,375 overschat echte gassen (de meeste liggen in 0,23–0,29).',
        'CO₂-a en b worden afgeleid uit NIST T_c en P_c via inverse kritische-puntrelaties — niet direct gefitst aan PVT-gegevens.',
        'De subcritische «S-lus» (VdW-lus) is niet-fysisch; het ware evenwichtspad is horizontaal (Maxwell gelijke-oppervlaktenregel), hier niet weergegeven.',
        'Bij zeer hoge drukken of zeer kleine V_m faalt de VdW-vergelijking sterk.',
      ],
      derive: [
        '(∂P/∂V_m)_T = 0 en (∂²P/∂V_m²)_T = 0 stellen bij het kritieke punt geeft V_c = 3b, T_c = 8a/(27Rb), P_c = a/(27b²).',
        'Z_c = P_c·V_c/(R·T_c) = 3/8, onafhankelijk van a en b — de wet van corresponderende toestanden.',
        'In gereduceerde variabelen P_r, V_r, T_r heeft de VdW-vergelijking geen vrije parameters.',
      ],
      research: {
        questions: [
          'Waarom hebben echte gassen Z_c < 0,375? Welke moleculaire effecten mist VdW?',
          'Hoe verbetert de Peng-Robinson-vergelijking VdW voor koolwaterstoffen?',
        ],
        challenge: 'Pas de Maxwell gelijke-oppervlaktenregel toe om de evenwichtsdampdruk van CO₂ bij T_r = 0,9 uit de VdW-vergelijking te vinden.',
      },
      notePlaceholder: 'Vergelijk de T_r = 0,9-isotherm met T_r = 1,1. Waar verschijnt de VdW-lus? Wat betekent dat?',
    },
  },

  'entropy-mixing': {
    de: {
      predict: [
        'Beginne mit zwei gleichen Komponenten. Füge eine dritte gleiche Komponente hinzu. Steigt oder fällt ΔS?',
        'Eine Komponente auf x=0,99 und eine Spur auf x=0,01 setzen. Ist die Mischungsentropie nahe der reinen oder der äquimolaren?',
        'Für ein ideales binäres System bei T=298 K: Wo liegt das Minimum von ΔG_mix? Warum findet Mischung spontan statt?',
        'Zwei Bechergläser mit reinem Stickstoff werden gemischt. Was ist ΔS? Warum ist das das Gibbs-Paradoxon?',
      ],
      breaks: [
        'Nur ideale Mischung: ΔH=0 wird angenommen. Reale Lösungen haben eine Mischungsenthalpie.',
        'Setzt unterscheidbare Spezies voraus. Das Mischen identischer Gase ergibt ΔS=0 (Gibbs-Paradoxon).',
        'Keine Druck- oder Volumeneffekte: Molvolumina werden als gleich angenommen.',
        'Temperaturunabhängig: Keine T-abhängige Korrektur durch reale Aktivitätskoeffizienten.',
      ],
      derive: [
        'Statistisch: S = k_B ln W, W = N!/(N₁!…Nₖ!) → ΔS/R = −Σ xᵢ ln xᵢ (Stirling).',
        'Thermodynamisch: Gas i expandiert von xᵢV auf V bei konstantem T,p. ΔSᵢ = nᵢR ln(1/xᵢ).',
        'Beide Ansätze liefern die gleiche Formel — unabhängige Überprüfung.',
        'Maximum: d/dxᵢ(−Σ xᵢ ln xᵢ) = 0 → xᵢ = 1/N. Max ΔS = R·ln N.',
      ],
      research: {
        questions: [
          'Warum erhöht ideale Mischung immer die Entropie? Beziehe es auf die Konkavität von −Σ xᵢ ln xᵢ.',
          'Wenn alle Komponenten identisch sind (Gibbs-Paradoxon), was sollte ΔS sein, und warum?',
        ],
        challenge: 'Leite ΔS_mix ausgehend vom Multinomialkoeffizienten W = N!/(N₁!N₂!…Nₖ!) ab.',
      },
      notePlaceholder: 'Warum ist ΔS_mix bei äquimolarer Zusammensetzung maximal?',
    },
    fr: {
      predict: [
        'Commencer avec deux composants égaux. En ajouter un troisième de fraction égale. ΔS augmente-t-il ou diminue-t-il ?',
        'Régler un composant à x=0,99 et une trace à x=0,01. L\'entropie de mélange est-elle proche du pur ou de l\'équimolaire ?',
        'Pour un binaire idéal à T=298 K, où se trouve le minimum de ΔG_mix ? Pourquoi le mélange se produit-il spontanément ?',
        'Deux béchers d\'azote pur sont mélangés. Quel est ΔS ? Pourquoi est-ce le paradoxe de Gibbs ?',
      ],
      breaks: [
        'Mélange idéal uniquement : ΔH=0 supposé. Les solutions réelles ont une enthalpie de mélange.',
        'Suppose des espèces distinguables. Mélanger des gaz identiques donne ΔS=0 (paradoxe de Gibbs).',
        'Pas d\'effets de pression ou de volume : volumes molaires supposés égaux.',
        'Indépendant de la température : pas de correction dépendant de T des coefficients d\'activité réels.',
      ],
      derive: [
        'Statistique : S = k_B ln W, W = N!/(N₁!…Nₖ!) → ΔS/R = −Σ xᵢ ln xᵢ (Stirling).',
        'Thermodynamique : le gaz i s\'étend de xᵢV à V à T,p constants. ΔSᵢ = nᵢR ln(1/xᵢ).',
        'Les deux donnent la même formule — vérification indépendante.',
        'Maximum : d/dxᵢ(−Σ xᵢ ln xᵢ) = 0 → xᵢ = 1/N. Max ΔS = R·ln N.',
      ],
      research: {
        questions: [
          'Pourquoi le mélange idéal augmente-t-il toujours l\'entropie ? Relier à la concavité de −Σ xᵢ ln xᵢ.',
          'Si tous les composants sont identiques (paradoxe de Gibbs), que doit valoir ΔS, et pourquoi ?',
        ],
        challenge: 'Dériver ΔS_mix en partant du coefficient multinomial W = N!/(N₁!N₂!…Nₖ!).',
      },
      notePlaceholder: 'Pourquoi ΔS_mix est-il maximal à la composition équimolaire ?',
    },
    es: {
      predict: [
        'Comienza con dos componentes iguales. Añade un tercero de fracción igual. ¿Aumenta o disminuye ΔS?',
        'Establece un componente en x=0,99 y una traza en x=0,01. ¿Es la entropía de mezcla cercana a la pura o a la equimolar?',
        'Para un binario ideal a T=298 K, ¿dónde está el mínimo de ΔG_mix? ¿Por qué ocurre la mezcla espontáneamente?',
        'Se mezclan dos vasos de nitrógeno puro. ¿Cuánto es ΔS? ¿Por qué esto es la paradoja de Gibbs?',
      ],
      breaks: [
        'Solo mezcla ideal: se asume ΔH=0. Las soluciones reales tienen entalpía de mezcla.',
        'Asume especies distinguibles. Mezclar gases idénticos da ΔS=0 (paradoja de Gibbs).',
        'Sin efectos de presión o volumen: se asumen volúmenes molares iguales.',
        'Independiente de la temperatura: sin corrección dependiente de T de los coeficientes de actividad reales.',
      ],
      derive: [
        'Estadístico: S = k_B ln W, W = N!/(N₁!…Nₖ!) → ΔS/R = −Σ xᵢ ln xᵢ (Stirling).',
        'Termodinámico: el gas i se expande de xᵢV a V a T,p constantes. ΔSᵢ = nᵢR ln(1/xᵢ).',
        'Ambos dan la misma fórmula — verificación independiente.',
        'Máximo: d/dxᵢ(−Σ xᵢ ln xᵢ) = 0 → xᵢ = 1/N. Max ΔS = R·ln N.',
      ],
      research: {
        questions: [
          '¿Por qué la mezcla ideal siempre aumenta la entropía? Relaciona con la concavidad de −Σ xᵢ ln xᵢ.',
          'Si todos los componentes son idénticos (paradoja de Gibbs), ¿qué debe valer ΔS, y por qué?',
        ],
        challenge: 'Deriva ΔS_mix partiendo del coeficiente multinomial W = N!/(N₁!N₂!…Nₖ!).',
      },
      notePlaceholder: '¿Por qué ΔS_mix es máximo en la composición equimolar?',
    },
    nl: {
      predict: [
        'Begin met twee gelijke componenten. Voeg een derde gelijke fractie toe. Neemt ΔS toe of af?',
        'Stel één component in op x=0,99 en een spoor op x=0,01. Is de mengentropie dichter bij puur of equimolair?',
        'Voor een ideaal binair systeem bij T=298 K, waar is het minimum van ΔG_mix? Waarom treedt menging spontaan op?',
        'Twee bekers met puur stikstof worden gemengd. Wat is ΔS? Waarom is dit de Gibbs-paradox?',
      ],
      breaks: [
        'Alleen ideale menging: ΔH=0 wordt aangenomen. Echte oplossingen hebben een mengingsenthalpie.',
        'Veronderstelt onderscheidbare soorten. Mengen van identieke gassen geeft ΔS=0 (Gibbs-paradox).',
        'Geen druk- of volumeeffecten: molaire volumes worden als gelijk aangenomen.',
        'Temperatuuronafhankelijk: geen T-afhankelijke correctie van echte activiteitscoëfficiënten.',
      ],
      derive: [
        'Statistisch: S = k_B ln W, W = N!/(N₁!…Nₖ!) → ΔS/R = −Σ xᵢ ln xᵢ (Stirling).',
        'Thermodynamisch: gas i expandeert van xᵢV naar V bij constant T,p. ΔSᵢ = nᵢR ln(1/xᵢ).',
        'Beide geven dezelfde formule — onafhankelijke verificatie.',
        'Maximum: d/dxᵢ(−Σ xᵢ ln xᵢ) = 0 → xᵢ = 1/N. Max ΔS = R·ln N.',
      ],
      research: {
        questions: [
          'Waarom verhoogt ideale menging de entropie altijd? Relateer aan de concaviteit van −Σ xᵢ ln xᵢ.',
          'Als alle componenten identiek zijn (Gibbs-paradox), wat moet ΔS dan zijn, en waarom?',
        ],
        challenge: 'Leid ΔS_mix af vanuit de multinomiale coëfficiënt W = N!/(N₁!N₂!…Nₖ!).',
      },
      notePlaceholder: 'Waarom is ΔS_mix maximaal bij equimolaire samenstelling?',
    },
  },

  'ising': {
    de: {
      predict: [
        'Von einem geordneten Zustand bei T < Tc starten. Was passiert mit |m| über viele Sweeps?',
        'Bei T ~ 0,5 Tc mit zufälligem Start (L=16, 400 Sweeps), welcher Bruchteil der Läufe friert in einem streifenförmigen metastabilen Zustand ein?',
      ],
      breaks: [
        'Metropolis ist in der Nähe von Tc langsam (kritisches Verlangsamen); der Wolff-Cluster-Algorithmus ist schneller, aber nicht implementiert.',
        'Etwa 4% der Läufe mit zufälligem Start bei T=0,5Tc frieren in einem streifenförmigen metastabilen Zustand mit |m|~0,078 ein.',
        'Endliche-Größen-Effekte: Ein L=32-Gitter stimmt nicht genau mit den Onsager-Ergebnissen für das unendliche Gitter überein.',
      ],
      derive: [
        'Bei T=0 richten sich alle Spins aus: E = -2NJ (jede Bindung einmal gezählt), |m| = 1.',
        'Onsager (1944) gab die exakte kritische Temperatur an.',
        'Yang (1952) gab die spontane Magnetisierung an.',
      ],
      research: {
        questions: [
          'Warum verlangsamt der Metropolis-Algorithmus in der Nähe von Tc?',
          'Wie vermeidet der Wolff-Cluster-Algorithmus das kritische Verlangsamen?',
        ],
        challenge: 'Leite die Onsager-Zustandssumme für das 2D-Ising-Modell auf einem endlichen Quadratgitter ab.',
      },
      notePlaceholder: 'Wie wirkt sich die endliche Gittergröße auf die Schärfe des Phasenübergangs aus?',
    },
    fr: {
      predict: [
        'Partir d\'un état ordonné à T < Tc. Que se passe-t-il pour |m| sur de nombreux balayages ?',
        'À T ~ 0,5 Tc avec départ aléatoire (L=16, 400 balayages), quelle fraction des runs gèle dans un état métastable rayé ?',
      ],
      breaks: [
        'Metropolis est lent près de Tc (ralentissement critique) ; l\'algorithme de cluster de Wolff est plus rapide mais non implémenté.',
        'Environ 4% des runs avec départ aléatoire à T=0,5Tc gèlent dans un état métastable rayé avec |m|~0,078.',
        'Effets de taille finie : le réseau L=32 ne correspond pas exactement aux résultats Onsager pour le réseau infini.',
      ],
      derive: [
        'À T=0, tous les spins s\'alignent : E = -2NJ (chaque liaison comptée une fois), |m| = 1.',
        'Onsager (1944) a donné la température critique exacte.',
        'Yang (1952) a donné la magnétisation spontanée.',
      ],
      research: {
        questions: [
          'Pourquoi l\'algorithme de Metropolis ralentit-il près de Tc ?',
          'Comment l\'algorithme de cluster de Wolff évite-t-il le ralentissement critique ?',
        ],
        challenge: 'Dériver la fonction de partition d\'Onsager pour le modèle d\'Ising 2D sur un réseau carré fini.',
      },
      notePlaceholder: 'Comment la taille finie du réseau affecte-t-elle la netteté de la transition de phase ?',
    },
    es: {
      predict: [
        'Comenzar desde un estado ordenado en T < Tc. ¿Qué ocurre con |m| a lo largo de muchos barridos?',
        'En T ~ 0,5 Tc con inicio aleatorio (L=16, 400 barridos), ¿qué fracción de las ejecuciones se congela en un estado metaestable en franjas?',
      ],
      breaks: [
        'Metropolis es lento cerca de Tc (ralentización crítica); el algoritmo de clúster de Wolff es más rápido pero no está implementado.',
        'Aproximadamente el 4% de las ejecuciones con inicio aleatorio en T=0,5Tc se congela en un estado metaestable en franjas con |m|~0,078.',
        'Efectos de tamaño finito: la red L=32 no coincide exactamente con los resultados de Onsager para la red infinita.',
      ],
      derive: [
        'En T=0, todos los espines se alinean: E = -2NJ (cada enlace contado una vez), |m| = 1.',
        'Onsager (1944) dio la temperatura crítica exacta.',
        'Yang (1952) dio la magnetización espontánea.',
      ],
      research: {
        questions: [
          '¿Por qué el algoritmo de Metropolis se ralentiza cerca de Tc?',
          '¿Cómo evita el algoritmo de clúster de Wolff la ralentización crítica?',
        ],
        challenge: 'Deriva la función de partición de Onsager para el modelo de Ising 2D en una red cuadrada finita.',
      },
      notePlaceholder: '¿Cómo afecta el tamaño finito de la red a la nitidez de la transición de fase?',
    },
    nl: {
      predict: [
        'Starten vanuit een geordende toestand bij T < Tc. Wat gebeurt er met |m| over vele sweeps?',
        'Bij T ~ 0,5 Tc met willekeurige start (L=16, 400 sweeps), welke fractie van de runs bevriest in een gestreepte metastabiele toestand?',
      ],
      breaks: [
        'Metropolis is traag nabij Tc (kritische vertraging); het Wolff-clusteralgoritme is sneller maar niet geïmplementeerd.',
        'Ongeveer 4% van de willekeurige-start-runs bij T=0,5Tc bevriest in een gestreepte metastabiele toestand met |m|~0,078.',
        'Eindige-grootteeffecten: het L=32-rooster stemt niet exact overeen met de Onsager-resultaten voor het oneindige rooster.',
      ],
      derive: [
        'Bij T=0 richten alle spins zich uit: E = -2NJ (elke binding eenmaal geteld), |m| = 1.',
        'Onsager (1944) gaf de exacte kritieke temperatuur.',
        'Yang (1952) gaf de spontane magnetisatie.',
      ],
      research: {
        questions: [
          'Waarom vertraagt het Metropolis-algoritme nabij Tc?',
          'Hoe vermijdt het Wolff-clusteralgoritme kritieke vertraging?',
        ],
        challenge: 'Leid de Onsager-partitiefunctie af voor het 2D-Ising-model op een eindig vierkant rooster.',
      },
      notePlaceholder: 'Hoe beïnvloedt de eindige roostergrootte de scherpte van de faseovergang?',
    },
  },

  'ising-scaling': {
    de: {
      predict: [
        'Was ist der Binder-Kumulant U bei Tc für großes L?',
        'Wie skaliert ⟨|m|⟩ mit L bei Tc?',
        'Warum gilt ⟨m⟩=0 aus Symmetriegründen, selbst unterhalb von Tc?',
      ],
      breaks: [
        'Exakte Aufzählung nur für kleines L durchführbar (L=4: 2^16 Zustände).',
        'Yang-Formel gilt für unendliches L; endliches L ergibt eine scheinbar größere M in der Nähe von Tc.',
        'U* ~ 0,61 bei Tc (Kamieniarz-Blote 1993, zitiert nicht abgerufen, NICHT VERIFIZIERT).',
        'beta=1/8 ist der exakte 2D-Ising-Exponent (Onsager/Yang); keine Molekularfeld- oder Endliche-Größen-beta-Behauptung.',
      ],
      derive: [
        'Tc: sinh(2K_c)=1, K_c=J/kT_c, also Tc=2J/(k*ln(1+sqrt(2))).',
        'Yang: M=(1-sinh^{-4}(2K))^{1/8} für T<Tc, M=0 für T>Tc.',
        'Binder: U=1-⟨m^4⟩/(3⟨m^2⟩^2); universell bei Tc, U*~0,61.',
        'Endliche-Größen-Skalierung: ⟨|m|⟩~L^{-beta/nu} f((T-Tc)*L^{1/nu}); bei Tc, ⟨|m|⟩~L^{-1/8}.',
      ],
      research: {
        questions: [
          'Warum ist das 2D-Ising-Modell exakt lösbar, das 3D-Modell jedoch nicht?',
          'Was ist der Vorteil des Wolff-Algorithmus gegenüber Metropolis in der Nähe von Tc?',
        ],
        challenge: 'Leite Tc aus der Selbst-Dualität des 2D-Ising-Modells auf einem quadratischen Gitter ab.',
      },
      notePlaceholder: 'Vergleiche ⟨|m|⟩·L^(1/8) für L=4 und L=8 bei Tc. Sind sie ähnlich?',
    },
    fr: {
      predict: [
        'Quel est le cumulant de Binder U à Tc pour grand L ?',
        'Comment ⟨|m|⟩ s\'échelonne-t-il avec L à Tc ?',
        'Pourquoi ⟨m⟩=0 par symétrie, même en dessous de Tc ?',
      ],
      breaks: [
        'L\'énumération exacte n\'est faisable que pour petit L (L=4 : 2^16 états).',
        'La formule de Yang est pour L infini ; L fini donne un M apparent plus grand près de Tc.',
        'U* ~ 0,61 à Tc (Kamieniarz-Blote 1993, cité non récupéré, NON VÉRIFIÉ).',
        'beta=1/8 est l\'exposant exact du modèle d\'Ising 2D (Onsager/Yang) ; pas de revendication sur beta en champ moyen ou taille finie.',
      ],
      derive: [
        'Tc : sinh(2K_c)=1, K_c=J/kT_c, donc Tc=2J/(k*ln(1+sqrt(2))).',
        'Yang : M=(1-sinh^{-4}(2K))^{1/8} pour T<Tc, M=0 pour T>Tc.',
        'Binder : U=1-⟨m^4⟩/(3⟨m^2⟩^2) ; universel à Tc, U*~0,61.',
        'Mise à l\'échelle taille finie : ⟨|m|⟩~L^{-beta/nu} f((T-Tc)*L^{1/nu}) ; à Tc, ⟨|m|⟩~L^{-1/8}.',
      ],
      research: {
        questions: [
          'Pourquoi le modèle d\'Ising 2D est-il exactement soluble mais pas le 3D ?',
          'Quel est l\'avantage de l\'algorithme de Wolff sur Metropolis près de Tc ?',
        ],
        challenge: 'Dériver Tc à partir de l\'auto-dualité du modèle d\'Ising 2D sur un réseau carré.',
      },
      notePlaceholder: 'Comparer ⟨|m|⟩·L^(1/8) pour L=4 et L=8 à Tc. Sont-ils similaires ?',
    },
    es: {
      predict: [
        '¿Cuál es el cumulante de Binder U en Tc para L grande?',
        '¿Cómo escala ⟨|m|⟩ con L en Tc?',
        '¿Por qué ⟨m⟩=0 por simetría, incluso por debajo de Tc?',
      ],
      breaks: [
        'La enumeración exacta solo es factible para L pequeño (L=4: 2^16 estados).',
        'La fórmula de Yang es para L infinito; L finito da una M aparente mayor cerca de Tc.',
        'U* ~ 0,61 en Tc (Kamieniarz-Blote 1993, citado no recuperado, SIN VERIFICAR).',
        'beta=1/8 es el exponente exacto del modelo de Ising 2D (Onsager/Yang); sin afirmación de campo medio o exponente de tamaño finito.',
      ],
      derive: [
        'Tc: sinh(2K_c)=1, K_c=J/kT_c, por lo que Tc=2J/(k*ln(1+sqrt(2))).',
        'Yang: M=(1-sinh^{-4}(2K))^{1/8} para T<Tc, M=0 para T>Tc.',
        'Binder: U=1-⟨m^4⟩/(3⟨m^2⟩^2); universal en Tc, U*~0,61.',
        'Escalado de tamaño finito: ⟨|m|⟩~L^{-beta/nu} f((T-Tc)*L^{1/nu}); en Tc, ⟨|m|⟩~L^{-1/8}.',
      ],
      research: {
        questions: [
          '¿Por qué el modelo de Ising 2D es exactamente soluble pero el 3D no?',
          '¿Cuál es la ventaja del algoritmo de Wolff sobre Metropolis cerca de Tc?',
        ],
        challenge: 'Deriva Tc a partir de la auto-dualidad del modelo de Ising 2D en una red cuadrada.',
      },
      notePlaceholder: 'Compara ⟨|m|⟩·L^(1/8) para L=4 y L=8 en Tc. ¿Son similares?',
    },
    nl: {
      predict: [
        'Wat is de Binder-cumulant U bij Tc voor grote L?',
        'Hoe schaalt ⟨|m|⟩ met L bij Tc?',
        'Waarom is ⟨m⟩=0 door symmetrie, zelfs onder Tc?',
      ],
      breaks: [
        'Exacte opsomming alleen haalbaar voor kleine L (L=4: 2^16 toestanden).',
        'Yang-formule is voor oneindig L; eindig L geeft een grotere schijnbare M nabij Tc.',
        'U* ~ 0,61 bij Tc (Kamieniarz-Blote 1993, geciteerd niet opgehaald, NIET GEVERIFIEERD).',
        'beta=1/8 is de exacte 2D-Ising-exponent (Onsager/Yang); geen gemiddeld-veld- of eindige-grootte-beta-claim.',
      ],
      derive: [
        'Tc: sinh(2K_c)=1, K_c=J/kT_c, dus Tc=2J/(k*ln(1+sqrt(2))).',
        'Yang: M=(1-sinh^{-4}(2K))^{1/8} voor T<Tc, M=0 voor T>Tc.',
        'Binder: U=1-⟨m^4⟩/(3⟨m^2⟩^2); universeel bij Tc, U*~0,61.',
        'Eindige-grootteschaling: ⟨|m|⟩~L^{-beta/nu} f((T-Tc)*L^{1/nu}); bij Tc, ⟨|m|⟩~L^{-1/8}.',
      ],
      research: {
        questions: [
          'Waarom is het 2D-Ising-model exact oplosbaar maar het 3D-model niet?',
          'Wat is het voordeel van het Wolff-algoritme ten opzichte van Metropolis nabij Tc?',
        ],
        challenge: 'Leid Tc af uit de zelfdualiteit van het 2D-Ising-model op een vierkant rooster.',
      },
      notePlaceholder: 'Vergelijk ⟨|m|⟩·L^(1/8) voor L=4 en L=8 bij Tc. Zijn ze vergelijkbaar?',
    },
  },

  'equilibrium': {
    de: {
      predict: [
        'Katalysator einschalten. Ändert sich die endgültige Menge an C, oder nur die Geschwindigkeit, mit der man dorthin gelangt?',
        'Diese Reaktion gibt Wärme ab (ΔH < 0). Erhitzen. Endet man mit mehr oder weniger C?',
        'Sobald sich alles eingependelt hat, „A hinzufügen" drücken. In welche Richtung verschiebt es sich, und ändert sich K?',
      ],
      breaks: [
        'Echte Reaktionen verlaufen meist in mehreren Schritten, und das Geschwindigkeitsgesetz muss gemessen werden. Es kann nicht von der ausgeglichenen Gleichung abgelesen werden.',
        'Das Modell nimmt eine gut gemischte Lösung bei konstanter Temperatur mit idealem Verhalten an. Bei hohen Konzentrationen ersetzen Chemiker Konzentrationen durch Aktivitäten.',
      ],
      derive: [
        'Moleküle reagieren, wenn sie zusammenstoßen. Die Anzahl der A–B-Kollisionen skaliert mit der Anzahl der jeweiligen Teilchen.',
        'Nur Kollisionen mit genug Energie, um die Barriere zu überwinden, zählen. Der Anteil dieser energetischen Moleküle folgt dem Boltzmann-Faktor.',
        'Die Rückreaktion klettert von der Produktseite, daher ist ihre Barriere um die freigesetzte Energie höher.',
        'Gleichgewicht bedeutet nicht, dass die Reaktion gestoppt ist. Beide Richtungen laufen mit der gleichen Rate.',
        'Teile die beiden Arrhenius-Gleichungen. Ein Katalysator senkt beide Barrieren gleichmäßig, sodass er sich in K heraushebt. Temperatur hebt sich nur heraus, wenn ΔH = 0.',
        'Dieses Labor löst die Ratengleichungen mit einem rückwärts-impliziten Euler-Schritt, der auch bei extrem schnellen Reaktionen stabil bleibt.',
      ],
      research: {
        questions: [
          'Warum kann ein Katalysator eine Reaktion niemals über das Gleichgewicht hinaus treiben? Was würde das für die Energieerhaltung bedeuten?',
          'Lebende Zellen halten viele Reaktionen absichtlich weit vom Gleichgewicht entfernt. Wie bezahlen sie dafür?',
        ],
        challenge: 'Füge einen zweiten Schritt C ⇌ D hinzu und plotte alle vier Spezies. Finde Einstellungen, bei denen C steigt und dann fällt: So verhält sich ein Reaktionsintermediat.',
      },
      notePlaceholder: 'Ein Katalysator verändert … aber nicht … weil…',
    },
    fr: {
      predict: [
        'Activer le catalyseur. La quantité finale de C change-t-elle, ou seulement la vitesse pour y parvenir ?',
        'Cette réaction libère de la chaleur (ΔH < 0). La chauffer. Finira-t-on avec plus ou moins de C ?',
        'Une fois stabilisé, appuyer sur « Ajouter A ». Dans quelle direction se déplace-t-il, et K change-t-il ?',
      ],
      breaks: [
        'Les réactions réelles passent généralement par plusieurs étapes, et la loi de vitesse doit être mesurée. Elle ne peut pas être lue directement sur l\'équation équilibrée.',
        'Le modèle suppose une solution bien mélangée à température constante avec comportement idéal. À hautes concentrations, les chimistes remplacent les concentrations par des activités.',
      ],
      derive: [
        'Les molécules réagissent lorsqu\'elles entrent en collision. Le nombre de collisions A–B est proportionnel aux quantités de chacun.',
        'Seules les collisions avec suffisamment d\'énergie pour franchir la barrière comptent. La fraction de molécules assez énergétiques suit le facteur de Boltzmann.',
        'La réaction inverse remonte depuis le côté produit, donc sa barrière est plus haute de l\'énergie libérée.',
        'L\'équilibre ne signifie pas que la réaction est arrêtée. Les deux sens avancent au même taux.',
        'Diviser les deux équations d\'Arrhenius. Un catalyseur abaisse les deux barrières également, donc il se simplifie dans K. La température ne se simplifie que lorsque ΔH = 0.',
        'Ce laboratoire résout les équations de vitesse avec un pas d\'Euler arrière (implicite), qui reste stable même lorsque la réaction est extrêmement rapide.',
      ],
      research: {
        questions: [
          'Pourquoi un catalyseur ne peut-il jamais pousser une réaction au-delà de l\'équilibre ? Qu\'est-ce que cela signifierait pour la conservation de l\'énergie ?',
          'Les cellules vivantes maintiennent de nombreuses réactions loin de l\'équilibre exprès. Comment paient-elles pour cela ?',
        ],
        challenge: 'Ajouter une deuxième étape C ⇌ D et tracer les quatre espèces. Trouver des paramètres où C monte puis descend : c\'est ainsi que se comportent les intermédiaires réactionnels.',
      },
      notePlaceholder: 'Un catalyseur change … mais pas … parce que…',
    },
    es: {
      predict: [
        'Activa el catalizador. ¿Cambia la cantidad final de C, o solo la rapidez con que se llega allí?',
        'Esta reacción libera calor (ΔH < 0). Caliéntala. ¿Terminarás con más o menos C?',
        'Una vez que se ha estabilizado, presiona «Añadir A». ¿En qué dirección se desplaza, y cambia K?',
      ],
      breaks: [
        'Las reacciones reales suelen transcurrir en varios pasos, y la ley de velocidad debe medirse. No se puede leer de la ecuación balanceada.',
        'El modelo asume una solución bien mezclada a temperatura constante con comportamiento ideal. A altas concentraciones los químicos reemplazan concentraciones por actividades.',
      ],
      derive: [
        'Las moléculas reaccionan cuando chocan. El número de colisiones A–B escala con cuántas hay de cada una.',
        'Solo cuentan las colisiones con suficiente energía para cruzar la barrera. La fracción de moléculas tan energéticas sigue el factor de Boltzmann.',
        'La reacción inversa sube desde el lado del producto, por lo que su barrera es mayor en la energía liberada.',
        'El equilibrio no significa que la reacción se haya detenido. Ambas direcciones corren a la misma velocidad.',
        'Divide las dos ecuaciones de Arrhenius. Un catalizador baja ambas barreras igualmente, por lo que se cancela en K. La temperatura solo se cancela cuando ΔH = 0.',
        'Este laboratorio resuelve las ecuaciones de velocidad con un paso de Euler implícito hacia atrás, que permanece estable incluso cuando la reacción es extremadamente rápida.',
      ],
      research: {
        questions: [
          '¿Por qué un catalizador nunca puede llevar una reacción más allá del equilibrio? ¿Qué significaría eso para la conservación de energía?',
          'Las células vivas mantienen muchas reacciones lejos del equilibrio a propósito. ¿Cómo lo pagan?',
        ],
        challenge: 'Añade un segundo paso C ⇌ D y traza las cuatro especies. Encuentra ajustes donde C sube y luego baja: así se comportan los intermediarios de reacción.',
      },
      notePlaceholder: 'Un catalizador cambia … pero no … porque…',
    },
    nl: {
      predict: [
        'Zet de katalysator aan. Verandert de uiteindelijke hoeveelheid C, of alleen de snelheid waarmee je daar komt?',
        'Deze reactie geeft warmte af (ΔH < 0). Verhit het. Eindigt men met meer of minder C?',
        'Zodra het tot rust is gekomen, druk op «A toevoegen». In welke richting verschuift het, en verandert K?',
      ],
      breaks: [
        'Echte reacties verlopen meestal in meerdere stappen, en de snelheidswet moet worden gemeten. Ze kan niet worden afgelezen van de gebalanceerde vergelijking.',
        'Het model neemt een goed gemengde oplossing bij constante temperatuur met ideaal gedrag aan. Bij hoge concentraties vervangen chemici concentraties door activiteiten.',
      ],
      derive: [
        'Moleculen reageren wanneer ze botsen. Het aantal A–B-botsingen schaalt met hoeveel er van elk zijn.',
        'Alleen botsingen met genoeg energie om de barrière te passeren tellen mee. De fractie moleculen die zo energetisch is volgt de Boltzmann-factor.',
        'De terugwaartse reactie klimt op vanuit de productzijde, dus de barrière is hoger met de vrijgekomen energie.',
        'Evenwicht betekent niet dat de reactie is gestopt. Beide richtingen lopen met dezelfde snelheid.',
        'Deel de twee Arrhenius-vergelijkingen. Een katalysator verlaagt beide barrières gelijk, zodat hij wegvalt in K. Temperatuur valt alleen weg wanneer ΔH = 0.',
        'Dit lab lost de snelheidsvergelijkingen op met een achterwaartse (impliciete) Euler-stap, die stabiel blijft zelfs wanneer de reactie extreem snel is.',
      ],
      research: {
        questions: [
          'Waarom kan een katalysator een reactie nooit voorbij het evenwicht drijven? Wat zou dat betekenen voor energiebehoud?',
          'Levende cellen houden veel reacties bewust ver van het evenwicht. Hoe betalen ze daarvoor?',
        ],
        challenge: 'Voeg een tweede stap C ⇌ D toe en plot alle vier soorten. Vind instellingen waarbij C stijgt dan daalt: zo gedragen reactie-intermediairen zich.',
      },
      notePlaceholder: 'Een katalysator verandert … maar niet … omdat…',
    },
  },

  'titration': {
    de: {
      predict: [
        'Für eine Starksäure-Titration: Was ist der pH-Wert am Äquivalenzpunkt?',
        'Warum ist der pH am Halbäquivalenzpunkt gleich pKa für eine schwache Säure?',
        'Welchen Indikator würdest du für eine Essigsäure-Titration verwenden?',
      ],
      breaks: [
        'Nur einprotonige Säuren (ein pKa). Mehrprotonige Säuren werden nicht modelliert.',
        'Temperatur fest bei 25°C. Kw ändert sich erheblich mit der Temperatur.',
        'Aktivitätskorrekturen (Ionenstärke) werden vernachlässigt; Abweichungen treten über ~0,5 mol/L auf.',
      ],
      derive: [
        'Die Ladungsbilanz erfordert: [H⁺] + [Kation] = [A⁻] + [OH⁻] an jedem Punkt der Titration.',
        'Für schwache Säure: [A⁻] = Ca·Ka/(h+Ka) wobei h=[H⁺]. Das Lösen nach h ergibt den exakten pH.',
        'Am Halbäquivalenzpunkt gilt [HA] = [A⁻], also Ka = [H⁺] und pH = pKa (Henderson–Hasselbalch-Grenzwert).',
      ],
      research: {
        questions: [
          'Warum hat Kohlensäure zwei pKa-Werte? Was entspricht jedem?',
          'Wie widersetzt sich ein Puffer pH-Änderungen? Was ist seine Kapazität?',
        ],
        challenge: 'Erweitere das Modell auf zweiprotonige Säuren (zwei Ka-Werte) und vergleiche mit den H₂CO₃-Daten.',
      },
      notePlaceholder: 'Vergleiche den pH am Äquivalenzpunkt für starke vs. schwache Säure…',
    },
    fr: {
      predict: [
        'Pour une titration d\'acide fort, quel est le pH au point d\'équivalence ?',
        'Pourquoi le pH au demi-point d\'équivalence est-il égal à pKa pour un acide faible ?',
        'Quel indicateur utiliseriez-vous pour une titration d\'acide acétique ?',
      ],
      breaks: [
        'Acides monoprotiques uniquement (un seul pKa). Les acides polyprotiques ne sont pas modélisés.',
        'Température fixée à 25°C. Kw change significativement avec la température.',
        'Les corrections d\'activité (force ionique) sont négligées ; des déviations apparaissent au-dessus de ~0,5 mol/L.',
      ],
      derive: [
        'La balance des charges exige : [H⁺] + [cation] = [A⁻] + [OH⁻] en tout point de la titration.',
        'Pour l\'acide faible : [A⁻] = Ca·Ka/(h+Ka) où h=[H⁺]. La résolution pour h donne le pH exact.',
        'Au demi-point d\'équivalence, [HA] = [A⁻], donc Ka = [H⁺] et pH = pKa (limite Henderson–Hasselbalch).',
      ],
      research: {
        questions: [
          'Pourquoi l\'acide carbonique a-t-il deux valeurs de pKa ? À quoi correspond chacune ?',
          'Comment un tampon résiste-t-il aux variations de pH ? Quelle est sa capacité ?',
        ],
        challenge: 'Étendre le modèle aux acides diprotiques (deux valeurs de Ka) et comparer aux données de H₂CO₃.',
      },
      notePlaceholder: 'Comparer le pH au point d\'équivalence pour un acide fort vs faible…',
    },
    es: {
      predict: [
        '¿Cuál es el pH en el punto de equivalencia para una titulación de ácido fuerte?',
        '¿Por qué el pH en el semipunto de equivalencia es igual a pKa para un ácido débil?',
        '¿Qué indicador usarías para una titulación de ácido acético?',
      ],
      breaks: [
        'Solo ácidos monopróticos (un único pKa). Los ácidos polipróticos no están modelados.',
        'Temperatura fija a 25°C. Kw cambia significativamente con la temperatura.',
        'Las correcciones de actividad (fuerza iónica) se ignoran; las desviaciones aparecen por encima de ~0,5 mol/L.',
      ],
      derive: [
        'El balance de carga requiere: [H⁺] + [catión] = [A⁻] + [OH⁻] en cualquier punto de la titulación.',
        'Para ácido débil: [A⁻] = Ca·Ka/(h+Ka) donde h=[H⁺]. Resolver para h da el pH exacto.',
        'En el semipunto de equivalencia, [HA] = [A⁻], por lo que Ka = [H⁺] y pH = pKa (límite Henderson–Hasselbalch).',
      ],
      research: {
        questions: [
          '¿Por qué el ácido carbónico tiene dos valores de pKa? ¿A qué corresponde cada uno?',
          '¿Cómo resiste un tampón los cambios de pH? ¿Cuál es su capacidad?',
        ],
        challenge: 'Extiende el modelo a ácidos dipróticos (dos valores de Ka) y compara con los datos de H₂CO₃.',
      },
      notePlaceholder: 'Compara el pH en el punto de equivalencia para ácido fuerte vs. débil…',
    },
    nl: {
      predict: [
        'Voor een titratie van een sterk zuur, wat is de pH op het equivalentiepunt?',
        'Waarom is de pH bij het half-equivalentiepunt gelijk aan pKa voor een zwak zuur?',
        'Welke indicator zou je gebruiken voor een titratie van azijnzuur?',
      ],
      breaks: [
        'Alleen mono-protische zuren (één pKa). Poly-protische zuren worden niet gemodelleerd.',
        'Temperatuur vast op 25°C. Kw verandert aanzienlijk met temperatuur.',
        'Activiteitscorrecties (ionsterkte) worden verwaarloosd; afwijkingen treden op boven ~0,5 mol/L.',
      ],
      derive: [
        'Ladingsbalans vereist: [H⁺] + [kation] = [A⁻] + [OH⁻] op elk punt in de titratie.',
        'Voor zwak zuur: [A⁻] = Ca·Ka/(h+Ka) waarbij h=[H⁺]. Oplossen naar h geeft exacte pH.',
        'Op het half-equivalentiepunt geldt [HA] = [A⁻], dus Ka = [H⁺] en pH = pKa (Henderson–Hasselbalch-limiet).',
      ],
      research: {
        questions: [
          'Waarom heeft koolzuur twee pKa-waarden? Wat correspondeert met elk?',
          'Hoe weerstaat een buffer pH-veranderingen? Wat is de buffercapaciteit?',
        ],
        challenge: 'Breid het model uit naar diprotische zuren (twee Ka-waarden) en vergelijk met de H₂CO₃-gegevens.',
      },
      notePlaceholder: 'Vergelijk de pH op het equivalentiepunt voor sterk vs. zwak zuur…',
    },
  },

  'buffers': {
    de: {
      predict: [
        'Bei welchem pH puffert Essigsäure am besten? Warum genau an diesem Punkt und nicht anderswo?',
        'Phosphorsäure hat drei pKa-Werte. Wie viele β-Peaks erscheinen, und wo?',
        'Was passiert mit β, wenn die Gesamtkonzentration C steigt? Warum?',
      ],
      breaks: [
        'Aktivitätskoeffizienten werden ignoriert (verdünnte Lösungsannahme, I → 0).',
        'pKa-Werte gelten für 25°C, 1 atm. Sie verschieben sich mit Temperatur und Ionenstärke.',
        'Das Modell behandelt Kohlensäure als einfaches zweiprotisches System; die CO₂(aq) + H₂O ⇌ H₂CO₃-Hydratationskinetik wird nicht modelliert.',
      ],
      derive: [
        'Schreibe die n Gleichgewichtskonstanten Ka₁…Kaₙ für sukzessive Deprotonierung auf.',
        'Massenbilanz: C = Σ_k [HA_k]. Jeden Term durch D teilen, um den Anteil α_k zu erhalten.',
        'Pufferkapazität β = −d[B]/d(pH) bei konstantem Volumen = 2.303·(h + Kw/h + C·Var).',
        'β hat Maxima, wo die Ladungsvarianz maximiert wird — immer bei einem pKa für eine einprotonige Säure.',
      ],
      research: {
        questions: [
          'Können zwei überlappende pKas β über einen größeren pH-Bereich erhöhen als ein einzelner?',
          'Der Bikarbonatpuffer im Blut arbeitet nahe pKa2=10,3, weit vom Blut-pH 7,4 entfernt. Warum ist er dennoch wirksam?',
        ],
        challenge: 'Überprüfe numerisch, dass die Varianzformel und die Ableitung −d[B]/d(pH) identische β-Kurven liefern.',
      },
      notePlaceholder: 'Wie breit ist der nützliche Pufferbereich (β > β_max/2) für jede Säure?',
    },
    fr: {
      predict: [
        'À quel pH l\'acide acétique tamponne-t-il le mieux ? Pourquoi à ce point précis et pas ailleurs ?',
        'L\'acide phosphorique a trois valeurs de pKa. Combien de pics β apparaissent, et où ?',
        'Que se passe-t-il pour β lorsque la concentration totale C augmente ? Pourquoi ?',
      ],
      breaks: [
        'Les coefficients d\'activité sont ignorés (hypothèse de solution diluée, I → 0).',
        'Les valeurs de pKa sont pour 25°C, 1 atm. Elles changent avec la température et la force ionique.',
        'Le modèle traite l\'acide carbonique comme un simple système diprotique ; la cinétique d\'hydratation CO₂(aq) + H₂O ⇌ H₂CO₃ n\'est pas modélisée.',
      ],
      derive: [
        'Écrire les n constantes d\'équilibre Ka₁…Kaₙ pour les déprotonations successives.',
        'Bilan de masse : C = Σ_k [HA_k]. Diviser chaque terme par D pour obtenir la fraction α_k.',
        'Capacité tampon β = −d[B]/d(pH) à volume constant = 2.303·(h + Kw/h + C·Var).',
        'β atteint ses maxima où la variance de charge est maximisée — toujours à un pKa pour un acide monoprotique.',
      ],
      research: {
        questions: [
          'Deux pKa qui se chevauchent peuvent-ils augmenter β sur une plage de pH plus large qu\'un seul ?',
          'Le tampon bicarbonate dans le sang fonctionne près de pKa2=10,3, loin du pH sanguin 7,4. Pourquoi est-il encore efficace ?',
        ],
        challenge: 'Vérifier numériquement que la formule de variance et la dérivée −d[B]/d(pH) donnent des courbes β identiques.',
      },
      notePlaceholder: 'Quelle est la largeur de la plage tampon utile (β > β_max/2) pour chaque acide ?',
    },
    es: {
      predict: [
        '¿A qué pH tamponiza mejor el ácido acético? ¿Por qué en ese punto y no en otro?',
        'El ácido fosfórico tiene tres valores de pKa. ¿Cuántos picos de β aparecen, y dónde?',
        '¿Qué ocurre con β al aumentar la concentración total C? ¿Por qué?',
      ],
      breaks: [
        'Los coeficientes de actividad son ignorados (suposición de solución diluida, I → 0).',
        'Los valores de pKa son para 25°C, 1 atm. Cambian con la temperatura y la fuerza iónica.',
        'El modelo trata el ácido carbónico como un simple sistema diprótico; la cinética de hidratación CO₂(aq) + H₂O ⇌ H₂CO₃ no está modelada.',
      ],
      derive: [
        'Escribe las n constantes de equilibrio Ka₁…Kaₙ para la desprotonación sucesiva.',
        'Balance de masa: C = Σ_k [HA_k]. Dividir cada término por D para obtener la fracción α_k.',
        'Capacidad de tampón β = −d[B]/d(pH) a volumen constante = 2.303·(h + Kw/h + C·Var).',
        'β tiene máximos donde se maximiza la varianza de carga — siempre en un pKa para un ácido monoprótico.',
      ],
      research: {
        questions: [
          '¿Pueden dos pKas solapados aumentar β sobre un rango de pH más amplio que uno solo?',
          'El tampón bicarbonato en la sangre opera cerca de pKa2=10,3, lejos del pH sanguíneo 7,4. ¿Por qué sigue siendo efectivo?',
        ],
        challenge: 'Verificar numéricamente que la fórmula de varianza y la derivada −d[B]/d(pH) producen curvas β idénticas.',
      },
      notePlaceholder: '¿Cuán amplio es el rango de tamponización útil (β > β_max/2) para cada ácido?',
    },
    nl: {
      predict: [
        'Bij welke pH buffert azijnzuur het beste? Waarom precies op dat punt en niet elders?',
        'Fosforzuur heeft drie pKa-waarden. Hoeveel β-pieken verschijnen er, en waar?',
        'Wat gebeurt er met β wanneer de totale concentratie C toeneemt? Waarom?',
      ],
      breaks: [
        'Activiteitscoëfficiënten worden genegeerd (verdunde oplossing aanname, I → 0).',
        'pKa-waarden zijn voor 25°C, 1 atm. Ze verschuiven met temperatuur en ionsterkte.',
        'Het model behandelt koolzuur als een eenvoudig diprotisch systeem; de CO₂(aq) + H₂O ⇌ H₂CO₃ hydratiekinetiek wordt niet gemodelleerd.',
      ],
      derive: [
        'Schrijf de n evenwichtsconstanten Ka₁…Kaₙ op voor opeenvolgende deprotonering.',
        'Massabalans: C = Σ_k [HA_k]. Deel elk lid door D om fractie α_k te krijgen.',
        'Buffercapaciteit β = −d[B]/d(pH) bij constant volume = 2.303·(h + Kw/h + C·Var).',
        'β heeft maxima waar de ladingsvariatie gemaximaliseerd wordt — altijd bij een pKa voor een mono-protisch zuur.',
      ],
      research: {
        questions: [
          'Kunnen twee overlappende pKas β vergroten over een breder pH-bereik dan een enkele?',
          'De bicarbonaatbuffer in het bloed werkt nabij pKa2=10,3, ver van bloed-pH 7,4. Waarom is het toch effectief?',
        ],
        challenge: 'Verifieer numeriek dat de variantieformule en de afgeleidde −d[B]/d(pH) identieke β-curves geven.',
      },
      notePlaceholder: 'Hoe breed is het bruikbare buffergebied (β > β_max/2) voor elk zuur?',
    },
  },

  'orbitals': {
    de: {
      predict: [
        'Wie viele radiale Knoten hat das 3s-Orbital?',
        'Warum hat das 2p-Orbital eine andere Form als 2s?',
        'Wo ist der Elektron im 1s-Zustand am wahrscheinlichsten zu finden?',
      ],
      breaks: [
        'Nur Einelektronen (wasserstoffartig); Mehrelektronenatome haben Elektron-Elektron-Abstoßung.',
        'Relativistische Korrekturen (Spin-Bahn-Kopplung, Darwin-Term) werden vernachlässigt.',
        'Die Wärmekarte zeigt nur die xz-Ebene; die vollständige 3D-Dichte erfordert kugelförmige Mittelung.',
      ],
      derive: [
        'Die Schrödinger-Gleichung für Wasserstoff lässt sich in Kugelkoordinaten in Radial- und Winkelteile separieren.',
        'Der radiale Teil R_nl verwendet assoziierte Laguerre-Polynome; der Winkelteil verwendet Kugelflächenfunktionen Y_lm.',
        'Die Energie hängt nur von n ab: E_n = −13,6/n² eV (Bohr-Formel, exakt für Wasserstoff).',
        'Radiale Knoten = n − l − 1; Winkelknoten = l; Gesamtknoten = n − 1.',
      ],
      research: {
        questions: [
          'Warum sind die Wasserstoff-Energieniveaus bezüglich l und m entartet?',
          'Was hebt die l-Entartung in Mehrelektronenatomen auf?',
        ],
        challenge: 'Berechne den Erwartungswert ⟨r⟩ numerisch und vergleiche ihn mit n²[1 + ½(1 − l(l+1)/n²)] a₀.',
      },
      notePlaceholder: 'Beschreibe die Form jedes Orbitals und zähle seine Knoten…',
    },
    fr: {
      predict: [
        'Combien de nœuds radiaux l\'orbitale 3s a-t-elle ?',
        'Pourquoi l\'orbitale 2p a-t-elle une forme différente de 2s ?',
        'Où l\'électron est-il le plus susceptible d\'être trouvé dans l\'état 1s ?',
      ],
      breaks: [
        'Mono-électronique (hydrogénoïde) uniquement ; les atomes multi-électroniques ont une répulsion électron-électron.',
        'Les corrections relativistes (couplage spin-orbite, terme de Darwin) sont négligées.',
        'La carte thermique ne montre que le plan xz ; la densité 3D complète nécessite une moyenne sphérique.',
      ],
      derive: [
        'L\'équation de Schrödinger pour l\'hydrogène se sépare en coordonnées sphériques en parties radiale et angulaire.',
        'La partie radiale R_nl utilise des polynômes de Laguerre associés ; la partie angulaire utilise les harmoniques sphériques Y_lm.',
        'L\'énergie ne dépend que de n : E_n = −13,6/n² eV (formule de Bohr, exacte pour l\'hydrogène).',
        'Nœuds radiaux = n − l − 1 ; nœuds angulaires = l ; nœuds totaux = n − 1.',
      ],
      research: {
        questions: [
          'Pourquoi les niveaux d\'énergie de l\'hydrogène sont-ils dégénérés en l et m ?',
          'Qu\'est-ce qui lève la dégénérescence en l dans les atomes multi-électroniques ?',
        ],
        challenge: 'Calculer numériquement la valeur attendue ⟨r⟩ et comparer à n²[1 + ½(1 − l(l+1)/n²)] a₀.',
      },
      notePlaceholder: 'Décrire la forme de chaque orbitale et compter ses nœuds…',
    },
    es: {
      predict: [
        '¿Cuántos nodos radiales tiene el orbital 3s?',
        '¿Por qué el orbital 2p tiene una forma diferente a la de 2s?',
        '¿Dónde es más probable encontrar el electrón en el estado 1s?',
      ],
      breaks: [
        'Solo monoelectrónico (hidrogenoide); los átomos multielectrónicos tienen repulsión electrón-electrón.',
        'Las correcciones relativistas (acoplamiento espín-órbita, término de Darwin) se ignoran.',
        'El mapa de calor muestra solo el plano xz; la densidad 3D completa requiere promediado esférico.',
      ],
      derive: [
        'La ecuación de Schrödinger para el hidrógeno se separa en coordenadas esféricas en partes radial y angular.',
        'La parte radial R_nl usa polinomios de Laguerre asociados; la parte angular usa armónicos esféricos Y_lm.',
        'La energía depende solo de n: E_n = −13,6/n² eV (fórmula de Bohr, exacta para el hidrógeno).',
        'Nodos radiales = n − l − 1; nodos angulares = l; nodos totales = n − 1.',
      ],
      research: {
        questions: [
          '¿Por qué los niveles de energía del hidrógeno son degenerados en l y m?',
          '¿Qué rompe la degeneración en l en los átomos multielectrónicos?',
        ],
        challenge: 'Calcula numéricamente el valor esperado ⟨r⟩ y compara con n²[1 + ½(1 − l(l+1)/n²)] a₀.',
      },
      notePlaceholder: 'Describe la forma de cada orbital y cuenta sus nodos…',
    },
    nl: {
      predict: [
        'Hoeveel radiale knopen heeft het 3s-orbitaal?',
        'Waarom heeft het 2p-orbitaal een andere vorm dan 2s?',
        'Waar is het elektron het meest waarschijnlijk te vinden in de 1s-toestand?',
      ],
      breaks: [
        'Alleen eén-elektron (waterstofachtig); meerelectronenатomen hebben elektron-elektron-afstoting.',
        'Relativistische correcties (spin-baankoppeling, Darwin-term) worden verwaarloosd.',
        'De heatmap toont alleen het xz-vlak; de volledige 3D-dichtheid vereist bolvormige middeling.',
      ],
      derive: [
        'De Schrödinger-vergelijking voor waterstof scheidt in bolcoördinaten in radiale en hoekdelen.',
        'Het radiale deel R_nl gebruikt geassocieerde Laguerre-veeltermen; het hoekdeel gebruikt bolfuncties Y_lm.',
        'De energie hangt alleen af van n: E_n = −13,6/n² eV (Bohr-formule, exact voor waterstof).',
        'Radiale knopen = n − l − 1; hoekknopen = l; totale knopen = n − 1.',
      ],
      research: {
        questions: [
          'Waarom zijn de waterstofenergieniveaus ontaard in l en m?',
          'Wat heft de l-ontaarding op in meerelectronenатomen?',
        ],
        challenge: 'Bereken numeriek de verwachtingswaarde ⟨r⟩ en vergelijk met n²[1 + ½(1 − l(l+1)/n²)] a₀.',
      },
      notePlaceholder: 'Beschrijf de vorm van elk orbitaal en tel de knopen…',
    },
  },

  'periodic-table': {
    de: {
      predict: [
        'Welches Element hat die höchste Elektronegativität?',
        'Warum nimmt der Atomradius innerhalb einer Periode ab?',
        'Was macht die Ionisierungsenergie der Edelgase so hoch?',
      ],
      breaks: [
        'Das Aufbau-Modell versagt für ~20 Ausnahmen bei Übergangsmetallen (Cr, Cu, Nb, Mo …).',
        'Es werden nur erste Ionisierungsenergien angezeigt; zweite und höhere sind nicht enthalten.',
        'f-Block-Elemente werden in zwei Extra-Reihen angezeigt; ihre Gruppennummern sind nicht standardisiert.',
      ],
      derive: [
        'Elektronen füllen Unterschalen in der Reihenfolge steigendem n+l, dann n (Madelung-Regel).',
        'Elektronegativität (Pauling-Skala) misst die Anziehungskraft eines Atoms auf gemeinsame Elektronen.',
        'Erste Ionisierungsenergie = minimale Energie, um ein Elektron aus einem neutralen Atom in der Gasphase zu entfernen.',
      ],
      research: {
        questions: [
          'Warum bevorzugt Cr 3d⁵ 4s¹ gegenüber 3d⁴ 4s²?',
          'Was ist das nächste Edelgas nach Oganesson (Z=118)?',
        ],
        challenge: 'Trage die Ionisierungsenergie gegen Z auf und erkläre die Einbrüche bei B, Al (volles s²) und O, S (halbgefülltes p³ gebrochen).',
      },
      notePlaceholder: 'Periodische Trends in Perioden und entlang von Gruppen notieren…',
    },
    fr: {
      predict: [
        'Quel élément a l\'électronégativité la plus élevée ?',
        'Pourquoi le rayon atomique diminue-t-il le long d\'une période ?',
        'Qu\'est-ce qui rend l\'énergie d\'ionisation des gaz nobles si élevée ?',
      ],
      breaks: [
        'Le modèle Aufbau échoue pour ~20 exceptions de métaux de transition (Cr, Cu, Nb, Mo …).',
        'Seules les premières énergies d\'ionisation sont affichées ; les deuxièmes et au-delà ne sont pas incluses.',
        'Les éléments du bloc f sont affichés en deux rangées supplémentaires ; leurs numéros de groupe ne sont pas standardisés.',
      ],
      derive: [
        'Les électrons remplissent les sous-couches par ordre croissant de n+l, puis n (règle de Madelung).',
        'L\'électronégativité (échelle de Pauling) mesure l\'attraction d\'un atome sur les électrons partagés.',
        'Première énergie d\'ionisation = énergie minimale pour retirer un électron d\'un atome neutre en phase gazeuse.',
      ],
      research: {
        questions: [
          'Pourquoi Cr préfère-t-il 3d⁵ 4s¹ plutôt que 3d⁴ 4s² ?',
          'Quel est le prochain gaz noble après l\'oganesson (Z=118) ?',
        ],
        challenge: 'Tracer l\'énergie d\'ionisation en fonction de Z et expliquer les creux à B, Al (s² plein) et O, S (p³ demi-rempli cassé).',
      },
      notePlaceholder: 'Noter les tendances périodiques à travers les périodes et le long des groupes…',
    },
    es: {
      predict: [
        '¿Qué elemento tiene la mayor electronegatividad?',
        '¿Por qué disminuye el radio atómico a lo largo de un período?',
        '¿Qué hace que la energía de ionización de los gases nobles sea tan alta?',
      ],
      breaks: [
        'El modelo Aufbau falla para ~20 excepciones de metales de transición (Cr, Cu, Nb, Mo …).',
        'Solo se muestran las primeras energías de ionización; las segundas y siguientes no están incluidas.',
        'Los elementos del bloque f se muestran en dos filas extra; sus números de grupo no son estándar.',
      ],
      derive: [
        'Los electrones llenan subcapas en orden creciente de n+l, luego n (regla de Madelung).',
        'La electronegatividad (escala de Pauling) mide la atracción de un átomo sobre los electrones compartidos.',
        'Primera energía de ionización = energía mínima para extraer un electrón de un átomo neutro en fase gaseosa.',
      ],
      research: {
        questions: [
          '¿Por qué el Cr prefiere 3d⁵ 4s¹ sobre 3d⁴ 4s²?',
          '¿Cuál es el siguiente gas noble más allá del oganesson (Z=118)?',
        ],
        challenge: 'Traza la energía de ionización frente a Z y explica los descensos en B, Al (s² lleno) y O, S (p³ semilleno roto).',
      },
      notePlaceholder: 'Anota las tendencias periódicas a través de los períodos y a lo largo de los grupos…',
    },
    nl: {
      predict: [
        'Welk element heeft de hoogste elektronegativiteit?',
        'Waarom neemt de atoomstraal af over een periode?',
        'Wat maakt de ionisatie-energie van edelgassen zo hoog?',
      ],
      breaks: [
        'Het Aufbau-model faalt voor ~20 uitzonderingen bij overgangsmetalen (Cr, Cu, Nb, Mo …).',
        'Alleen eerste ionisatie-energieën worden getoond; tweede en hogere zijn niet opgenomen.',
        'f-blokelementen worden in twee extra rijen weergegeven; hun groepnummers zijn niet gestandaardiseerd.',
      ],
      derive: [
        'Elektronen vullen deelschillen in volgorde van toenemend n+l, dan n (Madelung-regel).',
        'Elektronegativiteit (Pauling-schaal) meet de aantrekking van een atoom op gedeelde elektronen.',
        'Eerste ionisatie-energie = minimale energie om een elektron te verwijderen van een neutraal gasfase-atoom.',
      ],
      research: {
        questions: [
          'Waarom geeft Cr de voorkeur aan 3d⁵ 4s¹ boven 3d⁴ 4s²?',
          'Wat is het volgende edelgas na oganesson (Z=118)?',
        ],
        challenge: 'Plot ionisatie-energie tegen Z en verklaar de dalen bij B, Al (vol s²) en O, S (halfgevuld p³ gebroken).',
      },
      notePlaceholder: 'Noteer periodieke trends over perioden en langs groepen…',
    },
  },

  'spectra': {
    de: {
      predict: [
        'Welche Balmer-Linie liegt im Roten? Im Blauen? Vorhersage vor dem Nachschauen.',
        'Verschiebt sich die Deuterium-Balmer-α-Linie zu längerer oder kürzerer Wellenlänge? Um wie viel?',
        'Warum liegt die Lyman-Serie im UV, während die Paschen-Serie im IR liegt?',
      ],
      breaks: [
        'Nur Einelektronenatome; Mehrelektronenübergänge erfordern Konfigurationswechselwirkungsmethoden.',
        'Feinstruktur (Spin-Bahn), Hyperfeinstruktur (Kernspin) und Lamb-Verschiebungskorrekturen sind nicht enthalten.',
        'Der Luftbrechungsindex 1,000277 gilt für trockene Standardluft bei 15°C, 101325 Pa; er variiert mit Feuchtigkeit, Temperatur und Druck.',
      ],
      derive: [
        'Bohr-Quantisierung: mvr = nℏ; Zentripetalkraft balanciert die Coulomb-Anziehung.',
        'Energieniveaus: E_n = −m_r·e⁴/(8ε₀²h²n²) wobei m_r = mₑ·m_p/(mₑ+m_p) die reduzierte Masse ist.',
        'Die Photonenenergie entspricht der Niveaudifferenz.',
        'Rydberg-Formel in Wellenlängenform (Vakuum).',
        'Die reduzierte Masse macht R_H etwas kleiner als R_∞; schwererer Kern → R näher an R_∞, Verschiebung ≈ −0,18 nm für D Balmer-α.',
      ],
      research: {
        questions: [
          'Welche zusätzlichen Linien erscheinen, wenn sich die Paschen- und Brackett-Serien auf einem IR-Detektor überlappen?',
          'Wie wurde die Lamb-Verschiebung gemessen, und was verrät sie über QED?',
        ],
        challenge: 'Berechne die Vakuumwellenlänge der ersten Linie der Pfund-Serie (n₁=5, n₂=6) und prüfe, ob sie im mittleren IR liegt.',
      },
      notePlaceholder: 'Skizziere das Spektrum; notiere, welche Linien sichtbar sind und erkläre, warum die anderen es nicht sind…',
    },
    fr: {
      predict: [
        'Quelle raie de Balmer est dans le rouge ? Dans le bleu ? Prédire avant de regarder.',
        'La raie Balmer-α du deutérium se décale-t-elle vers des longueurs d\'onde plus longues ou plus courtes ? De combien ?',
        'Pourquoi la série de Lyman est-elle dans l\'UV alors que la série de Paschen est dans l\'IR ?',
      ],
      breaks: [
        'Atomes mono-électroniques uniquement ; les transitions multi-électroniques nécessitent des méthodes d\'interaction de configuration.',
        'Les corrections de structure fine (spin-orbite), de structure hyperfine (spin nucléaire) et de déplacement de Lamb ne sont pas incluses.',
        'L\'indice de réfraction de l\'air 1,000277 est pour l\'air sec standard à 15°C, 101 325 Pa ; il varie avec l\'humidité, la température et la pression.',
      ],
      derive: [
        'Quantification de Bohr : mvr = nℏ ; la force centripète équilibre l\'attraction de Coulomb.',
        'Niveaux d\'énergie : E_n = −m_r·e⁴/(8ε₀²h²n²) où m_r = mₑ·m_p/(mₑ+m_p) est la masse réduite.',
        'L\'énergie du photon émis est égale à la différence de niveaux.',
        'Formule de Rydberg en forme de longueur d\'onde (vide).',
        'La masse réduite rend R_H légèrement plus petite que R_∞ ; noyau plus lourd → R plus proche de R_∞, décalage ≈ −0,18 nm pour D Balmer-α.',
      ],
      research: {
        questions: [
          'Quelles raies supplémentaires apparaissent lorsque les séries de Paschen et Brackett se chevauchent sur un détecteur IR ?',
          'Comment le déplacement de Lamb a-t-il été mesuré, et qu\'est-ce qu\'il révèle sur la QED ?',
        ],
        challenge: 'Prédire la longueur d\'onde dans le vide de la première raie de la série de Pfund (n₁=5, n₂=6) et vérifier si elle est dans le mid-IR.',
      },
      notePlaceholder: 'Esquisser le spectre ; noter quelles raies sont visibles et expliquer pourquoi les autres ne le sont pas…',
    },
    es: {
      predict: [
        '¿Qué línea de Balmer cae en el rojo? ¿En el azul? Predice antes de mirar.',
        '¿La línea Balmer-α del deuterio se desplaza a longitudes de onda más largas o más cortas? ¿En cuánto?',
        '¿Por qué la serie de Lyman cae en el UV mientras que la serie de Paschen está en el IR?',
      ],
      breaks: [
        'Solo átomos monoelectrónicos; las transiciones multielectrónicas requieren métodos de interacción de configuración.',
        'Las correcciones de estructura fina (espín-órbita), hiperfina (espín nuclear) y desplazamiento de Lamb no están incluidas.',
        'El índice de refracción del aire 1,000277 es para aire seco estándar a 15°C, 101 325 Pa; varía con la humedad, temperatura y presión.',
      ],
      derive: [
        'Cuantización de Bohr: mvr = nℏ; la fuerza centrípeta equilibra la atracción de Coulomb.',
        'Niveles de energía: E_n = −m_r·e⁴/(8ε₀²h²n²) donde m_r = mₑ·m_p/(mₑ+m_p) es la masa reducida.',
        'La energía del fotón emitido es igual a la diferencia de niveles.',
        'Fórmula de Rydberg en forma de longitud de onda (vacío).',
        'La masa reducida hace R_H ligeramente menor que R_∞; núcleo más pesado → R más cerca de R_∞, desplazamiento ≈ −0,18 nm para D Balmer-α.',
      ],
      research: {
        questions: [
          '¿Qué líneas adicionales aparecen cuando las series de Paschen y Brackett se superponen en un detector IR?',
          '¿Cómo se midió el desplazamiento de Lamb, y qué revela sobre la QED?',
        ],
        challenge: 'Predice la longitud de onda en el vacío de la primera línea de la serie de Pfund (n₁=5, n₂=6) y comprueba si está en el IR medio.',
      },
      notePlaceholder: 'Esboza el espectro; anota qué líneas son visibles y explica por qué las demás no lo son…',
    },
    nl: {
      predict: [
        'Welke Balmer-lijn valt in het rood? In het blauw? Voorspel voordat je kijkt.',
        'Verschuift de Balmer-α-lijn van deuterium naar langere of kortere golflengte? Met hoeveel?',
        'Waarom valt de Lyman-serie in het UV terwijl de Paschen-serie in het IR ligt?',
      ],
      breaks: [
        'Alleen eén-elektroomatomen; meerelectronenovergangen vereisen configuratie-interactiemethoden.',
        'Fijnstructuurcorrecties (spin-baan), hyperfijnstructuur (kernspin) en Lamb-verschuiving zijn niet opgenomen.',
        'De luchtbrekingsindex 1,000277 is voor standaard droge lucht bij 15°C, 101 325 Pa; hij varieert met vochtigheid, temperatuur en druk.',
      ],
      derive: [
        'Bohr-kwantisering: mvr = nℏ; centripetaalkracht balanceert Coulomb-aantrekking.',
        'Energieniveaus: E_n = −m_r·e⁴/(8ε₀²h²n²) waarbij m_r = mₑ·m_p/(mₑ+m_p) de gereduceerde massa is.',
        'De fotónenergie is gelijk aan het niveauverschil.',
        'Rydberg-formule in golflengteform (vacuüm).',
        'De gereduceerde massa maakt R_H iets kleiner dan R_∞; zwaarder kernatoom → R dichter bij R_∞, verschuiving ≈ −0,18 nm voor D Balmer-α.',
      ],
      research: {
        questions: [
          'Welke extra lijnen verschijnen wanneer de Paschen- en Brackett-series overlappen op een IR-detector?',
          'Hoe werd de Lamb-verschuiving gemeten, en wat onthult dit over QED?',
        ],
        challenge: 'Voorspel de vacuümgolflengte van de eerste lijn in de Pfund-serie (n₁=5, n₂=6) en controleer of die in het midden-IR ligt.',
      },
      notePlaceholder: 'Schets het spectrum; noteer welke lijnen zichtbaar zijn en leg uit waarom de andere dat niet zijn…',
    },
  },

  'gibbs': {
    de: {
      predict: [
        'Ab welcher Temperatur wird das Schmelzen für das Eis-Preset spontan?',
        'Wie ändert sich K, wenn T über T* steigt?',
        'Eine Reaktion hat ΔH > 0 und ΔS < 0. Ist sie jemals spontan?',
      ],
      breaks: [
        'ΔH und ΔS werden als temperaturunabhängig behandelt (keine Cp-Korrektur).',
        'ΔS für die Eisschmelze wird aus ΔH_fus / T_fus (Clausius-Beziehung im Gleichgewicht) abgeleitet, nicht unabhängig gemessen.',
        'K bezieht sich auf Standard-ΔG°; Aktivitätskorrekturen sind nicht enthalten.',
        'Druckeffekte auf ΔG (PΔV-Term) werden ignoriert — gültig bei konstantem Druck.',
      ],
      derive: [
        'Im Gleichgewicht ΔG = 0 → K = exp(0) = 1 und T = ΔH/ΔS, die Übergangstemperatur.',
        'Für Eisschmelze: ΔH = +6010 J/mol (CODATA). ΔS = ΔH/T_fus = 6010/273,15 = 22,00 J/(mol·K) — aus dem Schmelzpunkt abgeleitet, nicht unabhängig gemessen.',
        'Wenn ΔH und ΔS beide positiv sind, ist die Reaktion oberhalb T* spontan und unterhalb nicht-spontan.',
      ],
      research: {
        questions: [
          'Warum ist ΔG ein besseres Kriterium für Spontaneität als ΔH allein?',
          'Für eine Reaktion mit ΔH = −100 kJ/mol und ΔS = −200 J/(mol·K), bei welcher Temperatur wird sie nicht-spontan?',
        ],
        challenge: 'Zeige, dass ΔG = ΔH − TΔS aus den kombinierten ersten und zweiten Hauptsätzen der Thermodynamik für ein System bei konstantem T und P folgt.',
      },
      notePlaceholder: 'Was passiert mit K für T → ∞ bei der Eisschmelze? Was bedeutet K → ∞ physikalisch?',
    },
    fr: {
      predict: [
        'À quelle température la fusion devient-elle spontanée pour le preset glace ?',
        'Comment K change-t-il lorsque T augmente au-dessus de T* ?',
        'Une réaction a ΔH > 0 et ΔS < 0. Est-elle jamais spontanée ?',
      ],
      breaks: [
        'ΔH et ΔS sont traités comme indépendants de la température (pas de correction de Cp).',
        'ΔS pour la fusion de la glace est dérivé de ΔH_fus / T_fus (relation de Clausius à l\'équilibre), non mesuré indépendamment.',
        'K est lié à ΔG° standard ; les corrections d\'activité ne sont pas incluses.',
        'Les effets de pression sur ΔG (terme PΔV) sont ignorés — valable à pression constante.',
      ],
      derive: [
        'À l\'équilibre ΔG = 0 → K = exp(0) = 1 et T = ΔH/ΔS, la température de croisement.',
        'Pour la fusion de la glace : ΔH = +6010 J/mol (CODATA). ΔS = ΔH/T_fus = 6010/273,15 = 22,00 J/(mol·K) — dérivé du point de fusion, non mesuré indépendamment.',
        'Quand ΔH et ΔS sont tous deux positifs, la réaction est spontanée au-dessus de T* et non spontanée en dessous.',
      ],
      research: {
        questions: [
          'Pourquoi ΔG est-il un meilleur critère de spontanéité que ΔH seul ?',
          'Pour une réaction avec ΔH = −100 kJ/mol et ΔS = −200 J/(mol·K), à quelle température devient-elle non spontanée ?',
        ],
        challenge: 'Montrer que ΔG = ΔH − TΔS découle des première et deuxième lois combinées de la thermodynamique pour un système à T et P constants.',
      },
      notePlaceholder: 'Que se passe-t-il pour K quand T → ∞ pour la fusion de la glace ? Quelle signification physique a K → ∞ ?',
    },
    es: {
      predict: [
        '¿A qué temperatura se vuelve espontánea la fusión para el preset del hielo?',
        '¿Cómo cambia K al aumentar T por encima de T*?',
        'Una reacción tiene ΔH > 0 y ΔS < 0. ¿Es alguna vez espontánea?',
      ],
      breaks: [
        'ΔH y ΔS se tratan como independientes de la temperatura (sin corrección de Cp).',
        'ΔS para la fusión del hielo se deriva de ΔH_fus / T_fus (relación de Clausius en equilibrio), no medido de forma independiente.',
        'K se relaciona con ΔG° estándar; las correcciones de actividad no están incluidas.',
        'Los efectos de presión sobre ΔG (término PΔV) se ignoran — válido a presión constante.',
      ],
      derive: [
        'En equilibrio ΔG = 0 → K = exp(0) = 1 y T = ΔH/ΔS, la temperatura de cruce.',
        'Para la fusión del hielo: ΔH = +6010 J/mol (CODATA). ΔS = ΔH/T_fus = 6010/273,15 = 22,00 J/(mol·K) — derivado del punto de fusión, no medido de forma independiente.',
        'Cuando ΔH y ΔS son ambos positivos, la reacción es espontánea por encima de T* y no espontánea por debajo.',
      ],
      research: {
        questions: [
          '¿Por qué ΔG es un mejor criterio de espontaneidad que ΔH solo?',
          'Para una reacción con ΔH = −100 kJ/mol y ΔS = −200 J/(mol·K), ¿a qué temperatura se vuelve no espontánea?',
        ],
        challenge: 'Demuestra que ΔG = ΔH − TΔS se deriva de las primeras y segundas leyes combinadas de la termodinámica para un sistema a T y P constantes.',
      },
      notePlaceholder: '¿Qué ocurre con K cuando T → ∞ para la fusión del hielo? ¿Qué significado físico tiene K → ∞?',
    },
    nl: {
      predict: [
        'Bij welke temperatuur wordt smelten spontaan voor het ijs-preset?',
        'Hoe verandert K wanneer T boven T* stijgt?',
        'Een reactie heeft ΔH > 0 en ΔS < 0. Is ze ooit spontaan?',
      ],
      breaks: [
        'ΔH en ΔS worden behandeld als temperatuuronafhankelijk (geen Cp-correctie).',
        'ΔS voor ijssmelting wordt afgeleid uit ΔH_fus / T_fus (Clausius-relatie bij evenwicht), niet onafhankelijk gemeten.',
        'K is gerelateerd aan standaard-ΔG°; activiteitscorrecties zijn niet opgenomen.',
        'Drukeffecten op ΔG (PΔV-term) worden genegeerd — geldig bij constante druk.',
      ],
      derive: [
        'Bij evenwicht ΔG = 0 → K = exp(0) = 1 en T = ΔH/ΔS, de kruistemperatuur.',
        'Voor ijssmelting: ΔH = +6010 J/mol (CODATA). ΔS = ΔH/T_fus = 6010/273,15 = 22,00 J/(mol·K) — afgeleid uit het smeltpunt, niet onafhankelijk gemeten.',
        'Wanneer ΔH en ΔS beide positief zijn, is de reactie spontaan boven T* en niet-spontaan eronder.',
      ],
      research: {
        questions: [
          'Waarom is ΔG een beter criterium voor spontaniteit dan ΔH alleen?',
          'Voor een reactie met ΔH = −100 kJ/mol en ΔS = −200 J/(mol·K), bij welke temperatuur wordt ze niet-spontaan?',
        ],
        challenge: 'Laat zien dat ΔG = ΔH − TΔS volgt uit de gecombineerde eerste en tweede hoofdwetten van de thermodynamica voor een systeem bij constant T en P.',
      },
      notePlaceholder: 'Wat gebeurt er met K voor T → ∞ bij ijssmelting? Welke fysische betekenis heeft K → ∞?',
    },
  },

  'clausius-clapeyron': {
    de: {
      predict: [
        'Bei welcher Temperatur siedet Wasser bei 50000 Pa (etwa halber Atmosphäre)?',
        'Wie ändert sich dP/dT mit der Temperatur entlang der Dampfdruckkurve?',
        'Wenn DH_vap verdoppelt würde, wie würde sich der Siedepunkt bei 1 atm ändern?',
      ],
      breaks: [
        'Setzt konstantes DH_vap voraus (temperaturunabhängig); das reale DH variiert mit T.',
        'Idealgasnäherung für den Dampf (DV ~ RT/P); versagt nahe dem kritischen Punkt.',
        'Die CC-Gleichung kann bei sehr niedrigen T als mathematisches Artefakt P<0 liefern; das Modell behauptet keine Gültigkeit unterhalb des Tripelpunkts.',
      ],
      derive: [
        'Clausius-Clapeyron: dP/dT = DH/(T*DV). Mit DV ~ V_gas = RT/P: dP/dT = DH*P/(RT^2).',
        'Integrieren: d(lnP)/dT = DH/(RT^2); ln(P2/P1) = -DH/R*(1/T2-1/T1).',
        'R = N_A*k_B = 6,02214076e23 * 1,380649e-23 = 8,31446261815324 J/(mol*K). Exakt nach SI 2019.',
      ],
      research: {
        questions: [
          'Wie genau ist die Näherung mit konstantem DH über einen Bereich von 50 K?',
          'Was passiert mit der CC-Gleichung nahe dem kritischen Punkt?',
        ],
        challenge: 'Leite die Antoine-Gleichung als Verfeinerung der integrierten CC-Gleichung mit temperaturabhängigem DH ab.',
      },
      notePlaceholder: 'Vergleiche RK4-integriertes P(T) mit der geschlossenen CC-Gleichung.',
    },
    fr: {
      predict: [
        'À quelle température l\'eau bout-elle à 50000 Pa (environ la moitié de l\'atmosphère) ?',
        'Comment dP/dT varie-t-il avec la température le long de la courbe de pression de vapeur ?',
        'Si DH_vap était doublé, comment le point d\'ébullition à 1 atm changerait-il ?',
      ],
      breaks: [
        'Suppose DH_vap constant (indépendant de la température) ; le DH réel varie avec T.',
        'Approximation du gaz parfait pour la vapeur (DV ~ RT/P) ; échoue près du point critique.',
        'L\'équation CC peut donner P<0 pour T très bas comme artefact mathématique ; le modèle ne revendique pas de validité en dessous du point triple.',
      ],
      derive: [
        'Clausius-Clapeyron : dP/dT = DH/(T*DV). Avec DV ~ V_gaz = RT/P : dP/dT = DH*P/(RT^2).',
        'Intégrer : d(lnP)/dT = DH/(RT^2) ; ln(P2/P1) = -DH/R*(1/T2-1/T1).',
        'R = N_A*k_B = 6,02214076e23 * 1,380649e-23 = 8,31446261815324 J/(mol*K). Exact par le SI 2019.',
      ],
      research: {
        questions: [
          'Quelle est la précision de l\'approximation DH constant sur une plage de 50 K ?',
          'Que se passe-t-il pour l\'équation CC près du point critique ?',
        ],
        challenge: 'Dériver l\'équation d\'Antoine comme raffinement de l\'équation CC intégrée avec DH dépendant de la température.',
      },
      notePlaceholder: 'Comparer P(T) intégré par RK4 avec l\'équation CC en forme fermée.',
    },
    es: {
      predict: [
        '¿A qué temperatura hierve el agua a 50000 Pa (aproximadamente la mitad de la atmósfera)?',
        '¿Cómo cambia dP/dT con la temperatura a lo largo de la curva de presión de vapor?',
        'Si DH_vap se duplicara, ¿cómo cambiaría el punto de ebullición a 1 atm?',
      ],
      breaks: [
        'Asume DH_vap constante (independiente de la temperatura); el DH real varía con T.',
        'Aproximación de gas ideal para el vapor (DV ~ RT/P); falla cerca del punto crítico.',
        'La ecuación CC puede dar P<0 para T muy baja como artefacto matemático; el modelo no afirma validez por debajo del punto triple.',
      ],
      derive: [
        'Clausius-Clapeyron: dP/dT = DH/(T*DV). Con DV ~ V_gas = RT/P: dP/dT = DH*P/(RT^2).',
        'Integrar: d(lnP)/dT = DH/(RT^2); ln(P2/P1) = -DH/R*(1/T2-1/T1).',
        'R = N_A*k_B = 6,02214076e23 * 1,380649e-23 = 8,31446261815324 J/(mol*K). Exacto según el SI 2019.',
      ],
      research: {
        questions: [
          '¿Cuán precisa es la aproximación de DH constante en un rango de 50 K?',
          '¿Qué ocurre con la ecuación CC cerca del punto crítico?',
        ],
        challenge: 'Deriva la ecuación de Antoine como refinamiento de la ecuación CC integrada con DH dependiente de la temperatura.',
      },
      notePlaceholder: 'Compara P(T) integrado por RK4 con la ecuación CC en forma cerrada.',
    },
    nl: {
      predict: [
        'Bij welke temperatuur kookt water bij 50000 Pa (ongeveer de helft van de atmosfeer)?',
        'Hoe verandert dP/dT met de temperatuur langs de dampdruckcurve?',
        'Als DH_vap verdubbeld zou worden, hoe zou het kookpunt bij 1 atm veranderen?',
      ],
      breaks: [
        'Neemt constant DH_vap aan (temperatuuronafhankelijk); het echte DH varieert met T.',
        'Ideaal-gasbenadering voor de damp (DV ~ RT/P); faalt nabij het kritieke punt.',
        'De CC-vergelijking kan bij zeer lage T als wiskundig artefact P<0 geven; het model claimt geen geldigheid onder het tripelpunt.',
      ],
      derive: [
        'Clausius-Clapeyron: dP/dT = DH/(T*DV). Met DV ~ V_gas = RT/P: dP/dT = DH*P/(RT^2).',
        'Integreren: d(lnP)/dT = DH/(RT^2); ln(P2/P1) = -DH/R*(1/T2-1/T1).',
        'R = N_A*k_B = 6,02214076e23 * 1,380649e-23 = 8,31446261815324 J/(mol*K). Exact per SI 2019.',
      ],
      research: {
        questions: [
          'Hoe nauwkeurig is de constante-DH-benadering over een bereik van 50 K?',
          'Wat gebeurt er met de CC-vergelijking nabij het kritieke punt?',
        ],
        challenge: 'Leid de Antoine-vergelijking af als verfijning van de geïntegreerde CC-vergelijking met temperatuurafhankelijk DH.',
      },
      notePlaceholder: 'Vergelijk RK4-geïntegreerd P(T) met de gesloten CC-vergelijking.',
    },
  },

  'rate-laws': {
    de: {
      predict: [
        'Welche Ordnung ergibt eine konstante Halbwertszeit unabhängig von [A]₀?',
        'Bei t = 0 gilt für alle drei Ordnungen [A] = [A]₀. Wie divergieren die Kurven für t > 0?',
        'Warum verlangsamt eine Reaktion 2. Ordnung bei späten Zeiten stärker als 1. Ordnung?',
      ],
      breaks: [
        'Diese exakten Lösungen gelten nur für einfache (elementare) Reaktionen A → Produkte.',
        'Echte Mechanismen können zusammengesetzt sein und scheinbare (nicht wahre) Reaktionsordnungen ergeben.',
        'Die Temperaturabhängigkeit von k (Arrhenius-Gleichung) wird hier nicht modelliert.',
        'Die Formel 0. Ordnung ist für t > [A]₀/k unphysikalisch — bei 0 abgeschnitten.',
      ],
      derive: [
        'Für 1. Ordnung integriert −d[A]/dt = k[A] zu [A] = [A]₀ · exp(−kt).',
        'Die Halbwertszeit 1. Ordnung t½ = ln 2 / k ist unabhängig von [A]₀ — jedes gleiche Zeitintervall verbraucht denselben Bruchteil.',
        'Für 2. Ordnung verdoppeln sich aufeinanderfolgende Halbwertszeiten: die Reaktion verlangsamt sich mit dem Verbrauch des Reaktanten.',
      ],
      research: {
        questions: [
          'Wie würde man 1. von 2. Ordnung experimentell unterscheiden, wenn nur ein kinetischer Durchlauf zur Verfügung steht?',
          'Was ist die „Methode der Anfangsraten" und wann wird sie gegenüber integrierten Ratengesetzen bevorzugt?',
        ],
        challenge: 'Leite das integrierte Ratengesetz für eine Reaktion 2. Ordnung A + B → Produkte mit [A]₀ ≠ [B]₀ ab.',
      },
      notePlaceholder: 'Wie unterscheidet sich die Form der Zerfallskurve zwischen 1. und 2. Ordnung? Welcher diagnostische Plot würde jede linearisieren?',
    },
    fr: {
      predict: [
        'Quel ordre donne une demi-vie constante quelle que soit [A]₀ ?',
        'À t = 0, les trois ordres donnent [A] = [A]₀. Comment les courbes divergent-elles pour t > 0 ?',
        'Pourquoi une réaction d\'ordre 2 ralentit-elle plus rapidement qu\'ordre 1 à des temps tardifs ?',
      ],
      breaks: [
        'Ce sont des solutions exactes uniquement pour des réactions simples (élémentaires) A → produits.',
        'Les mécanismes réels peuvent être composites, donnant des ordres de réaction apparents (pas vrais).',
        'La dépendance en température de k (équation d\'Arrhenius) n\'est pas modélisée ici.',
        'La formule d\'ordre 0 est non physique pour t > [A]₀/k — bloquée à 0.',
      ],
      derive: [
        'Pour l\'ordre 1, −d[A]/dt = k[A] s\'intègre en [A] = [A]₀ · exp(−kt).',
        'La demi-vie d\'ordre 1 t½ = ln 2 / k est indépendante de [A]₀ — chaque intervalle de temps égal consomme la même fraction.',
        'Pour l\'ordre 2, les demi-vies successives doublent : la réaction ralentit à mesure que le réactif est consommé.',
      ],
      research: {
        questions: [
          'Comment distinguer expérimentalement l\'ordre 1 de l\'ordre 2 avec un seul essai cinétique ?',
          'Qu\'est-ce que la « méthode des vitesses initiales » et quand est-elle préférée aux lois de vitesse intégrées ?',
        ],
        challenge: 'Dériver la loi de vitesse intégrée pour une réaction d\'ordre 2 A + B → produits avec [A]₀ ≠ [B]₀.',
      },
      notePlaceholder: 'Comment la forme de la courbe de décroissance diffère-t-elle entre ordre 1 et ordre 2 ? Quel graphique diagnostique linéariserait chacun ?',
    },
    es: {
      predict: [
        '¿Qué orden da una vida media constante independientemente de [A]₀?',
        'En t = 0, los tres órdenes dan [A] = [A]₀. ¿Cómo divergen las curvas para t > 0?',
        '¿Por qué una reacción de 2.º orden se ralentiza más rápido que la de 1.er orden a tiempos tardíos?',
      ],
      breaks: [
        'Estas son soluciones exactas solo para reacciones simples (elementales) A → productos.',
        'Los mecanismos reales pueden ser compuestos, dando órdenes de reacción aparentes (no verdaderos).',
        'La dependencia de la temperatura de k (ecuación de Arrhenius) no se modela aquí.',
        'La fórmula de orden 0 es no física para t > [A]₀/k — truncada a 0.',
      ],
      derive: [
        'Para 1.er orden, −d[A]/dt = k[A] se integra como [A] = [A]₀ · exp(−kt).',
        'La vida media de 1.er orden t½ = ln 2 / k es independiente de [A]₀ — cada intervalo igual de tiempo consume la misma fracción.',
        'Para 2.º orden, las vidas medias sucesivas se duplican: la reacción se ralentiza a medida que se consume el reactivo.',
      ],
      research: {
        questions: [
          '¿Cómo distinguir experimentalmente 1.er orden de 2.º orden usando una única ejecución cinética?',
          '¿Qué es el «método de velocidades iniciales» y cuándo se prefiere a las leyes de velocidad integradas?',
        ],
        challenge: 'Deriva la ley de velocidad integrada para una reacción de 2.º orden A + B → productos con [A]₀ ≠ [B]₀.',
      },
      notePlaceholder: '¿Cómo cambia la forma de la curva de decaimiento entre primer y segundo orden? ¿Qué gráfico diagnóstico linealizaría cada uno?',
    },
    nl: {
      predict: [
        'Welke orde geeft een constante halfwaardetijd ongeacht [A]₀?',
        'Bij t = 0 geven alle drie de orden [A] = [A]₀. Hoe divergeren de curves voor t > 0?',
        'Waarom vertraagt een 2e-orde-reactie sneller dan 1e-orde bij late tijden?',
      ],
      breaks: [
        'Dit zijn exacte oplossingen alleen voor eenvoudige (elementaire) reacties A → producten.',
        'Echte mechanismen kunnen samengesteld zijn en schijnbare (niet ware) reactieorden geven.',
        'De temperatuurafhankelijkheid van k (Arrhenius-vergelijking) wordt hier niet gemodelleerd.',
        'De 0e-orde-formule is niet-fysisch voor t > [A]₀/k — afgekapt bij 0.',
      ],
      derive: [
        'Voor 1e orde integreert −d[A]/dt = k[A] tot [A] = [A]₀ · exp(−kt).',
        'De 1e-orde-halfwaardetijd t½ = ln 2 / k is onafhankelijk van [A]₀ — elk gelijk tijdsinterval verbruikt dezelfde fractie.',
        'Voor 2e orde verdubbelen opeenvolgende halfwaardetijden: de reactie vertraagt naarmate het reagens wordt verbruikt.',
      ],
      research: {
        questions: [
          'Hoe zou je 1e van 2e orde experimenteel onderscheiden met een enkele kinetische meting?',
          'Wat is de «methode van beginsnelheden» en wanneer heeft die de voorkeur boven geïntegreerde snelheidswetten?',
        ],
        challenge: 'Leid de geïntegreerde snelheidswet af voor een 2e-orde-reactie A + B → producten met [A]₀ ≠ [B]₀.',
      },
      notePlaceholder: 'Hoe verschilt de vorm van de vervalkurve tussen eerste en tweede orde? Welk diagnostisch diagram zou elk lineariseren?',
    },
  },

  'mechanisms': {
    de: {
      predict: [
        'Was passiert mit der Höhe des Peaks von [B], wenn k₂ relativ zu k₁ steigt?',
        'Wann bricht die Quasistationäre-Zustand-Näherung für [B] zusammen?',
        'Wenn k₁ >> k₂, welcher Schritt ist geschwindigkeitsbestimmend? Welche Spezies akkumuliert sich?',
      ],
      breaks: [
        'Nur exakt für elementare Schritte 1. Ordnung (keine Reversibilität, keine Nebenreaktionen).',
        'Die QSS-Näherung für [B] erfordert k₂ >> k₁ — vor der Anwendung prüfen.',
        'Die Formel für [B] ist unbestimmt bei k₁ = k₂; das Modell verwendet in diesem Fall die Grenzform k·t·e^(−kt).',
        'Echte Enzym- oder katalytische Zyklen können bimolekulare Schritte beinhalten, die hier nicht abgedeckt sind.',
      ],
      derive: [
        'Das System dA/dt = −k₁A, dB/dt = k₁A − k₂B, dC/dt = k₂B wird exakt durch die Integrierungsfaktormethode (Bateman 1910) gelöst.',
        't_max ergibt sich aus d[B]/dt = 0: k₁[A] = k₂[B] am Maximum — die Bildungs- und Verbrauchsraten von B sind gleich.',
        'QSS setzt d[B]/dt ≈ 0: [B]_ss = (k₁/k₂)·[A]. Gültig wenn k₂ >> k₁ und der Transient e^(−k₂t) abgeklungen ist.',
      ],
      research: {
        questions: [
          'Für eine Zerfallskette (z.B. ²³⁸U→²³⁴Th→²³⁴Pa), was ist „säkulares Gleichgewicht"?',
          'Warum unterschätzt die QSS-Näherung [B] zu frühen Zeiten, überschätzt aber zu späten Zeiten?',
        ],
        challenge: 'Erweitere die Bateman-Lösung auf eine dreigliedrige Kette A→B→C→D und leite [B](t) und [C](t) ab.',
      },
      notePlaceholder: 'Unter welchen Bedingungen erreicht [B] ein Maximum? Wie ändert sich t_max, wenn du k₂ verdoppelst?',
    },
    fr: {
      predict: [
        'Que se passe-t-il pour la hauteur du pic de [B] lorsque k₂ augmente par rapport à k₁ ?',
        'Quand l\'approximation de l\'état quasi-stationnaire pour [B] s\'effondre-t-elle ?',
        'Si k₁ >> k₂, quelle étape est déterminante de la vitesse ? Quelle espèce s\'accumule ?',
      ],
      breaks: [
        'Exact uniquement pour des étapes élémentaires d\'ordre 1 (pas de réversibilité, pas de réactions secondaires).',
        'L\'approximation QSS pour [B] exige k₂ >> k₁ — vérifier avant d\'appliquer.',
        'La formule pour [B] est indéterminée à k₁ = k₂ ; le modèle utilise la forme limite k·t·e^(−kt) dans ce cas.',
        'Les cycles enzymatiques ou catalytiques réels peuvent impliquer des étapes bimoléculaires non couvertes ici.',
      ],
      derive: [
        'Le système dA/dt = −k₁A, dB/dt = k₁A − k₂B, dC/dt = k₂B est résolu exactement par la méthode du facteur intégrant (Bateman 1910).',
        't_max vient de d[B]/dt = 0 : k₁[A] = k₂[B] au maximum — les vitesses de formation et de consommation de B sont égales.',
        'L\'approximation QSS pose d[B]/dt ≈ 0 : [B]_ss = (k₁/k₂)·[A]. Valide lorsque k₂ >> k₁ et que le transitoire e^(−k₂t) a décru.',
      ],
      research: {
        questions: [
          'Pour une chaîne de désintégration radioactive (par ex. ²³⁸U→²³⁴Th→²³⁴Pa), qu\'est-ce que l\'« équilibre séculaire » ?',
          'Pourquoi l\'approximation QSS sous-estime-t-elle [B] aux premiers temps mais surestime aux temps tardifs ?',
        ],
        challenge: 'Étendre la solution de Bateman à une chaîne à trois étapes A→B→C→D et dériver [B](t) et [C](t).',
      },
      notePlaceholder: 'Dans quelles conditions [B] atteint-il un maximum ? Comment t_max change-t-il si vous doublez k₂ ?',
    },
    es: {
      predict: [
        '¿Qué ocurre con la altura del pico de [B] cuando k₂ aumenta respecto a k₁?',
        '¿Cuándo falla la aproximación de estado cuasi-estacionario para [B]?',
        'Si k₁ >> k₂, ¿qué paso es determinante de la velocidad? ¿Qué especie se acumula?',
      ],
      breaks: [
        'Exacto solo para pasos elementales de 1.er orden (sin reversibilidad, sin reacciones laterales).',
        'La aproximación QSS para [B] requiere k₂ >> k₁ — verificar antes de aplicar.',
        'La fórmula para [B] es indeterminada en k₁ = k₂; el modelo usa la forma límite k·t·e^(−kt) en ese caso.',
        'Los ciclos enzimáticos o catalíticos reales pueden implicar pasos bimoleculares no cubiertos aquí.',
      ],
      derive: [
        'El sistema dA/dt = −k₁A, dB/dt = k₁A − k₂B, dC/dt = k₂B se resuelve exactamente por el método del factor integrante (Bateman 1910).',
        't_max surge de d[B]/dt = 0: k₁[A] = k₂[B] en el máximo — las velocidades de formación y consumo de B son iguales.',
        'La QSS establece d[B]/dt ≈ 0: [B]_ss = (k₁/k₂)·[A]. Válida cuando k₂ >> k₁ y el transitorio e^(−k₂t) ha decaído.',
      ],
      research: {
        questions: [
          'Para una cadena de decaimiento radiactivo (p. ej. ²³⁸U→²³⁴Th→²³⁴Pa), ¿qué es el «equilibrio secular»?',
          '¿Por qué la aproximación QSS subestima [B] a tiempos tempranos pero sobreestima a tiempos tardíos?',
        ],
        challenge: 'Extiende la solución de Bateman a una cadena de tres pasos A→B→C→D y deriva [B](t) y [C](t).',
      },
      notePlaceholder: '¿Bajo qué condiciones alcanza [B] un máximo? ¿Cómo cambia t_max si doblas k₂?',
    },
    nl: {
      predict: [
        'Wat gebeurt er met de piakhoogte van [B] naarmate k₂ toeneemt ten opzichte van k₁?',
        'Wanneer breekt de quasi-stationaire-toestandsbenadering voor [B] samen?',
        'Als k₁ >> k₂, welke stap is snelheidsbepalend? Welke soort accumuleert?',
      ],
      breaks: [
        'Exact alleen voor elementaire stappen van 1e orde (geen reversibiliteit, geen nevenreacties).',
        'De QSS-benadering voor [B] vereist k₂ >> k₁ — controleer dit voordat u het toepast.',
        'De formule voor [B] is onbepaald bij k₁ = k₂; het model gebruikt in dat geval de limietvorm k·t·e^(−kt).',
        'Echte enzym- of katalytische cycli kunnen bimoleculaire stappen bevatten die hier niet zijn gedekt.',
      ],
      derive: [
        'Het systeem dA/dt = −k₁A, dB/dt = k₁A − k₂B, dC/dt = k₂B wordt exact opgelost door de integrerende-factormethode (Bateman 1910).',
        't_max komt uit d[B]/dt = 0: k₁[A] = k₂[B] bij het maximum — de vorming- en verbruikssnelheden van B zijn gelijk.',
        'QSS stelt d[B]/dt ≈ 0: [B]_ss = (k₁/k₂)·[A]. Geldig wanneer k₂ >> k₁ en het transiënte e^(−k₂t) is weggedoofd.',
      ],
      research: {
        questions: [
          'Voor een radioactieve vervalketen (bijv. ²³⁸U→²³⁴Th→²³⁴Pa), wat is «seculair evenwicht»?',
          'Waarom onderschat de QSS-benadering [B] op vroege tijden maar overschat op late tijden?',
        ],
        challenge: 'Breid de Bateman-oplossing uit naar een driestaps-keten A→B→C→D en leid [B](t) en [C](t) af.',
      },
      notePlaceholder: 'Onder welke omstandigheden bereikt [B] een maximum? Hoe verandert t_max als je k₂ verdubbelt?',
    },
  },

  'radioactive-decay': {
    de: {
      predict: [
        'Mit 1000 C-14-Atomen beginnen. Wie viele bleiben nach zwei Halbwertszeiten (11 400 J) übrig?',
        'Warum hat die Aktivitätskurve genau die gleiche Form wie die N(t)-Kurve?',
        'Wenn du 1 g Ra-226 hast, wie viele Atome zerfallen ungefähr pro Sekunde?',
      ],
      breaks: [
        'Nur ein Isotop — keine Tochterprodukte oder Zerfallsketten (säkulares Gleichgewicht nicht modelliert).',
        'λ wird als konstant behandelt: unabhängig von Temperatur und Druck (gilt für β/α; winzige Ausnahme für Elektroneneinfang-Isotope bei extremen Drücken).',
        'Der stochastische Modus zeigt Binomialverteilung(N, p)-Sampling; für sehr große N nähert sich dies der kontinuierlichen Kurve an.',
        'C-14-Datierung gilt nur, wenn das anfängliche ¹⁴C/¹²C-Verhältnis bekannt ist; Kontamination und Reservoireffekte werden nicht modelliert.',
      ],
      derive: [
        'Die Zerfallsrate ist proportional zur Anzahl der unzerfallenen Atome.',
        'Variablen trennen und integrieren.',
        'Anfangsbedingung N(0) = N₀ anwenden.',
        'Halbwertszeit t½ definieren durch N(t½) = N₀/2; nach λ auflösen.',
        'Aktivität = Zerfälle pro Sekunde = λ·N(t).',
      ],
      research: {
        questions: [
          'Archäologen verwenden die Libby-Halbwertszeit (5568 J) statt des physikalischen Wertes. Warum sind Kalibrierungskonventionen wichtig?',
          'Wie würde man den Unterschied zwischen kontinuierlichem Zerfall und stochastischem Zerfall experimentell erkennen?',
        ],
        challenge: 'Erweitere das Modell auf säkulares Zwei-Isotopen-Gleichgewicht (Eltern → Tochter → stabil). Unter welcher Bedingung gilt A_Tochter ≈ A_Eltern?',
      },
      notePlaceholder: 'λ = ln 2 / t½ — das einfachste Ratengesetz erster Ordnung in der Natur…',
    },
    fr: {
      predict: [
        'Commencer avec 1000 atomes de C-14. Combien restent après deux demi-vies (11 400 ans) ?',
        'Pourquoi la courbe d\'activité a-t-elle exactement la même forme que la courbe N(t) ?',
        'Si vous avez 1 g de Ra-226, combien d\'atomes désintègrent environ par seconde ?',
      ],
      breaks: [
        'Isotope unique seulement — pas de produits fils ni de chaînes de désintégration (équilibre séculaire non modélisé).',
        'λ est traité comme constant : indépendant de la température et de la pression (vrai pour β/α ; infime exception pour les isotopes à capture électronique à des pressions extrêmes).',
        'Le mode stochastique montre l\'échantillonnage Binomial(N, p) ; pour N très grand, cela approche la courbe continue.',
        'La datation au C-14 ne s\'applique que si le rapport ¹⁴C/¹²C initial est connu ; la contamination et les effets de réservoir ne sont pas modélisés.',
      ],
      derive: [
        'Le taux de désintégration est proportionnel au nombre d\'atomes non désintégrés.',
        'Séparer les variables et intégrer.',
        'Appliquer N(0) = N₀.',
        'Définir t½ par N(t½) = N₀/2 ; résoudre pour λ.',
        'Activité = désintégrations par seconde = λ·N(t).',
      ],
      research: {
        questions: [
          'Les archéologues utilisent la demi-vie de Libby (5568 ans) plutôt que la valeur physique. Pourquoi les conventions de calibration sont-elles importantes ?',
          'Comment détecteriez-vous expérimentalement la différence entre la désintégration continue et stochastique ?',
        ],
        challenge: 'Étendre le modèle à l\'équilibre séculaire à deux isotopes (parent → fille → stable). Sous quelle condition A_fille ≈ A_parent ?',
      },
      notePlaceholder: 'λ = ln 2 / t½ — la loi de vitesse d\'ordre 1 la plus simple dans la nature…',
    },
    es: {
      predict: [
        'Comenzar con 1000 átomos de C-14. ¿Cuántos quedan después de dos vidas medias (11 400 años)?',
        '¿Por qué la curva de actividad tiene exactamente la misma forma que la curva N(t)?',
        'Si tienes 1 g de Ra-226, ¿cuántos átomos decaen aproximadamente por segundo?',
      ],
      breaks: [
        'Solo un isótopo — sin productos hijos ni cadenas de decaimiento (equilibrio secular no modelado).',
        'λ se trata como constante: independiente de temperatura y presión (cierto para β/α; pequeña excepción para isótopos de captura electrónica a presiones extremas).',
        'El modo estocástico muestra muestreo Binomial(N, p); para N muy grande esto se aproxima a la curva continua.',
        'La datación con C-14 solo se aplica cuando se conoce la relación inicial ¹⁴C/¹²C; la contaminación y los efectos de depósito no están modelados.',
      ],
      derive: [
        'La tasa de decaimiento es proporcional al número de átomos sin desintegrar.',
        'Separar variables e integrar.',
        'Aplicar N(0) = N₀.',
        'Definir t½ por N(t½) = N₀/2; resolver para λ.',
        'Actividad = desintegraciones por segundo = λ·N(t).',
      ],
      research: {
        questions: [
          'Los arqueólogos usan la vida media de Libby (5568 años) en lugar del valor físico. ¿Por qué importan las convenciones de calibración?',
          '¿Cómo detectarías experimentalmente la diferencia entre decaimiento continuo y estocástico?',
        ],
        challenge: 'Extiende el modelo al equilibrio secular de dos isótopos (padre → hija → estable). ¿Bajo qué condición A_hija ≈ A_padre?',
      },
      notePlaceholder: 'λ = ln 2 / t½ — la ley de velocidad de primer orden más simple de la naturaleza…',
    },
    nl: {
      predict: [
        'Begin met 1000 C-14-atomen. Hoeveel blijven er over na twee halfwaardetijden (11 400 jaar)?',
        'Waarom heeft de activiteitscurve precies dezelfde vorm als de N(t)-curve?',
        'Als je 1 g Ra-226 hebt, hoeveel atomen vervallen er dan ongeveer per seconde?',
      ],
      breaks: [
        'Slechts één isotoop — geen dochterproducten of vervalketen (seculair evenwicht niet gemodelleerd).',
        'λ wordt behandeld als constant: onafhankelijk van temperatuur en druk (geldt voor β/α; kleine uitzondering voor elektronenvangst-isotopen bij extreme drukken).',
        'Stochastische modus toont Binomiaal(N, p)-sampling; voor zeer grote N benadert dit de continue curve.',
        'C-14-datering is alleen van toepassing als de initiële ¹⁴C/¹²C-verhouding bekend is; verontreiniging en reservoireffecten worden niet gemodelleerd.',
      ],
      derive: [
        'De vervalsnelheid is evenredig met het aantal niet-vervallen atomen.',
        'Variabelen scheiden en integreren.',
        'N(0) = N₀ toepassen.',
        'Definieer t½ door N(t½) = N₀/2; los op naar λ.',
        'Activiteit = vervallen per seconde = λ·N(t).',
      ],
      research: {
        questions: [
          'Archeologen gebruiken de Libby-halfwaardetijd (5568 jaar) in plaats van de fysische waarde. Waarom zijn kalibratieconventies belangrijk?',
          'Hoe zou je experimenteel het verschil detecteren tussen continue en stochastische verval?',
        ],
        challenge: 'Breid het model uit naar seculair evenwicht met twee isotopen (ouder → dochter → stabiel). Onder welke voorwaarde geldt A_dochter ≈ A_ouder?',
      },
      notePlaceholder: 'λ = ln 2 / t½ — de eenvoudigste eerste-orde-snelheidswet in de natuur…',
    },
  },

  'langmuir': {
    de: {
      predict: [
        'Bei p = 1/K beträgt die Bedeckung genau 0,5.',
        'Die Langmuir-Isotherme ist konkav: die zweite Ableitung ist für alle p > 0 negativ.',
      ],
      breaks: [
        'Nur Einschicht-Adsorption; die BET-Isotherme erweitert das auf Mehrschichten.',
        'Setzt voraus, dass alle Stellen äquivalent und nicht wechselwirkend sind.',
        'Die Hill-Gleichung mit n=1 ist identisch mit Langmuir.',
      ],
      derive: [
        'Im Gleichgewicht ergibt die Gleichsetzung der Adsorptions- und Desorptionsraten: θ = Kp/(1+Kp) mit K = k_ads/k_des.',
        'Der linearisierte Langmuir-Plot: p/θ = 1/K + p, ergibt eine Gerade mit Steigung 1 und Achsenabschnitt 1/K.',
        'Van\'t-Hoff-Gleichung: K(T) = K_ref * exp(ΔH/R * (1/T_ref - 1/T)).',
      ],
      research: {
        questions: [
          'Wie verallgemeinert die BET-Isotherme Langmuir auf Mehrschicht-Adsorption?',
          'Was verrät der van\'t-Hoff-Plot von ln(K) vs 1/T über die Adsorptionsenthalpie?',
        ],
        challenge: 'Leite die kinetische Relaxationszeit τ = 1/(k_ads·p + k_des) ab und überprüfe sie durch RK4-Integration.',
      },
      notePlaceholder: 'Wie verschiebt sich der Halbbedeckungsdruck durch Erhöhung von K?',
    },
    fr: {
      predict: [
        'À p = 1/K, le taux de couverture est exactement 0,5.',
        'L\'isotherme de Langmuir est concave : la dérivée seconde est négative pour tout p > 0.',
      ],
      breaks: [
        'Adsorption monocouche uniquement ; l\'isotherme BET étend cela aux multicouches.',
        'Suppose que tous les sites sont équivalents et sans interaction.',
        'L\'équation de Hill avec n=1 est identique à Langmuir.',
      ],
      derive: [
        'À l\'équilibre, l\'égalisation des vitesses d\'adsorption et de désorption donne : θ = Kp/(1+Kp) avec K = k_ads/k_des.',
        'Le graphique de Langmuir linéarisé : p/θ = 1/K + p, donnant une droite de pente 1 et d\'ordonnée 1/K.',
        'Équation de van\'t Hoff : K(T) = K_ref * exp(ΔH/R * (1/T_ref - 1/T)).',
      ],
      research: {
        questions: [
          'Comment l\'isotherme BET généralise-t-elle Langmuir à l\'adsorption multicouche ?',
          'Que révèle le graphique de van\'t Hoff de ln(K) vs 1/T sur l\'enthalpie d\'adsorption ?',
        ],
        challenge: 'Dériver le temps de relaxation cinétique τ = 1/(k_ads·p + k_des) et vérifier par intégration RK4.',
      },
      notePlaceholder: 'Comment l\'augmentation de K déplace-t-elle la pression de demi-couverture ?',
    },
    es: {
      predict: [
        'En p = 1/K la cobertura es exactamente 0,5.',
        'La isoterma de Langmuir es cóncava: la segunda derivada es negativa para todo p > 0.',
      ],
      breaks: [
        'Solo adsorción monocapa; la isoterma BET se extiende a multicapa.',
        'Asume que todos los sitios son equivalentes y no interactuantes.',
        'La ecuación de Hill con n=1 es idéntica a Langmuir.',
      ],
      derive: [
        'En equilibrio, igualar las tasas de adsorción y desorción da: θ = Kp/(1+Kp) con K = k_ads/k_des.',
        'El gráfico de Langmuir linealizado: p/θ = 1/K + p, dando una línea recta con pendiente 1 e intercepto 1/K.',
        'Ecuación de van\'t Hoff: K(T) = K_ref * exp(ΔH/R * (1/T_ref - 1/T)).',
      ],
      research: {
        questions: [
          '¿Cómo generaliza la isoterma BET el modelo de Langmuir a la adsorción multicapa?',
          '¿Qué revela el gráfico de van\'t Hoff de ln(K) vs 1/T sobre la entalpía de adsorción?',
        ],
        challenge: 'Deriva el tiempo de relajación cinética τ = 1/(k_ads·p + k_des) y verifica mediante integración RK4.',
      },
      notePlaceholder: '¿Cómo desplaza el aumento de K la presión de media cobertura?',
    },
    nl: {
      predict: [
        'Bij p = 1/K is de bezetting precies 0,5.',
        'De Langmuir-isotherm is concaaf: de tweede afgeleide is negatief voor alle p > 0.',
      ],
      breaks: [
        'Alleen enkelvoudige laag adsorptie; de BET-isotherm breidt dit uit naar meerlagen.',
        'Neemt aan dat alle plaatsen equivalent en niet-wisselwerkend zijn.',
        'De Hill-vergelijking met n=1 is identiek aan Langmuir.',
      ],
      derive: [
        'Bij evenwicht geeft het gelijkstellen van adsorptie- en desorptiesnelheden: θ = Kp/(1+Kp) met K = k_ads/k_des.',
        'De gelineariseerde Langmuir-plot: p/θ = 1/K + p, geeft een rechte lijn met helling 1 en snijpunt 1/K.',
        'Van\'t Hoff-vergelijking: K(T) = K_ref * exp(ΔH/R * (1/T_ref - 1/T)).',
      ],
      research: {
        questions: [
          'Hoe generaliseert de BET-isotherm Langmuir naar meerlaagse adsorptie?',
          'Wat onthult de van\'t Hoff-plot van ln(K) vs 1/T over de adsorptie-enthalpie?',
        ],
        challenge: 'Leid de kinetische relaxatietijd τ = 1/(k_ads·p + k_des) af en verifieer door RK4-integratie.',
      },
      notePlaceholder: 'Hoe verschuift de halve-bedekkingsdruk door K te vergroten?',
    },
  },

  'butler-volmer': {
    de: {
      predict: [
        'α=0,5 einstellen und T von 298 K auf 373 K erhöhen. Wird die Kurve steiler oder flacher? Warum reduziert höhere Temperatur die Tafel-Steigung?',
        'α=0,3 einstellen (asymmetrisch). Ist der anodische Strom bei gleichem |η| größer oder kleiner als der kathodische Strom? Welche Richtung wird begünstigt?',
        'η_max auf 0,1 V einstellen und nahe η=0 schauen. Sieht die Kurve linear aus?',
      ],
      breaks: [
        'Einstufiger Elektronentransfer angenommen; Mehrstufenmechanismen ändern den scheinbaren Übertragungskoeffizienten.',
        'Konzentration von Reaktanten und Produkten wird konstant gehalten (keine Massentransportbegrenzungen).',
        'i₀ wird als konstant behandelt; in Wirklichkeit hängt es von Elektrodenmaterial, Oberfläche und Konzentration ab.',
        'Temperaturunabhängiges α angenommen; quantenmechanische Tunnelkorrekturen ignoriert.',
      ],
      derive: [
        'Übergangszustandstheorie: Rate ∝ exp(−ΔG‡/RT). Für Elektrodenreaktionen verschiebt sich ΔG‡ linear mit der Überspannung η um ±αFη.',
        'Anodische Rate ka ∝ exp(αFη/RT); kathodische Rate kc ∝ exp(−(1−α)Fη/RT). Nettostrom i = i₀(ka − kc).',
        'Bei η=0 Gleichgewicht: ka=kc → i=0 und i₀ ist der Austauschstrom (gleiche Hin- und Rückraten).',
        'Für α=0,5: i/i₀ = exp(η/(2V_T)) − exp(−η/(2V_T)) = 2·sinh(η/(2V_T)) — exakte Sinh-Form.',
      ],
      research: {
        questions: [
          'Bei η = V_T mit α=0,5, was ist log₁₀(i/i₀)? Wie verhält sich das zur Tafel-Steigung b?',
          'α von 0,5 auf 0,8 erhöhen. In welche Richtung wird die Polarisationskurve asymmetrischer?',
        ],
        challenge: 'Leite die Linearnäherung i ≈ i₀·η/V_T aus der Butler-Volmer-Gleichung mit einer Taylor-Entwicklung für kleines η/V_T ab.',
      },
      notePlaceholder: 'Was passiert mit der Tafel-Steigung b bei T → 0? Nähert sich die BV-Kurve einer Stufenfunktion? Warum?',
    },
    fr: {
      predict: [
        'Régler α=0,5 et augmenter T de 298 K à 373 K. La courbe se raidit-elle ou s\'aplatit-elle ? Pourquoi une température plus élevée réduit-elle la pente de Tafel ?',
        'Régler α=0,3 (asymétrique). Le courant anodique est-il plus grand ou plus petit que le courant cathodique au même |η| ? Quelle direction est favorisée ?',
        'Régler η_max à 0,1 V et regarder près de η=0. La courbe semble-t-elle linéaire ?',
      ],
      breaks: [
        'Transfert d\'électron en une étape supposé ; les mécanismes multi-étapes modifient le coefficient de transfert apparent.',
        'Concentration des réactifs et des produits maintenue constante (pas de limitations de transfert de masse).',
        'i₀ traité comme constant ; en réalité il dépend du matériau de l\'électrode, de la surface et de la concentration.',
        'α indépendant de la température supposé ; corrections de tunneling quantique mécanique ignorées.',
      ],
      derive: [
        'Théorie de l\'état de transition : taux ∝ exp(−ΔG‡/RT). Pour la réaction d\'électrode, ΔG‡ se déplace linéairement avec la surtension η de ±αFη.',
        'Taux anodique ka ∝ exp(αFη/RT) ; taux cathodique kc ∝ exp(−(1−α)Fη/RT). Courant net i = i₀(ka − kc).',
        'À η=0 équilibre : ka=kc → i=0 et i₀ est le courant d\'échange (taux direct et inverse égaux).',
        'Pour α=0,5 : i/i₀ = exp(η/(2V_T)) − exp(−η/(2V_T)) = 2·sinh(η/(2V_T)) — forme sinh exacte.',
      ],
      research: {
        questions: [
          'À η = V_T avec α=0,5, quel est log₁₀(i/i₀) ? Comment cela se compare-t-il à la pente de Tafel b ?',
          'Augmenter α de 0,5 à 0,8. Dans quelle direction la courbe de polarisation devient-elle plus asymétrique ?',
        ],
        challenge: 'Dériver l\'approximation linéaire i ≈ i₀·η/V_T à partir de l\'équation Butler-Volmer par un développement de Taylor pour η/V_T petit.',
      },
      notePlaceholder: 'Que se passe-t-il pour la pente de Tafel b lorsque T → 0 ? La courbe BV s\'approche-t-elle d\'une fonction en escalier ? Pourquoi ?',
    },
    es: {
      predict: [
        'Establece α=0,5 y aumenta T de 298 K a 373 K. ¿La curva se vuelve más pronunciada o más plana? ¿Por qué la temperatura más alta reduce la pendiente de Tafel?',
        'Establece α=0,3 (asimétrico). ¿La corriente anódica es mayor o menor que la catódica al mismo |η|? ¿Qué dirección se favorece?',
        'Establece η_max a 0,1 V y mira cerca de η=0. ¿Parece la curva lineal?',
      ],
      breaks: [
        'Se asume transferencia de electrón en un solo paso; los mecanismos de múltiples pasos alteran el coeficiente de transferencia aparente.',
        'La concentración de reactivos y productos se mantiene constante (sin limitaciones de transporte de masa).',
        'i₀ se trata como constante; en realidad depende del material del electrodo, área superficial y concentración.',
        'Se asume α independiente de la temperatura; las correcciones de tunelación cuántica mecánica son ignoradas.',
      ],
      derive: [
        'Teoría del estado de transición: tasa ∝ exp(−ΔG‡/RT). Para la reacción del electrodo, ΔG‡ se desplaza linealmente con la sobretensión η en ±αFη.',
        'Tasa anódica ka ∝ exp(αFη/RT); tasa catódica kc ∝ exp(−(1−α)Fη/RT). Corriente neta i = i₀(ka − kc).',
        'En η=0 equilibrio: ka=kc → i=0 e i₀ es la corriente de intercambio (tasas directas e inversas iguales).',
        'Para α=0,5: i/i₀ = exp(η/(2V_T)) − exp(−η/(2V_T)) = 2·sinh(η/(2V_T)) — forma sinh exacta.',
      ],
      research: {
        questions: [
          'En η = V_T con α=0,5, ¿cuánto es log₁₀(i/i₀)? ¿Cómo se compara esto con la pendiente de Tafel b?',
          'Aumenta α de 0,5 a 0,8. ¿En qué dirección se vuelve más asimétrica la curva de polarización?',
        ],
        challenge: 'Deriva la aproximación lineal i ≈ i₀·η/V_T de la ecuación de Butler-Volmer usando una expansión de Taylor para η/V_T pequeño.',
      },
      notePlaceholder: '¿Qué ocurre con la pendiente de Tafel b cuando T → 0? ¿La curva BV se aproxima a una función escalón? ¿Por qué?',
    },
    nl: {
      predict: [
        'Stel α=0,5 in en verhoog T van 298 K naar 373 K. Wordt de curve steiler of vlakker? Waarom vermindert hogere temperatuur de Tafel-helling?',
        'Stel α=0,3 in (asymmetrisch). Is de anodische stroom groter of kleiner dan de kathodische stroom bij hetzelfde |η|? Welke richting wordt begunstigd?',
        'Stel η_max in op 0,1 V en kijk nabij η=0. Ziet de curve er lineair uit?',
      ],
      breaks: [
        'Eenstaps-elektrontransfer aangenomen; meerstapsmechanismen wijzigen de schijnbare overdrachtscoëfficiënt.',
        'Concentratie van reactanten en producten wordt constant gehouden (geen massatransportbeperkingen).',
        'i₀ behandeld als constant; in werkelijkheid hangt het af van elektrodemateriaal, oppervlak en concentratie.',
        'Temperatuuronafhankelijk α aangenomen; kwantummechanische tunnelcorrecties genegeerd.',
      ],
      derive: [
        'Overgangstoestandstheorie: snelheid ∝ exp(−ΔG‡/RT). Voor de elektrode-reactie verschuift ΔG‡ lineair met overpotentiaal η met ±αFη.',
        'Anodische snelheid ka ∝ exp(αFη/RT); kathodische snelheid kc ∝ exp(−(1−α)Fη/RT). Nettostroom i = i₀(ka − kc).',
        'Bij η=0 evenwicht: ka=kc → i=0 en i₀ is de uitwisselingsstroom (gelijke voor- en terugwaartse snelheden).',
        'Voor α=0,5: i/i₀ = exp(η/(2V_T)) − exp(−η/(2V_T)) = 2·sinh(η/(2V_T)) — exacte sinh-vorm.',
      ],
      research: {
        questions: [
          'Bij η = V_T met α=0,5, wat is log₁₀(i/i₀)? Hoe verhoudt dit zich tot de Tafel-helling b?',
          'Verhoog α van 0,5 naar 0,8. In welke richting wordt de polarisatiecurve asymmetrischer?',
        ],
        challenge: 'Leid de lineaire benadering i ≈ i₀·η/V_T af uit de Butler-Volmer-vergelijking met een Taylor-ontwikkeling voor kleine η/V_T.',
      },
      notePlaceholder: 'Wat gebeurt er met de Tafel-helling b wanneer T → 0? Benadert de BV-curve een stapfunctie? Waarom?',
    },
  },
'enzyme-kinetics': {
    de: {
      predict: [
        'Bei [S] = Km, welcher Anteil von Vmax wird erreicht?',
        'Wie verändert kompetitive Hemmung das Lineweaver–Burk-Diagramm?',
        'Welcher Hemmtyp senkt das scheinbare Vmax?',
      ],
      breaks: [
        'Setzt den Fließgleichgewichtszustand voraus (Gleichgewicht des ES-Komplexes), der bei sehr kurzen Zeitskalen zusammenbricht.',
        'Nur Einsubstrat-Reaktion; viele Enzyme haben zwei Substrate.',
        'Modelliert keine Kooperativität (Hill-Gleichung) oder allosterische Regulation.',
      ],
      derive: [
        'Im Fließgleichgewicht entspricht die Bildung des ES-Komplexes seinem Zerfall: k₁[E][S] = (k₋₁ + k₂)[ES].',
        'Km = (k₋₁ + k₂)/k₁ ist die Substratkonzentration bei halbmaximaler Reaktionsrate.',
        'Vmax = k₂·[E_gesamt]. Rate = Vmax·[S] / (Km + [S]).',
        'Ein kompetitiver Inhibitor bindet nur das freie Enzym und erhöht das scheinbare Km um den Faktor α = 1 + [I]/Ki.',
      ],
      research: {
        questions: [
          'Warum ist das Lineweaver–Burk-Diagramm bei niedrigem [S] ungenau? Was ist eine bessere Transformation?',
          'Wie nutzen pharmazeutische Wirkstoffe die Enzymhemmung aus?',
        ],
        challenge: 'Passe die verrauschten Daten an, um Ki aus kompetitiver Hemmung bei zwei [I]-Werten zu bestimmen.',
      },
      notePlaceholder: 'Notiere, wie sich Km und Vmax unter jedem Hemmtyp ändern…',
    },
    fr: {
      predict: [
        'À [S] = Km, quelle fraction de Vmax est atteinte ?',
        'Comment l\'inhibition compétitive modifie-t-elle le diagramme de Lineweaver–Burk ?',
        'Quel type d\'inhibiteur abaisse le Vmax apparent ?',
      ],
      breaks: [
        'Suppose un état quasi-stationnaire (équilibre du complexe ES), qui se rompt à des échelles de temps très courtes.',
        'Réaction à un seul substrat uniquement ; de nombreuses enzymes ont deux substrats.',
        'Ne modélise pas la coopérativité (équation de Hill) ni la régulation allostérique.',
      ],
      derive: [
        'À l\'état quasi-stationnaire, la formation du complexe ES est égale à sa décomposition : k₁[E][S] = (k₋₁ + k₂)[ES].',
        'Km = (k₋₁ + k₂)/k₁ est la concentration en substrat à la demi-vitesse maximale.',
        'Vmax = k₂·[E_total]. Vitesse = Vmax·[S] / (Km + [S]).',
        'Un inhibiteur compétitif ne se lie qu\'à l\'enzyme libre, augmentant le Km apparent d\'un facteur α = 1 + [I]/Ki.',
      ],
      research: {
        questions: [
          'Pourquoi le diagramme de Lineweaver–Burk est-il imprécis à [S] faible ? Quelle est une meilleure transformation ?',
          'Comment les médicaments pharmaceutiques exploitent-ils l\'inhibition enzymatique ?',
        ],
        challenge: 'Ajustez les données bruitées pour déterminer Ki à partir de l\'inhibition compétitive à deux valeurs de [I].',
      },
      notePlaceholder: 'Notez comment Km et Vmax changent pour chaque type d\'inhibiteur…',
    },
    es: {
      predict: [
        '¿Qué fracción de Vmax se alcanza cuando [S] = Km?',
        '¿Cómo cambia la inhibición competitiva el diagrama de Lineweaver–Burk?',
        '¿Qué tipo de inhibidor reduce el Vmax aparente?',
      ],
      breaks: [
        'Asume estado estacionario (equilibrio del complejo ES), que se rompe a escalas de tiempo muy cortas.',
        'Solo reacción de un sustrato; muchas enzimas tienen dos sustratos.',
        'No modela cooperatividad (ecuación de Hill) ni regulación alostérica.',
      ],
      derive: [
        'En estado estacionario, la formación del complejo ES iguala su descomposición: k₁[E][S] = (k₋₁ + k₂)[ES].',
        'Km = (k₋₁ + k₂)/k₁ es la concentración de sustrato a la tasa semimáxima.',
        'Vmax = k₂·[E_total]. Tasa = Vmax·[S] / (Km + [S]).',
        'Un inhibidor competitivo solo se une a la enzima libre, aumentando el Km aparente por un factor α = 1 + [I]/Ki.',
      ],
      research: {
        questions: [
          '¿Por qué el diagrama de Lineweaver–Burk es impreciso a [S] bajo? ¿Cuál es una mejor transformación?',
          '¿Cómo explotan los fármacos la inhibición enzimática?',
        ],
        challenge: 'Ajusta los datos ruidosos para determinar Ki a partir de la inhibición competitiva con dos valores de [I].',
      },
      notePlaceholder: 'Anota cómo cambian Km y Vmax bajo cada tipo de inhibidor…',
    },
    nl: {
      predict: [
        'Bij [S] = Km, welke fractie van Vmax wordt bereikt?',
        'Hoe verandert competitieve remming het Lineweaver–Burk-diagram?',
        'Welk remmingstype verlaagt het schijnbare Vmax?',
      ],
      breaks: [
        'Gaat uit van de evenwichtstoestand (evenwicht van het ES-complex), die bij zeer korte tijdschalen instort.',
        'Alleen enkelvoudige substraatreactie; veel enzymen hebben twee substraten.',
        'Modelleert geen coöperativiteit (Hill-vergelijking) of allosterische regulatie.',
      ],
      derive: [
        'In de evenwichtstoestand is de vorming van het ES-complex gelijk aan de afbraak: k₁[E][S] = (k₋₁ + k₂)[ES].',
        'Km = (k₋₁ + k₂)/k₁ is de substraatconcentratie bij de halvemaximale snelheid.',
        'Vmax = k₂·[E_totaal]. Snelheid = Vmax·[S] / (Km + [S]).',
        'Een competitieve remmer bindt alleen het vrije enzym en verhoogt het schijnbare Km met factor α = 1 + [I]/Ki.',
      ],
      research: {
        questions: [
          'Waarom is het Lineweaver–Burk-diagram onnauwkeurig bij lage [S]? Wat is een betere transformatie?',
          'Hoe maken geneesmiddelen gebruik van enzymremming?',
        ],
        challenge: 'Pas de ruizige gegevens aan om Ki te bepalen uit competitieve remming bij twee [I]-waarden.',
      },
      notePlaceholder: 'Let op hoe Km en Vmax veranderen bij elk remmingstype…',
    },
  },
  'hill-binding': {
    de: {
      predict: [
        'Was passiert mit der Sigmoidform, wenn du n von 1 auf 4 erhöhst?',
        'Bei welchem pO₂ ist HbA zu 90 % gesättigt? Bei welchem zu 10 %?',
        'Vergleiche die Kurven für Hämoglobin und Myoglobin: Welches gibt O₂ bei pO₂ = 20 mmHg leichter ab?',
      ],
      breaks: [
        'Feste Temperatur und fester pH-Wert. Echtes HbA verschiebt P50 mit CO₂ und pH (Bohr-Effekt) – hier nicht modelliert.',
        'Die Hill-Gleichung ist eine phänomenologische Kurvenanpassung; sie beschreibt nicht den Vier-Bindungsstellen-MWC-Mechanismus.',
        'Der Myoglobin-Wert P50 ≈ 2,8 mmHg ist ein Näherungswert; Primärquellen geben einen Bereich von ca. 1–3 mmHg an.',
        'Fetales Hämoglobin (HbF) hat ein niedrigeres P50 als HbA; dieses Modell zeigt nur HbA.',
      ],
      derive: [
        'Bei halber Sättigung (θ = 0,5) ergibt das Einsetzen von pO₂ = P50 in die Hill-Gleichung einen Nenner von 2·P50ⁿ und exakt θ = 0,5.',
        'Für n = 1 ist die Hill-Gleichung identisch mit der Michaelis–Menten-Kinetik.',
        'Positive Kooperativität (n > 1) steilt den Übergang auf. Die vier Häm-Gruppen in HbA kommunizieren über Konformationsänderungen (T→R-Zustand, Monod–Wyman–Changeux-Modell).',
      ],
      research: {
        questions: [
          'Warum liegt der Hill-Koeffizient n für HbA zwischen 1 und 4 und ist nicht gleich 4?',
          'Wie senkt 2,3-BPG P50? Welchen physiologischen Vorteil bringt das?',
        ],
        challenge: 'Leite die Monod–Wyman–Changeux (MWC)-Gleichung her und zeige, dass die Hill-Gleichung ein spezieller Grenzfall ist.',
      },
      notePlaceholder: 'Wie hilft die Form der HbA-Kurve, O₂ in der Lunge aufzunehmen und im Gewebe abzugeben?',
    },
    fr: {
      predict: [
        'Que se passe-t-il avec la forme sigmoïde lorsque vous augmentez n de 1 à 4 ?',
        'À quel pO₂ HbA est-il saturé à 90 % ? À quel pO₂ est-il saturé à 10 % ?',
        'Comparez les courbes de l\'hémoglobine et de la myoglobine : laquelle libère le plus facilement l\'O₂ à pO₂ = 20 mmHg ?',
      ],
      breaks: [
        'T et pH fixes. Le vrai HbA déplace P50 avec CO₂ et pH (effet Bohr) — non modélisé ici.',
        'L\'équation de Hill est un ajustement de courbe phénoménologique ; elle ne décrit pas le mécanisme MWC à quatre sites.',
        'La valeur P50 ≈ 2,8 mmHg pour la myoglobine est approximative ; les sources primaires donnent une plage d\'environ 1–3 mmHg.',
        'L\'hémoglobine fœtale (HbF) a un P50 inférieur à HbA ; ce modèle ne montre que HbA.',
      ],
      derive: [
        'À la demi-saturation (θ = 0,5), en posant pO₂ = P50 dans l\'équation de Hill, le dénominateur vaut 2·P50ⁿ et θ = 0,5 exactement.',
        'Pour n = 1, l\'équation de Hill est identique à la cinétique de Michaelis–Menten.',
        'La coopérativité positive (n > 1) accentue la transition. Les quatre sites hèmes dans HbA communiquent par des changements conformationnels (état T→R, modèle Monod–Wyman–Changeux).',
      ],
      research: {
        questions: [
          'Pourquoi le coefficient de Hill n pour HbA est-il compris entre 1 et 4, et non égal à 4 ?',
          'Comment le 2,3-BPG abaisse-t-il P50 ? Quel avantage physiologique cela procure-t-il ?',
        ],
        challenge: 'Dérivez l\'équation de Monod–Wyman–Changeux (MWC) et montrez que l\'équation de Hill en est un cas limite particulier.',
      },
      notePlaceholder: 'Comment la forme de la courbe HbA l\'aide-t-elle à charger l\'O₂ dans les poumons et à le libérer dans les tissus ?',
    },
    es: {
      predict: [
        '¿Qué ocurre con la forma sigmoidal al aumentar n de 1 a 4?',
        '¿A qué pO₂ está HbA saturado al 90 %? ¿A qué pO₂ al 10 %?',
        'Compara las curvas de hemoglobina y mioglobina: ¿cuál libera O₂ más fácilmente a pO₂ = 20 mmHg?',
      ],
      breaks: [
        'T y pH fijos. El HbA real desplaza P50 con CO₂ y pH (efecto Bohr) — no modelado aquí.',
        'La ecuación de Hill es un ajuste de curva fenomenológico; no describe el mecanismo MWC de cuatro sitios.',
        'El valor P50 ≈ 2,8 mmHg de la mioglobina es aproximado; las fuentes primarias dan un rango de ≈1–3 mmHg.',
        'La hemoglobina fetal (HbF) tiene un P50 menor que HbA; este modelo solo muestra HbA.',
      ],
      derive: [
        'En la semisaturación (θ = 0,5), al sustituir pO₂ = P50 en la ecuación de Hill se obtiene un denominador de 2·P50ⁿ y θ = 0,5 exactamente.',
        'Para n = 1, la ecuación de Hill es idéntica a la cinética de Michaelis–Menten.',
        'La cooperatividad positiva (n > 1) hace más pronunciada la transición. Los cuatro grupos hemo en HbA se comunican mediante cambios conformacionales (estado T→R, modelo Monod–Wyman–Changeux).',
      ],
      research: {
        questions: [
          '¿Por qué el coeficiente de Hill n para HbA es menor que 4 y no igual a 4?',
          '¿Cómo reduce el 2,3-BPG el P50? ¿Qué ventaja fisiológica ofrece esto?',
        ],
        challenge: 'Deriva la ecuación de Monod–Wyman–Changeux (MWC) y muestra que la ecuación de Hill es un caso límite especial.',
      },
      notePlaceholder: '¿Cómo ayuda la forma de la curva de HbA a cargar O₂ en los pulmones y liberarlo en los tejidos?',
    },
    nl: {
      predict: [
        'Wat gebeurt er met de sigmoïde vorm als je n verhoogt van 1 naar 4?',
        'Bij welk pO₂ is HbA voor 90 % verzadigd? Bij welk pO₂ voor 10 %?',
        'Vergelijk de curves van hemoglobine en myoglobine: welke geeft O₂ makkelijker af bij pO₂ = 20 mmHg?',
      ],
      breaks: [
        'Vaste T en pH. Echt HbA verschuift P50 met CO₂ en pH (Bohr-effect) — hier niet gemodelleerd.',
        'De Hill-vergelijking is een fenomenologische curvefit; ze beschrijft niet het vierbindingsplaats-MWC-mechanisme.',
        'De myoglobine-waarde P50 ≈ 2,8 mmHg is een benadering; primaire bronnen geven een bereik van ≈1–3 mmHg.',
        'Foetaal hemoglobine (HbF) heeft een lager P50 dan HbA; dit model toont alleen HbA.',
      ],
      derive: [
        'Bij halve verzadiging (θ = 0,5) geeft invullen van pO₂ = P50 in de Hill-vergelijking een noemer van 2·P50ⁿ en θ = 0,5 exact.',
        'Voor n = 1 is de Hill-vergelijking identiek aan de Michaelis–Menten-kinetiek.',
        'Positieve coöperativiteit (n > 1) maakt de overgang steiler. De vier heemgroepen in HbA communiceren via conformatieveranderingen (T→R-toestand, Monod–Wyman–Changeux-model).',
      ],
      research: {
        questions: [
          'Waarom ligt de Hill-coëfficiënt n voor HbA tussen 1 en 4, en is hij niet gelijk aan 4?',
          'Hoe verlaagt 2,3-BPG P50? Welk fysiologisch voordeel biedt dit?',
        ],
        challenge: 'Leid de Monod–Wyman–Changeux (MWC)-vergelijking af en toon aan dat de Hill-vergelijking een speciaal grenseval is.',
      },
      notePlaceholder: 'Hoe helpt de vorm van de HbA-curve bij het laden van O₂ in de longen en het afgeven ervan in de weefsels?',
    },
  },
  'mwc-allosteric': {
    de: {
      predict: [
        'Wenn c=1, binden T- und R-Zustand gleich stark, sodass Y zur nicht-kooperativen Langmuir-Isotherme Y = alpha/(1+alpha) vereinfacht.',
        'Der Hill-Koeffizient h erfüllt 1 < h < n; für n=4, L=100, c=0,01 gilt h ≈ 2,362.',
      ],
      breaks: [
        'Nur zwei Konformationszustände (T und R); reale Proteine können mehr haben.',
        'Kein expliziter ligandeninduzierter Fit (KNF-Modell); das MWC-Modell ist rein konzertiert.',
        'Die aufgezählte Sättigung ist für n > 12 zu langsam.',
      ],
      derive: [
        'Bei alpha=0 gilt R(0) = 1/(1+L). Für L=100 ergibt sich R(0) ≈ 0,0099 — fast vollständig im T-Zustand.',
        'Für n=1 vereinfacht sich Y zu Y = alpha·K_eff / (1 + alpha·K_eff) mit K_eff = (1+Lc)/(1+L).',
        'Der Hill-Koeffizient bei halbmaximaler Sättigung misst die Kooperativität: h = d[logit Y]/d[log alpha] ausgewertet bei Y=0,5.',
      ],
      research: {
        questions: [
          'Wie unterscheidet sich das MWC-Modell vom KNF-(sequenziellen) Modell?',
          'Warum ist der Hill-Koeffizient im MWC-Modell immer kleiner als n?',
        ],
        challenge: 'Zeige, dass die MWC-Sättigungsfunktion mit c=1 exakt zur Langmuir-Isotherme reduziert.',
      },
      notePlaceholder: 'Wie verschiebt die Änderung von L den Übergang vom T- in den R-Zustand?',
    },
    fr: {
      predict: [
        'Quand c=1, les états T et R se lient également, de sorte que Y se réduit à l\'isotherme de Langmuir non coopérative Y = alpha/(1+alpha).',
        'Le coefficient de Hill h satisfait 1 < h < n ; pour n=4, L=100, c=0,01 : h ≈ 2,362.',
      ],
      breaks: [
        'Seulement deux états conformationnels (T et R) ; les vraies protéines peuvent en avoir davantage.',
        'Pas d\'ajustement induit par le ligand (modèle KNF) ; le modèle MWC est purement concerté.',
        'La saturation énumérée est trop lente pour n > 12.',
      ],
      derive: [
        'À alpha=0, R(0) = 1/(1+L). Pour L=100, R(0) ≈ 0,0099 — presque entièrement dans l\'état T.',
        'Pour n=1, Y se simplifie en Y = alpha·K_eff / (1 + alpha·K_eff) avec K_eff = (1+Lc)/(1+L).',
        'Le coefficient de Hill à la demi-saturation mesure la coopérativité : h = d[logit Y]/d[log alpha] évalué en Y=0,5.',
      ],
      research: {
        questions: [
          'En quoi le modèle MWC diffère-t-il du modèle KNF (séquentiel) ?',
          'Pourquoi le coefficient de Hill est-il toujours inférieur à n dans le modèle MWC ?',
        ],
        challenge: 'Montrez que la fonction de saturation MWC avec c=1 se réduit exactement à l\'isotherme de Langmuir.',
      },
      notePlaceholder: 'Comment la modification de L déplace-t-elle la transition de l\'état T vers l\'état R ?',
    },
    es: {
      predict: [
        'Cuando c=1, los estados T y R se unen por igual, por lo que Y se reduce a la isoterma de Langmuir no cooperativa Y = alpha/(1+alpha).',
        'El coeficiente de Hill h satisface 1 < h < n; para n=4, L=100, c=0,01: h ≈ 2,362.',
      ],
      breaks: [
        'Solo dos estados conformacionales (T y R); las proteínas reales pueden tener más.',
        'No hay ajuste inducido por ligando explícito (modelo KNF); el modelo MWC es puramente concertado.',
        'La saturación enumerada es demasiado lenta para n > 12.',
      ],
      derive: [
        'En alpha=0, R(0) = 1/(1+L). Para L=100, R(0) ≈ 0,0099 — casi completamente en el estado T.',
        'Para n=1, Y se simplifica a Y = alpha·K_eff / (1 + alpha·K_eff) con K_eff = (1+Lc)/(1+L).',
        'El coeficiente de Hill en la semisaturación mide la cooperatividad: h = d[logit Y]/d[log alpha] evaluado en Y=0,5.',
      ],
      research: {
        questions: [
          '¿En qué se diferencia el modelo MWC del modelo KNF (secuencial)?',
          '¿Por qué el coeficiente de Hill es siempre menor que n en el modelo MWC?',
        ],
        challenge: 'Muestra que la función de saturación MWC con c=1 se reduce exactamente a la isoterma de Langmuir.',
      },
      notePlaceholder: '¿Cómo desplaza el cambio de L la transición del estado T al estado R?',
    },
    nl: {
      predict: [
        'Wanneer c=1 binden T- en R-toestand even sterk, zodat Y reduceert tot de niet-coöperatieve Langmuir-isotherm Y = alpha/(1+alpha).',
        'De Hill-coëfficiënt h voldoet aan 1 < h < n; voor n=4, L=100, c=0,01: h ≈ 2,362.',
      ],
      breaks: [
        'Slechts twee conformatietoestanden (T en R); echte eiwitten kunnen er meer hebben.',
        'Geen expliciete ligand-geïnduceerde fit (KNF-model); het MWC-model is puur geconcerteerd.',
        'De opgetelde verzadiging is te traag voor n > 12.',
      ],
      derive: [
        'Bij alpha=0 geldt R(0) = 1/(1+L). Voor L=100 is R(0) ≈ 0,0099 — bijna volledig in de T-toestand.',
        'Voor n=1 vereenvoudigt Y tot Y = alpha·K_eff / (1 + alpha·K_eff) met K_eff = (1+Lc)/(1+L).',
        'De Hill-coëfficiënt bij halve verzadiging meet de coöperativiteit: h = d[logit Y]/d[log alpha] geëvalueerd bij Y=0,5.',
      ],
      research: {
        questions: [
          'Hoe verschilt het MWC-model van het KNF-(sequentiële) model?',
          'Waarom is de Hill-coëfficiënt in het MWC-model altijd kleiner dan n?',
        ],
        challenge: 'Toon aan dat de MWC-verzadigingsfunctie met c=1 precies reduceert tot de Langmuir-isotherm.',
      },
      notePlaceholder: 'Hoe verschuift het veranderen van L de overgang van de T-toestand naar de R-toestand?',
    },
  },
  'age-structure': {
    de: {
      predict: [
        'Erhöhe f₂ von 5 auf 10. Steigt λ? Wie ändert sich R₀?',
        'Setze s₀=0,25 (stationärer Wert). Was ist λ? Was ergibt R₀?',
        'Die 2-Altersklassen-Matrix [[0,4],[0,5,0]] ist imprimitiv. Was tut die Population über die Zeit?',
      ],
      breaks: [
        'Nur deterministisch: keine demographische Stochastizität.',
        'Zeitkonstante Geburtenraten und Überlebenswahrscheinlichkeiten; keine Umweltvariabilität.',
        'Nur Altersstruktur: stufenstrukturierte Modelle verwenden Lefkovitch-Matrizen.',
        'Keine räumliche Struktur; setzt eine geschlossene Population voraus.',
      ],
      derive: [
        'n(t+1) = L·n(t). Langfristig: n(t) ≈ c·λᵗ·w (Perron-Frobenius, primitives L).',
          'Charakteristisches Polynom (3 Altersklassen): det(L−λI) = −λ³ + f₁s₀λ + f₂s₀s₁ = 0.',
        'Division durch λ³: Euler-Lotka-Gleichung Σ lᵢfᵢ/λ^i = 1.',
        'Bei λ=1: s₀(f₁+s₁f₂)=1 → s₀=1/(f₁+s₁f₂) (stationäre Formel).',
      ],
      research: {
        questions: [
          'Warum impliziert R₀>1 für eine primitive Leslie-Matrix λ>1?',
          'Wie ändert sich die stabile Altersverteilung, wenn die Fruchtbarkeit auf ältere Altersklassen konzentriert ist?',
        ],
        challenge: 'Leite die Euler-Lotka-Gleichung aus dem charakteristischen Polynom der 3-Altersklassen-Leslie-Matrix her.',
      },
      notePlaceholder: 'Warum garantiert R₀>1 letztendlich Bevölkerungswachstum, auch wenn die anfängliche Altersverteilung nicht stabil ist?',
    },
    fr: {
      predict: [
        'Augmentez f₂ de 5 à 10. λ augmente-t-il ? Comment R₀ change-t-il ?',
        'Fixez s₀=0,25 (valeur stationnaire). Quelle est λ ? Que vaut R₀ ?',
        'La matrice à 2 classes d\'âge [[0,4],[0,5,0]] est imprimitive. Que fait la population au fil du temps ?',
      ],
      breaks: [
        'Déterministe uniquement : pas de stochasticité démographique.',
        'Fécondités et survies constantes dans le temps ; pas de variation environnementale.',
        'Structure par âge uniquement : les modèles à stades utilisent des matrices de Lefkovitch.',
        'Pas de structure spatiale ; suppose une population fermée.',
      ],
      derive: [
        'n(t+1) = L·n(t). À long terme : n(t) ≈ c·λᵗ·w (Perron-Frobenius, L primitif).',
        'Polynôme caractéristique (3 classes d\'âge) : det(L−λI) = −λ³ + f₁s₀λ + f₂s₀s₁ = 0.',
        'Division par λ³ : équation d\'Euler-Lotka Σ lᵢfᵢ/λ^i = 1.',
        'À λ=1 : s₀(f₁+s₁f₂)=1 → s₀=1/(f₁+s₁f₂) (formule stationnaire).',
      ],
      research: {
        questions: [
          'Pourquoi R₀>1 implique-t-il λ>1 pour une matrice de Leslie primitive ?',
          'Comment la distribution d\'âge stable change-t-elle lorsque la fécondité est concentrée dans les classes d\'âge plus âgées ?',
        ],
        challenge: 'Dérivez l\'équation d\'Euler-Lotka à partir du polynôme caractéristique de la matrice de Leslie à 3 classes d\'âge.',
      },
      notePlaceholder: 'Pourquoi R₀>1 garantit-il une croissance finale de la population même si la distribution initiale par âge n\'est pas stable ?',
    },
    es: {
      predict: [
        'Aumenta f₂ de 5 a 10. ¿Aumenta λ? ¿Cómo cambia R₀?',
        'Establece s₀=0,25 (valor estacionario). ¿Cuánto vale λ? ¿Cuánto R₀?',
        'La matriz de 2 edades [[0,4],[0,5,0]] es imprimaria. ¿Qué hace la población a lo largo del tiempo?',
      ],
      breaks: [
        'Solo determinista: sin estocasticidad demográfica.',
        'Fecundidades y supervivencias constantes en el tiempo; sin variación ambiental.',
        'Solo estructura de edades: los modelos por etapas usan matrices de Lefkovitch.',
        'Sin estructura espacial; asume una población cerrada.',
      ],
      derive: [
        'n(t+1) = L·n(t). A largo plazo: n(t) ≈ c·λᵗ·w (Perron-Frobenius, L primitivo).',
        'Polinomio característico (3 edades): det(L−λI) = −λ³ + f₁s₀λ + f₂s₀s₁ = 0.',
        'Dividir por λ³: ecuación de Euler-Lotka Σ lᵢfᵢ/λ^i = 1.',
        'En λ=1: s₀(f₁+s₁f₂)=1 → s₀=1/(f₁+s₁f₂) (fórmula estacionaria).',
      ],
      research: {
        questions: [
          '¿Por qué R₀>1 implica λ>1 para una matriz de Leslie primitiva?',
          '¿Cómo cambia la distribución estable de edades cuando la fecundidad se concentra en las clases de edad mayores?',
        ],
        challenge: 'Deriva la ecuación de Euler-Lotka a partir del polinomio característico de la matriz de Leslie de 3 edades.',
      },
      notePlaceholder: '¿Por qué R₀>1 garantiza el crecimiento poblacional final incluso si la distribución inicial de edades no es estable?',
    },
    nl: {
      predict: [
        'Verhoog f₂ van 5 naar 10. Stijgt λ? Hoe verandert R₀?',
        'Stel s₀=0,25 (stationaire waarde). Wat is λ? Wat is R₀?',
        'De 2-leeftijdsmatrix [[0,4],[0,5,0]] is imprimitief. Wat doet de populatie in de loop van de tijd?',
      ],
      breaks: [
        'Alleen deterministisch: geen demografische stochasticiteit.',
        'Tijdconstante vruchtbaarheden en overlevingswaarden; geen omgevingsvariatie.',
        'Alleen leeftijdsstructuur: stadia-gestructureerde modellen gebruiken Lefkovitch-matrices.',
        'Geen ruimtelijke structuur; veronderstelt een gesloten populatie.',
      ],
      derive: [
        'n(t+1) = L·n(t). Op lange termijn: n(t) ≈ c·λᵗ·w (Perron-Frobenius, primitief L).',
        'Karakteristiek polynoom (3 leeftijden): det(L−λI) = −λ³ + f₁s₀λ + f₂s₀s₁ = 0.',
        'Delen door λ³: Euler-Lotka-vergelijking Σ lᵢfᵢ/λ^i = 1.',
        'Bij λ=1: s₀(f₁+s₁f₂)=1 → s₀=1/(f₁+s₁f₂) (stationaire formule).',
      ],
      research: {
        questions: [
          'Waarom impliceert R₀>1 dat λ>1 voor een primitieve Leslie-matrix?',
          'Hoe verandert de stabiele leeftijdsverdeling als de vruchtbaarheid geconcentreerd is in oudere leeftijdsklassen?',
        ],
        challenge: 'Leid de Euler-Lotka-vergelijking af uit het karakteristiek polynoom van de 3-leeftijds Leslie-matrix.',
      },
      notePlaceholder: 'Waarom garandeert R₀>1 uiteindelijk bevolkingsgroei, zelfs als de initiële leeftijdsverdeling niet stabiel is?',
    },
  },
  'competitive-exclusion': {
    de: {
      predict: [
        'Setze α₁₂=0,5, α₂₁=0,5. Erhöhe α₂₁ auf 1,5. Was passiert mit Spezies 2?',
        'Setze α₁₂=α₂₁=1. Wo schneiden sich die Nullklinen? Probiere Anfangsbedingungen (10,20) und (20,10).',
        'Setze α₁₂=α₂₁=1,5. Starte nahe (90,10) und (10,90). Gleiches Ergebnis?',
      ],
      breaks: [
        'Realer Wettbewerb ist indirekt (gemeinsame Ressourcen), keine direkte Kopplung.',
        'Ignoriert räumliche Struktur, Stochastizität und Umweltschwankungen.',
        'Für n>2 Spezies sind die Bedingungen wesentlich komplexer.',
      ],
      derive: [
        'dN₁/dt=r₁N₁(1−N₁/K₁−α₁₂N₂/K₁). Nullkline: N₂=(K₁−N₁)/α₁₂.',
        'Schnittpunkt der Nullklinen: N₁*=(K₁−α₁₂K₂)/(1−α₁₂α₂₁).',
        'Koexistenz: beide N*>0. Erfordert K₁>α₁₂K₂ UND K₂>α₂₁K₁.',
        'Jacobi-Matrix: τ<0, Δ>0 genau dann, wenn 1−α₁₂α₂₁>0 (gleiche Bedingung wie für Koexistenz).',
      ],
      research: {
        questions: [
          'Was ist die gegenseitige Invasibilitätsbedingung und wie hängt sie mit der Koexistenz zusammen?',
          'Wann können zwei Spezies stabil koexistieren, wenn sie exakt dieselbe ökologische Nische besetzen?',
        ],
        challenge: 'Leite die genauen Jacobi-Eigenwerte am Koexistenzpunkt her und zeige, dass beide negativ sind, wenn α₁₂α₂₁<1.',
      },
      notePlaceholder: 'Warum bestimmt das Produkt α₁₂α₂₁ die Koexistenz?',
    },
    fr: {
      predict: [
        'Fixez α₁₂=0,5, α₂₁=0,5. Augmentez α₂₁ à 1,5. Que se passe-t-il pour l\'espèce 2 ?',
        'Fixez α₁₂=α₂₁=1. Où les nullclines se croisent-elles ? Essayez les conditions initiales (10,20) et (20,10).',
        'Fixez α₁₂=α₂₁=1,5. Partez de (90,10) et (10,90). Même résultat ?',
      ],
      breaks: [
        'La compétition réelle est indirecte (ressources partagées), pas un couplage direct.',
        'Ignore la structure spatiale, la stochasticité et les fluctuations environnementales.',
        'Pour n>2 espèces, les conditions sont beaucoup plus complexes.',
      ],
      derive: [
        'dN₁/dt=r₁N₁(1−N₁/K₁−α₁₂N₂/K₁). Nullcline : N₂=(K₁−N₁)/α₁₂.',
        'Intersection des nullclines : N₁*=(K₁−α₁₂K₂)/(1−α₁₂α₂₁).',
        'Coexistence : les deux N*>0. Requiert K₁>α₁₂K₂ ET K₂>α₂₁K₁.',
        'Jacobien τ<0, Δ>0 si et seulement si 1−α₁₂α₂₁>0 (même condition que la coexistence).',
      ],
      research: {
        questions: [
          'Quelle est la condition d\'invasibilité mutuelle et comment est-elle liée à la coexistence ?',
          'Dans quelles conditions deux espèces peuvent-elles coexister stablement si elles occupent exactement la même niche ?',
        ],
        challenge: 'Dérivez les valeurs propres exactes du jacobien au point de coexistence et montrez qu\'elles sont toutes deux négatives quand α₁₂α₂₁<1.',
      },
      notePlaceholder: 'Pourquoi le produit α₁₂α₂₁ détermine-t-il la coexistence ?',
    },
    es: {
      predict: [
        'Establece α₁₂=0,5, α₂₁=0,5. Aumenta α₂₁ a 1,5. ¿Qué le sucede a la especie 2?',
        'Establece α₁₂=α₂₁=1. ¿Dónde se intersectan las nulclinas? Prueba condiciones iniciales (10,20) y (20,10).',
        'Establece α₁₂=α₂₁=1,5. Comienza cerca de (90,10) y (10,90). ¿El mismo resultado?',
      ],
      breaks: [
        'La competencia real es indirecta (recursos compartidos), no un acoplamiento directo.',
        'Ignora la estructura espacial, la estocasticidad y las fluctuaciones ambientales.',
        'Para n>2 especies, las condiciones son mucho más complejas.',
      ],
      derive: [
        'dN₁/dt=r₁N₁(1−N₁/K₁−α₁₂N₂/K₁). Nulclina: N₂=(K₁−N₁)/α₁₂.',
        'Intersección de nulclinas: N₁*=(K₁−α₁₂K₂)/(1−α₁₂α₂₁).',
        'Coexistencia: ambas N*>0. Requiere K₁>α₁₂K₂ Y K₂>α₂₁K₁.',
        'Jacobiano τ<0, Δ>0 si y solo si 1−α₁₂α₂₁>0 (misma condición que la coexistencia).',
      ],
      research: {
        questions: [
          '¿Cuál es la condición de invasibilidad mutua y cómo se relaciona con la coexistencia?',
          '¿Cuándo pueden coexistir establemente dos especies si ocupan exactamente el mismo nicho?',
        ],
        challenge: 'Deriva los valores propios exactos del jacobiano en el punto de coexistencia y muestra que ambos son negativos cuando α₁₂α₂₁<1.',
      },
      notePlaceholder: '¿Por qué el producto α₁₂α₂₁ determina la coexistencia?',
    },
    nl: {
      predict: [
        'Stel α₁₂=0,5, α₂₁=0,5. Verhoog α₂₁ naar 1,5. Wat gebeurt er met soort 2?',
        'Stel α₁₂=α₂₁=1. Waar snijden de nulklinen elkaar? Probeer beginwaarden (10,20) en (20,10).',
        'Stel α₁₂=α₂₁=1,5. Begin bij (90,10) en (10,90). Zelfde uitkomst?',
      ],
      breaks: [
        'Echte concurrentie is indirect (gedeelde bronnen), geen directe koppeling.',
        'Negeert ruimtelijke structuur, stochasticiteit en omgevingsvariaties.',
        'Voor n>2 soorten zijn de voorwaarden veel complexer.',
      ],
      derive: [
        'dN₁/dt=r₁N₁(1−N₁/K₁−α₁₂N₂/K₁). Nulklijn: N₂=(K₁−N₁)/α₁₂.',
        'Snijpunt van nulklijen: N₁*=(K₁−α₁₂K₂)/(1−α₁₂α₂₁).',
        'Coëxistentie: beide N*>0. Vereist K₁>α₁₂K₂ EN K₂>α₂₁K₁.',
        'Jacobiaan τ<0, Δ>0 als en slechts als 1−α₁₂α₂₁>0 (zelfde voorwaarde als coëxistentie).',
      ],
      research: {
        questions: [
          'Wat is de wederzijdse invasibiliteitscondities en hoe hangt die samen met coëxistentie?',
          'Wanneer kunnen twee soorten stabiel coëxisteren als ze precies dezelfde niche bewonen?',
        ],
        challenge: 'Leid de exacte eigenwaarden van de Jacobiaan bij het coëxistentiepunt af en toon aan dat beide negatief zijn wanneer α₁₂α₂₁<1.',
      },
      notePlaceholder: 'Waarom bepaalt het product α₁₂α₂₁ de coëxistentie?',
    },
  },
  'drift': {
    de: {
      predict: [
        'Mit s = 0 und p₀ = 0,5 – wie viele von 20 Populationen enden mit Allel A fixiert?',
        'Gib A einen Vorteil von 1 % (s = 0,01). In einer Population von 20 – gewinnt es zuverlässig? Und mit 2000?',
        'Setze p₀ = 0,05 und s = 0. Welcher Anteil neuer Varianten setzt sich je durch?',
      ],
      breaks: [
        'Reale Populationen haben Mutation, Migration, Partnerwahl, überlappende Generationen und sich ändernde Größen. Jede dieser Komponenten verändert die Zahlen.',
        'Fitness ist hier eine einzige feste Zahl. In der Natur hängt sie von der Umwelt, anderen Genen und dem Verhalten aller anderen ab.',
      ],
      derive: [
        'Hardy–Weinberg: Bei zufälliger Paarung und ohne wirkende Kräfte bleiben Allelfrequenzen konstant und Genotypen stabilisieren sich bei festen Verhältnissen.',
        'Selektion: Kopien von A hinterlassen (1+s)-mal so viele Nachkommen. Durch die mittlere Fitness dividieren ergibt die neue Frequenz.',
        'Drift: Nur 2N Genkopien kommen in die nächste Generation, zufällig gezogen wie Murmeln aus einem Beutel.',
        'Die zufällige Veränderung pro Generation hat eine Varianz, die mit der Populationsgröße abnimmt. Kleine Populationen wandern schnell; große kaum.',
        'Selektion gewinnt, wenn ihr Druck größer ist als das Rauschen der Drift. Die Faustregel vergleicht beide.',
        'Kimura löste die Diffusionsgleichung für die Wahrscheinlichkeit, dass ein Allel schließlich die gesamte Population übernimmt.',
      ],
      research: {
        questions: [
          'Kimura argumentierte, dass die meisten DNA-Veränderungen in der Evolution neutral sind und sich durch Drift verbreiten. Was würde das für das Lesen von Genomen bedeuten?',
          'Könnte eine kulturelle Regel, wie ein Heiratsgesetz oder eine religiöse Praxis, wie ein Selektionskoeffizient s auf ein Gen wirken? Was müsste man messen, um das zu testen?',
        ],
        challenge: 'Füge eine Mutationsrate μ hinzu, die a in A und zurück umwandelt. Finde das Gleichgewicht, bei dem Mutation trotz Drift beide Allele am Leben erhält.',
      },
      notePlaceholder: 'In kleinen Populationen schlägt der Zufall die Selektion, weil…',
    },
    fr: {
      predict: [
        'Avec s = 0 et p₀ = 0,5, combien de populations parmi 20 finissent avec l\'allèle A fixé ?',
        'Donnez à A un avantage de 1 % (s = 0,01). Dans une population de 20, gagne-t-il de manière fiable ? Et avec 2000 ?',
        'Fixez p₀ = 0,05 et s = 0. Quelle fraction des nouvelles variantes prend jamais le dessus ?',
      ],
      breaks: [
        'Les vraies populations ont des mutations, des migrations, des choix de partenaires, des générations qui se chevauchent et des tailles changeantes. Chacun de ces facteurs modifie les chiffres.',
        'La valeur sélective est ici un chiffre fixe. Dans la nature, elle dépend de l\'environnement, des autres gènes et de ce que font tous les autres.',
      ],
      derive: [
        'Hardy–Weinberg : avec l\'appariement aléatoire et sans forces en jeu, les fréquences alléliques restent constantes et les génotypes se stabilisent à des ratios fixes.',
        'Sélection : les copies de A laissent (1+s) fois plus de descendants. Diviser par la valeur sélective moyenne donne la nouvelle fréquence.',
        'Dérive : seules 2N copies de gènes passent à la génération suivante, tirées au hasard comme des billes dans un sac.',
        'La variation aléatoire par génération a une variance qui diminue avec la taille de la population. Les petites populations dérivent rapidement ; les grandes, à peine.',
        'La sélection l\'emporte quand sa poussée est plus grande que le bruit de la dérive. La règle empirique compare les deux.',
        'Kimura a résolu l\'équation de diffusion pour la probabilité qu\'un allèle finisse par envahir toute la population.',
      ],
      research: {
        questions: [
          'Kimura a soutenu que la plupart des changements d\'ADN dans l\'évolution sont neutres et se propagent par dérive. Qu\'est-ce que cela signifierait pour la façon dont nous lisons les génomes ?',
          'Une règle culturelle, comme une loi sur le mariage ou une pratique religieuse, pourrait-elle agir comme un coefficient de sélection s sur un gène ? Que faudrait-il mesurer pour le tester ?',
        ],
        challenge: 'Ajoutez un taux de mutation μ qui transforme a en A et inversement. Trouvez l\'équilibre où la mutation maintient les deux allèles en vie malgré la dérive.',
      },
      notePlaceholder: 'Dans les petites populations, le hasard bat la sélection parce que…',
    },
    es: {
      predict: [
        'Con s = 0 y p₀ = 0,5, ¿cuántas de 20 poblaciones terminan con el alelo A fijado?',
        'Dale a A una ventaja del 1 % (s = 0,01). En una población de 20, ¿gana de forma fiable? ¿Y con 2000?',
        'Establece p₀ = 0,05 y s = 0. ¿Qué fracción de nuevas variantes llega alguna vez a dominar?',
      ],
      breaks: [
        'Las poblaciones reales tienen mutación, migración, elección de pareja, generaciones solapadas y tamaños cambiantes. Cada uno de estos factores cambia los números.',
        'La aptitud aquí es un número fijo. En la naturaleza depende del entorno, de otros genes y de lo que hacen todos los demás.',
      ],
      derive: [
        'Hardy–Weinberg: con apareamiento aleatorio y sin fuerzas actuando, las frecuencias alélicas permanecen constantes y los genotipos se estabilizan en proporciones fijas.',
        'Selección: las copias de A dejan (1+s) veces más descendientes. Dividir por la aptitud media da la nueva frecuencia.',
        'Deriva: solo 2N copias génicas pasan a la siguiente generación, extraídas al azar como canicas de una bolsa.',
        'El cambio aleatorio por generación tiene una varianza que disminuye con el tamaño poblacional. Las poblaciones pequeñas derivan rápido; las grandes, apenas.',
        'La selección gana cuando su empuje es mayor que el ruido de la deriva. La regla general compara ambos.',
        'Kimura resolvió la ecuación de difusión para la probabilidad de que un alelo acabe tomando toda la población.',
      ],
      research: {
        questions: [
          'Kimura argumentó que la mayoría de los cambios de ADN en la evolución son neutros y se propagan por deriva. ¿Qué significaría eso para cómo leemos los genomas?',
          '¿Podría una norma cultural, como una ley matrimonial o una práctica religiosa, actuar como un coeficiente de selección s sobre un gen? ¿Qué habría que medir para comprobarlo?',
        ],
        challenge: 'Añade una tasa de mutación μ que convierte a en A y viceversa. Encuentra el equilibrio en el que la mutación mantiene vivos ambos alelos a pesar de la deriva.',
      },
      notePlaceholder: 'En poblaciones pequeñas el azar supera a la selección porque…',
    },
    nl: {
      predict: [
        'Met s = 0 en p₀ = 0,5 — hoeveel van 20 populaties eindigen met allel A gefixeerd?',
        'Geef A een voordeel van 1 % (s = 0,01). In een populatie van 20 — wint het betrouwbaar? En met 2000?',
        'Stel p₀ = 0,05 en s = 0. Welke fractie van nieuwe varianten neemt ooit de overhand?',
      ],
      breaks: [
        'Echte populaties hebben mutatie, migratie, partnerkeuze, overlappende generaties en wisselende groottes. Elk van deze factoren verandert de getallen.',
        'Fitness is hier één vast getal. In de natuur hangt het af van de omgeving, andere genen en wat iedereen doet.',
      ],
      derive: [
        'Hardy–Weinberg: bij willekeurige paring en zonder werkende krachten blijven allelfrequenties constant en stabiliseren genotypen zich op vaste verhoudingen.',
        'Selectie: kopieën van A laten (1+s) keer zoveel nakomelingen achter. Delen door de gemiddelde fitness geeft de nieuwe frequentie.',
        'Drift: slechts 2N gencopieën komen in de volgende generatie, willekeurig getrokken als knikkers uit een zak.',
        'De willekeurige verandering per generatie heeft een variantie die afneemt met de populatiegrootte. Kleine populaties zwerven snel; grote nauwelijks.',
        'Selectie wint wanneer haar duw groter is dan het ruis van de drift. De vuistregel vergelijkt de twee.',
        'Kimura loste de diffusievergelijking op voor de kans dat een allel uiteindelijk de hele populatie overneemt.',
      ],
      research: {
        questions: [
          'Kimura betoogde dat de meeste DNA-veranderingen in de evolutie neutraal zijn en zich verspreiden via drift. Wat zou dat betekenen voor hoe we genomen lezen?',
          'Zou een culturele regel, zoals een huwelijkswet of een religieuze praktijk, kunnen werken als een selectiecoëfficiënt s op een gen? Wat zou je moeten meten om dat te testen?',
        ],
        challenge: 'Voeg een mutatiesnelheid μ toe die a omzet in A en andersom. Zoek het evenwicht waarbij mutatie beide allelen in leven houdt ondanks drift.',
      },
      notePlaceholder: 'In kleine populaties verslaat toeval de selectie omdat…',
    },
  },
  'hardy-weinberg': {
    de: {
      predict: [
        'Mit wAA=wAa=waa=1 und ohne Mutation: Ändert sich p? Warum oder warum nicht?',
        'Wenn Allel a rezessiv letal ist (waa=0), erreicht es je die Frequenz null? Warum nicht?',
        'Wie verschiebt zunehmende Migration zu einer Population mit p_m=0,8 das Gleichgewicht?',
      ],
      breaks: [
        'Nur deterministisches Modell: Drift (Stichprobenfehler durch endliche Population) ist nicht enthalten.',
        'Setzt nicht-überlappende Generationen, zufällige Paarung und kein Kopplungsungleichgewicht voraus.',
        'Der Näherungsausdruck μ/(h·s) ist nur für kleine μ und seltenes a (q ≪ 1) genau.',
      ],
      derive: [
        'Nach zufälliger Paarung entsprechen Genotypfrequenzen den HW-Anteilen: AA=p², Aa=2pq, aa=q².',
        'Selektion ändert p proportional zu dem, wie viel jeder Genotyp zur nächsten Generation beiträgt.',
        'Mutation und Migration verschieben p unabhängig von der Selektion jede Generation.',
        'Im Gleichgewicht (Δp=0) mit rezessivem Lethalfaktor und Mutationsrate μ.',
        'Für ein dominantes schädliches Allel (Heterozygot betroffen, h=0,5).',
      ],
      research: {
        questions: [
          'Warum werden rezessive schädliche Allele bei höheren Frequenzen gehalten als dominante?',
          'Unter welchen Bedingungen führt Heterozygotenvorteil (Überdominanz) zu einem stabilen Polymorphismus?',
        ],
        challenge: 'Setze wAa > wAA = waa (Überdominanz) und finde das Gleichgewichts-p analytisch. Überprüfe mit der Simulation.',
      },
      notePlaceholder: 'Beschreibe, wo die Trajektorie im de-Finetti-Dreieck endet und warum…',
    },
    fr: {
      predict: [
        'Avec wAA=wAa=waa=1 et sans mutation : p change-t-il ? Pourquoi ou pourquoi pas ?',
        'Si l\'allèle a est récessif létal (waa=0), atteint-il jamais la fréquence zéro ? Pourquoi pas ?',
        'Comment l\'augmentation de la migration vers une population avec p_m=0,8 déplace-t-elle l\'équilibre ?',
      ],
      breaks: [
        'Modèle déterministe uniquement : la dérive (erreur d\'échantillonnage en population finie) n\'est pas incluse.',
        'Suppose des générations non chevauchantes, un appariement aléatoire et pas de déséquilibre de liaison.',
        'L\'approximation μ/(h·s) n\'est précise que pour de petits μ et un a rare (q ≪ 1).',
      ],
      derive: [
        'Après appariement aléatoire, les fréquences génotypiques correspondent aux proportions HW : AA=p², Aa=2pq, aa=q².',
        'La sélection modifie p en proportion de la contribution de chaque génotype à la génération suivante.',
        'La mutation et la migration déplacent p indépendamment de la sélection à chaque génération.',
        'À l\'équilibre (Δp=0) avec un létal récessif et un taux de mutation μ.',
        'Pour un allèle délétère dominant (hétérozygote affecté, h=0,5).',
      ],
      research: {
        questions: [
          'Pourquoi les allèles délétères récessifs se maintiennent-ils à des fréquences plus élevées que les dominants ?',
          'Dans quelles conditions l\'avantage de l\'hétérozygote (surdominance) conduit-il à un polymorphisme stable ?',
        ],
        challenge: 'Fixez wAa > wAA = waa (surdominance) et trouvez analytiquement l\'équilibre p. Vérifiez avec la simulation.',
      },
      notePlaceholder: 'Décrivez où la trajectoire se termine dans le triangle de de Finetti et pourquoi…',
    },
    es: {
      predict: [
        'Con wAA=wAa=waa=1 y sin mutación: ¿cambia p? ¿Por qué o por qué no?',
        'Si el alelo a es letal recesivo (waa=0), ¿llega alguna vez a frecuencia cero? ¿Por qué no?',
        '¿Cómo desplaza el equilibrio el aumento de la migración hacia una población con p_m=0,8?',
      ],
      breaks: [
        'Solo modelo determinista: la deriva (error de muestreo en poblaciones finitas) no está incluida.',
        'Asume generaciones no solapadas, apareamiento aleatorio y ausencia de desequilibrio de ligamiento.',
        'La aproximación μ/(h·s) solo es precisa para μ pequeño y a raro (q ≪ 1).',
      ],
      derive: [
        'Tras el apareamiento aleatorio, las frecuencias genotípicas corresponden a las proporciones HW: AA=p², Aa=2pq, aa=q².',
        'La selección cambia p en proporción a cuánto contribuye cada genotipo a la siguiente generación.',
        'La mutación y la migración desplazan p independientemente de la selección cada generación.',
        'En el equilibrio (Δp=0) con un letal recesivo y tasa de mutación μ.',
        'Para un alelo deletéreo dominante (heterocigoto afectado, h=0,5).',
      ],
      research: {
        questions: [
          '¿Por qué los alelos deletéreos recesivos se mantienen a frecuencias mayores que los dominantes?',
          '¿En qué condiciones la ventaja del heterocigoto (sobredominancia) conduce a un polimorfismo estable?',
        ],
        challenge: 'Establece wAa > wAA = waa (sobredominancia) y encuentra el equilibrio p analíticamente. Verifica con la simulación.',
      },
      notePlaceholder: 'Describe dónde termina la trayectoria en el triángulo de de Finetti y por qué…',
    },
    nl: {
      predict: [
        'Met wAA=wAa=waa=1 en zonder mutatie: verandert p? Waarom of waarom niet?',
        'Als allel a recessief lethaal is (waa=0), bereikt het ooit de frequentie nul? Waarom niet?',
        'Hoe verschuift toenemende migratie naar een populatie met p_m=0,8 het evenwicht?',
      ],
      breaks: [
        'Alleen deterministisch model: drift (bemonsteringsfout bij eindige populatiegrootte) is niet inbegrepen.',
        'Veronderstelt niet-overlappende generaties, willekeurige paring en geen koppelingsonevenwicht.',
        'De benadering μ/(h·s) is alleen nauwkeurig voor kleine μ en zeldzaam a (q ≪ 1).',
      ],
      derive: [
        'Na willekeurige paring komen genotypefrequenties overeen met HW-verhoudingen: AA=p², Aa=2pq, aa=q².',
        'Selectie verandert p in verhouding tot hoeveel elk genotype bijdraagt aan de volgende generatie.',
        'Mutatie en migratie verschuiven p onafhankelijk van selectie elke generatie.',
        'Bij evenwicht (Δp=0) met recessief lethaal en mutatiesnelheid μ.',
        'Voor een dominant schadelijk allel (heterozygoot aangetast, h=0,5).',
      ],
      research: {
        questions: [
          'Waarom worden recessieve schadelijke allelen op hogere frequenties gehouden dan dominante?',
          'Onder welke omstandigheden leidt heterozygootvoordeel (overdominantie) tot een stabiel polymorfisme?',
        ],
        challenge: 'Stel wAa > wAA = waa (overdominantie) in en zoek het evenwicht p analytisch. Controleer met de simulatie.',
      },
      notePlaceholder: 'Beschrijf waar de baan eindigt in het de Finetti-driehoek en waarom…',
    },
  },
  'linkage': {
    de: {
      predict: [
        'Welche Kartierungsfunktion – Haldane oder Kosambi – ergibt bei θ=0,1 eine größere Kartendistanz? Warum?',
        'Wenn zwei Loci auf verschiedenen Chromosomen liegen (θ=0,5), wie lautet der LOD-Score?',
        'Wie viele Nachkommen sind für LOD ≥ 3 bei θ=0,1 erforderlich?',
      ],
      breaks: [
        'Beide Funktionen setzen konstante Rekombination entlang des Chromosoms voraus (keine Hotspots).',
        'Haldane setzt Poisson-verteilte Crossovers voraus (keine Interferenz). Kosambi modelliert positive Interferenz, verwendet aber eine feste Funktionsform.',
        'Die LOD-Methode setzt eine einzelne Familie voraus; Heterogenität (unterschiedliches θ in verschiedenen Familien) wird nicht modelliert.',
      ],
      derive: [
        'Haldane-Herleitung: Crossovers Poisson-verteilt; Wahrscheinlichkeit von ≥1 Crossover der Länge M.',
        'Kosambi fügt einen Interferenzterm hinzu, der benachbarte Crossovers weniger wahrscheinlich macht.',
        'LOD ist ein Log-Likelihood-Verhältnistest, der Kopplung bei θ mit freier Rekombination bei θ=0,5 vergleicht.',
      ],
      research: {
        questions: [
          'Ist Kosambi immer besser als Haldane? Bei welcher Crossover-Verteilung wäre Haldane exakt?',
          'Wie schätzen moderne genetische Karten (basierend auf SNP-Genotypisierung) θ in großen Pedigrees?',
        ],
        challenge: 'Finde θ_MLE numerisch: maximiere log L(θ) = R·ln(θ) + P·ln(1−θ) und bestätige, dass es gleich R/N ist.',
      },
      notePlaceholder: 'Bei welchem θ unterscheiden sich Haldane und Kosambi am stärksten? Was sagt dir das über Interferenz?',
    },
    fr: {
      predict: [
        'À θ=0,1, Haldane ou Kosambi donne-t-il une distance de carte plus grande ? Pourquoi ?',
        'Si deux loci sont sur des chromosomes différents (θ=0,5), quel est le score LOD ?',
        'Combien de descendants sont nécessaires pour obtenir LOD ≥ 3 avec θ=0,1 ?',
      ],
      breaks: [
        'Les deux fonctions supposent une recombinaison constante le long du chromosome (pas de points chauds).',
        'Haldane suppose des crossovers distribués selon Poisson (sans interférence). Kosambi modélise une interférence positive mais utilise une forme fonctionnelle fixe.',
        'La méthode LOD suppose une seule famille ; l\'hétérogénéité (θ différent dans différentes familles) n\'est pas modélisée.',
      ],
      derive: [
        'Dérivation de Haldane : crossovers distribués selon Poisson ; probabilité d\'au moins 1 crossover de longueur M.',
        'Kosambi ajoute un terme d\'interférence rendant les crossovers adjacents moins probables.',
        'Le LOD est un test de rapport de vraisemblance logarithmique comparant la liaison à θ à la recombinaison libre à θ=0,5.',
      ],
      research: {
        questions: [
          'Kosambi est-il toujours meilleur que Haldane ? Sous quelle distribution de crossovers Haldane serait-il exact ?',
          'Comment les cartes génétiques modernes (basées sur le génotypage de SNP) estiment-elles θ dans de grands pedigrees ?',
        ],
        challenge: 'Trouvez θ_MLE numériquement : maximisez log L(θ) = R·ln(θ) + P·ln(1−θ) et vérifiez qu\'il est égal à R/N.',
      },
      notePlaceholder: 'À quel θ Haldane et Kosambi diffèrent-ils le plus ? Que vous dit cela sur l\'interférence ?',
    },
    es: {
      predict: [
        'A θ=0,1, ¿Haldane o Kosambi da una mayor distancia de mapa? ¿Por qué?',
        'Si dos loci están en cromosomas diferentes (θ=0,5), ¿cuál es la puntuación LOD?',
        '¿Cuántos descendientes se necesitan para obtener LOD ≥ 3 con θ=0,1?',
      ],
      breaks: [
        'Ambas funciones asumen recombinación constante a lo largo del cromosoma (sin puntos calientes).',
        'Haldane asume entrecruzamientos distribuidos según Poisson (sin interferencia). Kosambi modela interferencia positiva pero usa una forma funcional fija.',
        'El método LOD asume una sola familia; la heterogeneidad (θ diferente en distintas familias) no se modela.',
      ],
      derive: [
        'Derivación de Haldane: entrecruzamientos distribuidos según Poisson; probabilidad de ≥1 entrecruzamiento de longitud M.',
        'Kosambi añade un término de interferencia que hace menos probable los entrecruzamientos adyacentes.',
        'El LOD es una prueba de cociente de verosimilitudes logarítmico que compara la ligadura a θ con la recombinación libre a θ=0,5.',
      ],
      research: {
        questions: [
          '¿Es Kosambi siempre mejor que Haldane? ¿Para qué distribución de entrecruzamientos sería Haldane exacto?',
          '¿Cómo estiman los mapas genéticos modernos (basados en genotipado de SNPs) θ en grandes pedigríes?',
        ],
        challenge: 'Encuentra θ_MLE numéricamente: maximiza log L(θ) = R·ln(θ) + P·ln(1−θ) y verifica que es igual a R/N.',
      },
      notePlaceholder: '¿En qué θ difieren más Haldane y Kosambi? ¿Qué te indica eso sobre la interferencia?',
    },
    nl: {
      predict: [
        'Bij θ=0,1, geeft Haldane of Kosambi een grotere kaartafstand? Waarom?',
        'Als twee loci op verschillende chromosomen liggen (θ=0,5), wat is de LOD-score?',
        'Hoeveel nakomelingen zijn nodig om LOD ≥ 3 te bereiken bij θ=0,1?',
      ],
      breaks: [
        'Beide functies veronderstellen constante recombinatie langs het chromosoom (geen hotspots).',
        'Haldane veronderstelt Poisson-verdeelde crossovers (geen interferentie). Kosambi modelleert positieve interferentie maar gebruikt een vaste functionele vorm.',
        'De LOD-methode veronderstelt één familie; heterogeniteit (verschillende θ in verschillende families) wordt niet gemodelleerd.',
      ],
      derive: [
        'Haldane-afleiding: crossovers Poisson-verdeeld; kans op ≥1 crossover van lengte M.',
        'Kosambi voegt een interferentieterm toe waardoor aangrenzende crossovers minder waarschijnlijk zijn.',
        'LOD is een log-likelihood-ratiotest die koppeling bij θ vergelijkt met vrije recombinatie bij θ=0,5.',
      ],
      research: {
        questions: [
          'Is Kosambi altijd beter dan Haldane? Bij welke crossover-verdeling zou Haldane exact zijn?',
          'Hoe schatten moderne genetische kaarten (op basis van SNP-genotypering) θ in grote stambomen?',
        ],
        challenge: 'Zoek θ_MLE numeriek: maximaliseer log L(θ) = R·ln(θ) + P·ln(1−θ) en controleer dat het gelijk is aan R/N.',
      },
      notePlaceholder: 'Bij welk θ verschillen Haldane en Kosambi het meest? Wat zegt dit over interferentie?',
    },
  },
  'mendel': {
    de: {
      predict: [
        'Welches Phänotypverhältnis erwartest du bei Aa × Aa mit vollständiger Dominanz?',
        'Wie ändert sich das Verhältnis bei unvollständiger Dominanz?',
        'Was passiert mit dem 9:3:3:1-Verhältnis, wenn Gene gekoppelt sind (r < 0,5)?',
      ],
      breaks: [
        'Nur monoprote (eingenartige) und dihybride Kreuzungen. Polygene Merkmale werden nicht modelliert.',
        'Der Chi-Quadrat-Test setzt große Stichprobengrößen voraus; er ist unzuverlässig bei erwarteten Häufigkeiten unter 5.',
        'Die Kopplung ignoriert Interferenz (Doppelcrossovers werden als unabhängig behandelt).',
      ],
      derive: [
        'Jedes Elternteil trägt ein Allel zufällig bei, sodass der Nachkommengenotyp dem Produkt der Gametenhäufigkeiten folgt.',
        'Die Chi-Quadrat-Statistik misst die Abweichung von den erwarteten Verhältnissen.',
        'Für df Freiheitsgrade ist der p-Wert P(χ² > χ²_beob) = Q(df/2, χ²/2) mithilfe der oberen unvollständigen Gammafunktion.',
      ],
      research: {
        questions: [
          'Warum wählte Mendel Erbsen? Welche Eigenschaften machten sie ideal?',
          'Was hätte Mendel gefunden, wenn er zwei gekoppelte Gene untersucht hätte?',
        ],
        challenge: 'Simuliere 1000 Würfe und zeichne die Verteilung der Chi-Quadrat-Statistiken. Sieht sie wie χ²(df) aus?',
      },
      notePlaceholder: 'Notiere den Chi-Quadrat-Wert und den p-Wert für jede Kreuzung…',
    },
    fr: {
      predict: [
        'Quel rapport phénotypique attendez-vous de Aa × Aa avec dominance complète ?',
        'Comment le rapport change-t-il avec la dominance incomplète ?',
        'Que se passe-t-il avec le rapport 9:3:3:1 lorsque les gènes sont liés (r < 0,5) ?',
      ],
      breaks: [
        'Uniquement des croisements mono- et dihybrides. Les caractères polygéniques ne sont pas modélisés.',
        'Le chi-deux suppose de grandes tailles d\'échantillon ; il est peu fiable avec des effectifs attendus inférieurs à 5.',
        'La liaison ignore l\'interférence (les doubles crossovers sont traités comme indépendants).',
      ],
      derive: [
        'Chaque parent contribue un allèle au hasard, de sorte que le génotype des descendants suit le produit des fréquences gamétiques.',
        'La statistique chi-deux mesure l\'écart par rapport aux ratios attendus.',
        'Pour df degrés de liberté, la valeur p est P(χ² > χ²_obs) = Q(df/2, χ²/2) en utilisant la fonction gamma incomplète supérieure.',
      ],
      research: {
        questions: [
          'Pourquoi Mendel a-t-il choisi les pois ? Quelles caractéristiques les rendaient idéaux ?',
          'Qu\'aurait trouvé Mendel s\'il avait étudié deux gènes liés ?',
        ],
        challenge: 'Simulez 1000 portées et tracez la distribution des statistiques chi-deux. Ressemble-t-elle à χ²(df) ?',
      },
      notePlaceholder: 'Notez le chi-deux et la valeur p pour chaque croisement…',
    },
    es: {
      predict: [
        '¿Qué proporción fenotípica esperas de Aa × Aa con dominancia completa?',
        '¿Cómo cambia la proporción con dominancia incompleta?',
        '¿Qué le sucede a la proporción 9:3:3:1 cuando los genes están ligados (r < 0,5)?',
      ],
      breaks: [
        'Solo cruzamientos monohíbridos y dihíbridos. Los caracteres poligénicos no se modelan.',
        'El chi-cuadrado asume muestras grandes; es poco confiable con frecuencias esperadas menores de 5.',
        'El ligamiento ignora la interferencia (los dobles entrecruzamientos se tratan como independientes).',
      ],
      derive: [
        'Cada progenitor contribuye un alelo al azar, por lo que el genotipo de la descendencia sigue el producto de las frecuencias de los gametos.',
        'El estadístico chi-cuadrado mide la desviación de las proporciones esperadas.',
        'Para df grados de libertad, el valor p es P(χ² > χ²_obs) = Q(df/2, χ²/2) usando la función gamma incompleta superior.',
      ],
      research: {
        questions: [
          '¿Por qué eligió Mendel los guisantes? ¿Qué características los hacía ideales?',
          '¿Qué habría encontrado Mendel si hubiera estudiado dos genes ligados?',
        ],
        challenge: 'Simula 1000 camadas y traza la distribución de estadísticos chi-cuadrado. ¿Se parece a χ²(df)?',
      },
      notePlaceholder: 'Registra el chi-cuadrado y el valor p para cada cruce…',
    },
    nl: {
      predict: [
        'Welke fenotypeverhouding verwacht je van Aa × Aa met volledige dominantie?',
        'Hoe verandert de verhouding bij onvolledige dominantie?',
        'Wat gebeurt er met de 9:3:3:1-verhouding als genen gekoppeld zijn (r < 0,5)?',
      ],
      breaks: [
        'Alleen mono- en dihybride kruisingen. Polygene kenmerken worden niet gemodelleerd.',
        'De chi-kwadraattest vereist grote steekproeven; hij is onbetrouwbaar bij verwachte aantallen onder 5.',
        'Koppeling negeert interferentie (dubbele crossovers worden als onafhankelijk behandeld).',
      ],
      derive: [
        'Elk ouderdier draagt willekeurig één allel bij, zodat het nakomelingengenotype het product van gameetfrequenties volgt.',
        'De chi-kwadraatstatistiek meet de afwijking van de verwachte verhoudingen.',
        'Voor df vrijheidsgraden is de p-waarde P(χ² > χ²_obs) = Q(df/2, χ²/2) via de bovenste onvolledige gammafunctie.',
      ],
      research: {
        questions: [
          'Waarom koos Mendel erwten? Welke eigenschappen maakten ze ideaal?',
          'Wat zou Mendel hebben gevonden als hij twee gekoppelde genen had bestudeerd?',
        ],
        challenge: 'Simuleer 1000 worpen en teken de verdeling van chi-kwadraatstatistieken. Lijkt het op χ²(df)?',
      },
      notePlaceholder: 'Noteer de chi-kwadraatwaarde en de p-waarde voor elke kruising…',
    },
  },
  'central-dogma': {
    de: {
      predict: [
        'Wie viele Aminosäuren kodiert eine 30-Nukleotid-mRNA?',
        'Was passiert mit dem Protein, wenn du ein Nukleotid löschst?',
        'Warum kann die Änderung der 3. Base eines Codons keinen Effekt haben?',
      ],
      breaks: [
        'Dieses Modell verwendet nur einen Leserahmen (ab dem ersten AUG). Echte Zellen können mehrere ORFs haben.',
        'Posttranslationale Modifikationen (Phosphorylierung, Glykosylierung) werden nicht gezeigt.',
        'Es wird nur der Standard-Genetische-Code verwendet; Mitochondrien und einige Organismen verwenden Varianten.',
      ],
      derive: [
        'Der Matrizenstrang ist das Komplement des kodierenden Strangs, der von der RNA-Polymerase 3′→5′ gelesen wird.',
        'mRNA wird 5′→3′ synthetisiert, wobei U T ersetzt.',
        'Ribosomen lesen mRNA in nicht-überlappenden Tripletts (Codons) und produzieren eine Aminosäure pro Codon.',
        'Der Genetische Code ist degeneriert: die meisten Aminosäuren haben 2–4 synonyme Codons, was stille Mutationen ermöglicht.',
      ],
      research: {
        questions: [
          'Warum hat der Genetische Code 64 Codons, aber nur 20 Aminosäuren plus Stop?',
          'Was macht eine Mutation „synonymisch", und sind synonymische Mutationen wirklich neutral?',
        ],
        challenge: 'Erweitere das Modell, um eine Zwei-Codon-Starterkennung zu unterstützen (eukaryotischer Kozak-Konsensus).',
      },
      notePlaceholder: 'Notiere den Mutationstyp und wie sich das Protein verändert…',
    },
    fr: {
      predict: [
        'Combien d\'acides aminés un ARNm de 30 nucléotides code-t-il ?',
        'Que se passe-t-il avec la protéine lorsque vous supprimez un nucléotide ?',
        'Pourquoi le changement de la 3e base d\'un codon pourrait-il n\'avoir aucun effet ?',
      ],
      breaks: [
        'Ce modèle n\'utilise qu\'un seul cadre de lecture (à partir du premier AUG). Les cellules réelles peuvent avoir plusieurs ORF.',
        'Les modifications post-traductionnelles (phosphorylation, glycosylation) ne sont pas montrées.',
        'Seul le code génétique standard est utilisé ; les mitochondries et certains organismes utilisent des variantes.',
      ],
      derive: [
        'Le brin matrice est le complémentaire du brin codant, lu 3′→5′ par l\'ARN polymérase.',
        'L\'ARNm est synthétisé 5′→3′ avec U remplaçant T.',
        'Les ribosomes lisent l\'ARNm en triplets non chevauchants (codons), produisant un acide aminé par codon.',
        'Le code génétique est dégénéré : la plupart des acides aminés ont 2 à 4 codons synonymes, permettant les mutations silencieuses.',
      ],
      research: {
        questions: [
          'Pourquoi le code génétique a-t-il 64 codons mais seulement 20 acides aminés + Stop ?',
          'Qu\'est-ce qui rend une mutation « synonyme » et les mutations synonymes sont-elles vraiment neutres ?',
        ],
        challenge: 'Étendez le modèle pour prendre en charge la reconnaissance du départ à deux codons (consensus Kozak eucaryote).',
      },
      notePlaceholder: 'Notez le type de mutation et comment la protéine change…',
    },
    es: {
      predict: [
        '¿Cuántos aminoácidos codifica un ARNm de 30 nucleótidos?',
        '¿Qué le ocurre a la proteína cuando eliminas un nucleótido?',
        '¿Por qué cambiar la 3.ª base de un codón puede no tener ningún efecto?',
      ],
      breaks: [
        'Este modelo usa solo un marco de lectura (desde el primer AUG). Las células reales pueden tener múltiples ORFs.',
        'Las modificaciones postraduccionales (fosforilación, glicosilación) no se muestran.',
        'Solo se usa el código genético estándar; las mitocondrias y algunos organismos usan variantes.',
      ],
      derive: [
        'La cadena molde es el complemento de la cadena codificante, leída 3′→5′ por la ARN polimerasa.',
        'El ARNm se sintetiza 5′→3′ con U reemplazando a T.',
        'Los ribosomas leen el ARNm en tripletes no solapados (codones), produciendo un aminoácido por codón.',
        'El código genético es degenerado: la mayoría de los aminoácidos tienen 2–4 codones sinónimos, lo que permite mutaciones silenciosas.',
      ],
      research: {
        questions: [
          '¿Por qué el código genético tiene 64 codones pero solo 20 aminoácidos + stop?',
          '¿Qué hace que una mutación sea "sinónima" y son realmente neutras las mutaciones sinónimas?',
        ],
        challenge: 'Amplía el modelo para admitir el reconocimiento de inicio de dos codones (consenso Kozak eucariota).',
      },
      notePlaceholder: 'Anota el tipo de mutación y cómo cambia la proteína…',
    },
    nl: {
      predict: [
        'Hoeveel aminozuren codeert een mRNA van 30 nucleotiden?',
        'Wat gebeurt er met het eiwit als je één nucleotide verwijdert?',
        'Waarom kan het veranderen van de 3e base van een codon geen effect hebben?',
      ],
      breaks: [
        'Dit model gebruikt alleen één leesraam (vanaf het eerste AUG). Echte cellen kunnen meerdere ORF\'s hebben.',
        'Posttranslationele modificaties (fosforylering, glykosylering) worden niet getoond.',
        'Alleen de standaard genetische code wordt gebruikt; mitochondriën en sommige organismen gebruiken varianten.',
      ],
      derive: [
        'De matrijsstrand is het complement van de coderende streng, gelezen 3′→5′ door RNA-polymerase.',
        'mRNA wordt 5′→3′ gesynthetiseerd waarbij U T vervangt.',
        'Ribosomen lezen mRNA in niet-overlappende tripletten (codons) en produceren één aminozuur per codon.',
        'De genetische code is gedegenereerd: de meeste aminozuren hebben 2–4 synonieme codons, waardoor stille mutaties mogelijk zijn.',
      ],
      research: {
        questions: [
          'Waarom heeft de genetische code 64 codons maar slechts 20 aminozuren + stop?',
          'Wat maakt een mutatie "synoniem" en zijn synonieme mutaties werkelijk neutraal?',
        ],
        challenge: 'Breid het model uit om tweecoden-startherkenning te ondersteunen (eukaryotisch Kozak-consensus).',
      },
      notePlaceholder: 'Noteer het mutatietype en hoe het eiwit verandert…',
    },
  },
  'genetic-code': {
    de: {
      predict: [
        'Welche Aminosäure hat die meisten synonymen Codons (höchste Degeneriertheit)?',
        'Kann eine einzelne Basenmutation von Met (AUG) ein Stoppcodon erzeugen?',
        'Warum liegen die meisten synonymen Mutationen an der 3. (Wobble-)Position?',
      ],
      breaks: [
        'Nur der Standard-Genetische-Code (Tabelle 1). Mitochondriale und einige Organellencodes weichen ab.',
        'Codon-Usage-Bias (manche synonymen Codons werden schneller translatiert) wird nicht gezeigt.',
        'Posttranslationale Modifikationen und Selenocystein (UGA umdefiniert) sind nicht enthalten.',
      ],
      derive: [
        '64 Codons (4³) kodieren 20 Aminosäuren plus Stop. Der Code ist degeneriert: mehrere Codons können dieselbe Aminosäure codieren.',
        'Synonyme Codons unterscheiden sich oft nur an der 3. (Wobble-)Base, wo das Ribosom weniger genau ist.',
        'Von 549 möglichen Einzelbasenwechseln aus Sense-Codons sind die meisten Missense (392), viele still (134) und wenige erzeugen ein Stop (23).',
      ],
      research: {
        questions: [
          'Ist der Genetische Code optimal? Berechne die durchschnittliche chemische Eigenschaftsveränderung pro Missense-Mutation und vergleiche mit zufälligen Codes.',
          'Warum verwenden Mitochondrien UGA für Trp statt Stop?',
        ],
        challenge: 'Finde alle Codons, bei denen jede einzelne Basenmutation die Aminosäure verändert (keine synonymen Nachbarn).',
      },
      notePlaceholder: 'Welche Codons haben die meisten synonymen Nachbarn? Welches Muster erkennst du?',
    },
    fr: {
      predict: [
        'Quel acide aminé a le plus de codons synonymes (dégénérescence la plus élevée) ?',
        'Un seul changement de base à partir de Met (AUG) peut-il produire un codon Stop ?',
        'Pourquoi la plupart des mutations synonymes se trouvent-elles à la 3e position (wobble) ?',
      ],
      breaks: [
        'Uniquement le code génétique standard (Table 1). Les codes mitochondriaux et certains organelles diffèrent.',
        'Le biais d\'utilisation des codons (certains codons synonymes sont traduits plus rapidement) n\'est pas montré.',
        'Les modifications post-traductionnelles et la sélénocystéine (UGA redéfini) ne sont pas incluses.',
      ],
      derive: [
        '64 codons (4³) codent 20 acides aminés + Stop. Le code est dégénéré : plusieurs codons peuvent spécifier le même acide aminé.',
        'Les codons synonymes ne diffèrent souvent qu\'à la 3e base (wobble), où le ribosome est moins strict.',
        'Sur 549 changements de base uniques possibles à partir des codons sens, la plupart sont faux-sens (392), beaucoup sont silencieux (134) et peu créent un Stop (23).',
      ],
      research: {
        questions: [
          'Le code génétique est-il optimal ? Calculez la variation moyenne des propriétés chimiques par mutation faux-sens et comparez à des codes aléatoires.',
          'Pourquoi les mitochondries utilisent-elles UGA pour Trp plutôt que Stop ?',
        ],
        challenge: 'Trouvez tous les codons où chaque substitution d\'une seule base change l\'acide aminé (pas de voisins synonymes).',
      },
      notePlaceholder: 'Quels codons ont le plus de voisins synonymes ? Quel schéma observez-vous ?',
    },
    es: {
      predict: [
        '¿Qué aminoácido tiene más codones sinónimos (mayor degeneración)?',
        '¿Puede un cambio de base único desde Met (AUG) producir un codón de parada?',
        '¿Por qué la mayoría de las mutaciones sinónimas están en la 3.ª posición (wobble)?',
      ],
      breaks: [
        'Solo el código genético estándar (Tabla 1). Los códigos mitocondriales y algunos de orgánulos difieren.',
        'El sesgo de uso de codones (algunos codones sinónimos se traducen más rápido) no se muestra.',
        'Las modificaciones postraduccionales y la selenocisteína (UGA redefinido) no están incluidas.',
      ],
      derive: [
        '64 codones (4³) codifican 20 aminoácidos + stop. El código es degenerado: varios codones pueden especificar el mismo aminoácido.',
        'Los codones sinónimos suelen diferir solo en la 3.ª base (wobble), donde el ribosoma es menos estricto.',
        'De 549 posibles cambios de una sola base a partir de codones sentido, la mayoría son sin sentido erróneo (392), muchos son silenciosos (134) y pocos crean un stop (23).',
      ],
      research: {
        questions: [
          '¿Es óptimo el código genético? Calcula el cambio promedio de propiedades químicas por mutación sin sentido erróneo y compara con códigos aleatorios.',
          '¿Por qué las mitocondrias usan UGA para Trp en lugar de stop?',
        ],
        challenge: 'Encuentra todos los codones donde cada sustitución de una sola base cambia el aminoácido (sin vecinos sinónimos).',
      },
      notePlaceholder: '¿Qué codones tienen más vecinos sinónimos? ¿Qué patrón observas?',
    },
    nl: {
      predict: [
        'Welk aminozuur heeft de meeste synonieme codons (hoogste degeneratie)?',
        'Kan een enkelvoudige basiswisseling van Met (AUG) een stopcodon produceren?',
        'Waarom staan de meeste synonieme mutaties op de 3e (wobble-)positie?',
      ],
      breaks: [
        'Alleen de standaard genetische code (Tabel 1). Mitochondriale en sommige organelcodes wijken af.',
        'Codon-gebruiksbias (sommige synonieme codons worden sneller vertaald) wordt niet getoond.',
        'Posttranslationele modificaties en selenocysteïne (UGA hergedefinieerd) zijn niet inbegrepen.',
      ],
      derive: [
        '64 codons (4³) coderen 20 aminozuren + stop. De code is gedegenereerd: meerdere codons kunnen hetzelfde aminozuur specificeren.',
        'Synonieme codons verschillen vaak alleen op de 3e (wobble-)base, waar het ribosoom minder strikt is.',
        'Van 549 mogelijke enkelvoudige basisveranderingen vanuit sense-codons zijn de meeste missense (392), veel stil (134) en weinig creëren een stop (23).',
      ],
      research: {
        questions: [
          'Is de genetische code optimaal? Bereken de gemiddelde chemische eigenschapsverandering per missense-mutatie en vergelijk met willekeurige codes.',
          'Waarom gebruiken mitochondriën UGA voor Trp in plaats van stop?',
        ],
        challenge: 'Vind alle codons waarbij elke enkelvoudige basissubstitutie het aminozuur verandert (geen synonieme buren).',
      },
      notePlaceholder: 'Welke codons hebben de meeste synonieme buren? Welk patroon zie je?',
    },
  },
  'lac-operon': {
    de: {
      predict: [
        'Mit Glucose=0 und Lactose=1 – bleibt LacZ hoch, wenn du plötzlich Glucose hinzufügst?',
        'Beginne mit Glucose=0, Lactose=0. Erhöhe Lactose langsam. Bei welchem Wert schaltet der Schalter um?',
        'Wenn du Lactose von hoch auf niedrig reduzierst – schaltet der Schalter beim gleichen Wert um?',
      ],
      breaks: [
        'Qualitatives Modell: Parameter sind so gewählt, dass Bistabilität gezeigt wird, und nicht an experimentelle Daten angepasst.',
        'Zeitverzögerungen (mRNA-Prozessierung, Translation, Proteinfaltung) im realen System werden weggelassen.',
        'Das Modell behandelt die Zelle als gut durchmischte Kammer ohne räumliche Struktur oder stochastisches Rauschen.',
      ],
      derive: [
        'Der LacI-Repressor blockiert die Transkription. Allolactose bindet LacI und gibt den Operator frei → mRNA wird produziert.',
        'Eine Hill-Funktion erfasst die kooperative Bindung von Allolactose an das LacI-Tetramer.',
        'Positive Rückkopplung: Lactose → Allolactose (über LacZ) → mehr LacZ. Diese Schleife erzeugt Bistabilität.',
        'Glucose hemmt die Adenylatzyklase, senkt cAMP und die CRP-Aktivierung → verringerte Transkription (Katabolit-Repression).',
      ],
      research: {
        questions: [
          'Zeigt der Schalter Hysterese? Stelle die Simulation auf, um das zu testen.',
          'Welcher minimale Hill-Koeffizient h ist für Bistabilität erforderlich?',
        ],
        challenge: 'Finde die zwei stabilen Gleichgewichtszustände und den instabilen Sattelpunkt durch numerisches Lösen von dM/dt=dB/dt=dA/dt=0.',
      },
      notePlaceholder: 'Beschreibe, was mit jeder Variable passiert, wenn du Lactose hinzufügst oder entfernst…',
    },
    fr: {
      predict: [
        'Avec glucose=0 et lactose=1, LacZ reste-t-il élevé si vous ajoutez soudainement du glucose ?',
        'Commencez avec glucose=0, lactose=0. Augmentez lentement le lactose. À quel niveau le commutateur bascule-t-il ?',
        'Si vous réduisez le lactose de haut à bas, le commutateur bascule-t-il au même niveau ?',
      ],
      breaks: [
        'Modèle qualitatif : les paramètres sont choisis pour montrer la bistabilité, pas ajustés à des données expérimentales.',
        'Les délais temporels (traitement de l\'ARNm, traduction, repliement des protéines) dans le système réel sont omis.',
        'Le modèle traite la cellule comme un compartiment bien mélangé sans structure spatiale ni bruit stochastique.',
      ],
      derive: [
        'Le répresseur LacI bloque la transcription. L\'allolactose se lie à LacI, libérant l\'opérateur → l\'ARNm est produit.',
        'Une fonction de Hill capture la liaison coopérative de l\'allolactose au tétramère LacI.',
        'Rétroaction positive : lactose → allolactose (via LacZ) → plus de LacZ. Cette boucle crée la bistabilité.',
        'Le glucose inhibe l\'adénylate cyclase, abaissant l\'AMPc et l\'activation du CRP → transcription réduite (répression catabolique).',
      ],
      research: {
        questions: [
          'Le commutateur présente-t-il une hystérésis ? Configurez la simulation pour le tester.',
          'Quel coefficient de Hill h minimum est nécessaire pour la bistabilité ?',
        ],
        challenge: 'Trouvez les deux états stables et le point-selle instable en résolvant numériquement dM/dt=dB/dt=dA/dt=0.',
      },
      notePlaceholder: 'Décrivez ce qui arrive à chaque variable lorsque vous ajoutez ou retirez du lactose…',
    },
    es: {
      predict: [
        'Con glucosa=0 y lactosa=1, ¿LacZ sigue siendo alto si añades glucosa de repente?',
        'Comienza con glucosa=0, lactosa=0. Aumenta lentamente la lactosa. ¿A qué nivel se activa el interruptor?',
        'Si reduces la lactosa de alta a baja, ¿se activa el interruptor al mismo nivel?',
      ],
      breaks: [
        'Modelo cualitativo: los parámetros se eligen para mostrar biestabilidad, no ajustados a datos experimentales.',
        'Los retardos temporales (procesamiento del ARNm, traducción, plegamiento de proteínas) en el sistema real se omiten.',
        'El modelo trata la célula como un compartimento bien mezclado sin estructura espacial ni ruido estocástico.',
      ],
      derive: [
        'El represor LacI bloquea la transcripción. La alolactosa se une a LacI, liberando el operador → se produce ARNm.',
        'Una función de Hill captura la unión cooperativa de la alolactosa al tetrámero de LacI.',
        'Retroalimentación positiva: lactosa → alolactosa (a través de LacZ) → más LacZ. Este bucle crea biestabilidad.',
        'La glucosa inhibe la adenilato ciclasa, reduciendo el AMPc y la activación del CRP → menor transcripción (represión catabólica).',
      ],
      research: {
        questions: [
          '¿Muestra el interruptor histéresis? Configura la simulación para comprobarlo.',
          '¿Qué coeficiente de Hill mínimo h se necesita para la biestabilidad?',
        ],
        challenge: 'Encuentra los dos estados estables y el punto silla inestable resolviendo numéricamente dM/dt=dB/dt=dA/dt=0.',
      },
      notePlaceholder: 'Describe qué le sucede a cada variable cuando añades o quitas lactosa…',
    },
    nl: {
      predict: [
        'Met glucose=0 en lactose=1 — blijft LacZ hoog als je plotseling glucose toevoegt?',
        'Begin met glucose=0, lactose=0. Verhoog lactose langzaam. Bij welk niveau slaat de schakelaar om?',
        'Als je lactose van hoog naar laag verlaagt, slaat de schakelaar dan op hetzelfde niveau om?',
      ],
      breaks: [
        'Kwalitatief model: parameters zijn gekozen om bistabiliteit te tonen, niet aangepast aan experimentele gegevens.',
        'Tijdvertragingen (mRNA-verwerking, translatie, eiwitvouwing) in het echte systeem worden weggelaten.',
        'Het model behandelt de cel als een goed gemengd compartiment zonder ruimtelijke structuur of stochastisch ruis.',
      ],
      derive: [
        'De LacI-repressor blokkeert transcriptie. Allolactose bindt aan LacI en geeft de operator vrij → mRNA wordt geproduceerd.',
        'Een Hill-functie legt de coöperatieve binding van allolactose aan het LacI-tetramer vast.',
        'Positieve terugkoppeling: lactose → allolactose (via LacZ) → meer LacZ. Deze lus creëert bistabiliteit.',
        'Glucose remt adenylaatcyclase, verlaagt cAMP en CRP-activering → verminderde transcriptie (katabolietrepressie).',
      ],
      research: {
        questions: [
          'Vertoont de schakelaar hysterese? Stel de simulatie in om dat te testen.',
          'Welke minimale Hill-coëfficiënt h is nodig voor bistabiliteit?',
        ],
        challenge: 'Zoek de twee stabiele evenwichtstoestanden en het instabiele zadelpunt door numeriek dM/dt=dB/dt=dA/dt=0 op te lossen.',
      },
      notePlaceholder: 'Beschrijf wat er met elke variabele gebeurt als je lactose toevoegt of verwijdert…',
    },
  },
  'pcr': {
    de: {
      predict: [
        'Beginne mit N₀ = 1 und E = 1. Welchen Ct erwartest du für den Schwellenwert 10⁹? Überprüfe, bevor du nachschaust.',
        'Wenn du 100× mehr Template hast (N₀ = 100), um wie viele Zyklen ändert sich der Ct?',
        'Was passiert mit der Kurvenform, wenn die Effizienz von 1,0 auf 0,7 sinkt?',
      ],
      breaks: [
        'Das logistische Plateau ist eine Vereinfachung; echte Sättigung hängt von Polymerase- und dNTP-Verbrauch, Produkt-Reannealing und Inhibitoren ab.',
        'Primerspezifität, Sekundärstrukturen und GC-Gehalt des Templates können die effektive Effizienz reduzieren — hier nicht modelliert.',
        'Die qPCR-Fluoreszenz ist proportional zur dsDNA (SYBR) oder zur Sondenhydrolyse (TaqMan); das Modell zeigt die Kopienzahl, nicht das Fluoreszenzsignal.',
      ],
      derive: [
        'In jedem Zyklus wird jede Templatekopie denaturiert, angelagert und einmal verlängert, was einen Faktor (1+E) pro Kopie ergibt.',
        'Da sich Produkt ansammelt, erschöpfen sich Reagenzien und die Effizienz sinkt. Eine logistische Korrektur begrenzt das Wachstum bei N_max.',
        'Schwellenzyklus Ct: Eine log₁₀-Erhöhung von N₀ verschiebt Ct um 1/log₁₀(1+E) Zyklen.',
      ],
      research: {
        questions: [
          'Wie verändert ein Effizienzverlust von 10 % (E=0,9 vs E=1,0) den Ct bei einem 10-Kopien-Template?',
          'Was ist die ΔΔCt-Methode zur relativen Quantifizierung, und welche Annahmen stellt sie?',
        ],
        challenge: 'Leite die exakte Beziehung ΔCt = log(N0_ref/N0_probe) / log(1+E) für identische Effizienzen algebraisch her.',
      },
      notePlaceholder: 'Notiere den Zyklus, bei dem das Plateau von der exponentiellen Kurve abweicht…',
    },
    fr: {
      predict: [
        'Commencez avec N₀ = 1 et E = 1. Quel Ct attendez-vous pour un seuil de 10⁹ ? Vérifiez avant de regarder.',
        'Si vous avez 100× plus de gabarit (N₀ = 100), de combien de cycles Ct change-t-il ?',
        'Que se passe-t-il avec la forme de la courbe lorsque l\'efficacité passe de 1,0 à 0,7 ?',
      ],
      breaks: [
        'Le plateau logistique est une simplification ; la saturation réelle dépend de l\'épuisement de la polymérase et des dNTP, du réappariement des produits et des inhibiteurs.',
        'La spécificité des amorces, les structures secondaires et le contenu en GC du gabarit peuvent réduire l\'efficacité effective — non modélisé ici.',
        'La fluorescence qPCR est proportionnelle à l\'ADNdb (SYBR) ou à l\'hydrolyse de la sonde (TaqMan) ; le modèle montre le nombre de copies, pas le signal de fluorescence.',
      ],
      derive: [
        'À chaque cycle, chaque copie du gabarit est dénaturée, hybridée et allongée une fois, donnant un facteur (1+E) par copie.',
        'À mesure que le produit s\'accumule, les réactifs s\'épuisent et l\'efficacité diminue. Une correction logistique plafonne la croissance à N_max.',
        'Cycle seuil Ct : une augmentation d\'un log₁₀ de N₀ avance Ct de 1/log₁₀(1+E) cycles.',
      ],
      research: {
        questions: [
          'Comment une baisse d\'efficacité de 10 % (E=0,9 vs E=1,0) change-t-elle Ct pour un gabarit de 10 copies ?',
          'Qu\'est-ce que la méthode ΔΔCt pour la quantification relative, et quelles hypothèses fait-elle ?',
        ],
        challenge: 'Dérivez algébriquement la relation exacte ΔCt = log(N0_ref/N0_échantillon) / log(1+E) pour des efficacités identiques.',
      },
      notePlaceholder: 'Notez le cycle auquel le plateau diverge de la courbe exponentielle…',
    },
    es: {
      predict: [
        'Comienza con N₀ = 1 y E = 1. ¿Qué Ct esperas para un umbral de 10⁹? Compruébalo antes de mirar.',
        'Si tienes 100× más molde (N₀ = 100), ¿en cuántos ciclos cambia el Ct?',
        '¿Qué le ocurre a la forma de la curva cuando la eficiencia cae de 1,0 a 0,7?',
      ],
      breaks: [
        'El plateau logístico es una simplificación; la saturación real depende del agotamiento de la polimerasa y los dNTPs, del re-anillamiento del producto y de los inhibidores.',
        'La especificidad de los cebadores, las estructuras secundarias y el contenido de GC del molde pueden reducir la eficiencia efectiva — no modelado aquí.',
        'La fluorescencia de qPCR es proporcional al ADNbc (SYBR) o la hidrólisis de la sonda (TaqMan); el modelo muestra el número de copias, no la señal de fluorescencia.',
      ],
      derive: [
        'En cada ciclo, cada copia del molde se desnaturaliza, se hibrida y se extiende una vez, dando un factor (1+E) por copia.',
        'A medida que se acumula el producto, los reactivos se agotan y la eficiencia disminuye. Una corrección logística limita el crecimiento en N_max.',
        'Ciclo umbral Ct: un aumento de log₁₀ en N₀ avanza Ct en 1/log₁₀(1+E) ciclos.',
      ],
      research: {
        questions: [
          '¿Cómo cambia Ct una caída de eficiencia del 10 % (E=0,9 vs E=1,0) para un molde de 10 copias?',
          '¿Qué es el método ΔΔCt para cuantificación relativa y qué supuestos hace?',
        ],
        challenge: 'Deriva algebraicamente la relación exacta ΔCt = log(N0_ref/N0_muestra) / log(1+E) para eficiencias idénticas.',
      },
      notePlaceholder: 'Anota el ciclo en el que el plateau diverge de la curva exponencial…',
    },
    nl: {
      predict: [
        'Begin met N₀ = 1 en E = 1. Welk Ct verwacht je voor drempelwaarde 10⁹? Controleer voor je kijkt.',
        'Als je 100× meer template hebt (N₀ = 100), hoeveel cycli verandert Ct dan?',
        'Wat gebeurt er met de cursvorm als de efficiëntie daalt van 1,0 naar 0,7?',
      ],
      breaks: [
        'Het logistisch plateau is een vereenvoudiging; echte saturatie hangt af van uitputting van polymerase en dNTP\'s, heraanhechting van product en remmers.',
        'Primerspesificiteit, secundaire structuren en het GC-gehalte van het template kunnen de effectieve efficiëntie verlagen — hier niet gemodelleerd.',
        'qPCR-fluorescentie is evenredig met dsDNA (SYBR) of sondehydrolyse (TaqMan); het model toont het kopieaantal, niet het fluorescentiesignaal.',
      ],
      derive: [
        'In elke cyclus wordt elke templatekopie gedenatureerd, aangehecht en eenmaal verlengd, wat een factor (1+E) per kopie geeft.',
        'Naarmate product zich opstapelt, raken reagentia uitgeput en daalt de efficiëntie. Een logistische correctie begrenst de groei bij N_max.',
        'Drempelcyclus Ct: een log₁₀-toename van N₀ verschuift Ct met 1/log₁₀(1+E) cycli.',
      ],
      research: {
        questions: [
          'Hoe verandert een efficiëntiedaling van 10 % (E=0,9 vs E=1,0) het Ct voor een template van 10 kopieën?',
          'Wat is de ΔΔCt-methode voor relatieve kwantificering en welke aannames maakt ze?',
        ],
        challenge: 'Leid algebraïsch de exacte relatie ΔCt = log(N0_ref/N0_monster) / log(1+E) af voor identieke efficiënties.',
      },
      notePlaceholder: 'Noteer de cyclus waarbij het plateau afwijkt van de exponentiële curve…',
    },
  },
  'pharmacokinetics': {
    de: {
      predict: [
        'Setze t½=24h, τ=12h im Mehrfachdosierungsmodus. Lese den Akkumulationsfaktor R ab. (R=2+√2)',
        'Im oralen Modus – setze ka sehr nahe an ke. Geht C_max durch die Decke?',
        'Tausche ka und ke. Ändert sich AUC? Ändert sich C_max?',
      ],
      breaks: [
        '1-Kompartiment: setzt sofortige Durchmischung voraus. Reale Wirkstoffe haben Mehrkompartiment-Kinetik.',
        'Nichtlineare (Michaelis-Menten-)Elimination bei hohen Dosen nicht modelliert.',
        'Proteinbindung, aktiver Transport und enterohepatischer Kreislauf werden ignoriert.',
      ],
      derive: [
        'IV: dC/dt=-ke·C → C(t)=C₀·e^{-ke·t}; AUC=C₀/ke; t½=ln2/ke.',
        'Oral: dA/dt=-ka·A; dC/dt=ka·A(t)/Vd−ke·C. Lösung: Bateman-Funktion.',
        'Grenzwert ka=ke: Regel von L\'Hôpital → C=F·D·ke·t·e^{-ke·t}/Vd.',
        'Akkumulation: C_trough=C₀·e^{-ke·τ}/(1−e^{-ke·τ}); R=1/(1−e^{-ke·τ}).',
      ],
      research: {
        questions: [
          'Warum hängt AUC nur von F, D, Vd, ke und nicht von ka ab?',
          'Was ist das Flip-Flop-Phänomen und wann ist es klinisch relevant?',
        ],
        challenge: 'Zeige algebraisch, dass ke·C(t;ka,ke) = ka·C(t;ke,ka) für die Bateman-Funktion gilt.',
      },
      notePlaceholder: 'Warum ist ein halblogarithmisches Diagramm für PK-Daten nützlich?',
    },
    fr: {
      predict: [
        'Fixez t½=24h, τ=12h en mode multi-doses. Lisez le rapport d\'accumulation R. (R=2+√2)',
        'En mode oral, fixez ka très proche de ke. C_max explose-t-il ?',
        'Échangez ka et ke. L\'AUC change-t-il ? C_max change-t-il ?',
      ],
      breaks: [
        '1 compartiment : suppose un mélange instantané. Les vrais médicaments ont une cinétique multi-compartiments.',
        'L\'élimination non linéaire (Michaelis-Menten) à des doses élevées n\'est pas modélisée.',
        'La liaison aux protéines, le transport actif et la circulation entérohépatique sont ignorés.',
      ],
      derive: [
        'IV : dC/dt=-ke·C → C(t)=C₀·e^{-ke·t} ; AUC=C₀/ke ; t½=ln2/ke.',
        'Oral : dA/dt=-ka·A ; dC/dt=ka·A(t)/Vd−ke·C. Solution : fonction de Bateman.',
        'Limite ka=ke : règle de L\'Hôpital → C=F·D·ke·t·e^{-ke·t}/Vd.',
        'Accumulation : C_creux=C₀·e^{-ke·τ}/(1−e^{-ke·τ}) ; R=1/(1−e^{-ke·τ}).',
      ],
      research: {
        questions: [
          'Pourquoi l\'AUC ne dépend-elle que de F, D, Vd, ke et pas de ka ?',
          'Qu\'est-ce que le phénomène de flip-flop et quand est-il cliniquement pertinent ?',
        ],
        challenge: 'Montrez algébriquement que ke·C(t;ka,ke) = ka·C(t;ke,ka) pour la fonction de Bateman.',
      },
      notePlaceholder: 'Pourquoi un graphique semi-logarithmique est-il utile pour les données PK ?',
    },
    es: {
      predict: [
        'Establece t½=24h, τ=12h en el modo de dosis múltiples. Lee la razón de acumulación R. (R=2+√2)',
        'En el modo oral, establece ka muy cerca de ke. ¿Explota C_max?',
        '¿Intercambia ka y ke. ¿Cambia el AUC? ¿Cambia C_max?',
      ],
      breaks: [
        '1 compartimento: asume mezcla instantánea. Los fármacos reales tienen cinética de múltiples compartimentos.',
        'La eliminación no lineal (Michaelis-Menten) a dosis altas no se modela.',
        'La unión a proteínas, el transporte activo y la circulación enterohepática se ignoran.',
      ],
      derive: [
        'IV: dC/dt=-ke·C → C(t)=C₀·e^{-ke·t}; AUC=C₀/ke; t½=ln2/ke.',
        'Oral: dA/dt=-ka·A; dC/dt=ka·A(t)/Vd−ke·C. Solución: función de Bateman.',
        'Límite ka=ke: regla de L\'Hôpital → C=F·D·ke·t·e^{-ke·t}/Vd.',
        'Acumulación: C_valle=C₀·e^{-ke·τ}/(1−e^{-ke·τ}); R=1/(1−e^{-ke·τ}).',
      ],
      research: {
        questions: [
          '¿Por qué el AUC depende solo de F, D, Vd, ke y no de ka?',
          '¿Qué es el fenómeno de flip-flop y cuándo es clínicamente relevante?',
        ],
        challenge: 'Muestra algebraicamente que ke·C(t;ka,ke) = ka·C(t;ke,ka) para la función de Bateman.',
      },
      notePlaceholder: '¿Por qué un gráfico semilogarítmico es útil para datos de PK?',

    },
    nl: {
      predict: [
        'Stel t½=24h, τ=12h in de meerdere-doseringsmodus. Lees accumulatieverhouding R af. (R=2+√2)',
        'In de orale modus, stel ka heel dicht bij ke in. Schiet C_max omhoog?',
        'Wissel ka en ke om. Verandert AUC? Verandert C_max?',
      ],
      breaks: [
        '1-compartiment: veronderstelt onmiddellijke menging. Echte geneesmiddelen hebben meerdere-compartiment-kinetiek.',
        'Niet-lineaire (Michaelis-Menten) eliminatie bij hoge doses wordt niet gemodelleerd.',
        'Eiwitbinding, actief transport en enterohepatische circulatie worden genegeerd.',
      ],
      derive: [
        'IV: dC/dt=-ke·C → C(t)=C₀·e^{-ke·t}; AUC=C₀/ke; t½=ln2/ke.',
        'Oraal: dA/dt=-ka·A; dC/dt=ka·A(t)/Vd−ke·C. Oplossing: Bateman-functie.',
        'Grens ka=ke: regel van L\'Hôpital → C=F·D·ke·t·e^{-ke·t}/Vd.',
        'Accumulatie: C_trough=C₀·e^{-ke·τ}/(1−e^{-ke·τ}); R=1/(1−e^{-ke·τ}).',
      ],
      research: {
        questions: [
          'Waarom hangt AUC alleen af van F, D, Vd, ke en niet van ka?',
          'Wat is het flip-flop-fenomeen en wanneer is het klinisch relevant?',
        ],
        challenge: 'Toon algebraïsch aan dat ke·C(t;ka,ke) = ka·C(t;ke,ka) voor de Bateman-functie.',
      },
      notePlaceholder: 'Waarom is een semi-logaritmische grafiek nuttig voor PK-gegevens?',
    },
  },
  'neuron': {
    de: {
      predict: [
        'Erhöhe den Strom langsam von 0. Steigt die Feuerrate von null, oder springt sie?',
        'Bevor du TEA drückst: Wird das Spike größer, breiter oder beides?',
        'Sende zwei Pulse sehr nahe beieinander. Feuert der zweite?',
      ],
      breaks: [
        'Dies ist ein Tintenfisch-Riesenaxon bei 6 °C, gemessen 1952. Säugetierneuronen haben Dutzende von Kanaltypen, Dendriten und Synapsen.',
        'Das Modell trifft den Spike genau, sagt aber nichts über Lernen, Hormone oder Stimmung aus. Diese wirken an Synapsen und durch Genexpression, eine Ebene höher.',
      ],
      derive: [
        'Die Zellmembran ist ein dünner Isolator mit salzigem Wasser auf beiden Seiten – sie verhält sich wie ein Kondensator.',
        'Ionen fließen durch Kanäle. Jeder Kanaltyp verhält sich wie ein Widerstand, der die Spannung zu seinem eigenen Umkehrpotenzial zieht.',
        'Das Umkehrpotenzial ergibt sich aus dem Konzentrationsunterschied über die Membran (Nernst-Gleichung).',
        'Hodgkin und Huxley stellten fest, dass Kanäle mit spannungsabhängigen Raten öffnen und schließen. Jedes Gate wechselt zwischen geschlossen und offen.',
        'Ein Natriumkanal leitet, wenn drei schnelle m-Gates offen sind und sein langsames h-Gate noch nicht geschlossen hat. Ein Kaliumkanal braucht vier n-Gates.',
        'Alle Ströme zusammenzählen: Natrium strömt ein (Aufstrich), h schließt es ab, Kalium fließt aus (Abstrich). Die langsame Erholung von h und n ist die Refraktärzeit.',
      ],
      research: {
        questions: [
          'Warum springt die Feuerrate von null auf etwa 50 Spikes pro Sekunde, anstatt gleichmäßig zu steigen? Schlage „Typ-II-Erregbarkeit" und „Hopf-Bifurkation" nach.',
          'Wo in diesem Modell könnte ein Hormon oder ein Wirkstoff wirken? Ändere eine Leitfähigkeit und sage das Ergebnis zuerst vorher.',
        ],
        challenge: 'Füge Temperatur hinzu: multipliziere jedes α und β mit 3^((T − 6,3)/10). Finde die Temperatur, bei der das Neuron aufhört zu feuern.',
      },
      notePlaceholder: 'Der Spike endet, weil…',
    },
    fr: {
      predict: [
        'Augmentez lentement le courant à partir de 0. La fréquence de décharge monte-t-elle progressivement depuis zéro, ou fait-elle un saut ?',
        'Avant d\'appuyer sur TEA : le spike sera-t-il plus grand, plus large, ou les deux ?',
        'Envoyez deux impulsions très proches. La deuxième se déclenche-t-elle ?',
      ],
      breaks: [
        'Il s\'agit d\'un axone géant de calmar à 6 °C, mesuré en 1952. Les neurones de mammifères ont des dizaines de types de canaux, des dendrites et des synapses.',
        'Le modèle reproduit fidèlement le spike mais ne dit rien sur l\'apprentissage, les hormones ou l\'humeur. Ceux-ci agissent au niveau des synapses et de l\'expression génique, un niveau plus haut.',
      ],
      derive: [
        'La membrane cellulaire est un isolant mince avec de l\'eau salée des deux côtés, donc elle se comporte comme un condensateur.',
        'Les ions circulent à travers des canaux. Chaque type de canal agit comme une résistance qui attire la tension vers son propre potentiel d\'inversion.',
        'Le potentiel d\'inversion provient de la différence de concentration à travers la membrane (équation de Nernst).',
        'Hodgkin et Huxley ont découvert que les canaux s\'ouvrent et se ferment à des taux dépendant de la tension. Chaque porte bascule entre fermée et ouverte.',
        'Un canal sodique conduit lorsque trois portes m rapides sont ouvertes et que sa porte h lente ne s\'est pas encore fermée. Un canal potassique nécessite quatre portes n.',
        'Additionnez tous les courants. Le sodium s\'engouffre (la montée), h le ferme, le potassium sort (la descente). La lente récupération de h et n est la période réfractaire.',
      ],
      research: {
        questions: [
          'Pourquoi la fréquence de décharge passe-t-elle de zéro à environ 50 spikes par seconde au lieu d\'augmenter progressivement ? Cherchez « excitabilité de type II » et « bifurcation de Hopf ».',
          'Où dans ce modèle une hormone ou un médicament pourrait-il agir ? Modifiez une conductance et prédisez d\'abord le résultat.',
        ],
        challenge: 'Ajoutez la température : multipliez chaque α et β par 3^((T − 6,3)/10). Trouvez la température à laquelle le neurone cesse de tirer.',
      },
      notePlaceholder: 'Le spike se termine parce que…',
    },
    es: {
      predict: [
        'Aumenta la corriente lentamente desde 0. ¿La tasa de disparo sube suavemente desde cero o salta?',
        'Antes de presionar TEA: ¿el spike será más alto, más ancho o ambos?',
        'Envía dos pulsos muy juntos. ¿El segundo dispara?',
      ],
      breaks: [
        'Este es un axón gigante de calamar a 6 °C, medido en 1952. Las neuronas de mamíferos tienen docenas de tipos de canal, dendritas y sinapsis.',
        'El modelo clava el spike pero no dice nada sobre el aprendizaje, las hormonas o el estado de ánimo. Estos actúan en las sinapsis y mediante la expresión génica, un nivel más arriba.',
      ],
      derive: [
        'La membrana celular es un aislante delgado con agua salada a ambos lados, por lo que se comporta como un condensador.',
        'Los iones fluyen a través de canales. Cada tipo de canal actúa como una resistencia que atrae el voltaje hacia su propio potencial de reversión.',
        'El potencial de reversión proviene de la diferencia de concentración a través de la membrana (ecuación de Nernst).',
        'Hodgkin y Huxley descubrieron que los canales se abren y cierran a tasas dependientes del voltaje. Cada compuerta alterna entre cerrada y abierta.',
        'Un canal de sodio conduce cuando tres compuertas m rápidas están abiertas y su compuerta h lenta aún no se ha cerrado. Un canal de potasio necesita cuatro compuertas n.',
        'Suma todas las corrientes. El sodio entra (la subida), h lo cierra, el potasio sale (la bajada). La lenta recuperación de h y n es el período refractario.',
      ],
      research: {
        questions: [
          '¿Por qué la tasa de disparo salta de cero a unos 50 spikes por segundo en lugar de subir suavemente? Busca "excitabilidad tipo II" y "bifurcación de Hopf".',
          '¿Dónde en este modelo podría actuar una hormona o un fármaco? Cambia una conductancia y predice el resultado primero.',
        ],
        challenge: 'Añade temperatura: multiplica cada α y β por 3^((T − 6,3)/10). Encuentra la temperatura a la que la neurona deja de disparar.',
      },
      notePlaceholder: 'El spike termina porque…',
    },
    nl: {
      predict: [
        'Verhoog de stroom langzaam vanaf 0. Stijgt de vuurfrequentie geleidelijk vanaf nul, of maakt ze een sprong?',
        'Voor je TEA indrukt: wordt de spike groter, breder of beide?',
        'Stuur twee pulsen heel dicht op elkaar. Vuurt de tweede?',
      ],
      breaks: [
        'Dit is een inktvisreuzenaxon bij 6 °C, gemeten in 1952. Zoogdierneuronen hebben tientallen kanaaltypes, dendrieten en synapsen.',
        'Het model raakt de spike precies maar zegt niets over leren, hormonen of stemming. Die werken op synapsen en via genexpressie, één niveau hoger.',
      ],
      derive: [
        'De celmembraan is een dunne isolator met zout water aan beide kanten, zodat hij zich gedraagt als een condensator.',
        'Ionen stromen door kanalen. Elk kanaaltypewerkt als een weerstand die het voltage naar zijn eigen reversiepotentiaal trekt.',
        'Het reversiepotentiaal komt voort uit het concentratieverschil over de membraan (Nernst-vergelijking).',
        'Hodgkin en Huxley ontdekten dat kanalen openen en sluiten met spanningsafhankelijke snelheden. Elke poort wisselt tussen gesloten en open.',
        'Een natriumkanaal geleidt wanneer drie snelle m-poorten open zijn en zijn langzame h-poort nog niet gesloten is. Een kaliumkanaal heeft vier n-poorten nodig.',
        'Tel alle stromen op. Natrium stroomt naar binnen (de opstijging), h sluit het af, kalium stroomt naar buiten (de daling). Het langzame herstel van h en n is de refractaire periode.',
      ],
      research: {
        questions: [
          'Waarom springt de vuurfrequentie van nul naar ongeveer 50 spikes per seconde in plaats van geleidelijk te stijgen? Zoek "type II-prikkelbaarheid" en "Hopf-bifurcatie" op.',
          'Waar in dit model zou een hormoon of medicijn kunnen inwerken? Verander één geleiding en voorspel het resultaat eerst.',
        ],
        challenge: 'Voeg temperatuur toe: vermenigvuldig elke α en β met 3^((T − 6,3)/10). Zoek de temperatuur waarbij het neuron stopt met vuren.',
      },
      notePlaceholder: 'De spike eindigt omdat…',
    },
  },
  'integrate-and-fire': {
    de: {
      predict: [
        'Der Strom verdoppelt sich auf 4 nA. Verdoppelt sich die Feuerrate, mehr als das, oder weniger?',
        'Was passiert mit dem ISI, wenn I sich dem Rheobase von oben nähert?',
        'Erhöhung der Zeitkonstante τ_m – steigt oder sinkt die Feuerrate bei gleichem I?',
      ],
      breaks: [
        'Keine ionischen Ströme; die Spike-Wellenform ist vorgegeben (Reset), nicht erzeugt.',
        'Nur konstanter Eingangsstrom; zeitveränderliches I erfordert numerische Integration.',
        'Keine Adaptation, kein Bursting, keine unterschwelligen Oszillationen.',
        'Nur absolute Refraktärperiode; keine relative Refraktärperiode.',
        'Parameter sind lehrbuchgemäß; echte Neuronen variieren stark.',
      ],
      derive: [
        'ODE: τ_m·dV/dt = −(V−V_rest) + R·I → Lösung V(t) = V_∞ + (V_reset−V_∞)·e^(−t/τ_m).',
        'Spike bei V=V_th: T = τ_m·ln[(V_∞−V_reset)/(V_∞−V_th)].',
        'ISI = t_ref + T.',
        'Rheobase: V_∞=V_th → I_th = (V_th−V_rest)/R.',
        'Nahe Rheobase: V_∞−V_th ≈ R(I−I_th) → T ≈ τ_m·ln[1/(R(I−I_th))] → f ∝ 1/ln(I−I_th) (logarithmische Divergenz).',
      ],
      research: {
        questions: [
          'Wie unterscheidet sich die f-I-Kurve des LIF-Modells von der des Hodgkin-Huxley-Modells?',
          'Warum ist das unterschwellige Membranpotenzial äquivalent zu einem RC-Schaltkreis?',
        ],
        challenge: 'Leite die f-I-Kurve f(I) = [t_ref + τ_m·ln((V_∞−V_reset)/(V_∞−V_th))]⁻¹ her und zeige, dass sie logarithmisch divergiert, wenn I → I_th⁺.',
      },
      notePlaceholder: 'Warum steigt die Feuerrate logarithmisch nahe dem Rheobase?',
    },
    fr: {
      predict: [
        'Le courant double à 4 nA. La fréquence de décharge double-t-elle, plus que double, ou moins que double ?',
        'Que se passe-t-il avec l\'ISI lorsque I approche le rhéobase par le haut ?',
        'Augmenter la constante de temps τ_m — la fréquence de décharge augmente-t-elle ou diminue-t-elle pour le même I ?',
      ],
      breaks: [
        'Pas de courants ioniques ; la forme d\'onde du spike est stipulée (reset), pas générée.',
        'Courant d\'entrée constant uniquement ; un I variable dans le temps nécessite une intégration numérique.',
        'Pas d\'adaptation, de bursting ni d\'oscillations sous-seuil.',
        'Période réfractaire absolue uniquement ; pas de période réfractaire relative.',
        'Les paramètres sont de type manuel ; les vrais neurones varient considérablement.',
      ],
      derive: [
        'EDO : τ_m·dV/dt = −(V−V_rest) + R·I → solution V(t) = V_∞ + (V_reset−V_∞)·e^(−t/τ_m).',
        'Spike quand V=V_th : T = τ_m·ln[(V_∞−V_reset)/(V_∞−V_th)].',
        'ISI = t_ref + T.',
        'Rhéobase : V_∞=V_th → I_th = (V_th−V_rest)/R.',
        'Près du rhéobase : V_∞−V_th ≈ R(I−I_th) → T ≈ τ_m·ln[1/(R(I−I_th))] → f ∝ 1/ln(I−I_th) (divergence logarithmique).',
      ],
      research: {
        questions: [
          'Comment la courbe f-I du modèle LIF se compare-t-elle à celle du modèle de Hodgkin-Huxley ?',
          'Pourquoi le potentiel de membrane sous-seuil est-il équivalent à un circuit RC ?',
        ],
        challenge: 'Dérivez la courbe f-I f(I) = [t_ref + τ_m·ln((V_∞−V_reset)/(V_∞−V_th))]⁻¹ et montrez qu\'elle diverge logarithmiquement lorsque I → I_th⁺.',
      },
      notePlaceholder: 'Pourquoi la fréquence de décharge augmente-t-elle logarithmiquement près du rhéobase ?',
    },
    es: {
      predict: [
        'La corriente se duplica a 4 nA. ¿La tasa de disparo se duplica, más que se duplica o menos?',
        '¿Qué le ocurre al ISI cuando I se acerca al reobase desde arriba?',
        'Aumentar la constante de tiempo τ_m — ¿la tasa de disparo sube o baja para el mismo I?',
      ],
      breaks: [
        'Sin corrientes iónicas; la forma de onda del spike se estipula (reset), no se genera.',
        'Solo corriente de entrada constante; I variable en el tiempo requiere integración numérica.',
        'Sin adaptación, estallidos ni oscilaciones subumbrales.',
        'Solo período refractario absoluto; sin período refractario relativo.',
        'Los parámetros son de tipo manual; las neuronas reales varían ampliamente.',
      ],
      derive: [
        'EDO: τ_m·dV/dt = −(V−V_rest) + R·I → solución V(t) = V_∞ + (V_reset−V_∞)·e^(−t/τ_m).',
        'Spike cuando V=V_th: T = τ_m·ln[(V_∞−V_reset)/(V_∞−V_th)].',
        'ISI = t_ref + T.',
        'Reobase: V_∞=V_th → I_th = (V_th−V_rest)/R.',
        'Cerca del reobase: V_∞−V_th ≈ R(I−I_th) → T ≈ τ_m·ln[1/(R(I−I_th))] → f ∝ 1/ln(I−I_th) (divergencia logarítmica).',
      ],
      research: {
        questions: [
          '¿Cómo se compara la curva f-I del modelo LIF con la del modelo Hodgkin-Huxley?',
          '¿Por qué el potencial de membrana subumbral es equivalente a un circuito RC?',
        ],
        challenge: 'Deriva la curva f-I f(I) = [t_ref + τ_m·ln((V_∞−V_reset)/(V_∞−V_th))]⁻¹ y muestra que diverge logarítmicamente cuando I → I_th⁺.',
      },
      notePlaceholder: '¿Por qué la tasa de disparo aumenta logarítmicamente cerca del reobase?',
    },
    nl: {
      predict: [
        'De stroom verdubbelt naar 4 nA. Verdubbelt de vuurfrequentie, meer dan verdubbelt, of minder?',
        'Wat gebeurt er met de ISI als I de rheobase van boven nadert?',
        'Het verhogen van de tijdconstante τ_m — stijgt of daalt de vuurfrequentie voor dezelfde I?',
      ],
      breaks: [
        'Geen ionische stromen; de spikegolfvorm is voorgeschreven (reset), niet gegenereerd.',
        'Alleen constante ingangsstroom; tijdvariabele I vereist numerieke integratie.',
        'Geen adaptatie, bursting of subdrempelige oscillaties.',
        'Alleen absolute refractaire periode; geen relatieve refractaire periode.',
        'Parameters zijn van het leerboektype; echte neuronen variëren sterk.',
      ],
      derive: [
        'ODE: τ_m·dV/dt = −(V−V_rest) + R·I → oplossing V(t) = V_∞ + (V_reset−V_∞)·e^(−t/τ_m).',
        'Spike wanneer V=V_th: T = τ_m·ln[(V_∞−V_reset)/(V_∞−V_th)].',
        'ISI = t_ref + T.',
        'Rheobase: V_∞=V_th → I_th = (V_th−V_rest)/R.',
        'Nabij rheobase: V_∞−V_th ≈ R(I−I_th) → T ≈ τ_m·ln[1/(R(I−I_th))] → f ∝ 1/ln(I−I_th) (logaritmische divergentie).',
      ],
      research: {
        questions: [
          'Hoe vergelijkt de f-I-curve van het LIF-model zich met die van het Hodgkin-Huxley-model?',
          'Waarom is het subdrempelige membraanpotentiaal equivalent aan een RC-schakeling?',
        ],
        challenge: 'Leid de f-I-curve f(I) = [t_ref + τ_m·ln((V_∞−V_reset)/(V_∞−V_th))]⁻¹ af en toon aan dat deze logaritmisch divergeert als I → I_th⁺.',
      },
      notePlaceholder: 'Waarom stijgt de vuurfrequentie logaritmisch nabij de rheobase?',
    },
  },
  'goldman': {
    de: {
      predict: [
        'Was passiert mit V_m, wenn du P_Na von 0,04 auf 20 erhöhst?',
        'Bei welchem P_Na-Verhältnis überschreitet V_m 0 mV?',
        'Warum ist E_K negativ, aber E_Na positiv?',
      ],
      breaks: [
        'Die GHK-Gleichung setzt ein konstantes elektrisches Feld über eine planare Membran voraus – das gilt nicht für alle Membrangeometrien.',
        'Nur für monovalente Ionen gültig; Ca²⁺ und Mg²⁺ erfordern die bivalente Erweiterung.',
        'Konzentrationen werden als konstant behandelt (keine Verarmung/Akkumulation während des Stromflusses).',
        'Feste T = 20 °C (293 K) – experimentelle Temperatur des Tintenfischaxons; Säugetierzellen verwenden 37 °C.',
      ],
      derive: [
        'Das Setzen von P_Na = 0 und P_Cl = 0 ergibt die Nernst-Gleichung für K⁺: V_m = (RT/F)·ln([K]_a/[K]_i).',
        'Am Aktionspotenzialmaximum gilt P_Na/P_K ≈ 20, was V_m zum Na⁺-Nernst-Potenzial (≈+55 mV) zieht.',
        'Cl⁻ tritt mit invertierten Konzentrationen ein (Cl_i im Zähler), da es negative Ladung trägt (z = −1).',
      ],
      research: {
        questions: [
          'Warum unterscheidet sich das Ruhemembranpotenzial von Säugetierneuronen (≈−70 mV) vom K⁺-Nernst-Potenzial (≈−90 mV)?',
          'Wie erhält die Na⁺/K⁺-ATPase-Pumpe die von der GHK-Gleichung vorausgesetzten Konzentrationsgradienten aufrecht?',
        ],
        challenge: 'Leite die GHK-Stromgleichung für K⁺ aus den Grundprinzipien (Annahme des konstanten Feldes, Nernst-Planck-Gleichung) her und zeige, wie die Spannungsgleichung folgt.',
      },
      notePlaceholder: 'Warum bestimmt E_K das Ruhemembranpotenzial und nicht E_Na oder E_Cl?',
    },
    fr: {
      predict: [
        'Que se passe-t-il avec V_m lorsque vous augmentez P_Na de 0,04 à 20 ?',
        'À quel rapport P_Na V_m passe-t-il à 0 mV ?',
        'Pourquoi E_K est-il négatif mais E_Na positif ?',
      ],
      breaks: [
        'L\'équation GHK suppose un champ électrique constant à travers une membrane plane — ce n\'est pas vrai pour toutes les géométries membranaires.',
        'Valide uniquement pour les ions monovalents ; Ca²⁺ et Mg²⁺ nécessitent l\'extension bivalente.',
        'Les concentrations sont traitées comme constantes (pas d\'épuisement/accumulation lors du passage du courant).',
        'T fixe = 20 °C (293 K) — température expérimentale de l\'axone de calmar ; les cellules de mammifères utilisent 37 °C.',
      ],
      derive: [
        'En posant P_Na = 0 et P_Cl = 0, on retrouve l\'équation de Nernst pour K⁺ : V_m = (RT/F)·ln([K]_e/[K]_i).',
        'Au pic du potentiel d\'action, P_Na/P_K ≈ 20, attirant V_m vers le potentiel de Nernst du Na⁺ (≈+55 mV).',
        'Cl⁻ entre avec des concentrations inversées (Cl_i au numérateur) parce qu\'il porte une charge négative (z = −1).',
      ],
      research: {
        questions: [
          'Pourquoi le potentiel de repos Vm des neurones de mammifères (≈−70 mV) diffère-t-il du potentiel de Nernst du K⁺ (≈−90 mV) ?',
          'Comment la pompe Na⁺/K⁺-ATPase maintient-elle les gradients de concentration supposés par l\'équation GHK ?',
        ],
        challenge: 'Dérivez l\'équation de courant GHK pour K⁺ à partir des premiers principes (hypothèse de champ constant, équation de Nernst-Planck) et montrez comment l\'équation de tension en découle.',
      },
      notePlaceholder: 'Pourquoi E_K détermine-t-il le potentiel de repos plutôt que E_Na ou E_Cl ?',
    },
    es: {
      predict: [
        '¿Qué le ocurre a V_m al aumentar P_Na de 0,04 a 20?',
        '¿A qué relación P_Na cruza V_m el 0 mV?',
        '¿Por qué E_K es negativo pero E_Na es positivo?',
      ],
      breaks: [
        'La ecuación GHK asume un campo eléctrico constante a través de una membrana plana — no es cierto para todas las geometrías de membrana.',
        'Solo válida para iones monovalentes; Ca²⁺ y Mg²⁺ requieren la extensión bivalente.',
        'Las concentraciones se tratan como constantes (sin agotamiento/acumulación durante el flujo de corriente).',
        'T fija = 20 °C (293 K) — temperatura experimental del axón de calamar; las células de mamífero usan 37 °C.',
      ],
      derive: [
        'Al establecer P_Na = 0 y P_Cl = 0 se recupera la ecuación de Nernst para K⁺: V_m = (RT/F)·ln([K]_e/[K]_i).',
        'En el pico del potencial de acción, P_Na/P_K ≈ 20, atrayendo V_m hacia el potencial de Nernst del Na⁺ (≈+55 mV).',
        'Cl⁻ entra con concentraciones invertidas (Cl_i en el numerador) porque lleva carga negativa (z = −1).',
      ],
      research: {
        questions: [
          '¿Por qué el Vm de reposo de las neuronas de mamífero (≈−70 mV) difiere del potencial de Nernst del K⁺ (≈−90 mV)?',
          '¿Cómo mantiene la bomba Na⁺/K⁺-ATPasa los gradientes de concentración que asume la ecuación GHK?',
        ],
        challenge: 'Deriva la ecuación de corriente GHK para K⁺ desde primeros principios (supuesto de campo constante, ecuación de Nernst-Planck) y muestra cómo se deduce la ecuación de voltaje.',
      },
      notePlaceholder: '¿Por qué E_K fija el potencial de reposo y no E_Na o E_Cl?',
    },
    nl: {
      predict: [
        'Wat gebeurt er met V_m als je P_Na verhoogt van 0,04 naar 20?',
        'Bij welke P_Na-verhouding overschrijdt V_m 0 mV?',
        'Waarom is E_K negatief maar E_Na positief?',
      ],
      breaks: [
        'De GHK-vergelijking veronderstelt een constant elektrisch veld over een vlakke membraan — dat geldt niet voor alle membraangeometrieën.',
        'Alleen geldig voor monovalente ionen; Ca²⁺ en Mg²⁺ vereisen de bivalente uitbreiding.',
        'Concentraties worden als constant behandeld (geen uitputting/ophoping tijdens stroomstroom).',
        'Vaste T = 20 °C (293 K) — experimentele temperatuur van het inktvisaxon; zoogdiercellen gebruiken 37 °C.',
      ],
      derive: [
        'Het instellen van P_Na = 0 en P_Cl = 0 geeft de Nernst-vergelijking voor K⁺ terug: V_m = (RT/F)·ln([K]_b/[K]_i).',
        'Bij de actiepotentiaalpiekkel geldt P_Na/P_K ≈ 20, waardoor V_m naar het Na⁺-Nernst-potentiaal (≈+55 mV) wordt getrokken.',
        'Cl⁻ treedt in met omgekeerde concentraties (Cl_i in teller) omdat het negatieve lading draagt (z = −1).',
      ],
      research: {
        questions: [
          'Waarom verschilt het rustpotentiaal van zoogdierneuronen (≈−70 mV) van het K⁺-Nernst-potentiaal (≈−90 mV)?',
          'Hoe handhaaft de Na⁺/K⁺-ATPase-pomp de concentratiegradiënten die de GHK-vergelijking veronderstelt?',
        ],
        challenge: 'Leid de GHK-stroomvergelijking voor K⁺ af vanuit de grondbeginselen (aanname van constant veld, Nernst-Planck-vergelijking) en toon aan hoe de spanningsvergelijking daaruit volgt.',
      },
      notePlaceholder: 'Waarom bepaalt E_K het rustpotentiaal in plaats van E_Na of E_Cl?',
    },
  },
  'cable-equation': {
    de: {
      predict: [
        'Vervierfache den Dendriten-Durchmesser von 1 μm auf 4 μm. Um welchen Faktor ändert sich λ? (λ∝√d → 2×)',
        'Setze Rm auf einen sehr niedrigen Wert (leckende Membran). Was passiert mit λ?',
        'Eine Synapse liegt bei x=2λ. Welcher Anteil der Eingangsspannung erreicht das Soma?',
      ],
      breaks: [
        'Nur passives Kabel: keine spannungsgesteuerten Kanäle, keine Aktionspotenziale.',
        'Unendliche Geometrie als Standard; endliches Kabel verwendet versiegelte oder abgetötete Enden.',
        'Gleichmäßiger Durchmesser: echte Dendriten verjüngen sich.',
        'Keine Verzweigung (Rall 1959 Verzweigungsbedingungen werden nicht modelliert).',
      ],
      derive: [
        'Kabel: τ_m·∂V/∂t = λ²·∂²V/∂x² − V. Stationär: λ²·V″ = V.',
        'Lösung: V = A·e^(x/λ) + B·e^(−x/λ). Endlich bei ∞: A=0. V(0)=V₀ → B=V₀.',
        'r_m = Rm/(πd), r_i = 4Ra/(πd²) → λ = √(r_m/r_i) = (1/2)√(d·Rm/Ra).',
        'R_in = V₀/I wobei I = V₀/(r_i·λ) (Gradient bei x=0) → R_in = r_i·λ.',
      ],
      research: {
        questions: [
          'Warum skaliert R_in als d^(−3/2) und nicht als d^(−1)?',
          'Welche Randbedingung ergibt das versiegelte Ende, und warum ergibt sie ein höheres R_in?',
        ],
        challenge: 'Leite R_in für das endliche Kabel mit versiegeltem Ende unter der Randbedingung V′(L)=0 her.',
      },
      notePlaceholder: 'Warum erhöht die Verdoppelung des Durchmessers λ nur um √2?',
    },
    fr: {
      predict: [
        'Quadruplez le diamètre de la dendrite de 1 μm à 4 μm. De quel facteur λ change-t-il ? (λ∝√d → 2×)',
        'Fixez Rm à une valeur très basse (membrane fuyante). Que se passe-t-il avec λ ?',
        'Une synapse est à x=2λ. Quelle fraction de la tension d\'entrée atteint le soma ?',
      ],
      breaks: [
        'Câble passif uniquement : pas de canaux à ouverture tension-dépendante, pas de potentiels d\'action.',
        'Géométrie infinie par défaut ; le câble fini utilise une extrémité scellée ou détruite.',
        'Diamètre uniforme : les vraies dendrites s\'amincissent.',
        'Pas de ramification (les conditions de ramification Rall 1959 ne sont pas modélisées).',
      ],
      derive: [
        'Câble : τ_m·∂V/∂t = λ²·∂²V/∂x² − V. État stationnaire : λ²·V″ = V.',
        'Solution : V = A·e^(x/λ) + B·e^(−x/λ). Fini à ∞ : A=0. V(0)=V₀ → B=V₀.',
        'r_m = Rm/(πd), r_i = 4Ra/(πd²) → λ = √(r_m/r_i) = (1/2)√(d·Rm/Ra).',
        'R_in = V₀/I où I = V₀/(r_i·λ) (gradient en x=0) → R_in = r_i·λ.',
      ],
      research: {
        questions: [
          'Pourquoi R_in évolue-t-il en d^(−3/2) et non en d^(−1) ?',
          'Quelle condition aux limites donne l\'extrémité scellée, et pourquoi donne-t-elle un R_in plus élevé ?',
        ],
        challenge: 'Dérivez R_in pour le câble fini à extrémité scellée en utilisant la condition aux limites V′(L)=0.',
      },
      notePlaceholder: 'Pourquoi doubler le diamètre n\'augmente-t-il λ que de √2 ?',
    },
    es: {
      predict: [
        'Cuadruplica el diámetro de la dendrita de 1 μm a 4 μm. ¿Por qué factor cambia λ? (λ∝√d → 2×)',
        'Establece Rm en un valor muy bajo (membrana con fugas). ¿Qué le ocurre a λ?',
        'Una sinapsis está en x=2λ. ¿Qué fracción del voltaje de entrada llega al soma?',
      ],
      breaks: [
        'Solo cable pasivo: sin canales dependientes del voltaje, sin potenciales de acción.',
        'Geometría infinita por defecto; el cable finito usa extremo sellado o destruido.',
        'Diámetro uniforme: las dendritas reales se adelgazan.',
        'Sin ramificaciones (las condiciones de ramificación de Rall 1959 no se modelan).',
      ],
      derive: [
        'Cable: τ_m·∂V/∂t = λ²·∂²V/∂x² − V. Estado estacionario: λ²·V″ = V.',
        'Solución: V = A·e^(x/λ) + B·e^(−x/λ). Finito en ∞: A=0. V(0)=V₀ → B=V₀.',
        'r_m = Rm/(πd), r_i = 4Ra/(πd²) → λ = √(r_m/r_i) = (1/2)√(d·Rm/Ra).',
        'R_in = V₀/I donde I = V₀/(r_i·λ) (gradiente en x=0) → R_in = r_i·λ.',
      ],
      research: {
        questions: [
          '¿Por qué R_in escala como d^(−3/2) y no como d^(−1)?',
          '¿Qué condición de contorno da el extremo sellado, y por qué da un R_in mayor?',
        ],
        challenge: 'Deriva R_in para el cable finito con extremo sellado usando la condición de contorno V′(L)=0.',
      },
      notePlaceholder: '¿Por qué duplicar el diámetro solo aumenta λ en √2?',
    },
    nl: {
      predict: [
        'Verviervoudig de dendrietdiameter van 1 μm naar 4 μm. Met welke factor verandert λ? (λ∝√d → 2×)',
        'Stel Rm in op een zeer lage waarde (lekke membraan). Wat gebeurt er met λ?',
        'Een synaps zit op x=2λ. Welke fractie van het ingangsvolume bereikt het soma?',
      ],
      breaks: [
        'Alleen passieve kabel: geen spanningsgestuurde kanalen, geen actiepotentialen.',
        'Standaard oneindige geometrie; eindige kabel gebruikt verzegeld of gedood uiteinde.',
        'Uniforme diameter: echte dendrieten worden smaller.',
        'Geen vertakkingen (Rall 1959 vertakkingsvoorwaarden worden niet gemodelleerd).',
      ],
      derive: [
        'Kabel: τ_m·∂V/∂t = λ²·∂²V/∂x² − V. Stationaire toestand: λ²·V″ = V.',
        'Oplossing: V = A·e^(x/λ) + B·e^(−x/λ). Eindig bij ∞: A=0. V(0)=V₀ → B=V₀.',
        'r_m = Rm/(πd), r_i = 4Ra/(πd²) → λ = √(r_m/r_i) = (1/2)√(d·Rm/Ra).',
        'R_in = V₀/I waarbij I = V₀/(r_i·λ) (gradiënt bij x=0) → R_in = r_i·λ.',
      ],
      research: {
        questions: [
          'Waarom schaalt R_in als d^(−3/2) en niet als d^(−1)?',
          'Welke randvoorwaarde geeft het verzegelde uiteinde, en waarom geeft dat een hoger R_in?',
        ],
        challenge: 'Leid R_in af voor de eindige kabel met verzegeld uiteinde met behulp van randvoorwaarde V′(L)=0.',
      },
      notePlaceholder: 'Waarom vergroot het verdubbelen van de diameter λ slechts met √2?',
    },
  },
  'synapse-kinetics': {
    de: {
      predict: [
        'Echte AMPA-Rezeptoren haben τ ≈ 1–2 ms. Wie unterscheidet sich die Alphafunktion bei τ=5ms von dieser schnelleren Zeitskala?',
        'Wenn du τ verdoppelst (A fest), ändert sich der Spitzenstrom? Ändert sich die Gesamtladungsübertragung?',
        'Zu welchem Zeitpunkt fällt h auf genau die Hälfte seines Spitzenwertes zurück? (τ ist fest, nur A ändert sich.)',
      ],
      breaks: [
        'Die Alphafunktion ist phänomenologisch — sie passt die Anstiegs- und Abfallphasen an, hat aber keine mechanistische Herleitung.',
        'Echte AMPA-Rezeptoren sind schneller (τ ≈ 1–2 ms); NMDA-Rezeptoren sind langsamer (τ ≈ 50–100 ms).',
        'Bei sehr großem τ ist der Spitzenstrom A·e⁻¹ unverändert, aber der Strom hält länger an.',
        'Doppelexponentiell: h(t) = A·(e^{-t/τ_d} - e^{-t/τ_r}) mit separaten Anstiegs- τ_r und Abfall-Zeitkonstanten τ_d. Der Spitzenwert tritt bei t_peak = τ_r·τ_d/(τ_d-τ_r)·ln(τ_d/τ_r) auf.',
      ],
      derive: [
        'Alphafunktion: Amplitude A und Zeitkonstante τ (Einheit ms).',
        'Spitzenwert: dh/dt = 0 → (1-t/τ)·e^{-t/τ}·A/τ = 0 → t = τ.',
        'Halber Abfall: h fällt auf h(τ)/e = A·e^{-2} wenn x·e^{-x}=e^{-2}, x≈3,146.',
        'Gesamtladung: ∫₀^∞ h dt = A·∫₀^∞ (t/τ)·e^{-t/τ} dt = A·τ·Γ(2) = A·τ.',
      ],
      research: {
        questions: [
          'Welche Neurotransmitter-Rezeptorsubtypen haben eine Kinetik, die am besten durch die Alphafunktion beschrieben wird?',
          'Wie würdest du τ experimentell aus einem aufgezeichneten synaptischen Strom messen?',
        ],
        challenge: 'Implementiere das doppelexponentielle Modell h(t)=A(e^{-t/τ_d}-e^{-t/τ_r}) und vergleiche seine Ladungsübertragung und Spitzenzeit mit der Alphafunktion.',
      },
      notePlaceholder: 'Wie hängt die Fläche unter der Kurve (Ladungsübertragung) von τ ab…',
    },
    fr: {
      predict: [
        'Les vrais récepteurs AMPA ont τ ≈ 1–2 ms. Comment la fonction alpha à τ=5ms diffère-t-elle de cette échelle de temps plus rapide ?',
        'Si vous doublez τ (A fixe), le courant de pointe change-t-il ? Le transfert de charge total change-t-il ?',
        'À quel moment h retombe-t-il exactement à la moitié de sa valeur de pointe ? (τ est fixe, seul A change.)',
      ],
      breaks: [
        'La fonction alpha est phénoménologique — elle s\'adapte aux phases de montée et de descente mais n\'a pas de dérivation mécanistique.',
        'Les vrais récepteurs AMPA sont plus rapides (τ ≈ 1–2 ms) ; les récepteurs NMDA sont plus lents (τ ≈ 50–100 ms).',
        'Pour des τ très grands, le courant de pointe A·e⁻¹ est inchangé mais le courant persiste plus longtemps.',
        'Double-exponentielle : h(t) = A·(e^{-t/τ_d} - e^{-t/τ_r}) avec des constantes de temps de montée τ_r et de descente τ_d séparées. Le pic se produit à t_peak = τ_r·τ_d/(τ_d-τ_r)·ln(τ_d/τ_r).',
      ],
      derive: [
        'Fonction alpha : amplitude A et constante de temps τ (en ms).',
        'Pic : dh/dt = 0 → (1-t/τ)·e^{-t/τ}·A/τ = 0 → t = τ.',
        'Demi-déclin : h tombe à h(τ)/e = A·e^{-2} quand x·e^{-x}=e^{-2}, x≈3,146.',
        'Charge totale : ∫₀^∞ h dt = A·∫₀^∞ (t/τ)·e^{-t/τ} dt = A·τ·Γ(2) = A·τ.',
      ],
      research: {
        questions: [
          'Quels sous-types de récepteurs de neurotransmetteurs ont une cinétique mieux décrite par la fonction alpha ?',
          'Comment mesureriez-vous τ expérimentalement à partir d\'un courant synaptique enregistré ?',
        ],
        challenge: 'Implémentez le modèle double-exponentiel h(t)=A(e^{-t/τ_d}-e^{-t/τ_r}) et comparez son transfert de charge et son temps de pointe à la fonction alpha.',
      },
      notePlaceholder: 'Comment l\'aire sous la courbe (transfert de charge) dépend-elle de τ…',
    },
    es: {
      predict: [
        'Los receptores AMPA reales tienen τ ≈ 1–2 ms. ¿En qué se diferencia la función alfa a τ=5ms de esa escala temporal más rápida?',
        'Si duplicas τ (A fijo), ¿cambia la corriente pico? ¿Cambia la transferencia de carga total?',
        '¿A qué tiempo cae h exactamente a la mitad de su valor pico? (τ es fijo, solo cambia A.)',
      ],
      breaks: [
        'La función alfa es fenomenológica — se ajusta a las fases de subida y bajada pero no tiene derivación mecanística.',
        'Los receptores AMPA reales son más rápidos (τ ≈ 1–2 ms); los receptores NMDA son más lentos (τ ≈ 50–100 ms).',
        'Para τ muy grande, la corriente pico A·e⁻¹ no cambia pero la corriente persiste más tiempo.',
        'Doble exponencial: h(t) = A·(e^{-t/τ_d} - e^{-t/τ_r}) con constantes de tiempo de subida τ_r y bajada τ_d separadas. El pico ocurre en t_peak = τ_r·τ_d/(τ_d-τ_r)·ln(τ_d/τ_r).',
      ],
      derive: [
        'Función alfa: amplitud A y constante de tiempo τ (en ms).',
        'Pico: dh/dt = 0 → (1-t/τ)·e^{-t/τ}·A/τ = 0 → t = τ.',
        'Semidecaimiento: h cae a h(τ)/e = A·e^{-2} cuando x·e^{-x}=e^{-2}, x≈3,146.',
        'Carga total: ∫₀^∞ h dt = A·∫₀^∞ (t/τ)·e^{-t/τ} dt = A·τ·Γ(2) = A·τ.',
      ],
      research: {
        questions: [
          '¿Qué subtipos de receptores de neurotransmisores tienen cinéticas mejor descritas por la función alfa?',
          '¿Cómo medirías τ experimentalmente a partir de una corriente sináptica registrada?',
        ],
        challenge: 'Implementa el modelo de doble exponencial h(t)=A(e^{-t/τ_d}-e^{-t/τ_r}) y compara su transferencia de carga y tiempo pico con la función alfa.',
      },
      notePlaceholder: '¿Cómo depende el área bajo la curva (transferencia de carga) de τ…',
    },
    nl: {
      predict: [
        'Echte AMPA-receptoren hebben τ ≈ 1–2 ms. Hoe verschilt de alfafunctie bij τ=5ms van die snellere tijdschaal?',
        'Als je τ verdubbelt (A vast), verandert de piekstroom dan? Verandert de totale ladingsoverdracht?',
        'Op welk tijdstip valt h precies terug naar de helft van zijn piekwaarde? (τ is vast, alleen A verandert.)',
      ],
      breaks: [
        'De alfafunctie is fenomenologisch — ze past de stijg- en dalingsfasen aan maar heeft geen mechanistische afleiding.',
        'Echte AMPA-receptoren zijn sneller (τ ≈ 1–2 ms); NMDA-receptoren zijn langzamer (τ ≈ 50–100 ms).',
        'Voor zeer grote τ is de piekstroom A·e⁻¹ ongewijzigd maar blijft de stroom langer bestaan.',
        'Dubbelexponentieel: h(t) = A·(e^{-t/τ_d} - e^{-t/τ_r}) met aparte stijg- τ_r en dalings-tijdconstanten τ_d. Het piektijdstip is t_peak = τ_r·τ_d/(τ_d-τ_r)·ln(τ_d/τ_r).',
      ],
      derive: [
        'Alfafunctie: amplitude A en tijdconstante τ (eenheid ms).',
        'Piek: dh/dt = 0 → (1-t/τ)·e^{-t/τ}·A/τ = 0 → t = τ.',
        'Halvewaardetijd afval: h daalt naar h(τ)/e = A·e^{-2} wanneer x·e^{-x}=e^{-2}, x≈3,146.',
        'Totale lading: ∫₀^∞ h dt = A·∫₀^∞ (t/τ)·e^{-t/τ} dt = A·τ·Γ(2) = A·τ.',
      ],
      research: {
        questions: [
          'Welke neurotransmitterreceptorsubtypen hebben kinetiek die het beste beschreven wordt door de alfafunctie?',
          'Hoe zou je τ experimenteel meten uit een geregistreerde synaptische stroom?',
        ],
        challenge: 'Implementeer het dubbelexponentiële model h(t)=A(e^{-t/τ_d}-e^{-t/τ_r}) en vergelijk de ladingsoverdracht en piektijd met de alfafunctie.',
      },
      notePlaceholder: 'Hoe hangt het gebied onder de curve (ladingsoverdracht) af van τ…',
    },
  },
  'stdp': {
    de: {
      predict: [
        'Vergleiche A₊τ₊ vs A₋τ₋ mit den Song-2000-Standardwerten. Welche Fläche ist größer?',
        'Verdoppele τ₊ auf 40 ms. Wird W_net LTP-dominant oder LTD-dominant?',
        'Mit w=0,5, Δt=+10 ms: Wie viele isolierte Paarungen, um w=1 zu erreichen?',
      ],
      breaks: [
        'Nur paarbasiert: Triplett-Interaktionen (Pfister & Gerstner 2006) modifizieren die Nettoregel.',
        'Keine Dendriteneffekte: Die Lage auf dem Dendriten verändert das effektive Timing.',
        'Deterministische Spike-Zeiten: Jitter verändert die effektive Kernelform.',
        'Bimodale Gewichtsverteilung entsteht nur in einer Population unter Poisson-Drive.',
      ],
      derive: [
        'Hebb-Timing: Pre vor Post (Δt>0) → korreliert → LTP.',
        'Exponentieller Kernel: Eignungsspur zerfällt mit Zeitkonstante τ.',
        'Nettofläche unter Poisson-Drive: E[Δw] ∝ W_net = A₊τ₊ − A₋τ₋.',
        'A₋/A₊=1,05 mit τ₊=τ₋ → W_net<0 → LTD-dominant (Song et al. 2000).',
      ],
      research: {
        questions: [
          'Was passiert mit der synaptischen Gewichtsverteilung, wenn W_net > 0?',
          'Wie erzeugt STDP mit harten Grenzen w∈[0,1] eine bimodale Verteilung?',
        ],
        challenge: 'Leite die Gleichgewichts-Gewichtsverteilung für eine Synapse unter Poisson-Eingabe mithilfe einer Fokker-Planck-Gleichung her.',
      },
      notePlaceholder: 'Warum ist die LTD-Fläche im Song-2000-Modell etwas größer als die LTP-Fläche?',
    },
    fr: {
      predict: [
        'Comparez A₊τ₊ vs A₋τ₋ avec les paramètres par défaut de Song 2000. Quelle aire est la plus grande ?',
        'Doublez τ₊ à 40 ms. W_net devient-il dominant LTP ou LTD ?',
        'Avec w=0,5, Δt=+10 ms : combien de couplages isolés pour atteindre w=1 ?',
      ],
      breaks: [
        'Basé sur des paires uniquement : les interactions triplets (Pfister & Gerstner 2006) modifient la règle nette.',
        'Pas d\'effets dendritiques : l\'emplacement sur la dendrite modifie le timing effectif.',
        'Temps de décharge déterministes : la gigue modifie la forme effective du noyau.',
        'La distribution bimodale des poids n\'émerge que dans une population sous une stimulation de Poisson.',
      ],
      derive: [
        'Timing hebbien : pré avant post (Δt>0) → corrélé → LTP.',
        'Noyau exponentiel : la trace d\'éligibilité décroît avec la constante de temps τ.',
        'Aire nette sous stimulation de Poisson : E[Δw] ∝ W_net = A₊τ₊ − A₋τ₋.',
        'A₋/A₊=1,05 avec τ₊=τ₋ → W_net<0 → dominant LTD (Song et al. 2000).',
      ],
      research: {
        questions: [
          'Que se passe-t-il avec la distribution de poids synaptiques quand W_net > 0 ?',
          'Comment la STDP avec des bornes strictes w∈[0,1] produit-elle une distribution bimodale ?',
        ],
        challenge: 'Dérivez la distribution de poids à l\'état stationnaire pour une synapse sous entrée de Poisson en utilisant une équation de Fokker-Planck.',
      },
      notePlaceholder: 'Pourquoi l\'aire LTD est-elle légèrement plus grande que l\'aire LTP dans le modèle Song 2000 ?',
    },
    es: {
      predict: [
        'Compara A₊τ₊ vs A₋τ₋ con los valores predeterminados de Song 2000. ¿Qué área es mayor?',
        'Duplica τ₊ a 40 ms. ¿W_net se vuelve dominante LTP o LTD?',
        'Con w=0,5, Δt=+10 ms: ¿cuántos emparejamientos aislados para alcanzar w=1?',
      ],
      breaks: [
        'Solo basado en pares: las interacciones de tripletes (Pfister & Gerstner 2006) modifican la regla neta.',
        'Sin efectos dendríticos: la ubicación en la dendrita cambia el tiempo efectivo.',
        'Tiempos de spike deterministas: el jitter cambia la forma efectiva del kernel.',
        'La distribución bimodal de pesos emerge solo en una población bajo una entrada de Poisson.',
      ],
      derive: [
        'Tiempo hebbiano: pre antes de post (Δt>0) → correlado → LTP.',
        'Kernel exponencial: la traza de elegibilidad decae con constante de tiempo τ.',
        'Área neta bajo entrada de Poisson: E[Δw] ∝ W_net = A₊τ₊ − A₋τ₋.',
        'A₋/A₊=1,05 con τ₊=τ₋ → W_net<0 → dominante LTD (Song et al. 2000).',
      ],
      research: {
        questions: [
          '¿Qué le ocurre a la distribución de pesos sinápticos cuando W_net > 0?',
          '¿Cómo produce la STDP con límites duros w∈[0,1] una distribución bimodal?',
        ],
        challenge: 'Deriva la distribución de pesos en estado estacionario para una sinapsis bajo entrada de Poisson usando una ecuación de Fokker-Planck.',
      },
      notePlaceholder: '¿Por qué el área LTD es ligeramente mayor que el área LTP en el modelo Song 2000?',
    },
    nl: {
      predict: [
        'Vergelijk A₊τ₊ vs A₋τ₋ met de standaardwaarden van Song 2000. Welk gebied is groter?',
        'Verdubbel τ₊ naar 40 ms. Wordt W_net LTP-dominant of LTD-dominant?',
        'Met w=0,5, Δt=+10 ms: hoeveel geïsoleerde koppelparingen om w=1 te bereiken?',
      ],
      breaks: [
        'Alleen paar-gebaseerd: triplet-interacties (Pfister & Gerstner 2006) wijzigen de nettoregel.',
        'Geen dendrieteffecten: de locatie op de dendriet verandert de effectieve timing.',
        'Deterministische spiketijden: jitter verandert de effectieve kernelvorm.',
        'Bimodale gewichtsverdeling ontstaat alleen in een populatie onder Poisson-aandrijving.',
      ],
      derive: [
        'Hebb-timing: pre voor post (Δt>0) → gecorreleerd → LTP.',
        'Exponentiële kernel: de geschiktheidstrace vervalt met tijdconstante τ.',
        'Nettoppervlak onder Poisson-aandrijving: E[Δw] ∝ W_net = A₊τ₊ − A₋τ₋.',
        'A₋/A₊=1,05 met τ₊=τ₋ → W_net<0 → LTD-dominant (Song et al. 2000).',
      ],
      research: {
        questions: [
          'Wat gebeurt er met de synaptische gewichtsverdeling wanneer W_net > 0?',
          'Hoe produceert STDP met harde grenzen w∈[0,1] een bimodale verdeling?',
        ],
        challenge: 'Leid de evenwichtsgewichtsverdeling af voor een synaps onder Poisson-invoer met behulp van een Fokker-Planck-vergelijking.',
      },
      notePlaceholder: 'Waarom is het LTD-gebied iets groter dan het LTP-gebied in het Song 2000-model?',
    },
  },
  'hopfield': {
    de: {
      predict: [
        'Speichere 1 Muster in N=16. Was ist die Energie des gespeicherten Musters im Vergleich zu einem zufälligen Zustand?',
        'Erhöhe das Rauschen auf 8 Bits. Gelingt der Abruf? Bei welchem Rauschpegel schlägt er fehl?',
        'Speichere M=5 Muster in N=16. Ist der Abruf noch zuverlässig? Vergleiche mit der Kapazität ≈ 0,138N.',
      ],
      breaks: [
        'Scheinattraktoren: Mischungen gespeicherter Muster (z.B. ±(ξ¹±ξ²)/2) können stabil sein.',
        'Korrelierte Muster reduzieren die effektive Kapazität unter 0,138N.',
        'Synchrones Update kann oszillieren; asynchrones Update garantiert Energieabnahme.',
        'Jenseits der Kapazität schlägt der Abruf fehl, und das Netzwerk landet in einem Scheinzustand.',
      ],
      derive: [
        'Hebb-Regel: w_ij = (1/N)Σ_μ ξ_i ξ_j speichert Korrelationen.',
        'Energiefunktion E = −½s^TWs ist nach unten beschränkt; asynchrones Update verringert sie.',
        'Fixpunkte erfüllen s_i = sign(Σ_j w_ij s_j) für alle i.',
        'Kapazität ~0,138N aus Replik- / Signal-Rausch-Analyse (Amit et al. 1985).',
      ],
      research: {
        questions: [
          'Warum hat die Energielandschaft Scheinminima bei Mustermischungen?',
          'Wie hängt die Einzugsgebietsgröße von M/N (Lastparameter) ab?',
        ],
        challenge: 'Leite die kritische Last α_c ≈ 0,138 mithilfe eines Signal-Rausch-Arguments her.',
      },
      notePlaceholder: 'Was passiert beim Abruf, wenn M > 0,138·N Muster gespeichert sind?',
    },
    fr: {
      predict: [
        'Stockez 1 motif dans N=16. Quelle est l\'énergie du motif stocké par rapport à un état aléatoire ?',
        'Augmentez le bruit à 8 bits. Le rappel réussit-il ? À quel niveau de bruit échoue-t-il ?',
        'Stockez M=5 motifs dans N=16. Le rappel est-il encore fiable ? Comparez avec la capacité ≈ 0,138N.',
      ],
      breaks: [
        'Attracteurs parasites : des mélanges de motifs stockés (par ex. ±(ξ¹±ξ²)/2) peuvent être stables.',
        'Des motifs corrélés réduisent la capacité effective en dessous de 0,138N.',
        'La mise à jour synchrone peut osciller ; la mise à jour async garantit la descente d\'énergie.',
        'Au-delà de la capacité, la récupération échoue et le réseau se stabilise sur un état parasite.',
      ],
      derive: [
        'Règle de Hebb : w_ij = (1/N)Σ_μ ξ_i ξ_j stocke les corrélations.',
        'La fonction d\'énergie E = −½s^TWs est bornée inférieurement ; la mise à jour async la diminue.',
        'Les points fixes satisfont s_i = sign(Σ_j w_ij s_j) pour tout i.',
        'Capacité ~0,138N d\'après l\'analyse réplique / signal-bruit (Amit et al. 1985).',
      ],
      research: {
        questions: [
          'Pourquoi le paysage énergétique a-t-il des minima parasites aux mélanges de motifs ?',
          'Comment la taille du bassin d\'attraction dépend-elle de M/N (paramètre de charge) ?',
        ],
        challenge: 'Dérivez la charge critique α_c ≈ 0,138 à l\'aide d\'un argument signal-bruit.',
      },
      notePlaceholder: 'Que se passe-t-il lors du rappel lorsque M > 0,138·N motifs sont stockés ?',
    },
    es: {
      predict: [
        'Almacena 1 patrón en N=16. ¿Cuál es la energía del patrón almacenado frente a un estado aleatorio?',
        'Aumenta el ruido a 8 bits. ¿Tiene éxito el recuerdo? ¿A qué nivel de ruido falla?',
        'Almacena M=5 patrones en N=16. ¿Sigue siendo fiable el recuerdo? Compara con la capacidad ≈ 0,138N.',
      ],
      breaks: [
        'Atractores espurios: mezclas de patrones almacenados (p.ej. ±(ξ¹±ξ²)/2) pueden ser estables.',
        'Los patrones correlacionados reducen la capacidad efectiva por debajo de 0,138N.',
        'La actualización síncrona puede oscilar; la actualización asíncrona garantiza el descenso de energía.',
        'Más allá de la capacidad, el recuerdo falla y la red converge a un estado espurio.',
      ],
      derive: [
        'Regla de Hebb: w_ij = (1/N)Σ_μ ξ_i ξ_j almacena correlaciones.',
        'La función de energía E = −½s^TWs está acotada inferiormente; la actualización asíncrona la disminuye.',
        'Los puntos fijos satisfacen s_i = sign(Σ_j w_ij s_j) para todo i.',
        'Capacidad ~0,138N a partir del análisis de réplica / señal-ruido (Amit et al. 1985).',
      ],
      research: {
        questions: [
          '¿Por qué el paisaje energético tiene mínimos espurios en mezclas de patrones?',
          '¿Cómo depende el tamaño de la cuenca de atracción de M/N (parámetro de carga)?',
        ],
        challenge: 'Deriva la carga crítica α_c ≈ 0,138 usando un argumento de señal-ruido.',
      },
      notePlaceholder: '¿Qué ocurre con el recuerdo cuando se almacenan M > 0,138·N patrones?',
    },
    nl: {
      predict: [
        'Sla 1 patroon op in N=16. Wat is de energie van het opgeslagen patroon versus een willekeurige toestand?',
        'Verhoog de ruis naar 8 bits. Slaagt het ophalen? Bij welk ruisniveau mislukt het?',
        'Sla M=5 patronen op in N=16. Is het ophalen nog steeds betrouwbaar? Vergelijk met de capaciteit ≈ 0,138N.',
      ],
      breaks: [
        'Schijnaantrekkers: mengsels van opgeslagen patronen (bijv. ±(ξ¹±ξ²)/2) kunnen stabiel zijn.',
        'Gecorreleerde patronen verlagen de effectieve capaciteit onder 0,138N.',
        'Synchrone update kan oscilleren; asynchrone update garandeert energiedaling.',
        'Voorbij de capaciteit mislukt het ophalen en convergeert het netwerk naar een schijntoestand.',
      ],
      derive: [
        'Hebb-regel: w_ij = (1/N)Σ_μ ξ_i ξ_j slaat correlaties op.',
        'Energiefunctie E = −½s^TWs is naar beneden begrensd; asynchrone update verlaagt haar.',
        'Vaste punten voldoen aan s_i = sign(Σ_j w_ij s_j) voor alle i.',
        'Capaciteit ~0,138N uit replica-/signaal-ruisanalyse (Amit et al. 1985).',
      ],
      research: {
        questions: [
          'Waarom heeft het energielandschap schijnminima bij patroonmengsels?',
          'Hoe hangt de grootte van het attractiebereik af van M/N (belastingsparameter)?',
        ],
        challenge: 'Leid de kritische belasting α_c ≈ 0,138 af met een signaal-ruis-argument.',
      },
      notePlaceholder: 'Wat gebeurt er met het ophalen wanneer M > 0,138·N patronen zijn opgeslagen?',
    },
  },
  'population-coding': {
    de: {
      predict: [
        'Die Verdoppelung von N von 8 auf 16 verdoppelt die Fisher-Information (und halbiert damit die Varianz). Das Verhältnis I(16)/I(8) ≈ 2,011.',
        'Die Fisher-Information skaliert als 1/sigma (nicht 1/sigma²) für kreisförmige Gaußsche Abstimmung mit gleichmäßiger Verteilung.',
      ],
      breaks: [
        'Die Poisson-Näherung bricht bei sehr hohen Raten zusammen (rMax*T > 100).',
        'Gleichmäßige Neuronenverteilung angenommen; reale Populationen haben ungleichmäßige Abstimmung.',
        'Der Populations-Vektor-Decoder ist verzerrt; MLE ist asymptotisch effizient.',
      ],
      derive: [
        'Für Gaußsche Abstimmung f_i(theta) = rMax * exp(-(theta-theta_i)² / (2*sigma²)) ist der Fisher-Informationsbeitrag an der bevorzugten Richtung null, da f_i\'(theta_i) = 0.',
        'Die Cramér-Rao-Schranke gibt sigma_CRB = 1/sqrt(I(theta)), die minimal erreichbare Standardabweichung für jeden unverzerrten Schätzer.',
      ],
      research: {
        questions: [
          'Warum hat der Populations-Vektor-Decoder eine höhere Varianz als die CRB?',
          'Wie beeinflussen korrelierte Geräusche (Rauschkorrelationen) die Fisher-Information?',
        ],
        challenge: 'Zeige, dass für gleichmäßig verteilte Neuronen auf einem Kreis mit Gaußscher Abstimmung die Fisher-Information annähernd unabhängig von der Stimulusrichtung ist.',
      },
      notePlaceholder: 'Wie ändert sich die CRB, wenn du sigma variierst?',
    },
    fr: {
      predict: [
        'Doubler N de 8 à 16 double l\'information de Fisher (et réduit donc la variance de moitié). Le rapport I(16)/I(8) ≈ 2,011.',
        'L\'information de Fisher évolue comme 1/sigma (pas 1/sigma²) pour un accord gaussien circulaire avec espacement uniforme.',
      ],
      breaks: [
        'L\'approximation de Poisson s\'effondre pour des taux très élevés (rMax*T > 100).',
        'Espacement uniforme des neurones supposé ; les vraies populations ont un accord non uniforme.',
        'Le décodeur de vecteur de population est biaisé ; le MLE est asymptotiquement efficace.',
      ],
      derive: [
        'Pour l\'accord gaussien f_i(theta) = rMax * exp(-(theta-theta_i)² / (2*sigma²)), la contribution à l\'information de Fisher dans la direction préférée est nulle car f_i\'(theta_i) = 0.',
        'La borne de Cramér-Rao donne sigma_CRB = 1/sqrt(I(theta)), l\'écart-type minimal atteignable pour tout estimateur non biaisé.',
      ],
      research: {
        questions: [
          'Pourquoi le décodeur de vecteur de population a-t-il une variance plus élevée que la borne de Cramér-Rao ?',
          'Comment le bruit corrélé (corrélations de bruit) affecte-t-il l\'information de Fisher ?',
        ],
        challenge: 'Montrez que pour des neurones uniformément espacés sur un cercle avec accord gaussien, l\'information de Fisher est approximativement indépendante de la direction du stimulus.',
      },
      notePlaceholder: 'Comment la borne de Cramér-Rao change-t-elle lorsque vous faites varier sigma ?',
    },
    es: {
      predict: [
        'Duplicar N de 8 a 16 duplica la información de Fisher (y por tanto reduce la varianza a la mitad). La razón I(16)/I(8) ≈ 2,011.',
        'La información de Fisher escala como 1/sigma (no 1/sigma²) para la sintonización gaussiana circular con espaciado uniforme.',
      ],
      breaks: [
        'La aproximación de Poisson se rompe a tasas muy altas (rMax*T > 100).',
        'Se asume un espaciado uniforme de neuronas; las poblaciones reales tienen sintonización no uniforme.',
        'El decodificador de vector de población es sesgado; el MLE es asintóticamente eficiente.',
      ],
      derive: [
        'Para la sintonización gaussiana f_i(theta) = rMax * exp(-(theta-theta_i)² / (2*sigma²)), la contribución a la información de Fisher en la dirección preferida es cero porque f_i\'(theta_i) = 0.',
        'La cota de Cramér-Rao da sigma_CRB = 1/sqrt(I(theta)), la desviación estándar mínima alcanzable para cualquier estimador insesgado.',
      ],
      research: {
        questions: [
          '¿Por qué el decodificador de vector de población tiene mayor varianza que la cota de Cramér-Rao?',
          '¿Cómo afecta el ruido correlacionado (correlaciones de ruido) a la información de Fisher?',
        ],
        challenge: 'Muestra que para neuronas uniformemente distribuidas en un círculo con sintonización gaussiana, la información de Fisher es aproximadamente independiente de la dirección del estímulo.',
      },
      notePlaceholder: '¿Cómo cambia la cota de Cramér-Rao al variar sigma?',
    },
    nl: {
      predict: [
        'Het verdubbelen van N van 8 naar 16 verdubbelt de Fisher-informatie (en halveert de variantie). De verhouding I(16)/I(8) ≈ 2,011.',
        'Fisher-informatie schaalt als 1/sigma (niet 1/sigma²) voor cirkelvormige Gaussische afstemming met uniforme verdeling.',
      ],
      breaks: [
        'De Poisson-benadering bezwijkt bij zeer hoge tarieven (rMax*T > 100).',
        'Uniforme neuronverdeling aangenomen; echte populaties hebben niet-uniforme afstemming.',
        'De populatievectordecoder is bevooroordeeld; MLE is asymptotisch efficiënt.',
      ],
      derive: [
        'Voor Gaussische afstemming f_i(theta) = rMax * exp(-(theta-theta_i)² / (2*sigma²)) is de Fisher-informatiebijdrage in de voorkeursrichting nul omdat f_i\'(theta_i) = 0.',
        'De Cramér-Rao-grens geeft sigma_CRB = 1/sqrt(I(theta)), de minimaal haalbare standaarddeviatie voor elke onbevooroordeelde schatter.',
      ],
      research: {
        questions: [
          'Waarom heeft de populatievectordecoder een hogere variantie dan de Cramér-Rao-grens?',
          'Hoe beïnvloedt gecorreleerde ruis (ruiscorrelaties) de Fisher-informatie?',
        ],
        challenge: 'Toon aan dat voor gelijkmatig verdeelde neuronen op een cirkel met Gaussische afstemming de Fisher-informatie bij benadering onafhankelijk is van de stimulusrichting.',
      },
      notePlaceholder: 'Hoe verandert de Cramér-Rao-grens als je sigma varieert?',
    },
  },
  'wilson-cowan': {
    de: {
      predict: [
        'Mit den Standardparametern hat das System 3 Fixpunkte: zwei stabile Knoten und einen Sattelpunkt.',
        'Mit dem Grenzzyklus-Voreinstellung (wEE=8,5) spiralt eine Trajektorie von jeder Anfangsbedingung nach außen zu einer anhaltenden Oszillation.',
      ],
      breaks: [
        'Nur zwei Populationen (E, I). Echter Kortex hat viele Zelltypen.',
        'Die Sigmoid-Funktion ist eine phänomenologische Feuerrate; sie modelliert kein Spike-Timing.',
        'Keine räumliche Ausdehnung oder Ausbreitungsverzögerungen.',
      ],
      derive: [
        'Fixpunkte erfüllen E = S(wEE*E - wEI*I + PE) und I = S(wIE*E - wII*I + PI).',
        'Der Hopf-Punkt tritt auf, wenn tr(J) = 0 und det(J) > 0. Bei wEE=8, wEI=4, wIE=12, wII=0, PE=2, PI=-2 gilt FP=(0,5;0,5), tr=0, det=2.',
        'Das Erhöhen von wEE über den Hopf-Punkt (z.B. wEE=8,5) macht tr > 0, destabilisiert den Fixpunkt und erzeugt einen Grenzzyklus.',
      ],
      research: {
        questions: [
          'Wie hängt die Frequenz des Grenzzyklus von den Zeitkonstanten ab?',
          'Was ist die biologische Interpretation der E- und I-Nullklinen?',
        ],
        challenge: 'Finde den genauen wEE-Wert, bei dem die Hopf-Bifurkation für den gegebenen Parametersatz auftritt.',
      },
      notePlaceholder: 'Was passiert mit der Oszillation, wenn du wEE änderst?',
    },
    fr: {
      predict: [
        'Avec les paramètres par défaut, le système a 3 points fixes : deux nœuds stables et un point selle.',
        'Avec le préréglage cycle limite (wEE=8,5), une trajectoire depuis n\'importe quelle condition initiale spirale vers l\'extérieur jusqu\'à une oscillation soutenue.',
      ],
      breaks: [
        'Seulement deux populations (E, I). Le vrai cortex a de nombreux types cellulaires.',
        'La sigmoïde est un taux de décharge phénoménologique ; elle ne modélise pas le timing des spikes.',
        'Pas d\'étendue spatiale ni de délais de propagation.',
      ],
      derive: [
        'Les points fixes satisfont E = S(wEE*E - wEI*I + PE) et I = S(wIE*E - wII*I + PI).',
        'Le point de Hopf se produit lorsque tr(J) = 0 et det(J) > 0. Avec wEE=8, wEI=4, wIE=12, wII=0, PE=2, PI=-2 : FP=(0,5;0,5), tr=0, det=2.',
        'Augmenter wEE au-delà du point de Hopf (par ex. wEE=8,5) rend tr > 0, déstabilise le point fixe et crée un cycle limite.',
      ],
      research: {
        questions: [
          'Comment la fréquence du cycle limite dépend-elle des constantes de temps ?',
          'Quelle est l\'interprétation biologique des nullclines E et I ?',
        ],
        challenge: 'Trouvez le wEE exact auquel la bifurcation de Hopf se produit pour le jeu de paramètres donné.',
      },
      notePlaceholder: 'Que se passe-t-il avec l\'oscillation lorsque vous changez wEE ?',
    },
    es: {
      predict: [
        'Con los parámetros predeterminados, el sistema tiene 3 puntos fijos: dos nodos estables y un punto silla.',
        'Con el preajuste de ciclo límite (wEE=8,5), una trayectoria desde cualquier condición inicial espirala hacia afuera hasta una oscilación sostenida.',
      ],
      breaks: [
        'Solo dos poblaciones (E, I). La corteza real tiene muchos tipos celulares.',
        'El sigmoide es una tasa de disparo fenomenológica; no modela el tiempo de los spikes.',
        'Sin extensión espacial ni retardos de propagación.',
      ],
      derive: [
        'Los puntos fijos satisfacen E = S(wEE*E - wEI*I + PE) y I = S(wIE*E - wII*I + PI).',
        'El punto de Hopf ocurre cuando tr(J) = 0 y det(J) > 0. Con wEE=8, wEI=4, wIE=12, wII=0, PE=2, PI=-2: FP=(0,5;0,5), tr=0, det=2.',
        'Aumentar wEE más allá del punto de Hopf (p.ej. wEE=8,5) hace tr > 0, desestabiliza el punto fijo y crea un ciclo límite.',
      ],
      research: {
        questions: [
          '¿Cómo depende la frecuencia del ciclo límite de las constantes de tiempo?',
          '¿Cuál es la interpretación biológica de las nulclinas E e I?',
        ],
        challenge: 'Encuentra el valor exacto de wEE en el que ocurre la bifurcación de Hopf para el conjunto de parámetros dado.',
      },
      notePlaceholder: '¿Qué le ocurre a la oscilación cuando cambias wEE?',
    },
    nl: {
      predict: [
        'Met standaardparameters heeft het systeem 3 vaste punten: twee stabiele knooppunten en een zadelpunt.',
        'Met de grensciclus-preset (wEE=8,5) spiraliseert een baan vanuit elke beginconditie naar buiten tot een aanhoudende oscillatie.',
      ],
      breaks: [
        'Slechts twee populaties (E, I). Echte cortex heeft veel celtypes.',
        'De sigmoïde is een fenomenologische vuurfrequentie; ze modelleert geen spike-timing.',
        'Geen ruimtelijke uitbreiding of propagatievertragingen.',
      ],
      derive: [
        'Vaste punten voldoen aan E = S(wEE*E - wEI*I + PE) en I = S(wIE*E - wII*I + PI).',
        'Het Hopf-punt treedt op wanneer tr(J) = 0 en det(J) > 0. Met wEE=8, wEI=4, wIE=12, wII=0, PE=2, PI=-2: FP=(0,5;0,5), tr=0, det=2.',
        'Het verhogen van wEE voorbij het Hopf-punt (bijv. wEE=8,5) maakt tr > 0, destabiliseert het vaste punt en creëert een grensciclus.',
      ],
      research: {
        questions: [
          'Hoe hangt de frequentie van de grensciclus af van de tijdconstanten?',
          'Wat is de biologische interpretatie van de E- en I-nulklijen?',
        ],
        challenge: 'Zoek de exacte wEE waarbij de Hopf-bifurcatie optreedt voor de gegeven parameterreeks.',
      },
      notePlaceholder: 'Wat gebeurt er met de oscillatie als je wEE verandert?',
    },
  },
'fourier': {
    de: {
      predict: [
        'Werden die Ecken der Rechteckwelle bei 60 Kreisen vollkommen scharf?',
        'Warum sieht das Dreieck mit 3 Kreisen korrekt aus, während die Rechteckwelle noch wellig aussieht?',
      ],
      breaks: [
        'Beobachte das Überschwingen, wenn du Kreise hinzufügst. Es stabilisiert sich bei etwa 9 % des Sprungs und verschwindet nie. Dies ist das Gibbs-Phänomen: eine endliche Summe glatter Wellen kann einen plötzlichen Sprung nicht exakt kopieren.',
        'Derselbe Effekt verursacht Ringing neben scharfen Kanten in komprimierten Bild- und Audiodateien.',
      ],
      derive: [
        'Fourier behauptete, dass jede periodische Form eine Summe von Sinus- und Kosinuswellen bei ganzzahligen Vielfachen der Grundfrequenz ist.',
        'Sinuswellen verschiedener Frequenzen sind orthogonal: multipliziert man zwei und mittelt über einen Zyklus, erhält man null, sofern sie nicht übereinstimmen. Dadurch lässt sich jeweils ein Koeffizient isolieren.',
        'Für die Rechteckwelle ist das Integral null für gerade n und 4/(πn) für ungerade n.',
        'Jeder Sinus entspricht einem Punkt, der sich um einen Kreis bewegt, von der Seite betrachtet. Stapelt man die Kreise Spitze an Spitze, zeichnet die letzte Spitze die Summe.',
        'Glatte Formen haben schnell abfallende Koeffizienten (Dreieck: 1/n²). Formen mit Sprüngen fallen langsam ab (Rechteck: 1/n). Wie schnell sie abfallen, misst die Glattheit.',
      ],
      research: {
        questions: [
          'Dein Innenohr führt eine Fourier-Analyse durch: die Cochlea trennt Frequenzen entlang ihrer Länge. Was legt das über die Darstellung von Klang im Gehirn nahe?',
          'Warum schrumpft das Überschwingen nicht, wenn du Terme hinzufügst, obwohl der Gesamtfehler kleiner wird?',
        ],
        challenge: 'Lass den Benutzer mit der Maus einen beliebigen geschlossenen Pfad zeichnen, berechne seine diskrete Fourier-Transformation und zeichne ihn mit Epizykeln nach.',
      },
      notePlaceholder: 'Die Rechteckwelle benötigt viele Kreise, weil …',
    },
    fr: {
      predict: [
        'À 60 cercles, les coins de l\'onde carrée deviendront-ils parfaitement nets ?',
        'Pourquoi le triangle semble-t-il correct avec 3 cercles alors que l\'onde carrée est encore ondulée ?',
      ],
      breaks: [
        'Observe le dépassement à mesure que tu ajoutes des cercles. Il se stabilise près de 9 % du saut et ne disparaît jamais. C\'est le phénomène de Gibbs : une somme finie d\'ondes lisses ne peut pas copier un saut brusque.',
        'Le même effet provoque des oscillations près des bords nets dans les images et l\'audio compressés.',
      ],
      derive: [
        'Fourier affirmait que toute forme répétitive est une somme de sinusoïdes et de cosinusoïdes aux multiples entiers de la fréquence de base.',
        'Les sinusoïdes de fréquences différentes sont orthogonales : multiplie-en deux et fais la moyenne sur un cycle, tu obtiens zéro sauf si elles coïncident. Cela permet d\'extraire un coefficient à la fois.',
        'Pour l\'onde carrée, l\'intégrale est nulle pour n pair et 4/(πn) pour n impair.',
        'Chaque sinusoïde correspond à un point se déplaçant sur un cercle, vu de côté. Empile les cercles bout à bout et la dernière pointe dessine la somme.',
        'Les formes lisses ont des coefficients qui décroissent vite (triangle : 1/n²). Les formes avec des sauts décroissent lentement (carré : 1/n). La vitesse de décroissance mesure la régularité.',
      ],
      research: {
        questions: [
          'Ton oreille interne effectue une analyse de Fourier : la cochlée sépare les fréquences le long de sa longueur. Qu\'est-ce que cela suggère sur la façon dont le cerveau représente le son ?',
          'Pourquoi le dépassement ne diminue-t-il pas à mesure qu\'on ajoute des termes, même si l\'erreur totale diminue ?',
        ],
        challenge: 'Permettre à l\'utilisateur de dessiner un chemin fermé avec la souris, calculer sa transformée de Fourier discrète et le redessiner avec des épicycles.',
      },
      notePlaceholder: 'L\'onde carrée nécessite beaucoup de cercles parce que …',
    },
    es: {
      predict: [
        'Con 60 círculos, ¿las esquinas de la onda cuadrada se volverán perfectamente nítidas?',
        '¿Por qué el triángulo luce correcto con 3 círculos mientras que la onda cuadrada sigue ondulada?',
      ],
      breaks: [
        'Observa el sobreimpulso al añadir círculos. Se estabiliza cerca del 9 % del salto y nunca desaparece. Este es el fenómeno de Gibbs: una suma finita de ondas suaves no puede copiar un salto brusco.',
        'El mismo efecto produce oscilaciones junto a los bordes nítidos en imágenes y audio comprimidos.',
      ],
      derive: [
        'Fourier afirmó que cualquier forma repetitiva es una suma de ondas seno y coseno en múltiplos enteros de la frecuencia base.',
        'Los senos de frecuencias distintas son ortogonales: multiplica dos y promedia sobre un ciclo, y obtienes cero a menos que coincidan. Eso permite aislar un coeficiente a la vez.',
        'Para la onda cuadrada, la integral es cero para n par y 4/(πn) para n impar.',
        'Cada seno es un punto que gira alrededor de un círculo, visto de lado. Apila los círculos de punta a punta y la última punta dibuja la suma.',
        'Las formas suaves tienen coeficientes que decaen rápido (triángulo: 1/n²). Las formas con saltos decaen lentamente (cuadrado: 1/n). La rapidez del decaimiento mide la suavidad.',
      ],
      research: {
        questions: [
          'Tu oído interno realiza un análisis de Fourier: la cóclea separa frecuencias a lo largo de su longitud. ¿Qué sugiere eso sobre cómo el cerebro representa el sonido?',
          '¿Por qué el sobreimpulso no se reduce al añadir términos, aunque el error total sí lo haga?',
        ],
        challenge: 'Permite al usuario trazar cualquier trayectoria cerrada con el ratón, calcula su transformada de Fourier discreta y vuelve a dibujarla con epiciclos.',
      },
      notePlaceholder: 'La onda cuadrada necesita muchos círculos porque …',
    },
    nl: {
      predict: [
        'Worden de hoeken van de blokgolf bij 60 cirkels volkomen scherp?',
        'Waarom ziet de driehoek er goed uit met 3 cirkels terwijl de blokgolf nog golvend lijkt?',
      ],
      breaks: [
        'Let op de overstuiving als je cirkels toevoegt. Die stabiliseert rond 9 % van de sprong en verdwijnt nooit. Dit is het Gibbs-fenomeen: een eindige som van gladde golven kan een abrupte sprong niet exact kopiëren.',
        'Hetzelfde effect veroorzaakt ringverschijnselen naast scherpe randen in gecomprimeerde afbeeldingen en audio.',
      ],
      derive: [
        'Fourier beweerde dat elke periodieke vorm een som is van sinus- en cosinusgolven op gehele veelvouden van de basisfrequentie.',
        'Sinusgolven van verschillende frequenties zijn orthogonaal: vermenigvuldig er twee en middel over een periode, dan krijg je nul tenzij ze overeenkomen. Daarmee kun je één coëfficiënt tegelijk isoleren.',
        'Voor de blokgolf is de integraal nul voor even n en 4/(πn) voor oneven n.',
        'Elke sinus stelt een punt voor dat rond een cirkel draait, van opzij bekeken. Stapel de cirkels tip aan tip en de laatste tip tekent de som.',
        'Gladde vormen hebben snel dalende coëfficiënten (driehoek: 1/n²). Vormen met sprongen dalen langzaam (blokgolf: 1/n). Hoe snel ze dalen, meet de gladheid.',
      ],
      research: {
        questions: [
          'Je binnenoor voert een Fourier-analyse uit: de slakkenhuis scheidt frequenties over zijn lengte. Wat zegt dat over hoe de hersenen geluid voorstellen?',
          'Waarom krimpt de overstuiving niet als je termen toevoegt, ook al wordt de totale fout wel kleiner?',
        ],
        challenge: 'Laat de gebruiker een willekeurig gesloten pad tekenen met de muis, bereken de discrete Fourier-transformatie en teken het opnieuw met epikycels.',
      },
      notePlaceholder: 'De blokgolf heeft veel cirkels nodig omdat …',
    },
  },

  'logistic-map': {
    de: {
      predict: [
        'Konvergiert die Abbildung bei r=3,2 auf einen festen Punkt oder auf zwei?',
        'Für r=4 gilt der Ljapunow-Exponent ln2. Was bedeutet das für zwei Trajektorien, die 10⁻¹⁰ voneinander entfernt starten?',
        'Kannst du bei r=3,83 durch Iteration von x=0,5 einen stabilen 3-Zyklus finden?',
      ],
      breaks: [
        'Nur 1D-Abbildung; höherdimensionale Abbildungen weisen reichhaltigere Bifurkationsstrukturen auf.',
        'Die Feigenbaum-Konstante δ≈4,6692 ist universell für unimodale Abbildungen; diese Simulation zeigt speziell die logistische Abbildung.',
        'r > 4: Die Abbildung ist nicht mehr selbstabbildend auf [0,1]; Trajektorien entkommen — Domänenhinweis wird angezeigt.',
        'Die Auflösung des Bifurkationsdiagramms hängt von nR ab; sehr schmale Fenster sind möglicherweise nicht sichtbar.',
      ],
      derive: [
        'Fester Punkt: x*=r·x*(1−x*) → x*(1−r+rx*)=0 → x*=1−1/r.',
        'Stabilität: f\'(x*)=r(1−2x*)=r(1−2+2/r)=2−r; stabil, wenn |2−r|<1, d.h. 1<r<3.',
        'Periode-2: f(f(x))=x lösen, feste Punkte herausfaktorisieren → quadratischer Restfaktor.',
        'Periodenverdopplungskaskade: superstabiler Parameter R_n durch f^(2^n)(½)=½ gefunden; Verhältnisse konvergieren zu δ.',
        'r=4: x_n=sin²(2^n·arcsin(√x_0)); λ = E[ln|4(1−2x)|] = ln4−ln2 = ln2.',
      ],
      research: {
        questions: [
          'Welcher Zusammenhang besteht zwischen der Feigenbaum-Konstante und der Universalität in Periodenverdopplungskaskaden?',
          'Warum hat die Cauchy-Verteilung eine unendliche Varianz – und was hat das mit der logistischen Abbildung bei r=4 zu tun?',
        ],
        challenge: 'Zeige, dass bei r=4 die Substitution x_n=sin²(θ_n) die logistische Abbildung in θ_{n+1}=2θ_n (Winkelvedopplung) transformiert, und leite den Ljapunow-Exponenten λ=ln2 her.',
      },
      notePlaceholder: 'Wie groß ist der Ljapunow-Exponent bei r=3,57 (kurz vor dem Chaos)?',
    },
    fr: {
      predict: [
        'À r=3,2, la suite converge-t-elle vers un point fixe ou vers deux ?',
        'Pour r=4, l\'exposant de Lyapunov vaut ln2. Que signifie cela pour deux trajectoires démarrant à 10⁻¹⁰ l\'une de l\'autre ?',
        'À r=3,83, peut-on trouver un 3-cycle stable en itérant depuis x=0,5 ?',
      ],
      breaks: [
        'Application 1D uniquement ; les applications en dimensions supérieures ont des structures de bifurcation plus riches.',
        'La constante de Feigenbaum δ≈4,6692 est universelle pour les applications unimodales ; cette simulation montre spécifiquement l\'application logistique.',
        'r > 4 : l\'application n\'est plus auto-applicante sur [0,1] ; les trajectoires s\'échappent — bannière de domaine affichée.',
        'La résolution du diagramme de bifurcation dépend de nR ; de très petites fenêtres peuvent ne pas être visibles.',
      ],
      derive: [
        'Point fixe : x*=r·x*(1−x*) → x*(1−r+rx*)=0 → x*=1−1/r.',
        'Stabilité : f\'(x*)=r(1−2x*)=r(1−2+2/r)=2−r ; stable si |2−r|<1, c\'est-à-dire 1<r<3.',
        'Période 2 : résoudre f(f(x))=x, factoriser les points fixes → quadratique dans le facteur restant.',
        'Cascade de doublement de période : paramètre superstable R_n obtenu par f^(2^n)(½)=½ ; les rapports convergent vers δ.',
        'r=4 : x_n=sin²(2^n·arcsin(√x_0)) ; λ = E[ln|4(1−2x)|] = ln4−ln2 = ln2.',
      ],
      research: {
        questions: [
          'Quel est le lien entre la constante de Feigenbaum et l\'universalité dans les cascades de doublement de période ?',
          'Pourquoi la distribution de Cauchy a-t-elle une variance infinie – et quel rapport cela a-t-il avec l\'application logistique à r=4 ?',
        ],
        challenge: 'Montre qu\'à r=4, la substitution x_n=sin²(θ_n) transforme l\'application logistique en θ_{n+1}=2θ_n (doublement d\'angle), et dérive l\'exposant de Lyapunov λ=ln2.',
      },
      notePlaceholder: 'Quel est l\'exposant de Lyapunov à r=3,57 (juste avant le chaos) ?',
    },
    es: {
      predict: [
        'Con r=3,2, ¿converge el mapa a un punto fijo o a dos?',
        'Para r=4, el exponente de Lyapunov vale ln2. ¿Qué significa esto para dos trayectorias que empiezan separadas 10⁻¹⁰?',
        'Con r=3,83, ¿puedes encontrar un 3-ciclo estable iterando desde x=0,5?',
      ],
      breaks: [
        'Solo mapa 1D; los mapas de mayor dimensión tienen estructuras de bifurcación más ricas.',
        'La constante de Feigenbaum δ≈4,6692 es universal para los mapas unimodales; esta simulación muestra específicamente el mapa logístico.',
        'r > 4: el mapa ya no es auto-aplicable en [0,1]; las trayectorias escapan — se muestra aviso de dominio.',
        'La resolución del diagrama de bifurcación depende de nR; ventanas muy estrechas pueden no ser visibles.',
      ],
      derive: [
        'Punto fijo: x*=r·x*(1−x*) → x*(1−r+rx*)=0 → x*=1−1/r.',
        'Estabilidad: f\'(x*)=r(1−2x*)=r(1−2+2/r)=2−r; estable si |2−r|<1, es decir 1<r<3.',
        'Periodo 2: resolver f(f(x))=x, factorizar los puntos fijos → cuadrática en el factor restante.',
        'Cascada de doblamiento de período: parámetro superestable R_n obtenido por f^(2^n)(½)=½; los cocientes convergen a δ.',
        'r=4: x_n=sin²(2^n·arcsin(√x_0)); λ = E[ln|4(1−2x)|] = ln4−ln2 = ln2.',
      ],
      research: {
        questions: [
          '¿Cuál es la conexión entre la constante de Feigenbaum y la universalidad en las cascadas de doblamiento de período?',
          '¿Por qué la distribución de Cauchy tiene varianza infinita, y qué tiene que ver eso con el mapa logístico en r=4?',
        ],
        challenge: 'Demuestra que en r=4, la sustitución x_n=sin²(θ_n) transforma el mapa logístico en θ_{n+1}=2θ_n (doblamiento de ángulo), y deriva el exponente de Lyapunov λ=ln2.',
      },
      notePlaceholder: '¿Cuál es el exponente de Lyapunov en r=3,57 (justo antes del caos)?',
    },
    nl: {
      predict: [
        'Convergeert de afbeelding bij r=3,2 naar één vast punt of naar twee?',
        'Voor r=4 is de Ljapunov-exponent ln2. Wat betekent dit voor twee trajecten die 10⁻¹⁰ van elkaar beginnen?',
        'Kun je bij r=3,83 een stabiele 3-cyclus vinden door te itereren vanuit x=0,5?',
      ],
      breaks: [
        'Alleen 1D-afbeelding; afbeeldingen in hogere dimensies hebben rijkere bifurcatiestructuren.',
        'De Feigenbaum-constante δ≈4,6692 is universeel voor unimodale afbeeldingen; deze simulatie toont specifiek de logistische afbeelding.',
        'r > 4: de afbeelding is niet langer zelf-afbeeldend op [0,1]; trajecten ontsnappen — domeinbanner wordt getoond.',
        'De resolutie van het bifurcatiediagram hangt af van nR; zeer smalle vensters zijn mogelijk niet zichtbaar.',
      ],
      derive: [
        'Vast punt: x*=r·x*(1−x*) → x*(1−r+rx*)=0 → x*=1−1/r.',
        'Stabiliteit: f\'(x*)=r(1−2x*)=r(1−2+2/r)=2−r; stabiel als |2−r|<1, d.w.z. 1<r<3.',
        'Periode-2: f(f(x))=x oplossen, vaste punten wegfactoriseren → kwadraat in resterend factor.',
        'Periodeverdubblingscascade: superstabiele parameter R_n gevonden via f^(2^n)(½)=½; verhoudingen convergeren naar δ.',
        'r=4: x_n=sin²(2^n·arcsin(√x_0)); λ = E[ln|4(1−2x)|] = ln4−ln2 = ln2.',
      ],
      research: {
        questions: [
          'Wat is het verband tussen de Feigenbaum-constante en universaliteit in periodeverdubblingscascades?',
          'Waarom heeft de Cauchy-verdeling oneindige variantie – en wat heeft dat te maken met de logistische afbeelding bij r=4?',
        ],
        challenge: 'Laat zien dat bij r=4 de substitutie x_n=sin²(θ_n) de logistische afbeelding omzet in θ_{n+1}=2θ_n (hoekverdubbeling), en leid de Ljapunov-exponent λ=ln2 af.',
      },
      notePlaceholder: 'Wat is de Ljapunov-exponent bij r=3,57 (net voor het chaos-gebied)?',
    },
  },

  'lyapunov': {
    de: {
      predict: [
        'Bei welchem Wert von r wird der Ljapunow-Exponent erstmals positiv?',
        'Warum gilt λ = ln(2) sowohl für die logistische Abbildung mit r=4 als auch für die Zeltabbildung?',
        'Was passiert bei der Benettin-Methode bei r=2 (superstabiler fester Punkt)?',
      ],
      breaks: [
        'Die Benettin-Methode erfordert eine endliche Störung delta0; numerischer Kollaps möglich in der Nähe superstabiler Bahnen.',
        'f\'=0 bei x=0,5 führt zu ln|f\'|=-Inf; Benettin vermeidet dies durch endliche Differenzen.',
        'Endliches n führt zu einem O(1/n)-Fehler im Zeitmittel.',
      ],
      derive: [
        'Periode-1 stabil: x*=1-1/r, f\'(x*)=r(1-2x*)=2-r; lambda=ln|2-r|.',
        'Periode-2-Multiplikator: Produkt f\'(x1)*f\'(x2) = -r^2+2r+4; lambda=(1/2)*ln|Multiplikator|.',
        'r=4: Konjugation x=sin^2(pi*theta), Abbildung wird zu theta->2*theta; |f\'|=2 überall, also lambda=ln(2).',
        'Quadratur: Integral_0^1 ln|4*cos(pi*theta)| dtheta = ln(2) bestätigt das r=4-Ergebnis.',
      ],
      research: {
        questions: [
          'Warum ist der Ljapunow-Exponent für stabile periodische Bahnen negativ?',
          'Wie hängt der Ljapunow-Exponent mit der Entropieproduktion zusammen?',
        ],
        challenge: 'Beweise, dass für die Zeltabbildung mit Steigung s der Ljapunow-Exponent exakt ln|s| ist.',
      },
      notePlaceholder: 'Was passiert mit lambda in der Nähe des Akkumulationspunkts r_inf ~ 3,5699?',
    },
    fr: {
      predict: [
        'Pour quelle valeur de r l\'exposant de Lyapunov devient-il positif pour la première fois ?',
        'Pourquoi λ = ln(2) à la fois pour la logistique à r=4 et pour la tente ?',
        'Que se passe-t-il avec la méthode de Benettin à r=2 (point fixe superstable) ?',
      ],
      breaks: [
        'La méthode de Benettin nécessite une perturbation finie delta0 ; effondrement numérique possible près des orbites superstables.',
        'f\'=0 en x=0,5 entraîne ln|f\'|=-Inf ; Benettin évite cela par différences finies.',
        'Un n fini donne une erreur O(1/n) dans la moyenne temporelle.',
      ],
      derive: [
        'Période 1 stable : x*=1-1/r, f\'(x*)=r(1-2x*)=2-r ; lambda=ln|2-r|.',
        'Multiplicateur période 2 : produit f\'(x1)*f\'(x2) = -r^2+2r+4 ; lambda=(1/2)*ln|multiplicateur|.',
        'r=4 : conjugaison x=sin^2(pi*theta), l\'application devient theta->2*theta ; |f\'|=2 partout, donc lambda=ln(2).',
        'Quadrature : intégrale_0^1 ln|4*cos(pi*theta)| dtheta = ln(2) confirme le résultat r=4.',
      ],
      research: {
        questions: [
          'Pourquoi l\'exposant de Lyapunov est-il négatif pour les orbites périodiques stables ?',
          'Comment l\'exposant de Lyapunov est-il lié à la production d\'entropie ?',
        ],
        challenge: 'Prouve que pour l\'application tente de pente s, l\'exposant de Lyapunov est exactement ln|s|.',
      },
      notePlaceholder: 'Que se passe-t-il avec lambda près du point d\'accumulation r_inf ~ 3,5699 ?',
    },
    es: {
      predict: [
        '¿Para qué valor de r se vuelve positivo por primera vez el exponente de Lyapunov?',
        '¿Por qué λ = ln(2) tanto para la logística con r=4 como para el mapa tienda?',
        '¿Qué ocurre con el método de Benettin en r=2 (punto fijo superestable)?',
      ],
      breaks: [
        'El método de Benettin requiere una perturbación finita delta0; posible colapso numérico cerca de órbitas superestables.',
        'f\'=0 en x=0,5 produce ln|f\'|=-Inf; Benettin lo evita usando diferencias finitas.',
        'Un n finito da un error O(1/n) en la media temporal.',
      ],
      derive: [
        'Período 1 estable: x*=1-1/r, f\'(x*)=r(1-2x*)=2-r; lambda=ln|2-r|.',
        'Multiplicador período 2: producto f\'(x1)*f\'(x2) = -r^2+2r+4; lambda=(1/2)*ln|multiplicador|.',
        'r=4: conjugación x=sin^2(pi*theta), el mapa se convierte en theta->2*theta; |f\'|=2 en todas partes, por lo tanto lambda=ln(2).',
        'Cuadratura: integral_0^1 ln|4*cos(pi*theta)| dtheta = ln(2) confirma el resultado r=4.',
      ],
      research: {
        questions: [
          '¿Por qué el exponente de Lyapunov es negativo para las órbitas periódicas estables?',
          '¿Cómo se relaciona el exponente de Lyapunov con la producción de entropía?',
        ],
        challenge: 'Demuestra que para el mapa tienda con pendiente s, el exponente de Lyapunov es exactamente ln|s|.',
      },
      notePlaceholder: '¿Qué le ocurre a lambda cerca del punto de acumulación r_inf ~ 3,5699?',
    },
    nl: {
      predict: [
        'Bij welke waarde van r wordt de Ljapunov-exponent voor het eerst positief?',
        'Waarom is λ = ln(2) voor zowel de logistische afbeelding met r=4 als de tentafbeelding?',
        'Wat gebeurt er met de Benettin-methode bij r=2 (superstabiel vast punt)?',
      ],
      breaks: [
        'De Benettin-methode vereist een eindige verstoring delta0; numeriek instorten mogelijk nabij superstabiele banen.',
        'f\'=0 bij x=0,5 geeft ln|f\'|=-Inf; Benettin vermijdt dit door eindige differenties te gebruiken.',
        'Een eindig n geeft een O(1/n)-fout in het tijdgemiddelde.',
      ],
      derive: [
        'Periode-1 stabiel: x*=1-1/r, f\'(x*)=r(1-2x*)=2-r; lambda=ln|2-r|.',
        'Periode-2-multiplicator: product f\'(x1)*f\'(x2) = -r^2+2r+4; lambda=(1/2)*ln|multiplicator|.',
        'r=4: conjugatie x=sin^2(pi*theta), de afbeelding wordt theta->2*theta; |f\'|=2 overal, dus lambda=ln(2).',
        'Kwadratuur: integraal_0^1 ln|4*cos(pi*theta)| dtheta = ln(2) bevestigt het r=4-resultaat.',
      ],
      research: {
        questions: [
          'Waarom is de Ljapunov-exponent negatief voor stabiele periodieke banen?',
          'Hoe hangt de Ljapunov-exponent samen met entropieproductie?',
        ],
        challenge: 'Bewijs dat voor de tentafbeelding met helling s de Ljapunov-exponent exact ln|s| is.',
      },
      notePlaceholder: 'Wat gebeurt er met lambda nabij het accumulatiepunt r_inf ~ 3,5699?',
    },
  },

  'mandelbrot': {
    de: {
      predict: [
        'Liegt c = 0 in der Mandelbrot-Menge? Was ist iterate(0, 0)?',
        'Was passiert mit der Fluchtanzahl, wenn sich c entlang der reellen Achse von außen an 1/4 annähert?',
        'Warum liegt c = -2 in der Mandelbrot-Menge?',
      ],
      breaks: [
        'Beschränkt/unbeschränkt ist eine mathematische Eigenschaft; ein endliches maxIter liefert eine Näherung (Innenpunkte nahe der Grenze können falsch klassifiziert werden).',
        'Glatte Einfärbung (gebrochene Fluchtanzahl) ist eine ästhetische Wahl, keine mathematische Eigenschaft.',
        'MLC (Mandelbrot-Menge lokal zusammenhängend) ist eine offene Vermutung – nicht verifiziert.',
      ],
      derive: [
        'Mandelbrot: c ∈ M genau dann, wenn {z_n = z_{n-1}^2 + c, z_0=0} beschränkt ist.',
        'Fluchtkriterium: |z|>2 impliziert |z_{n+1}| = |z^2+c| >= |z|^2 - |c| > |z|(|z|-2) > 0 für |c| <= 2, also divergiert z_n.',
        'Parabolisch c=1/4: Fixpunkt z*=1/2; die Bahn konvergiert von unten gegen 1/2.',
        'Periode-2: c=-1 liefert die Bahn 0 -> -1 -> 0 -> -1 -> ... Multiplikator = 4(c+1) = 0 bei c=-1 (superstabil).',
        'c=-2: z_0=0, z_1=-2, z_2=4-2=2, z_3=4-2=2 -> Fixpunkt bei z=2. Beschränkt.',
      ],
      research: {
        questions: [
          'Warum ist die Hauptkardioid herzförmig?',
          'Welcher Zusammenhang besteht zwischen der Mandelbrot-Menge und den Julia-Mengen?',
        ],
        challenge: 'Zeige, dass der Rand der Hauptkardioid parametrisiert wird durch c = e^{i*theta}/2 - e^{2i*theta}/4.',
      },
      notePlaceholder: 'Versuche, nahe c = -0,75 + 0,1i an den Rand heranzuzoomen. Welche Strukturen siehst du?',
    },
    fr: {
      predict: [
        'Est-ce que c = 0 appartient à l\'ensemble de Mandelbrot ? Qu\'est-ce que iterate(0, 0) ?',
        'Que se passe-t-il pour le nombre d\'échappement quand c s\'approche de 1/4 par l\'extérieur sur l\'axe réel ?',
        'Pourquoi c = -2 appartient-il à l\'ensemble de Mandelbrot ?',
      ],
      breaks: [
        'Borné/non borné est une propriété mathématique ; un maxIter fini donne une approximation (les points intérieurs près de la frontière peuvent être mal classés).',
        'La colorisation lisse (nombre d\'échappement fractionnaire) est un choix esthétique, pas une propriété mathématique.',
        'MLC (ensemble de Mandelbrot localement connexe) est une conjecture ouverte — non vérifiée.',
      ],
      derive: [
        'Mandelbrot : c ∈ M si et seulement si {z_n = z_{n-1}^2 + c, z_0=0} est borné.',
        'Critère d\'échappement : |z|>2 implique |z_{n+1}| = |z^2+c| >= |z|^2 - |c| > |z|(|z|-2) > 0 pour |c| <= 2, donc z_n diverge.',
        'Parabolique c=1/4 : point fixe z*=1/2 ; l\'orbite converge vers 1/2 par en dessous.',
        'Période 2 : c=-1 donne l\'orbite 0 -> -1 -> 0 -> -1 -> ... Multiplicateur = 4(c+1) = 0 en c=-1 (superstable).',
        'c=-2 : z_0=0, z_1=-2, z_2=4-2=2, z_3=4-2=2 -> point fixe en z=2. Borné.',
      ],
      research: {
        questions: [
          'Pourquoi la cardioïde principale a-t-elle la forme d\'une cardioïde ?',
          'Quel est le lien entre l\'ensemble de Mandelbrot et les ensembles de Julia ?',
        ],
        challenge: 'Montre que le bord de la cardioïde principale est paramétrisé par c = e^{i*theta}/2 - e^{2i*theta}/4.',
      },
      notePlaceholder: 'Essaie de zoomer sur la frontière près de c = -0,75 + 0,1i. Quelles structures vois-tu ?',
    },
    es: {
      predict: [
        '¿Está c = 0 en el conjunto de Mandelbrot? ¿Cuánto es iterate(0, 0)?',
        '¿Qué ocurre con el conteo de escape cuando c se aproxima a 1/4 desde fuera en el eje real?',
        '¿Por qué c = -2 pertenece al conjunto de Mandelbrot?',
      ],
      breaks: [
        'Acotado/no acotado es una propiedad matemática; un maxIter finito da una aproximación (los puntos interiores cerca del borde pueden clasificarse incorrectamente).',
        'El coloreado suave (conteo de escape fraccionario) es una elección estética, no una propiedad matemática.',
        'MLC (conjunto de Mandelbrot localmente conexo) es una conjetura abierta — no verificada.',
      ],
      derive: [
        'Mandelbrot: c ∈ M si y solo si {z_n = z_{n-1}^2 + c, z_0=0} es acotado.',
        'Criterio de escape: |z|>2 implica |z_{n+1}| = |z^2+c| >= |z|^2 - |c| > |z|(|z|-2) > 0 para |c| <= 2, por lo que z_n diverge.',
        'Parabólico c=1/4: punto fijo z*=1/2; la órbita converge a 1/2 desde abajo.',
        'Período 2: c=-1 da la órbita 0 -> -1 -> 0 -> -1 -> ... Multiplicador = 4(c+1) = 0 en c=-1 (superestable).',
        'c=-2: z_0=0, z_1=-2, z_2=4-2=2, z_3=4-2=2 -> punto fijo en z=2. Acotado.',
      ],
      research: {
        questions: [
          '¿Por qué la cardioide principal tiene forma de cardioide?',
          '¿Cuál es la relación entre el conjunto de Mandelbrot y los conjuntos de Julia?',
        ],
        challenge: 'Demuestra que el borde de la cardioide principal está parametrizado por c = e^{i*theta}/2 - e^{2i*theta}/4.',
      },
      notePlaceholder: 'Intenta hacer zoom en el borde cerca de c = -0,75 + 0,1i. ¿Qué estructuras ves?',
    },
    nl: {
      predict: [
        'Ligt c = 0 in de Mandelbrot-verzameling? Wat is iterate(0, 0)?',
        'Wat gebeurt er met het vluchttelling wanneer c vanaf buiten de reële as nadert tot 1/4?',
        'Waarom ligt c = -2 in de Mandelbrot-verzameling?',
      ],
      breaks: [
        'Begrensd/onbegrensd is een wiskundige eigenschap; een eindig maxIter geeft een benadering (binnenste punten nabij de rand kunnen verkeerd geclassificeerd worden).',
        'Gladde inkleuring (fractionele vluchtelling) is een esthetische keuze, geen wiskundige eigenschap.',
        'MLC (Mandelbrot-verzameling lokaal samenhangend) is een open vermoeden — niet geverifieerd.',
      ],
      derive: [
        'Mandelbrot: c ∈ M dan en slechts dan als {z_n = z_{n-1}^2 + c, z_0=0} begrensd is.',
        'Vluchtcriterium: |z|>2 impliceert |z_{n+1}| = |z^2+c| >= |z|^2 - |c| > |z|(|z|-2) > 0 voor |c| <= 2, dus z_n divergeert.',
        'Parabolisch c=1/4: vast punt z*=1/2; de baan convergeert van beneden naar 1/2.',
        'Periode-2: c=-1 geeft de baan 0 -> -1 -> 0 -> -1 -> ... Multiplicator = 4(c+1) = 0 bij c=-1 (superstabiel).',
        'c=-2: z_0=0, z_1=-2, z_2=4-2=2, z_3=4-2=2 -> vast punt bij z=2. Begrensd.',
      ],
      research: {
        questions: [
          'Waarom heeft de hoofdcardioid de vorm van een cardioid?',
          'Wat is de relatie tussen de Mandelbrot-verzameling en Julia-verzamelingen?',
        ],
        challenge: 'Laat zien dat de rand van de hoofdcardioid geparametriseerd wordt door c = e^{i*theta}/2 - e^{2i*theta}/4.',
      },
      notePlaceholder: 'Probeer in te zoomen op de rand nabij c = -0,75 + 0,1i. Welke structuren zie je?',
    },
  },

  'ode-explorer': {
    de: {
      predict: [
        'Was passiert mit der Euler-Lösung von y\'=−y, wenn du h=2,5 setzt? Warum?',
        'Wenn du h verdoppelst, wie ändert sich der Fehler von RK4 im Vergleich zu Eulers Fehler?',
        'Bei λ=1000: Was ist die größte Schrittweite, die RK4 ohne Divergenz verwenden kann?',
      ],
      breaks: [
        'Nur skalare DGLs gezeigt; Systeme (Räuber-Beute) benötigen ein Vektor-y – hier nicht modelliert.',
        'Nur Methoden mit fester Schrittweite; adaptive Schrittweitenkontrolle (RKF45, DOPRI) nicht gezeigt.',
        'Die Stabilitätsanalyse gilt für lineare Probleme; nichtlineare Stabilität ist komplexer.',
        'Rückwärts-Euler verwendet Newton-Iteration; kann bei stark nichtlinearem f nicht konvergieren.',
      ],
      derive: [
        'Euler: y_{n+1} = y_n + h·f(y_n) — Taylor-Entwicklung erster Ordnung von y(t+h).',
        'Globaler Fehler ≈ O(h), weil jeder Schritt O(h²) lokalen Abschneidefehler über O(1/h) Schritte akkumuliert.',
        'RK4 verwendet vier Ableitungsauswertungen; stimmt mit Taylor bis Ordnung 4 überein → globaler Fehler O(h⁴).',
        'Stabilität: y_{n+1} = (1+z)·y_n für Euler (z=−λh); |1+z|<1 gdw. −2<z<0, d.h. 0<λh<2.',
        'Rückwärts-Euler: y_{n+1} = y_n/(1+λh); |y_{n+1}/y_n| = 1/(1+λh) < 1 für alle λh>0 — unbedingt stabil.',
      ],
      research: {
        questions: [
          'Warum hat RK4 auf der imaginären Achse einen größeren Stabilitätsbereich als Euler?',
          'Wie wählen adaptive Schrittweiten-Methoden wie Dormand–Prince ihre Schrittweite?',
        ],
        challenge: 'Zeige algebraisch, dass das RK4-Stabilitätspolynom p(z) = 1+z+z²/2+z³/6+z⁴/24 für alle z ∈ (−2,785, 0) die Bedingung |p(z)| < 1 erfüllt.',
      },
      notePlaceholder: 'Warum erstreckt sich der Stabilitätsbereich von RK4 auf der reellen Achse weiter als der von Euler?',
    },
    fr: {
      predict: [
        'Que se passe-t-il avec la solution d\'Euler pour y\'=−y quand tu poses h=2,5 ? Pourquoi ?',
        'Si tu doubles h, comment l\'erreur de RK4 change-t-elle par rapport à celle d\'Euler ?',
        'Pour λ=1000, quelle est la plus grande taille de pas que RK4 peut utiliser sans diverger ?',
      ],
      breaks: [
        'Seules des EDOs scalaires sont montrées ; les systèmes (proie-prédateur) nécessitent un vecteur y — non modélisé ici.',
        'Méthodes à pas fixe uniquement ; le contrôle adaptatif du pas (RKF45, DOPRI) n\'est pas montré.',
        'L\'analyse de stabilité s\'applique aux problèmes linéaires ; la stabilité non linéaire est plus complexe.',
        'Euler implicite utilise une itération de Newton ; peut ne pas converger pour un f très non linéaire.',
      ],
      derive: [
        'Euler : y_{n+1} = y_n + h·f(y_n) — développement de Taylor du premier ordre de y(t+h).',
        'Erreur globale ≈ O(h) car chaque pas accumule une erreur de troncature locale O(h²) sur O(1/h) pas.',
        'RK4 utilise quatre évaluations de dérivée ; correspond au développement de Taylor jusqu\'à l\'ordre 4 → erreur globale O(h⁴).',
        'Stabilité : y_{n+1} = (1+z)·y_n pour Euler (z=−λh) ; |1+z|<1 ssi −2<z<0, i.e. 0<λh<2.',
        'Euler implicite : y_{n+1} = y_n/(1+λh) ; |y_{n+1}/y_n| = 1/(1+λh) < 1 pour tout λh>0 — inconditionnellement stable.',
      ],
      research: {
        questions: [
          'Pourquoi RK4 a-t-il une région de stabilité plus grande qu\'Euler sur l\'axe imaginaire ?',
          'Comment les méthodes adaptatives comme Dormand–Prince choisissent-elles leur taille de pas ?',
        ],
        challenge: 'Montre algébriquement que le polynôme de stabilité de RK4 p(z) = 1+z+z²/2+z³/6+z⁴/24 satisfait |p(z)| < 1 pour tout z ∈ (−2,785, 0).',
      },
      notePlaceholder: 'Pourquoi la région de stabilité de RK4 s\'étend-elle plus loin qu\'Euler sur l\'axe réel ?',
    },
    es: {
      predict: [
        '¿Qué ocurre con la solución de Euler para y\'=−y cuando pones h=2,5? ¿Por qué?',
        'Si doblas h, ¿cómo cambia el error de RK4 en comparación con el error de Euler?',
        'Con λ=1000, ¿cuál es el tamaño de paso máximo que RK4 puede usar sin divergir?',
      ],
      breaks: [
        'Solo se muestran EDOs escalares; los sistemas (depredador-presa) requieren un vector y — no modelado aquí.',
        'Solo métodos de paso fijo; el control de paso adaptativo (RKF45, DOPRI) no se muestra.',
        'El análisis de estabilidad es para problemas lineales; la estabilidad no lineal es más compleja.',
        'Euler hacia atrás usa iteración de Newton; puede no converger para f muy no lineal.',
      ],
      derive: [
        'Euler: y_{n+1} = y_n + h·f(y_n) — expansión de Taylor de primer orden de y(t+h).',
        'Error global ≈ O(h) porque cada paso acumula un error de truncamiento local O(h²) a lo largo de O(1/h) pasos.',
        'RK4 usa cuatro evaluaciones de derivada; coincide con Taylor hasta orden 4 → error global O(h⁴).',
        'Estabilidad: y_{n+1} = (1+z)·y_n para Euler (z=−λh); |1+z|<1 sii −2<z<0, es decir 0<λh<2.',
        'Euler hacia atrás: y_{n+1} = y_n/(1+λh); |y_{n+1}/y_n| = 1/(1+λh) < 1 para todo λh>0 — incondicionalmente estable.',
      ],
      research: {
        questions: [
          '¿Por qué RK4 tiene una región de estabilidad mayor que Euler en el eje imaginario?',
          '¿Cómo eligen su tamaño de paso los métodos adaptativos como Dormand–Prince?',
        ],
        challenge: 'Demuestra algebraicamente que el polinomio de estabilidad de RK4 p(z) = 1+z+z²/2+z³/6+z⁴/24 satisface |p(z)| < 1 para todo z ∈ (−2,785, 0).',
      },
      notePlaceholder: '¿Por qué la región de estabilidad de RK4 se extiende más que la de Euler en el eje real?',
    },
    nl: {
      predict: [
        'Wat gebeurt er met de Euler-oplossing van y\'=−y als je h=2,5 instelt? Waarom?',
        'Als je h verdubbelt, hoe verandert de fout van RK4 dan vergeleken met die van Euler?',
        'Bij λ=1000: wat is de grootste stapgrootte die RK4 kan gebruiken zonder te divergeren?',
      ],
      breaks: [
        'Alleen scalaire VGLn worden getoond; systemen (prooi-roofdier) vereisen een vector y — hier niet gemodelleerd.',
        'Alleen methoden met vaste stapgrootte; adaptieve stapgrootte-regeling (RKF45, DOPRI) niet getoond.',
        'De stabiliteitanalyse geldt voor lineaire problemen; niet-lineaire stabiliteit is complexer.',
        'Achterwaarts Euler gebruikt Newton-iteratie; kan mogelijk niet convergeren voor sterk niet-lineaire f.',
      ],
      derive: [
        'Euler: y_{n+1} = y_n + h·f(y_n) — eerste-orde Taylor-ontwikkeling van y(t+h).',
        'Globale fout ≈ O(h) omdat elke stap O(h²) lokale afknipfout accumuleert over O(1/h) stappen.',
        'RK4 gebruikt vier afgeleidemetingen; klopt overeen met Taylor tot orde 4 → globale fout O(h⁴).',
        'Stabiliteit: y_{n+1} = (1+z)·y_n voor Euler (z=−λh); |1+z|<1 asa −2<z<0, d.w.z. 0<λh<2.',
        'Achterwaarts Euler: y_{n+1} = y_n/(1+λh); |y_{n+1}/y_n| = 1/(1+λh) < 1 voor alle λh>0 — onvoorwaardelijk stabiel.',
      ],
      research: {
        questions: [
          'Waarom heeft RK4 op de imaginaire as een groter stabiliteitsgebied dan Euler?',
          'Hoe kiezen adaptieve methoden zoals Dormand–Prince hun stapgrootte?',
        ],
        challenge: 'Laat algebraïsch zien dat het stabiliteitpolynoom van RK4 p(z) = 1+z+z²/2+z³/6+z⁴/24 voldoet aan |p(z)| < 1 voor alle z ∈ (−2,785, 0).',
      },
      notePlaceholder: 'Waarom strekt het stabiliteitsgebied van RK4 zich verder uit dan dat van Euler op de reële as?',
    },
  },

  'phase-plane': {
    de: {
      predict: [
        'Wechsle in den Sattelbereich (Δ<0). Spiralieren die Trajektorien oder divergieren sie?',
        'Setze τ=0, Δ>0 (Zentrum). Verschiebe τ leicht ins Negative — was passiert?',
        'Aktiviere Nichtlinearität (μ<0 stabil). Spiralisiert die Bahn hinein oder erreicht sie einen Grenzzyklus?',
      ],
      breaks: [
        'Zentren (τ=0) sind strukturell instabil: jeder nichtlineare Term verändert sie.',
        'Das Satz von Hartman-Grobman gilt nicht für nicht-hyperbolische feste Punkte.',
        'Nur 2D: 3D-Systeme können Chaos zeigen, das in 2D nicht auftritt.',
      ],
      derive: [
        'ẋ=Ax; Ansatz x=e^{λt}v → λ²−τλ+Δ=0.',
        'disc>0: zwei reelle Eigenwerte (Knoten/Sattel); disc<0: komplex (Spirale/Zentrum).',
        'Re(λ)=τ/2 bestimmt die Stabilität; Δ=λ₁λ₂ bestimmt Sattel vs. Knoten.',
        'Nichtlinear ṙ=μr³: exakte Lösung r(t)=r₀/√(1−2μr₀²t).',
      ],
      research: {
        questions: [
          'Was besagt der Satz von Hartman-Grobman und wann versagt er?',
          'Wie erscheint eine Hopf-Bifurkation in der τ-Δ-Ebene?',
        ],
        challenge: 'Zeige, dass ein Zentrum (τ=0) unter einer kleinen nichtlinearen Störung zu einer Spirale werden kann.',
      },
      notePlaceholder: 'Was bestimmt, ob eine Spirale stabil oder instabil ist?',
    },
    fr: {
      predict: [
        'Déplace-toi vers la région de selle (Δ<0). Les trajectoires spiralent-elles ou divergent-elles ?',
        'Pose τ=0, Δ>0 (centre). Décale légèrement τ vers le négatif — que se passe-t-il ?',
        'Active la non-linéarité (μ<0 stable). L\'orbite spirale-t-elle vers l\'intérieur ou atteint-elle un cycle limite ?',
      ],
      breaks: [
        'Les centres (τ=0) sont structurellement instables : tout terme non linéaire les modifie.',
        'Le théorème de Hartman-Grobman ne s\'applique pas aux points fixes non hyperboliques.',
        'Seulement 2D : les systèmes 3D peuvent exhiber un chaos absent en 2D.',
      ],
      derive: [
        'ẋ=Ax ; ansatz x=e^{λt}v → λ²−τλ+Δ=0.',
        'disc>0 : deux valeurs propres réelles (nœud/selle) ; disc<0 : complexes (spirale/centre).',
        'Re(λ)=τ/2 détermine la stabilité ; Δ=λ₁λ₂ détermine selle vs. nœud.',
        'Non linéaire ṙ=μr³ : solution exacte r(t)=r₀/√(1−2μr₀²t).',
      ],
      research: {
        questions: [
          'Quel est le théorème de Hartman-Grobman et quand échoue-t-il ?',
          'Comment une bifurcation de Hopf apparaît-elle dans le plan τ-Δ ?',
        ],
        challenge: 'Montre qu\'un centre (τ=0) peut devenir une spirale sous une petite perturbation non linéaire.',
      },
      notePlaceholder: 'Qu\'est-ce qui détermine si une spirale est stable ou instable ?',
    },
    es: {
      predict: [
        'Muévete a la región de punto de silla (Δ<0). ¿Las trayectorias espiralan o divergen?',
        'Establece τ=0, Δ>0 (centro). Desplaza τ ligeramente hacia el negativo — ¿qué ocurre?',
        'Activa la no linealidad (μ<0 estable). ¿La órbita espirala hacia adentro o alcanza un ciclo límite?',
      ],
      breaks: [
        'Los centros (τ=0) son estructuralmente inestables: cualquier término no lineal los modifica.',
        'El teorema de Hartman-Grobman no se aplica a puntos fijos no hiperbólicos.',
        'Solo 2D: los sistemas 3D pueden exhibir caos ausente en 2D.',
      ],
      derive: [
        'ẋ=Ax; ansatz x=e^{λt}v → λ²−τλ+Δ=0.',
        'disc>0: dos valores propios reales (nodo/punto de silla); disc<0: complejos (espiral/centro).',
        'Re(λ)=τ/2 determina la estabilidad; Δ=λ₁λ₂ determina punto de silla vs. nodo.',
        'No lineal ṙ=μr³: solución exacta r(t)=r₀/√(1−2μr₀²t).',
      ],
      research: {
        questions: [
          '¿Cuál es el teorema de Hartman-Grobman y cuándo falla?',
          '¿Cómo aparece una bifurcación de Hopf en el plano τ-Δ?',
        ],
        challenge: 'Demuestra que un centro (τ=0) puede convertirse en una espiral bajo una pequeña perturbación no lineal.',
      },
      notePlaceholder: '¿Qué determina si una espiral es estable o inestable?',
    },
    nl: {
      predict: [
        'Beweeg naar het zadelgebied (Δ<0). Spiraliseren de trajecten of divergeren ze?',
        'Stel τ=0, Δ>0 (middelpunt) in. Verschuif τ iets naar negatief — wat gebeurt er?',
        'Activeer niet-lineariteit (μ<0 stabiel). Spiraliseert de baan naar binnen of bereikt ze een grensdrager?',
      ],
      breaks: [
        'Middelpunten (τ=0) zijn structureel onstabiel: elk niet-lineair term verandert ze.',
        'Het theorema van Hartman-Grobman geldt niet voor niet-hyperbolische vaste punten.',
        'Alleen 2D: 3D-systemen kunnen chaos vertonen die ontbreekt in 2D.',
      ],
      derive: [
        'ẋ=Ax; ansatz x=e^{λt}v → λ²−τλ+Δ=0.',
        'disc>0: twee reële eigenwaarden (knoop/zadel); disc<0: complex (spiraal/middelpunt).',
        'Re(λ)=τ/2 bepaalt stabiliteit; Δ=λ₁λ₂ bepaalt zadel vs. knoop.',
        'Niet-lineair ṙ=μr³: exacte oplossing r(t)=r₀/√(1−2μr₀²t).',
      ],
      research: {
        questions: [
          'Wat is het theorema van Hartman-Grobman en wanneer faalt het?',
          'Hoe verschijnt een Hopf-bifurcatie in het τ-Δ-vlak?',
        ],
        challenge: 'Laat zien dat een middelpunt (τ=0) onder een kleine niet-lineaire verstoring een spiraal kan worden.',
      },
      notePlaceholder: 'Wat bepaalt of een spiraal stabiel of onstabiel is?',
    },
  },

  'graph-theory': {
    de: {
      predict: [
        'Für K4 (vollständiger Graph auf 4 Knoten): V=4, E=6, F=4. Prüfe: 4-6+4=2.',
        'Für einen Baum auf n Knoten: E = n-1, und der Graph ist zusammenhängend mit 1 Komponente.',
      ],
      breaks: [
        'Nur kleine Graphen werden visualisiert; kein Layout-Algorithmus (Positionen sind voreingestellt).',
        'Dijkstra setzt nicht-negative Gewichte voraus; für negative Kanten verwende Bellman-Ford.',
      ],
      derive: [
        'Handschlag-Lemma: Summe aller Grade = 2|E|, weil jede Kante zu jedem Endpunkt 1 beiträgt.',
        'Euler-Charakteristik für einen zusammenhängenden planaren Graphen: V - E + F = 2.',
      ],
      research: {
        questions: [
          'Wie versagt Dijkstra bei negativen Gewichten?',
          'Was ist der Girth von K_{3,3}? Vom Petersen-Graphen?',
        ],
        challenge: 'Beweise, dass K_{3,3} nicht planar ist, indem du die Euler-Formel verwendest (E > 2V - 4 für bipartite Graphen).',
      },
      notePlaceholder: 'Probiere verschiedene Graph-Voreinstellungen und beobachte die Euler-Formel.',
    },
    fr: {
      predict: [
        'Pour K4 (graphe complet à 4 sommets) : V=4, E=6, F=4. Vérifie : 4-6+4=2.',
        'Pour un arbre à n sommets : E = n-1, et le graphe est connexe avec 1 composante.',
      ],
      breaks: [
        'Seuls les petits graphes sont visualisés ; pas d\'algorithme de mise en page (les positions sont prédéfinies).',
        'Dijkstra suppose des poids non négatifs ; utilise Bellman-Ford pour les arêtes négatives.',
      ],
      derive: [
        'Lemme des poignées de main : somme de tous les degrés = 2|E|, car chaque arête contribue 1 à chaque extrémité.',
        'Caractéristique d\'Euler pour un graphe planaire connexe : V - E + F = 2.',
      ],
      research: {
        questions: [
          'Comment Dijkstra échoue-t-il avec des poids négatifs ?',
          'Quel est le maille de K_{3,3} ? Du graphe de Petersen ?',
        ],
        challenge: 'Prouve que K_{3,3} est non planaire en utilisant la formule d\'Euler (E > 2V - 4 pour les graphes bipartis).',
      },
      notePlaceholder: 'Essaie différents préréglages de graphes et observe la formule d\'Euler.',
    },
    es: {
      predict: [
        'Para K4 (grafo completo de 4 nodos): V=4, E=6, F=4. Comprueba: 4-6+4=2.',
        'Para un árbol de n nodos: E = n-1, y el grafo es conexo con 1 componente.',
      ],
      breaks: [
        'Solo se visualizan grafos pequeños; no hay algoritmo de disposición (las posiciones están predefinidas).',
        'Dijkstra asume pesos no negativos; usa Bellman-Ford para aristas negativas.',
      ],
      derive: [
        'Lema del apretón de manos: suma de todos los grados = 2|E|, porque cada arista contribuye 1 a cada extremo.',
        'Característica de Euler para un grafo planar conexo: V - E + F = 2.',
      ],
      research: {
        questions: [
          '¿Cómo falla Dijkstra con pesos negativos?',
          '¿Cuál es el cinturón de K_{3,3}? ¿Del grafo de Petersen?',
        ],
        challenge: 'Demuestra que K_{3,3} es no planar usando la fórmula de Euler (E > 2V - 4 para grafos bipartitos).',
      },
      notePlaceholder: 'Prueba diferentes preajustes de grafos y observa la fórmula de Euler.',
    },
    nl: {
      predict: [
        'Voor K4 (volledig graaf op 4 knopen): V=4, E=6, F=4. Controleer: 4-6+4=2.',
        'Voor een boom op n knopen: E = n-1, en de graaf is samenhangend met 1 component.',
      ],
      breaks: [
        'Alleen kleine grafen worden gevisualiseerd; geen lay-outalgoritme (posities zijn vooraf ingesteld).',
        'Dijkstra veronderstelt niet-negatieve gewichten; gebruik Bellman-Ford voor negatieve kanten.',
      ],
      derive: [
        'Handdruklemma: som van alle graden = 2|E|, omdat elke kant 1 bijdraagt aan elk eindpunt.',
        'Euler-karakteristiek voor een samenhangend planaire graaf: V - E + F = 2.',
      ],
      research: {
        questions: [
          'Hoe faalt Dijkstra met negatieve gewichten?',
          'Wat is de omtrek van K_{3,3}? Van de Petersen-graaf?',
        ],
        challenge: 'Bewijs dat K_{3,3} niet-planair is met de formule van Euler (E > 2V - 4 voor bipartiete grafen).',
      },
      notePlaceholder: 'Probeer verschillende graafvoorinstellingen en observeer de Euler-formule.',
    },
  },

  'eigenvectors': {
    de: {
      predict: [
        'Was gibt Potenziteration für die Einheitsmatrix zurück, und ist dieser Vektor eindeutig?',
        'Wie viele Iterationen braucht die Potenziteration für eine Matrix mit λ₁=10, λ₂=9, um den Fehler auf 1e-4 zu reduzieren? (Hinweis: (9/10)^n < 1e-4, ceil(ln(1e-4)/ln(0,9)) = 88.)',
        'Was passiert bei Potenziteration auf [[0,1],[1,0]]? Warum oszilliert sie?',
      ],
      breaks: [
        'Potenziteration findet nur den dominanten Eigenwert. Wenn |λ₁|=|λ₂|, oszilliert sie (siehe [[0,1],[1,0]]).',
        'Defekte Matrizen (unvollständige Eigenbasis) lassen Potenziteration wie 1/n konvergieren statt geometrisch.',
        'Jacobi funktioniert nur für symmetrische Matrizen. Für nicht-symmetrische Matrizen verwende QR-Iteration.',
      ],
      derive: [
        'Eine symmetrische Matrix A hat A = QDQᵀ mit orthogonalen Q und diagonalem D.',
        'Spur = Summe der Eigenwerte (invariant unter Ähnlichkeitstransformation).',
        'Determinante = Produkt der Eigenwerte.',
        'Der Einheitskreis wird auf eine Ellipse mit Halbachsen gleich |λᵢ| in den Eigenvektor-Richtungen abgebildet.',
        'Potenziteration: nach n Schritten von v₀ erfüllt der Winkel zum dominanten Eigenvektor: tan θₙ = (λ₂/λ₁)ⁿ · tan θ₀.',
      ],
      research: {
        questions: [
          'Nash (1950) bewies, dass jedes endliche Spiel mindestens ein Nash-Gleichgewicht hat. Welcher Satz aus der linearen Algebra ist zentral für den Beweis?',
          'Wie hängt das Jacobi-Eigenwertverfahren mit der Singulärwertzerlegung (SVD) zusammen?',
        ],
        challenge: 'Implementiere den QR-Algorithmus für nicht-symmetrische Matrizen und vergleiche die Konvergenzraten mit Jacobi.',
      },
      notePlaceholder: 'Warum wird der Einheitskreis zu einer Ellipse …',
    },
    fr: {
      predict: [
        'Que renvoie la méthode de la puissance pour la matrice identité, et ce vecteur est-il unique ?',
        'De combien d\'itérations la méthode de la puissance a-t-elle besoin pour une matrice avec λ₁=10, λ₂=9 afin de réduire l\'erreur à 1e-4 ? (Indice : (9/10)^n < 1e-4, ceil(ln(1e-4)/ln(0,9)) = 88.)',
        'Que se passe-t-il avec la méthode de la puissance appliquée à [[0,1],[1,0]] ? Pourquoi oscille-t-elle ?',
      ],
      breaks: [
        'La méthode de la puissance ne trouve que la valeur propre dominante. Si |λ₁|=|λ₂|, elle oscille (voir [[0,1],[1,0]]).',
        'Les matrices défectives (base propre incomplète) font converger la méthode de la puissance en 1/n au lieu de géométriquement.',
        'Jacobi fonctionne uniquement pour les matrices symétriques. Pour les matrices non symétriques, utilise l\'itération QR.',
      ],
      derive: [
        'Une matrice symétrique A a A = QDQᵀ où Q est orthogonale et D diagonale.',
        'Trace = somme des valeurs propres (invariant sous transformation de similitude).',
        'Déterminant = produit des valeurs propres.',
        'Le cercle unité est transformé en une ellipse avec des demi-axes égaux à |λᵢ| dans les directions propres.',
        'Méthode de la puissance : après n étapes depuis v₀, l\'angle avec le vecteur propre dominant satisfait : tan θₙ = (λ₂/λ₁)ⁿ · tan θ₀.',
      ],
      research: {
        questions: [
          'Nash (1950) a prouvé que tout jeu fini possède au moins un équilibre de Nash. Quel théorème d\'algèbre linéaire est central dans la preuve ?',
          'Comment la méthode de Jacobi est-elle liée à la décomposition en valeurs singulières (SVD) ?',
        ],
        challenge: 'Implémente l\'algorithme QR pour les matrices non symétriques et compare les taux de convergence avec Jacobi.',
      },
      notePlaceholder: 'Pourquoi le cercle unité devient-il une ellipse …',
    },
    es: {
      predict: [
        '¿Qué devuelve la iteración de potencias para la matriz identidad, y es ese vector único?',
        '¿Cuántas iteraciones necesita la iteración de potencias para una matriz con λ₁=10, λ₂=9 para reducir el error a 1e-4? (Pista: (9/10)^n < 1e-4, ceil(ln(1e-4)/ln(0,9)) = 88.)',
        '¿Qué ocurre con la iteración de potencias aplicada a [[0,1],[1,0]]? ¿Por qué oscila?',
      ],
      breaks: [
        'La iteración de potencias solo encuentra el valor propio dominante. Si |λ₁|=|λ₂|, oscila (ver [[0,1],[1,0]]).',
        'Las matrices defectivas (base propia incompleta) hacen que la iteración de potencias converja como 1/n en lugar de geométricamente.',
        'Jacobi funciona solo para matrices simétricas. Para matrices no simétricas, usa iteración QR.',
      ],
      derive: [
        'Una matriz simétrica A tiene A = QDQᵀ donde Q es ortogonal y D diagonal.',
        'Traza = suma de los valores propios (invariante bajo transformación de similitud).',
        'Determinante = producto de los valores propios.',
        'El círculo unitario se mapea a una elipse con semiejes iguales a |λᵢ| en las direcciones de los vectores propios.',
        'Iteración de potencias: tras n pasos desde v₀, el ángulo al vector propio dominante satisface: tan θₙ = (λ₂/λ₁)ⁿ · tan θ₀.',
      ],
      research: {
        questions: [
          'Nash (1950) demostró que todo juego finito tiene al menos un equilibrio de Nash. ¿Qué teorema del álgebra lineal es central en la demostración?',
          '¿Cómo se relaciona el método de valores propios de Jacobi con la descomposición en valores singulares (SVD)?',
        ],
        challenge: 'Implementa el algoritmo QR para matrices no simétricas y compara las tasas de convergencia con Jacobi.',
      },
      notePlaceholder: '¿Por qué el círculo unitario se convierte en una elipse …',
    },
    nl: {
      predict: [
        'Wat geeft machtsherhaling terug voor de eenheidsmatrix, en is die vector uniek?',
        'Hoeveel iteraties heeft machtsherhaling nodig voor een matrix met λ₁=10, λ₂=9 om de fout te reduceren tot 1e-4? (Hint: (9/10)^n < 1e-4, ceil(ln(1e-4)/ln(0,9)) = 88.)',
        'Wat gebeurt er met machtsherhaling toegepast op [[0,1],[1,0]]? Waarom oscilleert het?',
      ],
      breaks: [
        'Machtsherhaling vindt alleen de dominante eigenwaarde. Als |λ₁|=|λ₂|, oscilleert het (zie [[0,1],[1,0]]).',
        'Defecte matrices (onvolledige eigenbasis) laten machtsherhaling convergeren als 1/n in plaats van meetkundig.',
        'Jacobi werkt alleen voor symmetrische matrices. Gebruik QR-iteratie voor niet-symmetrische matrices.',
      ],
      derive: [
        'Een symmetrische matrix A heeft A = QDQᵀ waarbij Q orthogonaal en D diagonaal is.',
        'Spoor = som van de eigenwaarden (invariant onder gelijkwaardigheidstransformatie).',
        'Determinant = product van de eigenwaarden.',
        'De eenheidscirkel wordt afgebeeld op een ellips met halve assen gelijk aan |λᵢ| in de eigenvectorrichtingen.',
        'Machtsherhaling: na n stappen vanuit v₀ voldoet de hoek tot de dominante eigenvector aan: tan θₙ = (λ₂/λ₁)ⁿ · tan θ₀.',
      ],
      research: {
        questions: [
          'Nash (1950) bewees dat elk eindig spel minstens één Nash-evenwicht heeft. Welk stelling uit de lineaire algebra is centraal in het bewijs?',
          'Hoe verhoudt de Jacobi-eigenwaardenmethode zich tot de singuliere-waarden-ontbinding (SVD)?',
        ],
        challenge: 'Implementeer het QR-algoritme voor niet-symmetrische matrices en vergelijk convergentiesnelheden met Jacobi.',
      },
      notePlaceholder: 'Waarom wordt de eenheidscirkel een ellips …',
    },
  },

  'bayes': {
    de: {
      predict: [
        'Mit α=β=1 (uniformer Prior): Wenn du 7 Köpfe bei 10 Würfen siehst, was ist der Posteriori-Mittelwert?',
        'Was sagt dir das 95 %-Kredibilitätsintervall, was ein frequentistisches Konfidenzintervall nicht sagt?',
        'Wenn α < 1, geht die Dichte gegen ∞ bei 0 und 1. Was glaubt dieser Prior über θ?',
      ],
      breaks: [
        'Für α < 1 geht die Dichte → ∞ bei x=0,1 (U-förmiger Prior). Die Kurve beginnt bei x=0,001, um Unendlichkeit zu vermeiden.',
        'Der Beta-Prior ist konjugiert zur Binomial-Likelihood — dies ist eine besondere Eigenschaft, keine allgemeine.',
        'Mit n=0 Daten ist Posterior = Prior. Die Laplace-Regel addiert 1 zum Zähler und 2 zum Nenner.',
      ],
      derive: [
        'Bayessches Update (Beta-Binomial-Konjugat).',
        'Posteriori-Mittelwert (Laplace-Regel für α=β=1).',
        'Beta-KVF für ganzzahlige Parameter (Binomial-Schwanz-Identität).',
        'Beta(a,a) ist symmetrisch um 0,5, daher ist der Median = 0,5 für alle a > 0.',
      ],
      research: {
        questions: [
          'Was ist der Unterschied zwischen einem Kredibilitätsintervall und einem frequentistischen Konfidenzintervall?',
          'Wie würdest du α und β wählen, um einen Prior zu kodieren, der glaubt, θ liegt wahrscheinlich nahe 0,3?',
        ],
        challenge: 'Erweitere auf ein Beta-Negativ-Binomial-Modell: Statt eines festen n beobachte bis zu k Erfolgen. Was ist der Posterior?',
      },
      notePlaceholder: 'Wie verändert sich die Prior-Form, wenn du mehr Daten hinzufügst …',
    },
    fr: {
      predict: [
        'Avec α=β=1 (prior uniforme), si tu observes 7 faces sur 10 lancers, quel est le mode postérieur ?',
        'Que te dit l\'intervalle de crédibilité à 95 % qu\'un intervalle de confiance fréquentiste ne dit pas ?',
        'Si α < 1, la densité tend vers ∞ en 0 et 1. Que croit ce prior sur θ ?',
      ],
      breaks: [
        'Pour α < 1, la densité → ∞ en x=0,1 (prior en U). Le tracé commence à x=0,001 pour éviter l\'infini.',
        'Le prior Beta est conjugué à la vraisemblance binomiale — c\'est une propriété spéciale, pas générale.',
        'Avec n=0 données, le postérieur = prior. La règle de Laplace ajoute 1 au numérateur et 2 au dénominateur.',
      ],
      derive: [
        'Mise à jour bayésienne (conjugué Beta-Binomial).',
        'Moyenne postérieure (règle de Laplace pour α=β=1).',
        'Fonction de répartition Beta pour des paramètres entiers (identité de queue binomiale).',
        'Beta(a,a) est symétrique autour de 0,5, donc sa médiane = 0,5 pour tout a > 0.',
      ],
      research: {
        questions: [
          'Quelle est la différence entre un intervalle de crédibilité et un intervalle de confiance fréquentiste ?',
          'Comment choisirais-tu α et β pour encoder un prior que θ est probablement proche de 0,3 ?',
        ],
        challenge: 'Étends au modèle Beta-Négatif-Binomial : au lieu d\'un n fixe, observe jusqu\'à k succès. Quel est le postérieur ?',
      },
      notePlaceholder: 'Comment la forme du prior change-t-elle à mesure que tu ajoutes plus de données …',
    },
    es: {
      predict: [
        'Con α=β=1 (prior uniforme), si ves 7 caras en 10 lanzamientos, ¿cuál es la media posterior?',
        '¿Qué te dice el intervalo de credibilidad del 95 % que un intervalo de confianza frecuentista no dice?',
        'Si α < 1, la densidad tiende a ∞ en 0 y 1. ¿Qué cree este prior sobre θ?',
      ],
      breaks: [
        'Para α < 1, la densidad → ∞ en x=0,1 (prior en forma de U). La gráfica empieza en x=0,001 para evitar infinito.',
        'El prior Beta es conjugado de la verosimilitud binomial — esta es una propiedad especial, no general.',
        'Con n=0 datos, posterior = prior. La regla de Laplace añade 1 al numerador y 2 al denominador.',
      ],
      derive: [
        'Actualización bayesiana (conjugado Beta-Binomial).',
        'Media posterior (regla de Laplace para α=β=1).',
        'FDP Beta para parámetros enteros (identidad de la cola binomial).',
        'Beta(a,a) es simétrica alrededor de 0,5, por lo que su mediana = 0,5 para todo a > 0.',
      ],
      research: {
        questions: [
          '¿Cuál es la diferencia entre un intervalo de credibilidad y un intervalo de confianza frecuentista?',
          '¿Cómo elegirías α y β para codificar un prior que cree que θ probablemente está cerca de 0,3?',
        ],
        challenge: 'Extiende al modelo Beta-Negativo-Binomial: en lugar de n fijo, observa hasta k éxitos. ¿Cuál es el posterior?',
      },
      notePlaceholder: 'Cómo cambia la forma del prior a medida que añades más datos …',
    },
    nl: {
      predict: [
        'Met α=β=1 (uniforme prior): als je 7 koppen bij 10 worpen ziet, wat is dan het posterieure gemiddelde?',
        'Wat vertelt het 95 %-geloofwaardigheidsinterval je dat een frequentistisch betrouwbaarheidsinterval niet vertelt?',
        'Als α < 1, gaat de dichtheid naar ∞ bij 0 en 1. Wat gelooft deze prior over θ?',
      ],
      breaks: [
        'Voor α < 1 gaat de dichtheid → ∞ bij x=0,1 (U-vormige prior). De grafiek begint bij x=0,001 om oneindigheid te vermijden.',
        'De Beta-prior is geconjugeerd aan de binomiale aannemelijkheid — dit is een speciale eigenschap, niet algemeen.',
        'Met n=0 data is posterior = prior. De Laplace-regel voegt 1 toe aan teller en 2 aan noemer.',
      ],
      derive: [
        'Bayesiaanse update (Beta-Binomiaal conjugaat).',
        'Posterieur gemiddelde (Laplace-regel voor α=β=1).',
        'Beta-CDF voor gehele parameters (binomiale staartidentiteit).',
        'Beta(a,a) is symmetrisch rond 0,5, dus de mediaan = 0,5 voor alle a > 0.',
      ],
      research: {
        questions: [
          'Wat is het verschil tussen een geloofwaardigheidsinterval en een frequentistisch betrouwbaarheidsinterval?',
          'Hoe kies je α en β om een prior te coderen die gelooft dat θ waarschijnlijk dicht bij 0,3 ligt?',
        ],
        challenge: 'Breid uit naar een Beta-Negatief-Binomiaal model: in plaats van vaste n, observeer tot k successen. Wat is het posterieur?',
      },
      notePlaceholder: 'Hoe verandert de priorvorm naarmate je meer data toevoegt …',
    },
  },

  'central-limit': {
    de: {
      predict: [
        'Für einen fairen Würfel (μ=3,5, σ≈1,71): Was ist der Standardfehler für n=36 Würfe?',
        'Werden Stichprobenmittelwerte einer Cauchy-Verteilung jemals glockenförmig aussehen?',
        'Welche Verteilung braucht weniger Stichproben, um „normal auszusehen" — Gleichverteilung oder Exponentialverteilung?',
      ],
      breaks: [
        'Cauchy hat keinen endlichen Erwartungswert oder keine endliche Varianz; der ZGS gilt nicht.',
        'Schwerswänzige Verteilungen (Pareto α<2) konvergieren zu nicht-Gauß\'schen stabilen Gesetzen.',
        'Der ZGS ist ein asymptotisches Resultat; die Konvergenzrate hängt von der Verteilung ab.',
        'Das Histogramm-Erscheinungsbild ist empfindlich gegenüber der Binanzahl; Ränder können falsch dargestellt werden.',
      ],
      derive: [
        'X₁,…,Xn unabhängig und identisch verteilt, Mittelwert μ, Varianz σ². Durch Linearität.',
        'ZGS: standardisiertes Mittel konvergiert in Verteilung.',
        'Cauchy: Summe von n Cauchy(0,γ) ist Cauchy(0,nγ), also X̄~Cauchy(0,γ) — schrumpft nicht.',
      ],
      research: {
        questions: [
          'Warum gilt der ZGS speziell für die Cauchy-Verteilung nicht?',
          'Wie viele Stichproben n werden benötigt, bis die Exponentialverteilung „normal aussieht"?',
        ],
        challenge: 'Verwende die charakteristische Funktion φ(t)=E[e^{itX}], um zu beweisen, dass √n(X̄−μ)/σ →^d N(0,1) bei endlicher Varianz.',
      },
      notePlaceholder: 'Warum „glättet" das Mitteln nicht-normale Verteilungen?',
    },
    fr: {
      predict: [
        'Pour un dé équitable (μ=3,5, σ≈1,71) : quel est l\'erreur standard pour n=36 lancers ?',
        'Les moyennes d\'échantillons d\'une distribution de Cauchy auront-elles jamais l\'air de cloches ?',
        'Quelle distribution a besoin de moins d\'échantillons pour « sembler normale » — uniforme ou exponentielle ?',
      ],
      breaks: [
        'Cauchy n\'a pas de moyenne finie ni de variance finie ; le TCL ne s\'applique pas.',
        'Les distributions à queues lourdes (Pareto α<2) convergent vers des lois stables non gaussiennes.',
        'Le TCL est un résultat asymptotique ; la vitesse de convergence dépend de la distribution.',
        'L\'aspect de l\'histogramme est sensible au nombre de classes ; les queues peuvent être mal représentées.',
      ],
      derive: [
        'X₁,…,Xn iid, moyenne μ, variance σ². Par linéarité.',
        'TCL : la moyenne standardisée converge en distribution.',
        'Cauchy : la somme de n Cauchy(0,γ) est Cauchy(0,nγ), donc X̄~Cauchy(0,γ) — ne rétrécit pas.',
      ],
      research: {
        questions: [
          'Pourquoi le TCL échoue-t-il spécifiquement pour la distribution de Cauchy ?',
          'Combien d\'échantillons n sont nécessaires avant que la distribution exponentielle « semble normale » ?',
        ],
        challenge: 'Utilise la fonction caractéristique φ(t)=E[e^{itX}] pour prouver que √n(X̄−μ)/σ →^d N(0,1) sous variance finie.',
      },
      notePlaceholder: 'Pourquoi la moyenne « lisse-t-elle » les distributions non normales ?',
    },
    es: {
      predict: [
        'Para un dado justo (μ=3,5, σ≈1,71): ¿cuál es el error estándar para n=36 tiradas?',
        '¿Las medias muestrales de una distribución de Cauchy alguna vez parecerán una campana?',
        '¿Qué distribución necesita menos muestras para "parecer normal" — uniforme o exponencial?',
      ],
      breaks: [
        'Cauchy no tiene media ni varianza finita; el TCL no se aplica.',
        'Las distribuciones de cola pesada (Pareto α<2) convergen a leyes estables no gaussianas.',
        'El TCL es un resultado asintótico; la tasa de convergencia depende de la distribución.',
        'La apariencia del histograma es sensible al número de clases; las colas pueden estar mal representadas.',
      ],
      derive: [
        'X₁,…,Xn iid, media μ, varianza σ². Por linealidad.',
        'TCL: la media estandarizada converge en distribución.',
        'Cauchy: la suma de n Cauchy(0,γ) es Cauchy(0,nγ), por lo que X̄~Cauchy(0,γ) — no se encoge.',
      ],
      research: {
        questions: [
          '¿Por qué el TCL falla específicamente para la distribución de Cauchy?',
          '¿Cuántas muestras n se necesitan antes de que la distribución exponencial "parezca normal"?',
        ],
        challenge: 'Usa la función característica φ(t)=E[e^{itX}] para demostrar que √n(X̄−μ)/σ →^d N(0,1) bajo varianza finita.',
      },
      notePlaceholder: '¿Por qué el promedio "suaviza" las distribuciones no normales?',
    },
    nl: {
      predict: [
        'Voor een eerlijke dobbelsteen (μ=3,5, σ≈1,71): wat is de standaardfout voor n=36 worpen?',
        'Zullen steekproefgemiddelden van een Cauchy-verdeling ooit klokvormig lijken?',
        'Welke verdeling heeft minder steekproeven nodig om "normaal te lijken" — uniform of exponentieel?',
      ],
      breaks: [
        'Cauchy heeft geen eindige verwachting of variantie; de CVS is niet van toepassing.',
        'Zwaargestaarte verdelingen (Pareto α<2) convergeren naar niet-Gaussiaanse stabiele wetten.',
        'De CVS is een asymptotisch resultaat; de convergentiesnelheid hangt af van de verdeling.',
        'Het histogramuiterlijk is gevoelig voor het aantal klassen; staarten kunnen verkeerd worden weergegeven.',
      ],
      derive: [
        'X₁,…,Xn i.i.v., gemiddelde μ, variantie σ². Door lineariteit.',
        'CVS: het gestandaardiseerde gemiddelde convergeert in verdeling.',
        'Cauchy: som van n Cauchy(0,γ) is Cauchy(0,nγ), dus X̄~Cauchy(0,γ) — krimpt niet.',
      ],
      research: {
        questions: [
          'Waarom faalt de CVS specifiek voor de Cauchy-verdeling?',
          'Hoeveel steekproeven n zijn nodig voordat de exponentiële verdeling "normaal lijkt"?',
        ],
        challenge: 'Gebruik de karakteristieke functie φ(t)=E[e^{itX}] om te bewijzen dat √n(X̄−μ)/σ →^d N(0,1) bij eindige variantie.',
      },
      notePlaceholder: 'Waarom "gladstrijkt" het middelen niet-normale verdelingen?',
    },
  },

  'information-theory': {
    de: {
      predict: [
        'Eine faire Münze hat eine Entropie von 1 Bit. Wie groß ist die Entropie einer verzerrten Münze mit p=0,9?',
        'Wenn P=(½,½) und Q=(¼,¾), ist KL(P‖Q) gleich KL(Q‖P)?',
        'Shannon-Hartley bei SNR=63: C = B·log₂(64) = ? Bit/s.',
      ],
      breaks: [
        'Die KL-Divergenz ist nicht symmetrisch: KL(P‖Q) ≠ KL(Q‖P) im Allgemeinen.',
        'Wenn Q[i]=0 und P[i]>0, ist KL(P‖Q) = Unendlich (P weist positive Wahrscheinlichkeit zu, wo Q null zuweist).',
        'Die Shannon-Entropie setzt unabhängige Ergebnisse voraus. Die Korrelationsstruktur ändert dies.',
      ],
      derive: [
        'Shannon-Entropie (alle Logarithmen zur Basis 2 = Bits).',
        'Maximale Entropie: Gleichverteilung H = log₂(n).',
        'KL-Divergenz (relative Entropie, asymmetrisch).',
        'Shannon-Hartley-Theorem (additiver weißer Gauß\'scher Rauschkanal).',
        'Binäre Entropiefunktion.',
      ],
      research: {
        questions: [
          'Shannon (1948) definierte die Kapazität als maximale gegenseitige Information. Was ist gegenseitige Information?',
          'Warum taucht die KL-Divergenz in der Verlustfunktion des variationalen Autoencoders (VAE) auf?',
        ],
        challenge: 'Berechne die gegenseitige Information I(X;Y) = H(X) + H(Y) - H(X,Y) für einen binären symmetrischen Kanal mit Übergangswahrscheinlichkeit 0,1.',
      },
      notePlaceholder: 'Warum wird die Entropie durch die Gleichverteilung maximiert …',
    },
    fr: {
      predict: [
        'Une pièce équitable a une entropie de 1 bit. Quelle est l\'entropie d\'une pièce biaisée avec p=0,9 ?',
        'Si P=(½,½) et Q=(¼,¾), est-ce que KL(P‖Q) est égal à KL(Q‖P) ?',
        'Shannon-Hartley pour SNR=63 : C = B·log₂(64) = ? bits/s.',
      ],
      breaks: [
        'La divergence KL n\'est pas symétrique : KL(P‖Q) ≠ KL(Q‖P) en général.',
        'Si Q[i]=0 et P[i]>0, KL(P‖Q) = Infini (P assigne une probabilité positive là où Q en assigne zéro).',
        'L\'entropie de Shannon suppose des résultats indépendants. La structure de corrélation change les choses.',
      ],
      derive: [
        'Entropie de Shannon (tous les logarithmes en base 2 = bits).',
        'Entropie maximale : distribution uniforme H = log₂(n).',
        'Divergence KL (entropie relative, asymétrique).',
        'Théorème de Shannon-Hartley (canal gaussien blanc additif).',
        'Fonction d\'entropie binaire.',
      ],
      research: {
        questions: [
          'Shannon (1948) a défini la capacité comme l\'information mutuelle maximale. Qu\'est-ce que l\'information mutuelle ?',
          'Pourquoi la divergence KL apparaît-elle dans la fonction de perte de l\'auto-encodeur variationnel (VAE) ?',
        ],
        challenge: 'Calcule l\'information mutuelle I(X;Y) = H(X) + H(Y) - H(X,Y) pour un canal binaire symétrique de probabilité de croisement 0,1.',
      },
      notePlaceholder: 'Pourquoi l\'entropie est-elle maximisée par la distribution uniforme …',
    },
    es: {
      predict: [
        'Una moneda justa tiene entropía de 1 bit. ¿Cuál es la entropía de una moneda sesgada con p=0,9?',
        'Si P=(½,½) y Q=(¼,¾), ¿es KL(P‖Q) igual a KL(Q‖P)?',
        'Shannon-Hartley con SNR=63: C = B·log₂(64) = ? bits/s.',
      ],
      breaks: [
        'La divergencia KL no es simétrica: KL(P‖Q) ≠ KL(Q‖P) en general.',
        'Si Q[i]=0 y P[i]>0, KL(P‖Q) = Infinito (P asigna probabilidad positiva donde Q asigna cero).',
        'La entropía de Shannon asume resultados independientes. La estructura de correlación cambia las cosas.',
      ],
      derive: [
        'Entropía de Shannon (todos los logaritmos en base 2 = bits).',
        'Entropía máxima: distribución uniforme H = log₂(n).',
        'Divergencia KL (entropía relativa, asimétrica).',
        'Teorema de Shannon-Hartley (canal gaussiano blanco aditivo).',
        'Función de entropía binaria.',
      ],
      research: {
        questions: [
          'Shannon (1948) definió la capacidad como la información mutua máxima. ¿Qué es la información mutua?',
          '¿Por qué la divergencia KL aparece en la función de pérdida del autocodificador variacional (VAE)?',
        ],
        challenge: 'Calcula la información mutua I(X;Y) = H(X) + H(Y) - H(X,Y) para un canal binario simétrico con probabilidad de cruce 0,1.',
      },
      notePlaceholder: '¿Por qué la entropía se maximiza con la distribución uniforme …',
    },
    nl: {
      predict: [
        'Een eerlijke munt heeft entropie van 1 bit. Wat is de entropie van een partijdige munt met p=0,9?',
        'Als P=(½,½) en Q=(¼,¾), is KL(P‖Q) dan gelijk aan KL(Q‖P)?',
        'Shannon-Hartley bij SNR=63: C = B·log₂(64) = ? bits/s.',
      ],
      breaks: [
        'KL-divergentie is niet symmetrisch: KL(P‖Q) ≠ KL(Q‖P) in het algemeen.',
        'Als Q[i]=0 en P[i]>0, is KL(P‖Q) = Oneindig (P kent positieve kans toe waar Q nul toekent).',
        'Shannon-entropie veronderstelt onafhankelijke uitkomsten. Correlatiestructuur verandert dit.',
      ],
      derive: [
        'Shannon-entropie (alle logaritmen basis 2 = bits).',
        'Maximale entropie: uniforme verdeling H = log₂(n).',
        'KL-divergentie (relatieve entropie, asymmetrisch).',
        'Theorema van Shannon-Hartley (additief wit Gaussiaans ruiskanaal).',
        'Binaire entropiefunctie.',
      ],
      research: {
        questions: [
          'Shannon (1948) definieerde capaciteit als de maximale wederzijdse informatie. Wat is wederzijdse informatie?',
          'Waarom verschijnt KL-divergentie in de verliesfunctie van de variationele autoencoder (VAE)?',
        ],
        challenge: 'Bereken de wederzijdse informatie I(X;Y) = H(X) + H(Y) - H(X,Y) voor een binair symmetrisch kanaal met overgangskanswaarschijnlijkheid 0,1.',
      },
      notePlaceholder: 'Waarom wordt entropie gemaximaliseerd door de uniforme verdeling …',
    },
  },

  'markov-chains': {
    de: {
      predict: [
        'Setze p=q=0,5. Was ist λ₂? Was bedeutet λ₂=0 für die Mischgeschwindigkeit?',
        'Setze p=0,6, q=0,6 (p+q=1,2). Welches Vorzeichen hat λ₂? Mischt die Kette trotzdem?',
        'Verwende p=0,3, q=0,4. Nach k=4 Schritten TV(4)≤0,01 — überprüfe im Ausgabefeld.',
      ],
      breaks: [
        'Nicht-symmetrisches P: jacobiEigen benötigt symmetrische Eingabe. Stattdessen geschlossene Form verwendet.',
        'Periodische Ketten (λ₂=−1): Mischzeit verwendet |λ₂|, nicht λ₂.',
        'Für n>2 Zustände: λ₂ hat keine einfache geschlossene Form; Potenziteration wird verwendet.',
      ],
      derive: [
        'Stationarität πP=π → π₀(1-p)+π₁q=π₀ → π₀=q/(p+q).',
        'Char. Pol. von P: Wurzeln λ₁=1 (immer), λ₂=1-p-q (geschlossene Form).',
        'TV(k)=|λ₂|^k·max(π₀,π₁): exakte Formel für 2-Zustands-Ketten.',
      ],
      research: {
        questions: [
          'Was ist der Zusammenhang zwischen der Spektrallücke und der Mischzeit?',
          'Wie beeinflusst die „träge" Kette P\'=(I+P)/2 λ₂ und das Mischen?',
        ],
        challenge: 'Leite TV(k)=|λ₂|^k·max(π₀,π₁) aus der Spektralzerlegung von P^k her.',
      },
      notePlaceholder: 'Warum bestimmt λ₂ = 1-p-q die Mischgeschwindigkeit?',
    },
    fr: {
      predict: [
        'Pose p=q=0,5. Quelle est λ₂ ? Que signifie λ₂=0 pour la vitesse de mélange ?',
        'Pose p=0,6, q=0,6 (p+q=1,2). Quel est le signe de λ₂ ? La chaîne se mélange-t-elle quand même ?',
        'Utilise p=0,3, q=0,4. Après k=4 étapes TV(4)≤0,01 — confirme dans l\'affichage.',
      ],
      breaks: [
        'P non symétrique : jacobiEigen nécessite une entrée symétrique. Forme fermée utilisée à la place.',
        'Chaînes périodiques (λ₂=−1) : le temps de mélange utilise |λ₂|, pas λ₂.',
        'Pour n>2 états : λ₂ n\'a pas de forme fermée simple ; la méthode de la puissance est utilisée.',
      ],
      derive: [
        'Stationnarité πP=π → π₀(1-p)+π₁q=π₀ → π₀=q/(p+q).',
        'Polynôme caractéristique de P : racines λ₁=1 (toujours), λ₂=1-p-q (forme fermée).',
        'TV(k)=|λ₂|^k·max(π₀,π₁) : formule exacte pour les chaînes à 2 états.',
      ],
      research: {
        questions: [
          'Quel est le lien entre l\'écart spectral et le temps de mélange ?',
          'Comment la chaîne « paresseuse » P\'=(I+P)/2 affecte-t-elle λ₂ et le mélange ?',
        ],
        challenge: 'Dérive TV(k)=|λ₂|^k·max(π₀,π₁) à partir de la décomposition spectrale de P^k.',
      },
      notePlaceholder: 'Pourquoi λ₂ = 1-p-q détermine-t-il la vitesse de mélange ?',
    },
    es: {
      predict: [
        'Establece p=q=0,5. ¿Cuál es λ₂? ¿Qué significa λ₂=0 para la velocidad de mezcla?',
        'Establece p=0,6, q=0,6 (p+q=1,2). ¿Qué signo tiene λ₂? ¿La cadena sigue mezclando?',
        'Usa p=0,3, q=0,4. Después de k=4 pasos TV(4)≤0,01 — confírmalo en la lectura.',
      ],
      breaks: [
        'P no simétrico: jacobiEigen requiere entrada simétrica. Se usa forma cerrada en su lugar.',
        'Cadenas periódicas (λ₂=−1): el tiempo de mezcla usa |λ₂|, no λ₂.',
        'Para n>2 estados: λ₂ no tiene forma cerrada simple; se usa iteración de potencias.',
      ],
      derive: [
        'Estacionariedad πP=π → π₀(1-p)+π₁q=π₀ → π₀=q/(p+q).',
        'Polinomio característico de P: raíces λ₁=1 (siempre), λ₂=1-p-q (forma cerrada).',
        'TV(k)=|λ₂|^k·max(π₀,π₁): fórmula exacta para cadenas de 2 estados.',
      ],
      research: {
        questions: [
          '¿Cuál es la relación entre la brecha espectral y el tiempo de mezcla?',
          '¿Cómo afecta la cadena "perezosa" P\'=(I+P)/2 a λ₂ y a la mezcla?',
        ],
        challenge: 'Deriva TV(k)=|λ₂|^k·max(π₀,π₁) a partir de la descomposición espectral de P^k.',
      },
      notePlaceholder: '¿Por qué λ₂ = 1-p-q determina la velocidad de mezcla?',
    },
    nl: {
      predict: [
        'Stel p=q=0,5 in. Wat is λ₂? Wat betekent λ₂=0 voor de mengsnelheid?',
        'Stel p=0,6, q=0,6 (p+q=1,2) in. Welk teken heeft λ₂? Mengt de keten toch?',
        'Gebruik p=0,3, q=0,4. Na k=4 stappen TV(4)≤0,01 — bevestig in de weergave.',
      ],
      breaks: [
        'Niet-symmetrisch P: jacobiEigen vereist symmetrische invoer. Gesloten vorm wordt gebruikt.',
        'Periodieke ketens (λ₂=−1): mengtijd gebruikt |λ₂|, niet λ₂.',
        'Voor n>2 toestanden: λ₂ heeft geen eenvoudige gesloten vorm; machtsherhaling wordt gebruikt.',
      ],
      derive: [
        'Stationariteit πP=π → π₀(1-p)+π₁q=π₀ → π₀=q/(p+q).',
        'Karakteristiek polynoom van P: wortels λ₁=1 (altijd), λ₂=1-p-q (gesloten vorm).',
        'TV(k)=|λ₂|^k·max(π₀,π₁): exacte formule voor 2-toestandsketens.',
      ],
      research: {
        questions: [
          'Wat is de relatie tussen de spectraalhiaat en de mengtijd?',
          'Hoe beïnvloedt de "luie" keten P\'=(I+P)/2 λ₂ en het mengen?',
        ],
        challenge: 'Leid TV(k)=|λ₂|^k·max(π₀,π₁) af uit de spectrale ontbinding van P^k.',
      },
      notePlaceholder: 'Waarom bepaalt λ₂ = 1-p-q de mengsnelheid?',
    },
  },

  'random-walk': {
    de: {
      predict: [
        'Ein Wanderer startet bei k=50 von N=100. Vergleiche E[T] mit einem Start bei k=10.',
        'Verdopple die Schritte von 100 auf 400. Um welchen Faktor steigt σ = √n?',
        'Für k=10, N=100: Was sind P(Gewinn) und E[T]? Überprüfe gegen k/N und k(N−k).',
      ],
      breaks: [
        'Nur diskrete ±1-Schritte; Lévy-Flüge erzeugen anomale Diffusion.',
        'Kein Drift: eine verzerrte Zufallsbewegung ändert P(Gewinn).',
        'Die CLT-Näherung E[|X|] ≈ √(2n/π) hat endliche-n-Korrekturen.',
        '2D-Zufallsbewegung ist rekurrent (Pólya 1921); 3D-Zufallsbewegung ist transient.',
      ],
      derive: [
        'E[Xₙ²] = Σ E[ξᵢ²] + 2Σᵢ<ⱼ E[ξᵢξⱼ] = n (Kreuzterme verschwinden durch Unabhängigkeit).',
        'Exakt: P(Xₙ=k) = C(n,(n+k)/2)/2ⁿ; E[|Xₙ|] = n·C(n,n/2)/2ⁿ.',
        'Spielerruine: h(k)=P(N erreichen) erfüllt h(k)=½h(k+1)+½h(k-1) → h(k)=k/N.',
        'E[T]=k(N−k) aus der Fundamentalmatrix (I−Q)⁻¹·1.',
      ],
      research: {
        questions: [
          'Warum skaliert σ wie √n (nicht n)? Was sagt das über Diffusion aus?',
          'Was ändert sich, wenn der Wanderer verzerrt ist (p≠½)?',
        ],
        challenge: 'Überprüfe, dass die 2D-Zufallsbewegung rekurrent ist, indem du das Pólya-Theorem verwendest.',
      },
      notePlaceholder: 'Warum skaliert E[|X|] anders als E[X²]?',
    },
    fr: {
      predict: [
        'Un marcheur démarre à k=50 sur N=100. Compare E[T] avec un départ à k=10.',
        'Double les pas de 100 à 400. Par quel facteur σ = √n augmente-t-il ?',
        'Pour k=10, N=100 : quels sont P(gagner) et E[T] ? Vérifie contre k/N et k(N−k).',
      ],
      breaks: [
        'Uniquement des pas discrets ±1 ; les vols de Lévy donnent une diffusion anormale.',
        'Pas de dérive : une marche biaisée change P(gagner).',
        'L\'approximation TCL E[|X|] ≈ √(2n/π) a des corrections pour n fini.',
        'La marche aléatoire 2D est récurrente (Pólya 1921) ; la marche 3D est transiente.',
      ],
      derive: [
        'E[Xₙ²] = Σ E[ξᵢ²] + 2Σᵢ<ⱼ E[ξᵢξⱼ] = n (les termes croisés s\'annulent par indépendance).',
        'Exact : P(Xₙ=k) = C(n,(n+k)/2)/2ⁿ ; E[|Xₙ|] = n·C(n,n/2)/2ⁿ.',
        'Ruine du joueur : h(k)=P(atteindre N) satisfait h(k)=½h(k+1)+½h(k-1) → h(k)=k/N.',
        'E[T]=k(N−k) à partir de la matrice fondamentale (I−Q)⁻¹·1.',
      ],
      research: {
        questions: [
          'Pourquoi σ évolue-t-il comme √n (et non n) ? Qu\'est-ce que cela dit sur la diffusion ?',
          'Qu\'est-ce qui change si le marcheur est biaisé (p≠½) ?',
        ],
        challenge: 'Vérifie que la marche aléatoire 2D est récurrente en utilisant le théorème de Pólya.',
      },
      notePlaceholder: 'Pourquoi E[|X|] évolue-t-il différemment de E[X²] ?',
    },
    es: {
      predict: [
        'Un caminante comienza en k=50 de N=100. Compara E[T] con empezar en k=10.',
        'Dobla los pasos de 100 a 400. ¿En qué factor aumenta σ = √n?',
        'Para k=10, N=100: ¿cuáles son P(ganar) y E[T]? Comprueba contra k/N y k(N−k).',
      ],
      breaks: [
        'Solo pasos discretos ±1; los vuelos de Lévy dan difusión anómala.',
        'Sin deriva: un paseo sesgado cambia P(ganar).',
        'La aproximación del TCL E[|X|] ≈ √(2n/π) tiene correcciones para n finito.',
        'El paseo aleatorio 2D es recurrente (Pólya 1921); el paseo 3D es transitorio.',
      ],
      derive: [
        'E[Xₙ²] = Σ E[ξᵢ²] + 2Σᵢ<ⱼ E[ξᵢξⱼ] = n (los términos cruzados se anulan por independencia).',
        'Exacto: P(Xₙ=k) = C(n,(n+k)/2)/2ⁿ; E[|Xₙ|] = n·C(n,n/2)/2ⁿ.',
        'Ruina del jugador: h(k)=P(alcanzar N) satisface h(k)=½h(k+1)+½h(k-1) → h(k)=k/N.',
        'E[T]=k(N−k) a partir de la matriz fundamental (I−Q)⁻¹·1.',
      ],
      research: {
        questions: [
          '¿Por qué σ escala como √n (no n)? ¿Qué dice esto sobre la difusión?',
          '¿Qué cambia si el caminante está sesgado (p≠½)?',
        ],
        challenge: 'Verifica que el paseo aleatorio 2D es recurrente usando el teorema de Pólya.',
      },
      notePlaceholder: '¿Por qué E[|X|] escala de forma diferente a E[X²]?',
    },
    nl: {
      predict: [
        'Een wandelaar begint bij k=50 van N=100. Vergelijk E[T] met starten bij k=10.',
        'Verdubbel de stappen van 100 naar 400. Met welke factor neemt σ = √n toe?',
        'Voor k=10, N=100: wat zijn P(winnen) en E[T]? Controleer tegen k/N en k(N−k).',
      ],
      breaks: [
        'Alleen discrete ±1-stappen; Lévy-vluchten geven anomale diffusie.',
        'Geen drift: een bevooroordeelde wandeling verandert P(winnen).',
        'De CVS-benadering E[|X|] ≈ √(2n/π) heeft eindige-n-correcties.',
        '2D willekeurige wandeling is recurrent (Pólya 1921); 3D is transiënt.',
      ],
      derive: [
        'E[Xₙ²] = Σ E[ξᵢ²] + 2Σᵢ<ⱼ E[ξᵢξⱼ] = n (kruistermen verdwijnen door onafhankelijkheid).',
        'Exact: P(Xₙ=k) = C(n,(n+k)/2)/2ⁿ; E[|Xₙ|] = n·C(n,n/2)/2ⁿ.',
        'Gokkerruïne: h(k)=P(N bereiken) voldoet aan h(k)=½h(k+1)+½h(k-1) → h(k)=k/N.',
        'E[T]=k(N−k) uit de fundamentele matrix (I−Q)⁻¹·1.',
      ],
      research: {
        questions: [
          'Waarom schaalt σ als √n (niet n)? Wat zegt dit over diffusie?',
          'Wat verandert er als de wandelaar bevooroordeeld is (p≠½)?',
        ],
        challenge: 'Verifieer dat de 2D willekeurige wandeling recurrent is met behulp van het theorema van Pólya.',
      },
      notePlaceholder: 'Waarom schaalt E[|X|] anders dan E[X²]?',
    },
  },

  'inequality': {
    de: {
      predict: [
        'Eine vollkommen gleiche Verteilung hat Gini = 0 und Lorenz(p) = p.',
        'Die Gleichverteilung hat Gini = 1/3; die Exponentialverteilung hat Gini = 0,5.',
      ],
      breaks: [
        'Nur drei parametrische Verteilungen; echte Einkommensdaten sind komplexer.',
        'Keine Haushaltsgrößenanpassung oder Kaufkraftparität.',
      ],
      derive: [
        'Für eine Pareto-Verteilung mit Form alpha gilt Gini = 1/(2*alpha - 1).',
        'Für Gleichverteilung [0, b] gilt Lorenz(p) = p^2 und Gini = 1/3.',
        'Für die Exponentialverteilung gilt Lorenz(p) = p + (1-p)*ln(1-p) und Gini = 1/2.',
      ],
      research: {
        questions: [
          'Warum ist die Lorenz-Kurve immer konvex?',
          'Wie hängt das Pareto-alpha mit der Schwanzlastigkeit der Einkommensverteilung zusammen?',
        ],
        challenge: 'Zeige, dass der Fehler der Trapezregel für den Gini durch 2*|zeta(-1/2)|*h^1.5 begrenzt ist.',
      },
      notePlaceholder: 'Wie wirkt sich eine Änderung des Pareto-alpha auf den Einkommensanteil der obersten 10 % aus?',
    },
    fr: {
      predict: [
        'Une distribution parfaitement égale a un Gini = 0 et Lorenz(p) = p.',
        'La distribution uniforme a un Gini = 1/3 ; l\'exponentielle a un Gini = 0,5.',
      ],
      breaks: [
        'Seulement trois distributions paramétriques ; les données réelles de revenus sont plus complexes.',
        'Pas d\'ajustement pour la taille des ménages ni de parité de pouvoir d\'achat.',
      ],
      derive: [
        'Pour une distribution de Pareto de paramètre alpha, Gini = 1/(2*alpha - 1).',
        'Pour une uniforme [0, b], Lorenz(p) = p^2 et Gini = 1/3.',
        'Pour l\'exponentielle, Lorenz(p) = p + (1-p)*ln(1-p) et Gini = 1/2.',
      ],
      research: {
        questions: [
          'Pourquoi la courbe de Lorenz est-elle toujours convexe ?',
          'Comment le paramètre alpha de Pareto est-il lié à la lourdeur de queue de la distribution des revenus ?',
        ],
        challenge: 'Montre que l\'erreur de la règle des trapèzes pour le Gini est bornée par 2*|zeta(-1/2)|*h^1.5.',
      },
      notePlaceholder: 'Comment le changement du paramètre alpha de Pareto affecte-t-il la part des revenus des 10 % les plus riches ?',
    },
    es: {
      predict: [
        'Una distribución perfectamente igualitaria tiene Gini = 0 y Lorenz(p) = p.',
        'La distribución uniforme tiene Gini = 1/3; la exponencial tiene Gini = 0,5.',
      ],
      breaks: [
        'Solo tres distribuciones paramétricas; los datos reales de ingresos son más complejos.',
        'Sin ajuste por tamaño del hogar ni paridad de poder adquisitivo.',
      ],
      derive: [
        'Para una distribución de Pareto con forma alpha, Gini = 1/(2*alpha - 1).',
        'Para uniforme [0, b], Lorenz(p) = p^2 y Gini = 1/3.',
        'Para la exponencial, Lorenz(p) = p + (1-p)*ln(1-p) y Gini = 1/2.',
      ],
      research: {
        questions: [
          '¿Por qué la curva de Lorenz es siempre convexa?',
          '¿Cómo se relaciona el alpha de Pareto con el peso de la cola de la distribución de ingresos?',
        ],
        challenge: 'Demuestra que el error de la regla del trapecio para el Gini está acotado por 2*|zeta(-1/2)|*h^1.5.',
      },
      notePlaceholder: '¿Cómo afecta cambiar el alpha de Pareto a la participación de ingresos del 10 % más rico?',
    },
    nl: {
      predict: [
        'Een volkomen gelijke verdeling heeft Gini = 0 en Lorenz(p) = p.',
        'Uniforme verdeling heeft Gini = 1/3; exponentiële heeft Gini = 0,5.',
      ],
      breaks: [
        'Slechts drie parametrische verdelingen; echte inkomensgegevens zijn complexer.',
        'Geen aanpassing voor huishoudgrootte of koopkrachtpariteit.',
      ],
      derive: [
        'Voor een Pareto-verdeling met vorm alpha geldt Gini = 1/(2*alpha - 1).',
        'Voor uniforme [0, b] geldt Lorenz(p) = p^2 en Gini = 1/3.',
        'Voor exponentieel geldt Lorenz(p) = p + (1-p)*ln(1-p) en Gini = 1/2.',
      ],
      research: {
        questions: [
          'Waarom is de Lorenz-curve altijd convex?',
          'Hoe verhoudt de Pareto-alpha zich tot de staartlastigheid van de inkomensverdeling?',
        ],
        challenge: 'Laat zien dat de fout van de trapeziumregel voor Gini begrensd is door 2*|zeta(-1/2)|*h^1.5.',
      },
      notePlaceholder: 'Hoe beïnvloedt het wijzigen van de Pareto-alpha het inkomstsaandeel van de rijkste 10 %?',
    },
  },

  'options-pricing': {
    de: {
      predict: [
        'Erhöhe σ von 20 % auf 40 %. Mehr als verdoppelt sich der Call-Preis? Warum erhöht Volatilität immer die Optionspreise?',
        'Setze S = K (am Geld). Wie beeinflusst eine Erhöhung von T Call- und Put-Preise symmetrisch?',
        'Mit r = 0: Was passiert mit der Beziehung zwischen Call- und Put-Preisen, wenn S = K?',
      ],
      breaks: [
        'Setzt konstante Volatilität voraus: reale Märkte zeigen ein „Volatilitätslächeln".',
        'Nur europäische Ausübung: amerikanische Optionen erfordern andere Methoden.',
        'Log-normaler Preisprozess: Fettschwänze und Sprünge werden ignoriert.',
        'Kontinuierlicher Handel, keine Dividenden, konstanter risikofreier Zinssatz angenommen.',
      ],
      derive: [
        'Annahme: S folgt geometrischer Brownscher Bewegung: dS = μS dt + σS dW.',
        'Mit dem Itô-Lemma erfüllt der Optionspreis V(S,t) die Black-Scholes-PDE.',
        'Randbedingung für Call: C(S,T) = max(S−K,0). Lösung über risikoneutrale Bepreisung.',
        'Unter risikoneutralem Maß: C = e^{−rT}·E[max(S_T−K,0)].',
        'Erwartungswert auswerten: C = S·Φ(d₁) − K·e^{−rT}·Φ(d₂). Put-Preis folgt aus Put-Call-Parität.',
      ],
      research: {
        questions: [
          'Warum berechnet die Black-Scholes-Formel Optionspreise unabhängig von der erwarteten Rendite μ?',
          'Wie unterscheidet sich implizite Volatilität von historischer Volatilität, und was zeigt die Volatilitätsfläche?',
        ],
        challenge: 'Leite Put-Call-Parität C − P = S − K·e^{−rT} aus einem No-Arbitrage-Argument mit zwei Portfolios her.',
      },
      notePlaceholder: 'Warum erhöht höhere Volatilität sowohl Call- als auch Put-Preise?',
    },
    fr: {
      predict: [
        'Augmente σ de 20 % à 40 %. Le prix du call fait-il plus que doubler ? Pourquoi la volatilité augmente-t-elle toujours les prix des options ?',
        'Pose S = K (à la monnaie). Comment l\'augmentation de T affecte-t-elle symétriquement les prix des calls et des puts ?',
        'Avec r = 0, que se passe-t-il pour la relation entre call et put quand S = K ?',
      ],
      breaks: [
        'Suppose une volatilité constante : les marchés réels montrent un « sourire de volatilité ».',
        'Exercice européen uniquement : les options américaines nécessitent des méthodes différentes.',
        'Processus log-normal : les queues épaisses et les sauts sont ignorés.',
        'Trading continu, pas de dividendes, taux sans risque constant supposés.',
      ],
      derive: [
        'Hypothèse : S suit un mouvement brownien géométrique : dS = μS dt + σS dW.',
        'Par le lemme d\'Itô, le prix de l\'option V(S,t) satisfait l\'EDP de Black-Scholes.',
        'Condition aux limites pour le call : C(S,T) = max(S−K,0). Solution par tarification risque-neutre.',
        'Sous la mesure risque-neutre : C = e^{−rT}·E[max(S_T−K,0)].',
        'Évaluer l\'espérance : C = S·Φ(d₁) − K·e^{−rT}·Φ(d₂). Le put suit de la parité call-put.',
      ],
      research: {
        questions: [
          'Pourquoi la formule de Black-Scholes évalue-t-elle les options indépendamment du rendement attendu μ ?',
          'Comment la volatilité implicite diffère-t-elle de la volatilité historique, et que révèle la surface de volatilité ?',
        ],
        challenge: 'Dérive la parité call-put C − P = S − K·e^{−rT} à partir d\'un argument de non-arbitrage utilisant deux portefeuilles.',
      },
      notePlaceholder: 'Pourquoi une volatilité plus élevée augmente-t-elle les prix des calls et des puts ?',
    },
    es: {
      predict: [
        'Aumenta σ del 20 % al 40 %. ¿El precio del call se más que dobla? ¿Por qué la volatilidad siempre aumenta los precios de las opciones?',
        'Establece S = K (en el dinero). ¿Cómo afecta aumentar T simétricamente a los precios de call y put?',
        'Con r = 0, ¿qué ocurre con la relación entre call y put cuando S = K?',
      ],
      breaks: [
        'Asume volatilidad constante: los mercados reales muestran una "sonrisa de volatilidad".',
        'Solo ejercicio europeo: las opciones americanas requieren métodos distintos.',
        'Proceso log-normal: las colas gruesas y los saltos se ignoran.',
        'Se asume negociación continua, sin dividendos, tasa libre de riesgo constante.',
      ],
      derive: [
        'Supuesto: S sigue un movimiento browniano geométrico: dS = μS dt + σS dW.',
        'Por el lema de Itô, el precio de la opción V(S,t) satisface la EDP de Black-Scholes.',
        'Condición de contorno para el call: C(S,T) = max(S−K,0). Solución mediante valoración neutral al riesgo.',
        'Bajo la medida neutral al riesgo: C = e^{−rT}·E[max(S_T−K,0)].',
        'Evaluar la esperanza: C = S·Φ(d₁) − K·e^{−rT}·Φ(d₂). El put se obtiene de la paridad put-call.',
      ],
      research: {
        questions: [
          '¿Por qué la fórmula de Black-Scholes valora las opciones independientemente del rendimiento esperado μ?',
          '¿En qué se diferencia la volatilidad implícita de la histórica, y qué revela la superficie de volatilidad?',
        ],
        challenge: 'Deriva la paridad put-call C − P = S − K·e^{−rT} a partir de un argumento de no arbitraje usando dos carteras.',
      },
      notePlaceholder: '¿Por qué una mayor volatilidad aumenta tanto los precios de call como de put?',
    },
    nl: {
      predict: [
        'Verhoog σ van 20 % naar 40 %. Meer dan verdubbelt de callprijs? Waarom verhoogt volatiliteit altijd de optieprijzen?',
        'Stel S = K (at-the-money). Hoe beïnvloedt het verhogen van T call- en putprijzen symmetrisch?',
        'Met r = 0, wat gebeurt er met de relatie tussen call en put wanneer S = K?',
      ],
      breaks: [
        'Veronderstelt constante volatiliteit: echte markten tonen een "volatiliteitsglimlach".',
        'Alleen Europese uitoefening: Amerikaanse opties vereisen andere methoden.',
        'Log-normaal prijsproces: zware staarten en sprongen worden genegeerd.',
        'Continu handelen, geen dividenden, constante risicovrije rente verondersteld.',
      ],
      derive: [
        'Aanname: S volgt geometrische Brownse beweging: dS = μS dt + σS dW.',
        'Via het lemma van Itô voldoet de optieprijs V(S,t) aan de Black-Scholes-PDE.',
        'Randvoorwaarde voor call: C(S,T) = max(S−K,0). Oplossing via risiconeutrale waardering.',
        'Onder risiconeutrale maat: C = e^{−rT}·E[max(S_T−K,0)].',
        'Verwachting uitwerken: C = S·Φ(d₁) − K·e^{−rT}·Φ(d₂). Put volgt uit put-call-pariteit.',
      ],
      research: {
        questions: [
          'Waarom berekent de Black-Scholes-formule optieprijzen onafhankelijk van het verwachte rendement μ?',
          'Hoe verschilt impliciete volatiliteit van historische volatiliteit, en wat onthult het volatiliteitsoppervlak?',
        ],
        challenge: 'Leid put-call-pariteit C − P = S − K·e^{−rT} af uit een no-arbitrageargument met twee portefeuilles.',
      },
      notePlaceholder: 'Waarom verhoogt hogere volatiliteit zowel call- als putprijzen?',
    },
  },

  'auctions': {
    de: {
      predict: [
        'Was passiert mit b*(v) und E[R], wenn N → ∞?',
        'Warum ist Wahrheitsaussage eine dominante Strategie bei einer Zweitpreisauktion?',
        'Erhöht das Setzen eines Reservepreises immer den erwarteten Erlös?',
      ],
      breaks: [
        'Erlösäquivalenz bricht bei risikoaversen Bietern zusammen (Erstpreis erzielt mehr Erlös).',
        'Korrelierte private Werte machen die Standard-BNE-Formel ungültig.',
        'Bei asymmetrischen Bietern gilt das symmetrische BNE b*(v) nicht mehr.',
      ],
      derive: [
        'Symmetrisches BNE Erstpreis (gleichverteilt [0,1]).',
        'Erwarteter Erlös (Rangstatistiken, gleichverteilt [0,1]).',
        'Myerson virtueller Wert (gleichverteilt [0,1]).',
      ],
      research: {
        questions: [
          'Warum ist Wahrheitsaussage eine dominante Strategie bei Vickrey-Auktionen?',
          'Welche Annahmen macht das Erlösäquivalenztheorem?',
        ],
        challenge: 'Leite das symmetrische BNE b*(v) = (N−1)/N · v für die Erstpreis-Auktion mit gleichverteilten privaten Werten her.',
      },
      notePlaceholder: 'Wie verändert sich die optimale Gebotsstrategie, wenn N größer wird?',
    },
    fr: {
      predict: [
        'Que se passe-t-il avec b*(v) et E[R] quand N → ∞ ?',
        'Pourquoi dire la vérité est-il une stratégie dominante dans une enchère au deuxième prix ?',
        'Fixer un prix de réserve augmente-t-il toujours le revenu espéré ?',
      ],
      breaks: [
        'L\'équivalence des revenus s\'effondre avec des enchérisseurs averses au risque.',
        'Des valeurs privées corrélées invalident la formule BNE standard.',
        'Avec des enchérisseurs asymétriques, le BNE symétrique b*(v) ne s\'applique plus.',
      ],
      derive: [
        'BNE symétrique premier prix (uniforme [0,1]).',
        'Revenu espéré (statistiques d\'ordre, uniforme [0,1]).',
        'Valeur virtuelle de Myerson (uniforme [0,1]).',
      ],
      research: {
        questions: [
          'Pourquoi dire la vérité est-il une stratégie dominante dans les enchères de Vickrey ?',
          'Quelles hypothèses fait le théorème d\'équivalence des revenus ?',
        ],
        challenge: 'Dérive le BNE symétrique b*(v) = (N−1)/N · v pour l\'enchère au premier prix avec des valeurs privées uniformes.',
      },
      notePlaceholder: 'Comment la stratégie d\'enchère optimale change-t-elle à mesure que N augmente ?',
    },
    es: {
      predict: [
        '¿Qué ocurre con b*(v) y E[R] cuando N → ∞?',
        '¿Por qué decir la verdad es una estrategia dominante en una subasta de segundo precio?',
        '¿Establecer un precio de reserva siempre aumenta el ingreso esperado?',
      ],
      breaks: [
        'La equivalencia de ingresos se rompe con licitadores aversos al riesgo.',
        'Los valores privados correlacionados invalidan la fórmula BNE estándar.',
        'Con licitadores asimétricos, el BNE simétrico b*(v) ya no aplica.',
      ],
      derive: [
        'BNE simétrico primer precio (uniforme [0,1]).',
        'Ingreso esperado (estadísticas de orden, uniforme [0,1]).',
        'Valor virtual de Myerson (uniforme [0,1]).',
      ],
      research: {
        questions: [
          '¿Por qué decir la verdad es una estrategia dominante en las subastas de Vickrey?',
          '¿Qué supuestos hace el teorema de equivalencia de ingresos?',
        ],
        challenge: 'Deriva el BNE simétrico b*(v) = (N−1)/N · v para la subasta de primer precio con valores privados uniformes.',
      },
      notePlaceholder: '¿Cómo cambia la estrategia de puja óptima a medida que N aumenta?',
    },
    nl: {
      predict: [
        'Wat gebeurt er met b*(v) en E[R] wanneer N → ∞?',
        'Waarom is de waarheid zeggen een dominante strategie in een tweedeprijsveiling?',
        'Verhoogt het instellen van een reserveprijs altijd de verwachte opbrengst?',
      ],
      breaks: [
        'Opbrengstequivalentie breekt samen bij risicoaverse bieders.',
        'Gecorreleerde privéwaarden maken de standaard BNE-formule ongeldig.',
        'Met asymmetrische bieders geldt het symmetrische BNE b*(v) niet meer.',
      ],
      derive: [
        'Symmetrisch BNE eerste prijs (uniform [0,1]).',
        'Verwachte opbrengst (rangstatistieken, uniform [0,1]).',
        'Myerson virtuele waarde (uniform [0,1]).',
      ],
      research: {
        questions: [
          'Waarom is de waarheid zeggen een dominante strategie bij Vickrey-veilingen?',
          'Welke aannames maakt het opbrengstequivalentietheorema?',
        ],
        challenge: 'Leid het symmetrische BNE b*(v) = (N−1)/N · v af voor de eersteprijsveiling met uniform verdeelde privéwaarden.',
      },
      notePlaceholder: 'Hoe verandert de optimale biedstrategie naarmate N groter wordt?',
    },
  },

  'mechanism-design': {
    de: {
      predict: [
        'Mit n=2 Bietern und keinem Reservepreis: Was ist der erwartete Erlös?',
        'Warum ist der optimale Reservepreis p*=1/2 unabhängig von n?',
        'Übertrifft das Hinzufügen eines Bieters immer das Setzen des optimalen Reservepreises?',
      ],
      breaks: [
        'Setzt symmetrische IPV (unabhängige private Werte) aus U[0,1] voraus.',
        'Gilt nicht für korrelierte Werte, asymmetrische Bieter oder risikoaverse Akteure.',
        'Erlösäquivalenz gilt nur für symmetrische IPV-Szenarien.',
      ],
      derive: [
        'Virtueller Wert psi(v) = v - (1-F(v))/f(v) = v - (1-v)/1 = 2v-1 für U[0,1].',
        'Optimaler Reservepreis p*: psi(p*)=0 -> 2p*-1=0 -> p*=1/2.',
        'R_n(p) = n*Integral_p^1 (2v-1)*v^{n-1} dv (Dichte der höchsten Rangstatistik).',
        'Bulow-Klemperer: Ein weiterer Bieter ohne Reservepreis erzielt mehr Erlös als optimaler Reservepreis mit n-1 Bietern.',
      ],
      research: {
        questions: [
          'Warum verwendet Myerson virtuelle Werte statt tatsächlicher Werte?',
          'Wie ändert sich der optimale Mechanismus bei korrelierten Werten?',
        ],
        challenge: 'Beweise, dass R_n(0) = (n-1)/(n+1) für U[0,1] (erwartete zweithöchste Rangstatistik).',
      },
      notePlaceholder: 'Vergleiche R_3(0) mit R_2(0,5). Welcher ist größer?',
    },
    fr: {
      predict: [
        'Avec n=2 enchérisseurs et pas de réserve, quel est le revenu espéré ?',
        'Pourquoi le prix de réserve optimal p*=1/2 est-il indépendant de n ?',
        'Ajouter un enchérisseur bat-il toujours le prix de réserve optimal ?',
      ],
      breaks: [
        'Suppose IPV symétrique (valeurs privées indépendantes) de U[0,1].',
        'Ne s\'applique pas aux valeurs corrélées, aux enchérisseurs asymétriques ni aux agents averses au risque.',
        'L\'équivalence des revenus ne tient que pour les cadres IPV symétriques.',
      ],
      derive: [
        'Valeur virtuelle psi(v) = v - (1-F(v))/f(v) = v - (1-v)/1 = 2v-1 pour U[0,1].',
        'Réserve optimale p* : psi(p*)=0 -> 2p*-1=0 -> p*=1/2.',
        'R_n(p) = n*intégrale_p^1 (2v-1)*v^{n-1} dv (densité de la plus haute statistique d\'ordre).',
        'Bulow-Klemperer : ajouter un enchérisseur sans réserve rapporte plus que la réserve optimale avec n-1 enchérisseurs.',
      ],
      research: {
        questions: [
          'Pourquoi Myerson utilise-t-il des valeurs virtuelles plutôt que des valeurs réelles ?',
          'Comment le mécanisme optimal change-t-il avec des valeurs corrélées ?',
        ],
        challenge: 'Prouve que R_n(0) = (n-1)/(n+1) pour U[0,1] (espérance de la deuxième statistique d\'ordre la plus élevée).',
      },
      notePlaceholder: 'Compare R_3(0) avec R_2(0,5). Lequel est le plus grand ?',
    },
    es: {
      predict: [
        'Con n=2 licitadores y sin reserva, ¿cuál es el ingreso esperado?',
        '¿Por qué el precio de reserva óptimo p*=1/2 es independiente de n?',
        '¿Agregar un licitador siempre supera al precio de reserva óptimo?',
      ],
      breaks: [
        'Asume IPV simétrico (valores privados independientes) de U[0,1].',
        'No aplica a valores correlacionados, licitadores asimétricos o agentes aversos al riesgo.',
        'La equivalencia de ingresos solo se mantiene para entornos IPV simétricos.',
      ],
      derive: [
        'Valor virtual psi(v) = v - (1-F(v))/f(v) = v - (1-v)/1 = 2v-1 para U[0,1].',
        'Reserva óptima p*: psi(p*)=0 -> 2p*-1=0 -> p*=1/2.',
        'R_n(p) = n*integral_p^1 (2v-1)*v^{n-1} dv (densidad del estadístico de orden más alto).',
        'Bulow-Klemperer: agregar un licitador sin reserva rinde más que la reserva óptima con n-1 licitadores.',
      ],
      research: {
        questions: [
          '¿Por qué Myerson usa valores virtuales en lugar de valores reales?',
          '¿Cómo cambia el mecanismo óptimo con valores correlacionados?',
        ],
        challenge: 'Demuestra que R_n(0) = (n-1)/(n+1) para U[0,1] (esperanza del segundo estadístico de orden más alto).',
      },
      notePlaceholder: 'Compara R_3(0) con R_2(0,5). ¿Cuál es mayor?',
    },
    nl: {
      predict: [
        'Met n=2 bieders en geen reserveprijs: wat is de verwachte opbrengst?',
        'Waarom is het optimale reserveprijs p*=1/2 onafhankelijk van n?',
        'Overtreft het toevoegen van een bieder altijd het instellen van het optimale reserveprijs?',
      ],
      breaks: [
        'Veronderstelt symmetrisch IPV (onafhankelijke privéwaarden) uit U[0,1].',
        'Geldt niet voor gecorreleerde waarden, asymmetrische bieders of risicoaverse agenten.',
        'Opbrengstequivalentie geldt alleen voor symmetrische IPV-omgevingen.',
      ],
      derive: [
        'Virtuele waarde psi(v) = v - (1-F(v))/f(v) = v - (1-v)/1 = 2v-1 voor U[0,1].',
        'Optimaal reserveprijs p*: psi(p*)=0 -> 2p*-1=0 -> p*=1/2.',
        'R_n(p) = n*integraal_p^1 (2v-1)*v^{n-1} dv (dichtheid van de hoogste rangstatistiek).',
        'Bulow-Klemperer: een extra bieder zonder reserveprijs levert meer op dan het optimale reserveprijs met n-1 bieders.',
      ],
      research: {
        questions: [
          'Waarom gebruikt Myerson virtuele waarden in plaats van werkelijke waarden?',
          'Hoe verandert het optimale mechanisme bij gecorreleerde waarden?',
        ],
        challenge: 'Bewijs dat R_n(0) = (n-1)/(n+1) voor U[0,1] (verwachte tweede-hoogste rangstatistiek).',
      },
      notePlaceholder: 'Vergelijk R_3(0) met R_2(0,5). Welke is groter?',
    },
  },

  'nash-equilibria': {
    de: {
      predict: [
        'Gibt es bei Matching Pennies jemals ein reines Nash-Gleichgewicht?',
        'Wie viele Nash-Gleichgewichte gibt es insgesamt im Geschlecht der Sexen?',
        'Was ist beim gemischten GG des Geschlechts der Sexen der erwartete Auszahlungswert jedes Spielers?',
      ],
      breaks: [
        'Nash (1950, ungeprüft) garantiert mindestens ein GG für jedes endliche Spiel.',
        'Degenerierte Fälle (gleiche Auszahlungen für alle Strategien) können unendlich viele GGs haben.',
        'Gemischte GGs liegen möglicherweise nicht in (0,1)×(0,1): zuerst auf dominierte Strategien prüfen.',
      ],
      derive: [
        'Zeile ist indifferent zwischen Zeile0 und Zeile1, wenn Spalte mit q* mischt.',
        'Spalte ist indifferent zwischen Spalte0 und Spalte1, wenn Zeile mit p* mischt.',
        'Zeilenauszahlung beim gemischten GG.',
        'Nash (1950) garantiert mindestens ein GG (rein oder gemischt) für jedes endliche Spiel durch den Brouwer\'schen Fixpunktsatz.',
      ],
      research: {
        questions: [
          'Was ist das „Folk Theorem" in wiederholten Spielen und wie hängt es mit dem einmaligen Nash-Gleichgewicht zusammen?',
          'Was zeigt der Vergleich zwischen dem Besten-Antwort-Gitter und der geschlossenen Formel über numerische Genauigkeit?',
        ],
        challenge: 'Erweitere auf ein 3×3-Spiel. Wie viele GGs kann ein 3×3-Spiel haben? Implementiere einen Support-Enumerationsalgorithmus.',
      },
      notePlaceholder: 'Unter welchen Bedingungen existiert ein eindeutiges Nash-Gleichgewicht …',
    },
    fr: {
      predict: [
        'Dans Matching Pennies, existe-t-il jamais un équilibre de Nash pur ?',
        'Dans la Bataille des Sexes, combien d\'équilibres de Nash existent en tout ?',
        'À l\'équilibre de Nash mixte de la Bataille des Sexes, quel est le gain espéré de chaque joueur ?',
      ],
      breaks: [
        'Nash (1950, non vérifié) garantit au moins un équilibre pour tout jeu fini.',
        'Les cas dégénérés (gains égaux pour toutes les stratégies) peuvent avoir une infinité d\'équilibres.',
        'Les équilibres mixtes peuvent ne pas être dans (0,1)×(0,1) : vérifier d\'abord les stratégies dominées.',
      ],
      derive: [
        'La ligne est indifférente entre ligne0 et ligne1 lorsque la colonne mélange avec q*.',
        'La colonne est indifférente entre colonne0 et colonne1 lorsque la ligne mélange avec p*.',
        'Gain de la ligne à l\'équilibre mixte.',
        'Nash (1950) garantit au moins un équilibre (pur ou mixte) pour tout jeu fini par le théorème du point fixe de Brouwer.',
      ],
      research: {
        questions: [
          'Qu\'est-ce que le « théorème Folk » dans les jeux répétés et comment est-il lié à l\'équilibre de Nash en un coup ?',
          'Que révèle la comparaison entre la grille de meilleure réponse et la formule fermée sur la précision numérique ?',
        ],
        challenge: 'Étends à un jeu 3×3. Combien d\'équilibres un jeu 3×3 peut-il avoir ? Implémente un algorithme d\'énumération de supports.',
      },
      notePlaceholder: 'Dans quelles conditions un équilibre de Nash unique existe-t-il …',
    },
    es: {
      predict: [
        'En Matching Pennies, ¿existe alguna vez un equilibrio de Nash puro?',
        'En la Batalla de los Sexos, ¿cuántos equilibrios de Nash existen en total?',
        'En el equilibrio de Nash mixto de la Batalla de los Sexos, ¿cuál es el pago esperado de cada jugador?',
      ],
      breaks: [
        'Nash (1950, no verificado) garantiza al menos un equilibrio para todo juego finito.',
        'Los casos degenerados (pagos iguales para todas las estrategias) pueden tener infinitos equilibrios.',
        'Los equilibrios mixtos pueden no estar en (0,1)×(0,1): comprobar primero las estrategias dominadas.',
      ],
      derive: [
        'La fila es indiferente entre fila0 y fila1 cuando la columna mezcla con q*.',
        'La columna es indiferente entre columna0 y columna1 cuando la fila mezcla con p*.',
        'Pago de la fila en el equilibrio mixto.',
        'Nash (1950) garantiza al menos un equilibrio (puro o mixto) para todo juego finito por el teorema del punto fijo de Brouwer.',
      ],
      research: {
        questions: [
          '¿Qué es el "Teorema Folk" en juegos repetidos y cómo se relaciona con el equilibrio de Nash de un solo período?',
          '¿Qué revela la comparación entre la cuadrícula de mejor respuesta y la fórmula cerrada sobre la precisión numérica?',
        ],
        challenge: 'Extiende a un juego 3×3. ¿Cuántos equilibrios puede tener un juego 3×3? Implementa un algoritmo de enumeración de soportes.',
      },
      notePlaceholder: '¿En qué condiciones existe un equilibrio de Nash único …',
    },
    nl: {
      predict: [
        'Is er bij Matching Pennies ooit een zuiver Nash-evenwicht?',
        'Hoeveel Nash-evenwichten bestaan er in totaal in de Slag der Seksen?',
        'Wat is bij het gemengde Nash-evenwicht van de Slag der Seksen de verwachte uitbetaling van elke speler?',
      ],
      breaks: [
        'Nash (1950, niet geverifieerd) garandeert minstens één evenwicht voor elk eindig spel.',
        'Degenereerde gevallen (gelijke uitbetalingen voor alle strategieën) kunnen oneindig veel evenwichten hebben.',
        'Gemengde evenwichten liggen mogelijk niet in (0,1)×(0,1): controleer eerst op gedomineerde strategieën.',
      ],
      derive: [
        'Rij is onverschillig tussen rij0 en rij1 wanneer kolom mengt met q*.',
        'Kolom is onverschillig tussen kolom0 en kolom1 wanneer rij mengt met p*.',
        'Rijuitbetaling bij gemengd evenwicht.',
        'Nash (1950) garandeert minstens één evenwicht (zuiver of gemengd) voor elk eindig spel via de stelling van het vaste punt van Brouwer.',
      ],
      research: {
        questions: [
          'Wat is het "volksstelling" in herhaalde spellen en hoe verhoudt het zich tot het eenmalige Nash-evenwicht?',
          'Wat onthult de vergelijking tussen het beste-antwoordraster en de gesloten formule over numerieke nauwkeurigheid?',
        ],
        challenge: 'Breid uit naar een 3×3-spel. Hoeveel evenwichten kan een 3×3-spel hebben? Implementeer een support-enumeratie-algoritme.',
      },
      notePlaceholder: 'Onder welke voorwaarden bestaat er een uniek Nash-evenwicht …',
    },
  },

  'compound-growth': {
    de: {
      predict: [
        'Verdoppelt sich Geld bei 7 % Jahreszins in 10 Jahren? (Hinweis: Regel von 72.)',
        'Macht monatliche statt jährliche Verzinsung bei 5 % über 20 Jahre einen großen Unterschied?',
        'Bei welchem Zinssatz gibt die Regel von 72 die genaueste Schätzung?',
      ],
      breaks: [
        'Setzt konstanten Zinssatz r voraus; reale Renditen schwanken von Jahr zu Jahr.',
        'Keine Inflation, Steuern oder Verwaltungsgebühren — all das reduziert die realen Renditen.',
        'Die Regel von 72 ist eine praktische Näherung; kontinuierliche Verzinsung ergibt exakt 69,3 (ln2×100).',
        'Diese Simulation zeigt nur Anhäufung; abgezinste Cashflow-Reihen (NPV) sind für eine zukünftige Version geplant.',
        'NUR ZU BILDUNGSZWECKEN — KEINE FINANZBERATUNG.',
      ],
      derive: [
        'Nach einer Periode: A = P(1+r/m). Nach m·t Perioden.',
        'Kontinuierlicher Grenzwert: x = m/r → (1+r/m)^m = (1+1/x)^(rx) → e^(rx).',
        'Verdopplung: 2 = e^(r·t₂) → t₂ = ln2/r. Regel von 72: ln2 ≈ 0,693 ≈ 72/100 nahe r≈8 %.',
      ],
      research: {
        questions: [
          'Warum verwendet die Regel von 72 die Zahl 72 statt 69,3 (dem exakten kontinuierlichen Wert)?',
          'Wenn die Inflation 3 % beträgt und dein Konto mit 5 % wächst, was ist deine reale Rendite?',
        ],
        challenge: 'Leite die Barwertformel PV=FV·e^(−rT) aus der Gleichung für kontinuierliche Verzinsung her und wende sie an, um zwei Projekte mit unterschiedlichen Cashflows zu vergleichen.',
      },
      notePlaceholder: 'Kontinuierliche Verzinsung ergibt e^(r·t) — woher kommt e?',
    },
    fr: {
      predict: [
        'À un taux annuel de 7 %, l\'argent double-t-il en 10 ans ? (Indice : règle de 72.)',
        'Composer mensuellement plutôt qu\'annuellement fait-il une grande différence à 5 % sur 20 ans ?',
        'À quel taux d\'intérêt la règle de 72 donne-t-elle l\'estimation la plus précise ?',
      ],
      breaks: [
        'Suppose un taux r constant ; les rendements réels varient d\'une année à l\'autre.',
        'Pas d\'inflation, de taxes ni de frais de gestion — tout cela réduit les rendements réels.',
        'La règle de 72 est une approximation pratique ; la capitalisation continue donne exactement 69,3 (ln2×100).',
        'Cette simulation montre uniquement l\'accumulation ; les séries de flux de trésorerie actualisés (VAN) sont prévues pour une future version.',
        'USAGE ÉDUCATIF UNIQUEMENT — PAS DE CONSEIL FINANCIER.',
      ],
      derive: [
        'Après une période : A = P(1+r/m). Après m·t périodes.',
        'Limite continue : x = m/r → (1+r/m)^m = (1+1/x)^(rx) → e^(rx).',
        'Doublement : 2 = e^(r·t₂) → t₂ = ln2/r. Règle de 72 : ln2 ≈ 0,693 ≈ 72/100 près de r≈8 %.',
      ],
      research: {
        questions: [
          'Pourquoi la règle de 72 utilise-t-elle 72 plutôt que 69,3 (la valeur continue exacte) ?',
          'Si l\'inflation est de 3 % et ton compte croît à 5 %, quel est ton rendement réel ?',
        ],
        challenge: 'Dérive la formule de valeur actuelle PV=FV·e^(−rT) à partir de l\'équation de capitalisation continue, puis applique-la pour comparer deux projets avec des flux de trésorerie différents.',
      },
      notePlaceholder: 'La capitalisation continue donne e^(r·t) — d\'où vient e ?',
    },
    es: {
      predict: [
        '¿Se duplica el dinero en 10 años a una tasa anual del 7 %? (Pista: regla del 72.)',
        '¿Capitalizar mensualmente en lugar de anualmente supone una gran diferencia al 5 % durante 20 años?',
        '¿A qué tasa de interés la regla del 72 da la estimación más precisa?',
      ],
      breaks: [
        'Asume tasa r constante; los rendimientos reales varían de un año a otro.',
        'Sin inflación, impuestos ni comisiones de gestión — todo eso reduce los rendimientos reales.',
        'La regla del 72 es una aproximación práctica; la capitalización continua da exactamente 69,3 (ln2×100).',
        'Esta simulación muestra solo acumulación; las series de flujos de caja descontados (VPN) están previstas para una versión futura.',
        'SOLO PARA FINES EDUCATIVOS — NO ES ASESORAMIENTO FINANCIERO.',
      ],
      derive: [
        'Después de un período: A = P(1+r/m). Después de m·t períodos.',
        'Límite continuo: x = m/r → (1+r/m)^m = (1+1/x)^(rx) → e^(rx).',
        'Duplicación: 2 = e^(r·t₂) → t₂ = ln2/r. Regla del 72: ln2 ≈ 0,693 ≈ 72/100 cerca de r≈8 %.',
      ],
      research: {
        questions: [
          '¿Por qué la regla del 72 usa 72 en lugar de 69,3 (el valor continuo exacto)?',
          'Si la inflación es del 3 % y tu cuenta crece al 5 %, ¿cuál es tu rendimiento real?',
        ],
        challenge: 'Deriva la fórmula de valor presente PV=FV·e^(−rT) a partir de la ecuación de capitalización continua, luego aplícala para comparar dos proyectos con diferentes flujos de caja.',
      },
      notePlaceholder: 'La capitalización continua da e^(r·t) — ¿de dónde viene e?',
    },
    nl: {
      predict: [
        'Verdubbelt geld bij 7 % jaarlijkse rente in 10 jaar? (Hint: regel van 72.)',
        'Maakt maandelijks in plaats van jaarlijks samengesteld rekenen bij 5 % over 20 jaar veel verschil?',
        'Bij welke rente geeft de regel van 72 de meest nauwkeurige schatting?',
      ],
      breaks: [
        'Veronderstelt constante rente r; werkelijke rendementen variëren van jaar tot jaar.',
        'Geen inflatie, belastingen of beheerskosten — dat alles vermindert reële rendementen.',
        'De regel van 72 is een handige benadering; continue samenstelling geeft precies 69,3 (ln2×100).',
        'Deze simulatie toont alleen accumulatie; verdisconteerde kasstroomreeksen (NPW) zijn gepland voor een toekomstige versie.',
        'ALLEEN VOOR EDUCATIEVE DOELEINDEN — GEEN FINANCIEEL ADVIES.',
      ],
      derive: [
        'Na één periode: A = P(1+r/m). Na m·t periodes.',
        'Continue grens: x = m/r → (1+r/m)^m = (1+1/x)^(rx) → e^(rx).',
        'Verdubbeling: 2 = e^(r·t₂) → t₂ = ln2/r. Regel van 72: ln2 ≈ 0,693 ≈ 72/100 bij r≈8 %.',
      ],
      research: {
        questions: [
          'Waarom gebruikt de regel van 72 het getal 72 in plaats van 69,3 (de exacte continue waarde)?',
          'Als inflatie 3 % is en je rekening groeit met 5 %, wat is dan je reële rendement?',
        ],
        challenge: 'Leid de contante-waardeformule PV=FV·e^(−rT) af uit de vergelijking voor continue samenstelling, pas die dan toe om twee projecten met verschillende kasstromen te vergelijken.',
      },
      notePlaceholder: 'Continue samenstelling geeft e^(r·t) — waar komt e vandaan?',
    },
  },

  'solow': {
    de: {
      predict: [
        'Erhöhe die Sparquote von 0,3 auf 0,5. Verdoppelt sich k*? Was ist die Elastizität?',
        'Setze g=0,02 (TFP-Wachstum). Konvergiert k* zu einem festen Wert?',
        'Welche goldene Regel der Sparquote maximiert den stationären Konsum?',
      ],
      breaks: [
        'Exogene Sparquote: keine Nutzenmaximierung (das Ramsey-Modell erweitert dies).',
        'TFP ist exogen: kein endogenes Wachstum.',
        'Nur Cobb-Douglas: konstante Substitutionselastizität angenommen.',
      ],
      derive: [
        'Kapital: K̇ = sY − δK. Pro effektivem Arbeiter: k̇ = s·A·k^α − (n+δ+g)·k.',
        'Stationärer Zustand k̇=0: k* = (sA/(n+δ+g))^{1/(1-α)}.',
        'Goldene Regel: max c* = y* − (n+δ+g)k* → α·A·k_GR^{α-1} = n+δ+g → s_GR = α.',
        'z = k^{1-α}: ż = −μ·(z − z*), μ = (1-α)(n+δ+g). Exakte Konvergenzrate.',
      ],
      research: {
        questions: [
          'Warum sagt das Solow-Modell konditionale Konvergenz zwischen Ländern voraus?',
          'Wie beeinflusst eine Erhöhung von α (Kapitalanteil) die Konvergenzgeschwindigkeit?',
        ],
        challenge: 'Leite die exakte analytische Lösung k(t) mit der Substitution z = k^{1-α} her.',
      },
      notePlaceholder: 'Warum erhöht eine höhere Sparquote das Wachstum nur vorübergehend?',
    },
    fr: {
      predict: [
        'Augmente le taux d\'épargne de 0,3 à 0,5. k* double-t-il ? Quelle est l\'élasticité ?',
        'Pose g=0,02 (croissance de la PTF). k* converge-t-il vers une valeur fixe ?',
        'Quel taux d\'épargne de la règle d\'or maximise la consommation à l\'état stationnaire ?',
      ],
      breaks: [
        'Taux d\'épargne exogène : pas de maximisation d\'utilité (le modèle de Ramsey étend cela).',
        'La PTF est exogène : pas de croissance endogène.',
        'Cobb-Douglas uniquement : élasticité de substitution constante supposée.',
      ],
      derive: [
        'Capital : K̇ = sY − δK. Par travailleur efficace : k̇ = s·A·k^α − (n+δ+g)·k.',
        'État stationnaire k̇=0 : k* = (sA/(n+δ+g))^{1/(1-α)}.',
        'Règle d\'or : max c* = y* − (n+δ+g)k* → α·A·k_GR^{α-1} = n+δ+g → s_GR = α.',
        'z = k^{1-α} : ż = −μ·(z − z*), μ = (1-α)(n+δ+g). Vitesse de convergence exacte.',
      ],
      research: {
        questions: [
          'Pourquoi le modèle de Solow prédit-il une convergence conditionnelle entre les pays ?',
          'Comment l\'augmentation de α (part du capital) affecte-t-elle la vitesse de convergence ?',
        ],
        challenge: 'Dérive la solution analytique exacte k(t) en utilisant la substitution z = k^{1-α}.',
      },
      notePlaceholder: 'Pourquoi une épargne plus élevée n\'augmente-t-elle que temporairement la croissance ?',
    },
    es: {
      predict: [
        'Aumenta la tasa de ahorro de 0,3 a 0,5. ¿Se duplica k*? ¿Cuál es la elasticidad?',
        'Establece g=0,02 (crecimiento de PTF). ¿Converge k* a un valor fijo?',
        '¿Qué tasa de ahorro de la regla de oro maximiza el consumo en estado estacionario?',
      ],
      breaks: [
        'Tasa de ahorro exógena: sin maximización de utilidad (el modelo de Ramsey extiende esto).',
        'La PTF es exógena: sin crecimiento endógeno.',
        'Solo Cobb-Douglas: se asume elasticidad de sustitución constante.',
      ],
      derive: [
        'Capital: K̇ = sY − δK. Por trabajador efectivo: k̇ = s·A·k^α − (n+δ+g)·k.',
        'Estado estacionario k̇=0: k* = (sA/(n+δ+g))^{1/(1-α)}.',
        'Regla de oro: max c* = y* − (n+δ+g)k* → α·A·k_GR^{α-1} = n+δ+g → s_GR = α.',
        'z = k^{1-α}: ż = −μ·(z − z*), μ = (1-α)(n+δ+g). Tasa de convergencia exacta.',
      ],
      research: {
        questions: [
          '¿Por qué el modelo de Solow predice convergencia condicional entre países?',
          '¿Cómo afecta aumentar α (participación del capital) a la velocidad de convergencia?',
        ],
        challenge: 'Deriva la solución analítica exacta k(t) usando la sustitución z = k^{1-α}.',
      },
      notePlaceholder: '¿Por qué una tasa de ahorro más alta solo aumenta el crecimiento temporalmente?',
    },
    nl: {
      predict: [
        'Verhoog de spaarquote van 0,3 naar 0,5. Verdubbelt k*? Wat is de elasticiteit?',
        'Stel g=0,02 (TFP-groei) in. Convergeert k* naar een vaste waarde?',
        'Welke gulden-regelspaarquote maximaliseert het stationaire verbruik?',
      ],
      breaks: [
        'Exogene spaarquote: geen nuttsmaximalisatie (het Ramsey-model breidt dit uit).',
        'TFP is exogeen: geen endogene groei.',
        'Alleen Cobb-Douglas: constante substitutie-elasticiteit verondersteld.',
      ],
      derive: [
        'Kapitaal: K̇ = sY − δK. Per effectieve werker: k̇ = s·A·k^α − (n+δ+g)·k.',
        'Stationaire toestand k̇=0: k* = (sA/(n+δ+g))^{1/(1-α)}.',
        'Gouden regel: max c* = y* − (n+δ+g)k* → α·A·k_GR^{α-1} = n+δ+g → s_GR = α.',
        'z = k^{1-α}: ż = −μ·(z − z*), μ = (1-α)(n+δ+g). Exacte convergentiesnelheid.',
      ],
      research: {
        questions: [
          'Waarom voorspelt het Solow-model conditionele convergentie tussen landen?',
          'Hoe beïnvloedt het verhogen van α (kapitaalaandeel) de convergentiesnelheid?',
        ],
        challenge: 'Leid de exacte analytische oplossing k(t) af met de substitutie z = k^{1-α}.',
      },
      notePlaceholder: 'Waarom verhoogt een hogere spaarquote de groei slechts tijdelijk?',
    },
  },

  'network-effects': {
    de: {
      predict: [
        'Senke die Anfangsadoption unter den Kipppunkt. Was passiert langfristig?',
        'Erhöhe den Verbindungswert v₁. Wie verändert sich der Kipppunkt?',
        'Was passiert mit der Adoption, wenn die Beitrittskosten die Netzwerkwerte übersteigen?',
      ],
      breaks: [
        'Nur Metcalfe-Netzwerkwert (quadratisch); Reed-Gesetz (exponentiell) ist nicht modelliert.',
        'Kein strategisches Verhalten: Agenten beobachten die Adoption, optimieren aber nicht.',
        'Kontinuierliche Näherung: in der Realität sind Adoptionsentscheidungen diskret.',
      ],
      derive: [
        'Netzwerkwert für einen Nutzer: v₁·N·x (Metcalfe).',
        'Kipppunkt: Gleichgewicht, bei dem Grenznutzer gleichgültig ist.',
        'Stabile Gleichgewichte bei x=0 und x=1; instabiles Gleichgewicht beim Kipppunkt x*.',
      ],
      research: {
        questions: [
          'Warum haben Netzwerkmärkte dazu geneigt, natürliche Monopole zu bilden?',
          'Wie können Plattformen Henne-Ei-Probleme bei der Einführung lösen?',
        ],
        challenge: 'Leite die Kipppunkt-Bedingung analytisch her und zeige, wie sie von v₁ und c abhängt.',
      },
      notePlaceholder: 'Warum sind Netzwerkeffekte selbstverstärkend jenseits des Kipppunkts?',
    },
    fr: {
      predict: [
        'Baisse l\'adoption initiale en dessous du point de basculement. Que se passe-t-il à long terme ?',
        'Augmente la valeur du lien v₁. Comment le point de basculement change-t-il ?',
        'Que se passe-t-il avec l\'adoption quand les coûts d\'adhésion dépassent la valeur du réseau ?',
      ],
      breaks: [
        'Seulement la valeur de réseau de Metcalfe (quadratique) ; la loi de Reed (exponentielle) n\'est pas modélisée.',
        'Pas de comportement stratégique : les agents observent l\'adoption mais n\'optimisent pas.',
        'Approximation continue : en réalité les décisions d\'adoption sont discrètes.',
      ],
      derive: [
        'Valeur du réseau pour un utilisateur : v₁·N·x (Metcalfe).',
        'Point de basculement : équilibre où l\'utilisateur marginal est indifférent.',
        'Équilibres stables en x=0 et x=1 ; équilibre instable au point de basculement x*.',
      ],
      research: {
        questions: [
          'Pourquoi les marchés en réseau ont-ils tendance à former des monopoles naturels ?',
          'Comment les plateformes peuvent-elles résoudre les problèmes de poule et d\'œuf au lancement ?',
        ],
        challenge: 'Dérive analytiquement la condition du point de basculement et montre comment elle dépend de v₁ et c.',
      },
      notePlaceholder: 'Pourquoi les effets de réseau sont-ils auto-renforçants au-delà du point de basculement ?',
    },
    es: {
      predict: [
        'Baja la adopción inicial por debajo del punto de inflexión. ¿Qué ocurre a largo plazo?',
        'Aumenta el valor del enlace v₁. ¿Cómo cambia el punto de inflexión?',
        '¿Qué ocurre con la adopción cuando los costes de unirse superan el valor de la red?',
      ],
      breaks: [
        'Solo valor de red de Metcalfe (cuadrático); la ley de Reed (exponencial) no está modelada.',
        'Sin comportamiento estratégico: los agentes observan la adopción pero no optimizan.',
        'Aproximación continua: en la realidad las decisiones de adopción son discretas.',
      ],
      derive: [
        'Valor de red para un usuario: v₁·N·x (Metcalfe).',
        'Punto de inflexión: equilibrio donde el usuario marginal es indiferente.',
        'Equilibrios estables en x=0 y x=1; equilibrio inestable en el punto de inflexión x*.',
      ],
      research: {
        questions: [
          '¿Por qué los mercados de red han tendido a formar monopolios naturales?',
          '¿Cómo pueden las plataformas resolver problemas del huevo y la gallina al lanzarse?',
        ],
        challenge: 'Deriva analíticamente la condición del punto de inflexión y muestra cómo depende de v₁ y c.',
      },
      notePlaceholder: '¿Por qué los efectos de red son autorreforzantes más allá del punto de inflexión?',
    },
    nl: {
      predict: [
        'Verlaag de initiële adoptie onder het kantelpunt. Wat gebeurt er op de lange termijn?',
        'Verhoog de verbindingswaarde v₁. Hoe verandert het kantelpunt?',
        'Wat gebeurt er met adoptie wanneer de toetredingskosten de netwerkwaarde overschrijden?',
      ],
      breaks: [
        'Alleen Metcalfe-netwerkwaarde (kwadratisch); de wet van Reed (exponentieel) is niet gemodelleerd.',
        'Geen strategisch gedrag: agenten observeren adoptie maar optimaliseren niet.',
        'Continue benadering: in werkelijkheid zijn adoptie-beslissingen discreet.',
      ],
      derive: [
        'Netwerkwaarde voor een gebruiker: v₁·N·x (Metcalfe).',
        'Kantelpunt: evenwicht waar de marginale gebruiker onverschillig is.',
        'Stabiele evenwichten bij x=0 en x=1; onstabiel evenwicht bij het kantelpunt x*.',
      ],
      research: {
        questions: [
          'Waarom hebben netwerkmarkten de neiging tot natuurlijke monopolies?',
          'Hoe kunnen platforms kip-en-ei-problemen bij de lancering oplossen?',
        ],
        challenge: 'Leid de kantelpuntvoorwaarde analytisch af en laat zien hoe die afhankelijk is van v₁ en c.',
      },
      notePlaceholder: 'Waarom zijn netwerkeffecten zelf-versterkend voorbij het kantelpunt?',
    },
  },

  'supply-demand': {
    de: {
      predict: [
        'Wenn die Rohstoffkosten steigen (Angebot verschiebt sich nach links), steigt oder fällt P*?',
        'Bei Q*=10, P*=5, b=1: Was ist die Preiselastizität der Nachfrage?',
        'Wer trägt bei einem Kostenschock mehr — Käufer oder Verkäufer — wenn die Nachfrage sehr unelastisch ist?',
      ],
      breaks: [
        'Nur lineares Angebot und Nachfrage — konstante Elastizität und geknickte Kurven nicht modelliert.',
        'Partialgleichgewicht: keine Einkommenseffekte, keine marktübergreifende Rückkopplung.',
        'Vollkommener Wettbewerb — keine Marktmacht, keine externen Effekte.',
        'Keine Dynamik: Gleichgewicht wird als sofortig behandelt.',
        'Steuereil und Wohlfahrtsverlust werden in der separaten „Steuerinzidenz"-Simulation gezeigt.',
      ],
      derive: [
        'Setze Q_D = Q_S, um den markträumenden Preis zu finden.',
        'CS ist die Fläche des Dreiecks zwischen der Nachfragekurve und P*.',
        'Ein Kostenschock verschiebt das Angebot: c_new = c − κ. Neues Gleichgewicht.',
      ],
      research: {
        questions: [
          'Deutschland hat eine Zuckersteuer diskutiert. Wer würde sie mit diesem Modell tatsächlich zahlen?',
          'Wann erhöht eine Linksverschiebung der Angebotskurve den Gesamtumsatz der Produzenten?',
        ],
        challenge: 'Leite die Preiselastizität der Nachfrage bei P* aus der linearen Nachfragekurve her und zeige, wie sie sich mit b→0 verändert (vollkommen unelastische Nachfrage).',
      },
      notePlaceholder: 'Die steilere, weniger flexible Seite trägt mehr von jedem Kostenschock …',
    },
    fr: {
      predict: [
        'Si les coûts des matières premières augmentent (l\'offre se déplace vers la gauche), P* monte-t-il ou descend-il ?',
        'À Q*=10, P*=5, b=1 : quelle est l\'élasticité-prix de la demande ?',
        'Qui supporte davantage un choc de coût — les acheteurs ou les vendeurs — quand la demande est très inélastique ?',
      ],
      breaks: [
        'Offre et demande linéaires uniquement — les courbes à élasticité constante et coudées ne sont pas modélisées.',
        'Équilibre partiel : pas d\'effets de revenu ni de rétroaction inter-marchés.',
        'Concurrence parfaite — pas de pouvoir de marché ni d\'externalités.',
        'Pas de dynamique : l\'équilibre est supposé instantané.',
        'Le coin fiscal et la perte sèche sont montrés dans la simulation séparée « Incidence fiscale ».',
      ],
      derive: [
        'Pose Q_D = Q_S pour trouver le prix d\'équilibre du marché.',
        'SC est l\'aire du triangle entre la courbe de demande et P*.',
        'Un choc de coût déplace l\'offre : c_new = c − κ. Nouvel équilibre.',
      ],
      research: {
        questions: [
          'L\'Allemagne a débattu d\'une taxe sur le sucre. Avec ce modèle, qui la paierait vraiment ?',
          'Quand un déplacement de la courbe d\'offre vers la gauche augmente-t-il le revenu total des producteurs ?',
        ],
        challenge: 'Dérive l\'élasticité-prix de la demande en P* à partir de la courbe de demande linéaire et montre comment elle varie quand b→0 (demande parfaitement inélastique).',
      },
      notePlaceholder: 'Le côté le plus raide et le moins flexible supporte davantage tout choc de coût …',
    },
    es: {
      predict: [
        'Si los costes de materias primas suben (la oferta se desplaza a la izquierda), ¿P* sube o baja?',
        'Con Q*=10, P*=5, b=1: ¿cuál es la elasticidad-precio de la demanda?',
        '¿Quién soporta más un choque de costes — compradores o vendedores — cuando la demanda es muy inelástica?',
      ],
      breaks: [
        'Solo oferta y demanda lineales — las curvas de elasticidad constante y anguladas no están modeladas.',
        'Equilibrio parcial: sin efectos renta ni retroalimentación entre mercados.',
        'Competencia perfecta — sin poder de mercado ni externalidades.',
        'Sin dinámica: el equilibrio se trata como instantáneo.',
        'La cuña fiscal y la pérdida de eficiencia se muestran en la simulación separada de "Incidencia fiscal".',
      ],
      derive: [
        'Establece Q_D = Q_S para encontrar el precio de equilibrio del mercado.',
        'EC es el área del triángulo entre la curva de demanda y P*.',
        'Un choque de costes desplaza la oferta: c_new = c − κ. Nuevo equilibrio.',
      ],
      research: {
        questions: [
          'Alemania ha debatido un impuesto al azúcar. Con este modelo, ¿quién lo pagaría realmente?',
          '¿Cuándo desplazar la curva de oferta hacia la izquierda aumenta el ingreso total de los productores?',
        ],
        challenge: 'Deriva la elasticidad-precio de la demanda en P* a partir de la curva de demanda lineal y muestra cómo cambia cuando b→0 (demanda perfectamente inelástica).',
      },
      notePlaceholder: 'El lado más rígido y menos flexible soporta más de cualquier choque de costes …',
    },
    nl: {
      predict: [
        'Als grondstofkosten stijgen (aanbod verschuift naar links), gaat P* omhoog of omlaag?',
        'Bij Q*=10, P*=5, b=1: wat is de prijselasticiteit van de vraag?',
        'Wie draagt meer van een kostenschok — kopers of verkopers — wanneer de vraag zeer inelastisch is?',
      ],
      breaks: [
        'Alleen lineair aanbod en vraag — constante elasticiteit en geknikt curves niet gemodelleerd.',
        'Partieel evenwicht: geen inkomenseffecten, geen terugkoppeling tussen markten.',
        'Perfecte concurrentie — geen marktmacht, geen externe effecten.',
        'Geen dynamiek: evenwicht wordt als onmiddellijk behandeld.',
        'Belastingwig en welvaartsverlies worden getoond in de afzonderlijke "Belastingincidentie"-simulatie.',
      ],
      derive: [
        'Stel Q_D = Q_S in om de marktruimende prijs te vinden.',
        'CS is de oppervlakte van de driehoek tussen de vraagcurve en P*.',
        'Een kostenschok verschuift het aanbod: c_new = c − κ. Nieuw evenwicht.',
      ],
      research: {
        questions: [
          'Duitsland heeft een suikertaks besproken. Wie zou die met dit model eigenlijk betalen?',
          'Wanneer verhoogt het naar links verschuiven van de aanbodcurve de totale omzet van producenten?',
        ],
        challenge: 'Leid de prijselasticiteit van de vraag bij P* af uit de lineaire vraagcurve en laat zien hoe die verandert wanneer b→0 (volledig inelastische vraag).',
      },
      notePlaceholder: 'De steilere, minder flexibele kant draagt meer van elke kostenschok …',
    },
  },

  'voting-systems': {
    de: {
      predict: [
        'Bei der Condorcet-Paradoxon-Voreinstellung: Welche Alternative gewinnt bei Pluralität? Bei Borda?',
        'Kann ein Condorcet-Verlierer jemals bei der Borda-Zählung gewinnen?',
        'Was passiert mit der paarweisen Matrix, wenn alle Wähler über die Rangfolge einig sind?',
      ],
      breaks: [
        'Pluralität ignoriert alle Präferenzen unterhalb des ersten Platzes und kann einen Condorcet-Verlierer wählen.',
        'Die Borda-Zählung verletzt die Unabhängigkeit irrelevanter Alternativen.',
        'Die Condorcet-Methode produziert keinen Gewinner, wenn ein Mehrheitszyklus existiert.',
      ],
      derive: [
        'Borda-Punktzahl für Alternative i über m Wähler.',
        'Condorcet-Gewinnerbedingung (muss jede andere Alternative schlagen).',
        'Arrows Theorem: Keine soziale Wohlfahrtsfunktion erfüllt alle drei Axiome für n ≥ 3.',
      ],
      research: {
        questions: [
          'Warum kann die Pluralitätsregel einen Kandidaten wählen, den die Mehrheit ablehnt?',
          'Erfüllt das Zustimmungswahlverfahren Arrows Axiome?',
        ],
        challenge: 'Konstruiere ein Beispiel, bei dem die Rangfolge des Borda-Gewinners von der Hinzufügung einer neuen, irrelevanten Alternative abhängt.',
      },
      notePlaceholder: 'Warum können verschiedene Wahlregeln unterschiedliche Gewinner aus denselben Präferenzen ergeben?',
    },
    fr: {
      predict: [
        'Dans le préréglage du paradoxe de Condorcet, quelle alternative gagne sous pluralité ? Sous Borda ?',
        'Un perdant Condorcet peut-il jamais gagner sous le scrutin de Borda ?',
        'Que se passe-t-il avec la matrice par paires quand tous les votants s\'accordent sur le classement ?',
      ],
      breaks: [
        'La pluralité ignore toutes les préférences en dessous de la première place et peut élire un perdant Condorcet.',
        'Le scrutin de Borda viole l\'indépendance des alternatives non pertinentes.',
        'La méthode Condorcet ne produit pas de gagnant quand un cycle majoritaire existe.',
      ],
      derive: [
        'Score de Borda pour l\'alternative i sur m votants.',
        'Condition de gagnant Condorcet (doit battre toute autre alternative).',
        'Théorème d\'Arrow : aucune fonction de bien-être social ne satisfait les trois axiomes pour n ≥ 3.',
      ],
      research: {
        questions: [
          'Pourquoi la règle de la pluralité peut-elle élire un candidat rejeté par la majorité ?',
          'Le vote par approbation satisfait-il les axiomes d\'Arrow ?',
        ],
        challenge: 'Construis un exemple où le classement du gagnant de Borda dépend de l\'ajout d\'une nouvelle alternative non pertinente.',
      },
      notePlaceholder: 'Pourquoi différentes règles de vote peuvent-elles donner des gagnants différents à partir des mêmes préférences ?',
    },
    es: {
      predict: [
        'En el preajuste de la paradoja de Condorcet, ¿qué alternativa gana bajo pluralidad? ¿Bajo Borda?',
        '¿Puede un perdedor de Condorcet ganar alguna vez con el recuento de Borda?',
        '¿Qué ocurre con la matriz por pares cuando todos los votantes están de acuerdo en la clasificación?',
      ],
      breaks: [
        'La pluralidad ignora todas las preferencias por debajo del primer lugar y puede elegir a un perdedor de Condorcet.',
        'El recuento de Borda viola la independencia de alternativas irrelevantes.',
        'El método de Condorcet no produce ganador cuando existe un ciclo de mayoría.',
      ],
      derive: [
        'Puntuación de Borda para la alternativa i entre m votantes.',
        'Condición de ganador de Condorcet (debe superar a cada otra alternativa).',
        'Teorema de Arrow: ninguna función de bienestar social satisface los tres axiomas para n ≥ 3.',
      ],
      research: {
        questions: [
          '¿Por qué la regla de pluralidad puede elegir a un candidato rechazado por la mayoría?',
          '¿Cumple el voto de aprobación los axiomas de Arrow?',
        ],
        challenge: 'Construye un ejemplo donde la clasificación del ganador de Borda dependa de agregar una nueva alternativa irrelevante.',
      },
      notePlaceholder: '¿Por qué distintas reglas de votación pueden producir ganadores diferentes a partir de las mismas preferencias?',
    },
    nl: {
      predict: [
        'In het Condorcet-paradoxvoorinstelling: welke alternatief wint onder pluraliteit? Onder Borda?',
        'Kan een Condorcet-verliezer ooit winnen onder Borda-telling?',
        'Wat gebeurt er met de paarsgewijze matrix wanneer alle kiezers het eens zijn over de rangschikking?',
      ],
      breaks: [
        'Pluraliteit negeert alle voorkeuren onder de eerste plaats en kan een Condorcet-verliezer kiezen.',
        'Borda-telling schendt de onafhankelijkheid van irrelevante alternatieven.',
        'De Condorcet-methode produceert geen winnaar wanneer een meerderheidscyclus bestaat.',
      ],
      derive: [
        'Borda-score voor alternatief i over m kiezers.',
        'Condorcet-winnaarvoorwaarde (moet elk ander alternatief verslaan).',
        'Theorema van Arrow: geen sociale welvaartsfunctie voldoet aan alle drie axioma\'s voor n ≥ 3.',
      ],
      research: {
        questions: [
          'Waarom kan de pluraliteitsregel een kandidaat kiezen die door de meerderheid wordt afgewezen?',
          'Voldoet het goedkeuringsstemmen aan de axioma\'s van Arrow?',
        ],
        challenge: 'Construeer een voorbeeld waarbij de rangschikking van de Borda-winnaar afhangt van het toevoegen van een nieuw irrelevant alternatief.',
      },
      notePlaceholder: 'Waarom kunnen verschillende stemregels verschillende winnaars opleveren uit dezelfde voorkeuren?',
    },
  },

  'tax': {
    de: {
      predict: [
        'Das Gesetz sagt, Verkäufer zahlen die Steuer. Mache die Nachfrage sehr steil. Wer zahlt tatsächlich?',
        'Verdopple die Steuer. Verdoppeln sich die Einnahmen? Verdoppelt sich das Dreieck der verlorenen Transaktionen?',
        'Finde die Steuer, die das meiste Geld einbringt.',
      ],
      breaks: [
        'Gerade Linien, ein Markt, vollkommener Wettbewerb und keine Zeit. Echte Steuern verändern das Verhalten über Jahre, erzeugen Schwarzmärkte und wirken auf andere Märkte.',
        'Verwende es, um die Richtung eines Effekts zu finden, nicht seine genaue Größe.',
      ],
      derive: [
        'Nachfrage fällt (höherer Preis, weniger Käufer) und Angebot steigt (höherer Preis, mehr Verkäufer). Wo sie sich kreuzen, räumt der Markt.',
        'Eine Steuer t pro Einheit öffnet eine Lücke: Käufer zahlen Pb, Verkäufer behalten Ps, der Staat nimmt die Differenz.',
        'Bei den neuen Preisen finden weniger Transaktionen statt. Löse die besteuerte Menge.',
        'Wer zahlt, hängt nur von den Steigungen ab, nicht davon, wer das Geld übergibt. Die steilere, weniger flexible Seite zahlt mehr.',
        'Transaktionen, die beiden Seiten geholfen hätten, aber nicht mehr stattfinden, sind reiner Verlust: der Wohlfahrtsverlust. Er wächst mit dem Quadrat der Steuer.',
        'Einnahmen t·Qt steigen zunächst, dann fallen sie, wenn die Steuer den Markt zerstört. Sein Maximum ist die Spitze der Laffer-Kurve für diesen Markt.',
      ],
      research: {
        questions: [
          'Um Geld mit dem geringsten Schaden einzunehmen, sollte man Güter besteuern, auf die Menschen nicht verzichten können. Was ist das ethische Problem mit dieser Antwort?',
          'Deutschland hat eine Zuckersteuer diskutiert. Wer würde sie mit diesem Modell tatsächlich zahlen?',
        ],
        challenge: 'Ersetze die geraden Linien durch Kurven mit konstanter Elastizität Q = k·P^ε und erlaube eine Subvention (negative Steuer). Verhält sich der Wohlfahrtsverlust gleich?',
      },
      notePlaceholder: 'Wer leichter weggehen kann …',
    },
    fr: {
      predict: [
        'La loi dit que les vendeurs paient la taxe. Rends la demande très raide. Qui finit par payer ?',
        'Double la taxe. Les recettes doublent-elles ? Le triangle des échanges perdus double-t-il ?',
        'Trouve la taxe qui rapporte le plus d\'argent.',
      ],
      breaks: [
        'Lignes droites, un marché, concurrence parfaite et pas de temps. Les vraies taxes modifient les comportements sur des années, créent des marchés noirs et se répercutent sur d\'autres marchés.',
        'Utilise-le pour trouver la direction d\'un effet, pas sa taille exacte.',
      ],
      derive: [
        'La demande est décroissante (prix plus élevé, moins d\'acheteurs) et l\'offre est croissante (prix plus élevé, plus de vendeurs). Là où elles se croisent, le marché s\'équilibre.',
        'Une taxe t par unité ouvre un écart : les acheteurs paient Pb, les vendeurs conservent Ps, l\'État prend la différence.',
        'Moins d\'échanges ont lieu aux nouveaux prix. Résoudre pour la quantité taxée.',
        'Qui paie dépend uniquement des pentes, pas de qui remet l\'argent. Le côté le plus raide et le moins flexible paie davantage.',
        'Les échanges qui auraient aidé les deux parties mais n\'ont plus lieu sont une perte pure : la perte sèche. Elle croît avec le carré de la taxe.',
        'Les recettes t·Qt augmentent d\'abord, puis chutent quand la taxe détruit le marché. Son sommet est le haut de la courbe de Laffer pour ce marché.',
      ],
      research: {
        questions: [
          'Pour lever des fonds avec le moins de dommages, il faut taxer les biens dont les gens ne peuvent pas se passer. Quel est le problème éthique de cette réponse ?',
          'L\'Allemagne a débattu d\'une taxe sur le sucre. Avec ce modèle, qui la paierait vraiment ?',
        ],
        challenge: 'Remplace les lignes droites par des courbes à élasticité constante Q = k·P^ε et autorise une subvention (taxe négative). La perte sèche se comporte-t-elle de la même façon ?',
      },
      notePlaceholder: 'Celui qui peut s\'en aller plus facilement …',
    },
    es: {
      predict: [
        'La ley dice que los vendedores pagan el impuesto. Haz la demanda muy rígida. ¿Quién acaba pagando?',
        'Dobla el impuesto. ¿Se duplican los ingresos? ¿Se duplica el triángulo de intercambios perdidos?',
        'Encuentra el impuesto que recauda más dinero.',
      ],
      breaks: [
        'Líneas rectas, un mercado, competencia perfecta y sin tiempo. Los impuestos reales cambian el comportamiento durante años, crean mercados negros y se derraman en otros mercados.',
        'Úsalo para encontrar la dirección de un efecto, no su tamaño exacto.',
      ],
      derive: [
        'La demanda cae (precio más alto, menos compradores) y la oferta sube (precio más alto, más vendedores). Donde se cruzan, el mercado se equilibra.',
        'Un impuesto t por unidad abre una brecha: los compradores pagan Pb, los vendedores retienen Ps, el Estado toma la diferencia.',
        'Ocurren menos intercambios a los nuevos precios. Resuelve la cantidad gravada.',
        'Quién paga depende solo de las pendientes, no de quién entrega el dinero. El lado más rígido y menos flexible paga más.',
        'Los intercambios que habrían beneficiado a ambas partes pero ya no ocurren son pérdida pura: la pérdida de eficiencia. Crece con el cuadrado del impuesto.',
        'Los ingresos t·Qt primero suben, luego bajan cuando el impuesto destruye el mercado. Su máximo es la cima de la curva de Laffer para este mercado.',
      ],
      research: {
        questions: [
          'Para recaudar dinero con el menor daño, hay que gravar los bienes de los que la gente no puede prescindir. ¿Cuál es el problema ético de esa respuesta?',
          'Alemania ha debatido un impuesto al azúcar. Con este modelo, ¿quién lo pagaría realmente?',
        ],
        challenge: 'Reemplaza las líneas rectas con curvas de elasticidad constante Q = k·P^ε y permite un subsidio (impuesto negativo). ¿La pérdida de eficiencia se comporta igual?',
      },
      notePlaceholder: 'Quien puede alejarse más fácilmente …',
    },
    nl: {
      predict: [
        'De wet zegt dat verkopers de belasting betalen. Maak de vraag heel steil. Wie betaalt er eigenlijk?',
        'Verdubbel de belasting. Verdubbelen de inkomsten? Verdubbelt de driehoek van verloren transacties?',
        'Vind de belasting die het meeste geld oplevert.',
      ],
      breaks: [
        'Rechte lijnen, één markt, perfecte concurrentie en geen tijd. Echte belastingen veranderen gedrag over jaren, creëren zwarte markten en vloeien over naar andere markten.',
        'Gebruik het om de richting van een effect te vinden, niet de exacte omvang.',
      ],
      derive: [
        'De vraag daalt (hogere prijs, minder kopers) en het aanbod stijgt (hogere prijs, meer verkopers). Waar ze kruisen, ruimt de markt.',
        'Een belasting t per eenheid opent een kloof: kopers betalen Pb, verkopers houden Ps, de staat neemt het verschil.',
        'Er vinden minder transacties plaats tegen de nieuwe prijzen. Los de belaste hoeveelheid op.',
        'Wie betaalt hangt alleen af van de hellingen, niet van wie het geld overhandigt. De steilere, minder flexibele kant betaalt meer.',
        'Transacties die beide partijen geholpen zouden hebben maar niet meer plaatsvinden zijn puur verlies: het welvaartsverlies. Het groeit met het kwadraat van de belasting.',
        'Inkomsten t·Qt stijgen eerst, dan dalen ze wanneer de belasting de markt vernietigt. Het maximum is de top van de Laffer-curve voor deze markt.',
      ],
      research: {
        questions: [
          'Om geld in te zamelen met de minste schade, moet je goederen belasten die mensen niet kunnen missen. Wat is het ethische probleem met dat antwoord?',
          'Duitsland heeft een suikertaks besproken. Met dit model, wie zou die eigenlijk betalen?',
        ],
        challenge: 'Vervang de rechte lijnen door constante-elasticiteitscurves Q = k·P^ε en sta een subsidie (negatieve belasting) toe. Gedraagt het welvaartsverlies zich hetzelfde?',
      },
      notePlaceholder: 'Degene die gemakkelijker weg kan lopen …',
    },
  },

  'drift-diffusion': {
    de: {
      predict: [
        'Erhöhe a von 1 auf 2 mit μ=1, σ=1. Ändert sich P+? Ändert sich RT?',
        'Setze μ=0. Was sind P+ und RT? Erhöhe μ langsam auf 2.',
        'Verdopple σ von 1 auf 2 bei festem μ, a. Was passiert mit P+?',
      ],
      breaks: [
        'Annahme konstanter Drift. Der echte Drift variiert von Versuch zu Versuch.',
        'RT-Verteilungen haben empirisch schwerere Schwänze als das DDM vorhersagt.',
        'Kollabierende Grenzen verbessern die Passung, haben aber hier keine geschlossene Lösung.',
      ],
      derive: [
        'Ẋ = μ + σṄ (Wiener), Grenzen ±a.',
        'Rückwärts-Kolmogorov für P+: (σ²/2)P+\'\' + μP+\' = 0. Lösung: 1/(1+e^{-2μa/σ²}).',
        'Für E[T]: (σ²/2)T\'\' + μT\' = -1. Lösung: (a/μ)tanh(μa/σ²).',
        'μ→0: (a/μ)tanh(μa/σ²) → a²/σ² via L\'Hôpital.',
      ],
      research: {
        questions: [
          'Wie sieht die Geschwindigkeit-Genauigkeit-Kompromiss-Kurve aus, wenn a variiert?',
          'Wie verändert die Drift-Variabilität über Versuche die Form der RT-Verteilung?',
        ],
        challenge: 'Leite die vollständige RT-Verteilung (nicht nur den Mittelwert) aus der FP-Gleichung her.',
      },
      notePlaceholder: 'Warum sagt das DDM rechtsschiefe RT-Verteilungen voraus?',
    },
    fr: {
      predict: [
        'Augmente a de 1 à 2 avec μ=1, σ=1. P+ change-t-il ? RT change-t-il ?',
        'Pose μ=0. Quels sont P+ et RT ? Augmente lentement μ jusqu\'à 2.',
        'Double σ de 1 à 2 en gardant μ, a fixes. Que se passe-t-il avec P+ ?',
      ],
      breaks: [
        'Hypothèse de dérive constante. La vraie dérive varie d\'un essai à l\'autre.',
        'Les distributions de TR ont des queues empiriquement plus lourdes que le DDM ne le prédit.',
        'Les frontières qui s\'effondrent améliorent l\'ajustement mais n\'ont pas de solution en forme fermée ici.',
      ],
      derive: [
        'Ẋ = μ + σṄ (Wiener), frontières ±a.',
        'Kolmogorov rétrograde pour P+ : (σ²/2)P+\'\' + μP+\' = 0. Solution : 1/(1+e^{-2μa/σ²}).',
        'Pour E[T] : (σ²/2)T\'\' + μT\' = -1. Solution : (a/μ)tanh(μa/σ²).',
        'μ→0 : (a/μ)tanh(μa/σ²) → a²/σ² via L\'Hôpital.',
      ],
      research: {
        questions: [
          'À quoi ressemble la courbe compromis vitesse-précision quand a varie ?',
          'Comment la variabilité de la dérive entre les essais modifie-t-elle la forme de la distribution des TR ?',
        ],
        challenge: 'Dérive la distribution complète des TR (pas seulement la moyenne) à partir de l\'équation FP.',
      },
      notePlaceholder: 'Pourquoi le DDM prédit-il des distributions de TR asymétriques à droite ?',
    },
    es: {
      predict: [
        'Aumenta a de 1 a 2 con μ=1, σ=1. ¿Cambia P+? ¿Cambia RT?',
        'Establece μ=0. ¿Cuáles son P+ y RT? Aumenta μ lentamente hasta 2.',
        'Dobla σ de 1 a 2 manteniendo μ, a fijos. ¿Qué ocurre con P+?',
      ],
      breaks: [
        'Supuesto de deriva constante. La deriva real varía de un ensayo a otro.',
        'Las distribuciones de TR tienen colas empíricamente más pesadas de las que predice el DDM.',
        'Los límites colapsantes mejoran el ajuste pero no tienen solución de forma cerrada aquí.',
      ],
      derive: [
        'Ẋ = μ + σṄ (Wiener), límites ±a.',
        'Kolmogorov hacia atrás para P+: (σ²/2)P+\'\' + μP+\' = 0. Solución: 1/(1+e^{-2μa/σ²}).',
        'Para E[T]: (σ²/2)T\'\' + μT\' = -1. Solución: (a/μ)tanh(μa/σ²).',
        'μ→0: (a/μ)tanh(μa/σ²) → a²/σ² via L\'Hôpital.',
      ],
      research: {
        questions: [
          '¿Cómo se ve la curva de compromiso velocidad-precisión a medida que varía a?',
          '¿Cómo cambia la variabilidad de la deriva entre ensayos la forma de la distribución de TR?',
        ],
        challenge: 'Deriva la distribución completa de TR (no solo la media) a partir de la ecuación FP.',
      },
      notePlaceholder: '¿Por qué el DDM predice distribuciones de TR con sesgo a la derecha?',
    },
    nl: {
      predict: [
        'Verhoog a van 1 naar 2 met μ=1, σ=1. Verandert P+? Verandert RT?',
        'Stel μ=0 in. Wat zijn P+ en RT? Verhoog μ langzaam naar 2.',
        'Verdubbel σ van 1 naar 2 met vaste μ, a. Wat gebeurt er met P+?',
      ],
      breaks: [
        'Aanname van constante drift. Werkelijke drift varieert van proef tot proef.',
        'RT-verdelingen hebben empirisch zwaardere staarten dan het DDM voorspelt.',
        'Instortende grenzen verbeteren de pasvorm maar hebben hier geen gesloten oplossing.',
      ],
      derive: [
        'Ẋ = μ + σṄ (Wiener), grenzen ±a.',
        'Achterwaarts Kolmogorov voor P+: (σ²/2)P+\'\' + μP+\' = 0. Oplossing: 1/(1+e^{-2μa/σ²}).',
        'Voor E[T]: (σ²/2)T\'\' + μT\' = -1. Oplossing: (a/μ)tanh(μa/σ²).',
        'μ→0: (a/μ)tanh(μa/σ²) → a²/σ² via L\'Hôpital.',
      ],
      research: {
        questions: [
          'Hoe ziet de snelheid-nauwkeurigheid-afwegingscurve eruit als a varieert?',
          'Hoe verandert driftvariabiliteit tussen proeven de vorm van de RT-verdeling?',
        ],
        challenge: 'Leid de volledige RT-verdeling (niet alleen het gemiddelde) af uit de FP-vergelijking.',
      },
      notePlaceholder: 'Waarom voorspelt het DDM rechtsscheve RT-verdelingen?',
    },
  },

  'bayesian-cognitive': {
    de: {
      predict: [
        'Mit gleichem σ und x1=x2=0: Ist P(C=1) > 0,5 oder < 0,5?',
        'Wenn σs zunimmt, was passiert mit P(C=1)?',
        'Wenn σ1 << σ2, welcher Hinweis dominiert die fusionierte Schätzung?',
      ],
      breaks: [
        'Setzt Gauß\'sche Hinweis-Likelihoods voraus — echte Neuronen sind möglicherweise nicht Gauß\'sch.',
        'Flache Welt: keine räumliche Struktur, kein Zeitpunkt multisensorischer Eingaben.',
        'Prior über Quelle N(0,σs²) ist willkürlich; echte Priors werden gelernt.',
      ],
      derive: [
        'L(C=1) = Integral N(x1;s,σ1²)N(x2;s,σ2²)N(s;0,σs²) ds (marginale Wahrscheinlichkeit bei gemeinsamer Ursache).',
        'L(C=0) = N(x1;0,σ1²+σs²)·N(x2;0,σ2²+σs²) (unabhängige Ursachen, jeweils marginalisiert).',
        'Fusionierte Schätzung: Posteriori-Mittelwert unter C=1, präzisionsgewichtet einschließlich Prior.',
        'Modellmittelung: E[s] = P(C=1)·ŝ(C=1) + P(C=0)·ŝ(C=0).',
      ],
      research: {
        questions: [
          'Wie implementiert das Gehirn bayesianische Modellmittelung?',
          'Welcher neuronale Mechanismus erkennt gemeinsame vs. getrennte Ursachen?',
        ],
        challenge: 'Leite die Gutachterformel P = r/(1+r) für gleiche σ, x1=x2=0 her.',
      },
      notePlaceholder: 'Was ist P(C=1), wenn x1=0, x2=5 mit σ=1?',
    },
    fr: {
      predict: [
        'Avec σ égal et x1=x2=0 : est-ce que P(C=1) > 0,5 ou < 0,5 ?',
        'Quand σs augmente, que se passe-t-il avec P(C=1) ?',
        'Quand σ1 << σ2, quel indice domine l\'estimation fusionnée ?',
      ],
      breaks: [
        'Suppose des vraisemblances d\'indices gaussiennes — les vrais neurones peuvent ne pas être gaussiens.',
        'Monde plat : pas de structure spatiale ni de temporalité des entrées multisensorielles.',
        'Le prior sur la source N(0,σs²) est arbitraire ; les vrais priors sont appris.',
      ],
      derive: [
        'L(C=1) = intégrale N(x1;s,σ1²)N(x2;s,σ2²)N(s;0,σs²) ds (vraisemblance marginale sous cause commune).',
        'L(C=0) = N(x1;0,σ1²+σs²)·N(x2;0,σ2²+σs²) (causes indépendantes, chacune marginalisée).',
        'Estimation fusionnée : moyenne postérieure sous C=1, pondérée par précision incluant le prior.',
        'Moyennage de modèle : E[s] = P(C=1)·ŝ(C=1) + P(C=0)·ŝ(C=0).',
      ],
      research: {
        questions: [
          'Comment le cerveau implémente-t-il le moyennage de modèles bayésien ?',
          'Quel mécanisme neural détecte les causes communes versus séparées ?',
        ],
        challenge: 'Dérive la formule d\'examinateur P = r/(1+r) pour σ égaux, x1=x2=0.',
      },
      notePlaceholder: 'Quel est P(C=1) quand x1=0, x2=5 avec σ=1 ?',
    },
    es: {
      predict: [
        'Con σ igual y x1=x2=0: ¿Es P(C=1) > 0,5 o < 0,5?',
        'Cuando σs aumenta, ¿qué ocurre con P(C=1)?',
        'Cuando σ1 << σ2, ¿qué pista domina la estimación fusionada?',
      ],
      breaks: [
        'Asume verosimilitudes de señales gaussianas — las neuronas reales pueden no ser gaussianas.',
        'Mundo plano: sin estructura espacial ni temporización de entradas multisensoriales.',
        'El prior sobre la fuente N(0,σs²) es arbitrario; los priors reales se aprenden.',
      ],
      derive: [
        'L(C=1) = integral N(x1;s,σ1²)N(x2;s,σ2²)N(s;0,σs²) ds (verosimilitud marginal bajo causa común).',
        'L(C=0) = N(x1;0,σ1²+σs²)·N(x2;0,σ2²+σs²) (causas independientes, cada una marginalizada).',
        'Estimación fusionada: media posterior bajo C=1, ponderada por precisión incluyendo prior.',
        'Promedio de modelos: E[s] = P(C=1)·ŝ(C=1) + P(C=0)·ŝ(C=0).',
      ],
      research: {
        questions: [
          '¿Cómo implementa el cerebro el promedio bayesiano de modelos?',
          '¿Qué mecanismo neuronal detecta causas comunes frente a separadas?',
        ],
        challenge: 'Deriva la fórmula del revisor P = r/(1+r) para σ iguales, x1=x2=0.',
      },
      notePlaceholder: '¿Cuál es P(C=1) cuando x1=0, x2=5 con σ=1?',
    },
    nl: {
      predict: [
        'Met gelijke σ en x1=x2=0: Is P(C=1) > 0,5 of < 0,5?',
        'Wanneer σs toeneemt, wat gebeurt er dan met P(C=1)?',
        'Wanneer σ1 << σ2, welke aanwijzing domineert de gefuseerde schatting?',
      ],
      breaks: [
        'Veronderstelt Gaussiaanse aanwijzingsaannemelijkheden — echte neuronen zijn mogelijk niet Gaussiaans.',
        'Platte wereld: geen ruimtelijke structuur, geen timing van multisensorische invoer.',
        'Prior op bron N(0,σs²) is willekeurig; echte priors worden geleerd.',
      ],
      derive: [
        'L(C=1) = integraal N(x1;s,σ1²)N(x2;s,σ2²)N(s;0,σs²) ds (marginale aannemelijkheid onder gemeenschappelijke oorzaak).',
        'L(C=0) = N(x1;0,σ1²+σs²)·N(x2;0,σ2²+σs²) (onafhankelijke oorzaken, elk gemarginaliseerd).',
        'Gefuseerde schatting: posterieur gemiddelde onder C=1, precisiegewogen inclusief prior.',
        'Modelgemiddeling: E[s] = P(C=1)·ŝ(C=1) + P(C=0)·ŝ(C=0).',
      ],
      research: {
        questions: [
          'Hoe implementeert de hersenen Bayesiaanse modelgemiddeling?',
          'Welk neuraal mechanisme detecteert gemeenschappelijke versus afzonderlijke oorzaken?',
        ],
        challenge: 'Leid de beoordelaarsformule P = r/(1+r) af voor gelijke σ, x1=x2=0.',
      },
      notePlaceholder: 'Wat is P(C=1) wanneer x1=0, x2=5 met σ=1?',
    },
  },

  'matching-law': {
    de: {
      predict: [
        'Mit λ1=2, λ2=1 auf gleichzeitigen VI: Was ist das Gleichgewicht B1/B2?',
        'Was passiert mit B1/B2, wenn a < 1 (Unter-Matching)?',
        'Bei welchem R erreicht B die Hälfte seines Maximums auf der Herrnstein-Hyperbel?',
      ],
      breaks: [
        'VR-Pläne erzeugen exklusive Präferenz, kein Matching.',
        'Changeover Delay (COD) ist für Matching in echten Experimenten erforderlich.',
        'Das Matching-Gesetz ist beschreibend, kein universelles Optimalitätsprinzip.',
        'Die Hyperbel hat keinen Wendepunkt (monoton steigend, konkav).',
      ],
      derive: [
        'VI-Rückmeldung: r = λB/(λ+B). Lokale Rate: r/B = λ/(λ+B).',
        'Melioration: Wechsel zur höheren lokalen Rate. Gleichgewicht: λ₁/(λ₁+B₁) = λ₂/(λ₂+B₂).',
        'Algebra: λ₁B₂ = λ₂B₁ → B₁/B₂ = λ₁/λ₂ = r₁/r₂ (striktes Matching).',
        'Verallgemeinert: log(B₁/B₂) = a·log(R₁/R₂) + log(b). Unter-Matching: a < 1.',
      ],
      research: {
        questions: [
          'Ist das Matching-Gesetz ein grundlegendes Gesetz oder ein Artefakt der VI-Plan-Eigenschaften?',
          'Warum erzeugen VR-Pläne exklusive Präferenz statt Matching?',
        ],
        challenge: 'Beweise algebraisch, dass Melioration bei gleichzeitigem VI striktes Matching ergibt.',
      },
      notePlaceholder: 'Wenn a = 0,8 und R1/R2 = 4, was ist B1/B2?',
    },
    fr: {
      predict: [
        'Avec λ1=2, λ2=1 sur VI concurrent, quel est l\'équilibre B1/B2 ?',
        'Que se passe-t-il avec B1/B2 quand a < 1 (sous-correspondance) ?',
        'À quel R est-ce que B atteint la moitié de son maximum sur l\'hyperbole de Herrnstein ?',
      ],
      breaks: [
        'Les programmes VR produisent une préférence exclusive, pas de correspondance.',
        'Le délai de changeover (COD) est nécessaire pour la correspondance dans les expériences réelles.',
        'La loi de correspondance est descriptive, pas un principe universel d\'optimalité.',
        'L\'hyperbole n\'a pas de point d\'inflexion (monotone croissante, concave).',
      ],
      derive: [
        'Retour VI : r = λB/(λ+B). Taux local : r/B = λ/(λ+B).',
        'Mélioration : passage au taux local plus élevé. Équilibre : λ₁/(λ₁+B₁) = λ₂/(λ₂+B₂).',
        'Algèbre : λ₁B₂ = λ₂B₁ → B₁/B₂ = λ₁/λ₂ = r₁/r₂ (correspondance stricte).',
        'Généralisé : log(B₁/B₂) = a·log(R₁/R₂) + log(b). Sous-correspondance : a < 1.',
      ],
      research: {
        questions: [
          'La loi de correspondance est-elle une loi fondamentale ou un artefact des propriétés du programme VI ?',
          'Pourquoi les programmes VR produisent-ils une préférence exclusive au lieu d\'une correspondance ?',
        ],
        challenge: 'Prouve algébriquement que la mélioration sur VI concurrent donne une correspondance stricte.',
      },
      notePlaceholder: 'Si a = 0,8 et R1/R2 = 4, quel est B1/B2 ?',
    },
    es: {
      predict: [
        'Con λ1=2, λ2=1 en VI concurrente, ¿cuál es el equilibrio B1/B2?',
        '¿Qué ocurre con B1/B2 cuando a < 1 (igualación por debajo)?',
        '¿A qué R alcanza B la mitad de su máximo en la hipérbola de Herrnstein?',
      ],
      breaks: [
        'Los programas VR producen preferencia exclusiva, no igualación.',
        'El retardo de cambio (COD) es necesario para la igualación en experimentos reales.',
        'La ley de igualación es descriptiva, no un principio universal de optimalidad.',
        'La hipérbola no tiene punto de inflexión (monótonamente creciente, cóncava).',
      ],
      derive: [
        'Retroalimentación VI: r = λB/(λ+B). Tasa local: r/B = λ/(λ+B).',
        'Mejoramiento: cambio a la tasa local más alta. Equilibrio: λ₁/(λ₁+B₁) = λ₂/(λ₂+B₂).',
        'Álgebra: λ₁B₂ = λ₂B₁ → B₁/B₂ = λ₁/λ₂ = r₁/r₂ (igualación estricta).',
        'Generalizado: log(B₁/B₂) = a·log(R₁/R₂) + log(b). Igualación por debajo: a < 1.',
      ],
      research: {
        questions: [
          '¿Es la ley de igualación una ley fundamental o un artefacto de las propiedades del programa VI?',
          '¿Por qué los programas VR producen preferencia exclusiva en lugar de igualación?',
        ],
        challenge: 'Demuestra algebraicamente que el mejoramiento en VI concurrente produce igualación estricta.',
      },
      notePlaceholder: 'Si a = 0,8 y R1/R2 = 4, ¿cuál es B1/B2?',
    },
    nl: {
      predict: [
        'Met λ1=2, λ2=1 op gelijktijdig VI: wat is het evenwicht B1/B2?',
        'Wat gebeurt er met B1/B2 wanneer a < 1 (onder-matching)?',
        'Bij welke R bereikt B de helft van zijn maximum op de Herrnstein-hyperbool?',
      ],
      breaks: [
        'VR-schema\'s produceren exclusieve voorkeur, geen matching.',
        'Changeover delay (COD) is nodig voor matching in echte experimenten.',
        'De matchingwet is beschrijvend, geen universeel optimaliteitsprincipe.',
        'De hyperbool heeft geen buigpunt (monotoon stijgend, concaaf).',
      ],
      derive: [
        'VI-terugkoppeling: r = λB/(λ+B). Lokale snelheid: r/B = λ/(λ+B).',
        'Melioratie: overstap naar hogere lokale snelheid. Evenwicht: λ₁/(λ₁+B₁) = λ₂/(λ₂+B₂).',
        'Algebra: λ₁B₂ = λ₂B₁ → B₁/B₂ = λ₁/λ₂ = r₁/r₂ (strikte matching).',
        'Gegeneraliseerd: log(B₁/B₂) = a·log(R₁/R₂) + log(b). Onder-matching: a < 1.',
      ],
      research: {
        questions: [
          'Is de matchingwet een fundamentele wet of een artefact van VI-schema-eigenschappen?',
          'Waarom produceren VR-schema\'s exclusieve voorkeur in plaats van matching?',
        ],
        challenge: 'Bewijs algebraïsch dat melioratie op gelijktijdig VI strikte matching oplevert.',
      },
      notePlaceholder: 'Als a = 0,8 en R1/R2 = 4, wat is B1/B2?',
    },
  },

  'opinion-dynamics': {
    de: {
      predict: [
        'Mache Agent 1 vollständig stur: W[0]=[1,0,0,...]. Was passiert mit dem Konsens?',
        'Verwende eine zyklische Permutation. Gibt isPrimitive true oder false zurück?',
        'Starte mit polarisierten [0,0,1,1]. Garantiert die mittelwerterhaltende Eigenschaft Konsens=0,5?',
      ],
      breaks: [
        'Reduzibles W: mehrere Fixpunktattraktoren (blockdiagonales Beispiel).',
        'Zyklisches/periodisches W: keine Konvergenz; isPrimitive = false.',
        'Nur lineares Modell; das Deffuant-Bounded-Confidence-Modell hat nichtlineare Schwellenwerte.',
      ],
      derive: [
        'x(t+1) = W·x(t). Nach T Schritten: x(T) = Wᵀ·x(0). Für T→∞: Wᵀ → 1·πᵀ für ergodisches W.',
        'π: eindeutiger linker Eigenvektor mit Eigenwert 1 (stationäre Verteilung der Markov-Kette W).',
        'Potenziteration auf Wᵀ: v ← Wᵀv/‖Wᵀv‖₁ konvergiert zu π für primitives W.',
      ],
      research: {
        questions: [
          'Welche Bedingungen an W garantieren Konvergenz zu einem eindeutigen Konsens?',
          'Wie beeinflusst die Netzwerktopologie (Stern, Ring, vollständig) die Konvergenzgeschwindigkeit?',
        ],
        challenge: 'Leite die exakte stationäre Verteilung für ein 3-Agenten-W mit einem sturen Agenten her.',
      },
      notePlaceholder: 'Warum hängt die stationäre Verteilung von der Matrix-Topologie ab, nicht nur von den Anfangsmeinungen?',
    },
    fr: {
      predict: [
        'Rends l\'agent 1 complètement têtu : W[0]=[1,0,0,...]. Que se passe-t-il avec le consensus ?',
        'Utilise une permutation cyclique. isPrimitive retourne-t-il true ou false ?',
        'Commence avec [0,0,1,1] polarisé. La propriété de conservation de la moyenne garantit-elle consensus=0,5 ?',
      ],
      breaks: [
        'W réductible : plusieurs attracteurs à point fixe (exemple bloc-diagonal).',
        'W cyclique/périodique : pas de convergence ; isPrimitive = false.',
        'Modèle linéaire uniquement ; le modèle Deffuant à confiance bornée a des seuils non linéaires.',
      ],
      derive: [
        'x(t+1) = W·x(t). Après T étapes : x(T) = Wᵀ·x(0). Quand T→∞ : Wᵀ → 1·πᵀ pour W ergodique.',
        'π : vecteur propre gauche unique avec valeur propre 1 (distribution stationnaire de la chaîne de Markov W).',
        'Itération de puissance sur Wᵀ : v ← Wᵀv/‖Wᵀv‖₁ converge vers π pour W primitif.',
      ],
      research: {
        questions: [
          'Quelles conditions sur W garantissent la convergence vers un consensus unique ?',
          'Comment la topologie du réseau (étoile, anneau, complet) affecte-t-elle la vitesse de convergence ?',
        ],
        challenge: 'Dérive la distribution stationnaire exacte pour un W à 3 agents avec un agent têtu.',
      },
      notePlaceholder: 'Pourquoi la distribution stationnaire dépend-elle de la topologie matricielle, pas seulement des opinions initiales ?',
    },
    es: {
      predict: [
        'Haz al agente 1 completamente terco: W[0]=[1,0,0,...]. ¿Qué ocurre con el consenso?',
        'Usa una permutación cíclica. ¿isPrimitive devuelve true o false?',
        'Empieza con [0,0,1,1] polarizado. ¿La propiedad de conservación de la media garantiza consenso=0,5?',
      ],
      breaks: [
        'W reducible: múltiples atractores de punto fijo (ejemplo bloque-diagonal).',
        'W cíclico/periódico: sin convergencia; isPrimitive = false.',
        'Solo modelo lineal; el modelo Deffuant de confianza acotada tiene umbrales no lineales.',
      ],
      derive: [
        'x(t+1) = W·x(t). Después de T pasos: x(T) = Wᵀ·x(0). Para T→∞: Wᵀ → 1·πᵀ para W ergódico.',
        'π: vector propio izquierdo único con valor propio 1 (distribución estacionaria de la cadena de Markov W).',
        'Iteración de potencias en Wᵀ: v ← Wᵀv/‖Wᵀv‖₁ converge a π para W primitivo.',
      ],
      research: {
        questions: [
          '¿Qué condiciones sobre W garantizan convergencia a un consenso único?',
          '¿Cómo afecta la topología de la red (estrella, anillo, completo) a la velocidad de convergencia?',
        ],
        challenge: 'Deriva la distribución estacionaria exacta para un W de 3 agentes con un agente terco.',
      },
      notePlaceholder: '¿Por qué la distribución estacionaria depende de la topología matricial, no solo de las opiniones iniciales?',
    },
    nl: {
      predict: [
        'Maak agent 1 volledig koppig: W[0]=[1,0,0,...]. Wat gebeurt er met de consensus?',
        'Gebruik een cyclische permutatie. Geeft isPrimitive true of false terug?',
        'Begin met gepolariseerd [0,0,1,1]. Garandeert de gemiddelde-conserverende eigenschap consensus=0,5?',
      ],
      breaks: [
        'Reduceerbaar W: meerdere vaste-punt-attractoren (blokdiagonaal voorbeeld).',
        'Cyclisch/periodiek W: geen convergentie; isPrimitive = false.',
        'Alleen lineair model; het Deffuant begrensde-vertrouwen model heeft niet-lineaire drempels.',
      ],
      derive: [
        'x(t+1) = W·x(t). Na T stappen: x(T) = Wᵀ·x(0). Voor T→∞: Wᵀ → 1·πᵀ voor ergodisch W.',
        'π: unieke linker eigenvector met eigenwaarde 1 (stationaire verdeling van Markov-keten W).',
        'Machtsherhaling op Wᵀ: v ← Wᵀv/‖Wᵀv‖₁ convergeert naar π voor primitief W.',
      ],
      research: {
        questions: [
          'Welke voorwaarden op W garanderen convergentie naar een unieke consensus?',
          'Hoe beïnvloedt de netwerktopologie (ster, ring, volledig) de convergentiesnelheid?',
        ],
        challenge: 'Leid de exacte stationaire verdeling af voor een W met 3 agenten met één koppige agent.',
      },
      notePlaceholder: 'Waarom hangt de stationaire verdeling af van de matrixtopologie, niet alleen van de beginmeningen?',
    },
  },

  'prisoner-dilemma': {
    de: {
      predict: [
        'Hat bei den Standardeinstellungen Kooperation oder Defektion einen höheren Gegenwartswert bei δ=0,6?',
        'Was ist das minimale δ, das für rationale Kooperation unter dem Grimm-Auslöser erforderlich ist?',
        'Wenn T von 5 auf 6 steigt, steigt oder fällt δ*?',
      ],
      breaks: [
        'Der Grimm-Auslöser erfordert unendliche oder unsichere Wiederholung. Bei einem bekannten festen Endpunkt zerfällt die Kooperation durch Rückwärtsinduktion.',
        'δ ist die Fortsetzungswahrscheinlichkeit, kein Zeitdiskontierungsfaktor per se.',
        '2R > T+S ist für die PD-Bedingung erforderlich. Bei Verletzung ist Kooperation kein soziales Optimum.',
        'Auszahlungs-Schieberegler, die T>R>P>S oder 2R>T+S verletzen, erzeugen eine Warnung.',
      ],
      derive: [
        'Grimm-Auslöser kooperiert, wenn der Gegenwartswert der Kooperation den der Defektion übersteigt.',
        'Kritischer Diskontierungsfaktor.',
        'dδ*/dT > 0 (höhere Versuchungsauszahlung erhöht die Schwelle, Unabhängigkeit von S).',
        'TFT-Schwellenwert (strenger).',
      ],
      research: {
        questions: [
          'Axelrod (ungeprüft) führte Turniere durch, die zeigten, dass TFT gewinnt. Warum könnte TFT in einer lauten Umgebung den Grimm-Auslöser übertreffen?',
          'Friedman (ungeprüft) zeigte, dass der Grimm-Auslöser teilspieloptimal ist. Was bedeutet „teilspieloptimal"?',
        ],
        challenge: 'Simuliere eine Population von Strategien (Kooperieren, Defektieren, TFT, Grimm) mit δ=0,7 und T=5,R=3,P=1,S=0. Welche Strategie dominiert?',
      },
      notePlaceholder: 'Warum erfordert der Grimm-Auslöser δ ≥ δ* für Kooperation …',
    },
    fr: {
      predict: [
        'Avec les paramètres par défaut, la coopération ou la défection a-t-elle une valeur actuelle plus élevée à δ=0,6 ?',
        'Quel est le δ minimum requis pour une coopération rationnelle sous le déclencheur sévère ?',
        'Si T passe de 5 à 6, est-ce que δ* augmente ou diminue ?',
      ],
      breaks: [
        'Le déclencheur sévère nécessite une répétition infinie ou incertaine. Avec une fin connue et fixe, l\'induction à rebours démantèle la coopération.',
        'δ est la probabilité de continuation, pas un facteur d\'actualisation du temps per se.',
        '2R > T+S est requis pour la condition DP. Si violé, la coopération n\'est pas un optimum social.',
        'Les curseurs de gains qui violent T>R>P>S ou 2R>T+S génèrent un avertissement.',
      ],
      derive: [
        'Le déclencheur sévère coopère si la valeur actuelle de la coopération dépasse celle de la défection.',
        'Facteur d\'actualisation critique.',
        'dδ*/dT > 0 (gain de tentation plus élevé augmente le seuil, indépendance de S).',
        'Seuil TFT (plus strict).',
      ],
      research: {
        questions: [
          'Axelrod (non vérifié) a mené des tournois montrant que TFT gagne. Pourquoi TFT pourrait-il surpasser le déclencheur sévère dans un environnement bruyant ?',
          'Friedman (non vérifié) a montré que le déclencheur sévère est parfait en sous-jeux. Que signifie « parfait en sous-jeux » ?',
        ],
        challenge: 'Simule une population de stratégies (Coopérer, Défecter, TFT, Sévère) avec δ=0,7 et T=5,R=3,P=1,S=0. Quelle stratégie domine ?',
      },
      notePlaceholder: 'Pourquoi le déclencheur sévère nécessite-t-il δ ≥ δ* pour la coopération …',
    },
    es: {
      predict: [
        'Con los parámetros predeterminados, ¿la cooperación o la defección tiene mayor valor presente en δ=0,6?',
        '¿Cuál es el δ mínimo requerido para la cooperación racional bajo el disparador severo?',
        'Si T aumenta de 5 a 6, ¿δ* sube o baja?',
      ],
      breaks: [
        'El disparador severo requiere repetición infinita o incierta. Con un punto final fijo conocido, la inducción hacia atrás deshace la cooperación.',
        'δ es la probabilidad de continuación, no un factor de descuento temporal per se.',
        '2R > T+S es requerido para la condición del DP. Si se viola, la cooperación no es un óptimo social.',
        'Los deslizadores de pagos que violan T>R>P>S o 2R>T+S generan una advertencia.',
      ],
      derive: [
        'El disparador severo coopera si el valor presente de la cooperación supera al de la defección.',
        'Factor de descuento crítico.',
        'dδ*/dT > 0 (mayor pago por tentación eleva el umbral, independencia de S).',
        'Umbral TFT (más estricto).',
      ],
      research: {
        questions: [
          'Axelrod (no verificado) realizó torneos que mostraron que TFT gana. ¿Por qué TFT podría superar al disparador severo en un entorno ruidoso?',
          'Friedman (no verificado) demostró que el disparador severo es perfecto en subjuegos. ¿Qué significa "perfecto en subjuegos"?',
        ],
        challenge: 'Simula una población de estrategias (Cooperar, Defectar, TFT, Severo) con δ=0,7 y T=5,R=3,P=1,S=0. ¿Qué estrategia domina?',
      },
      notePlaceholder: '¿Por qué el disparador severo requiere δ ≥ δ* para la cooperación …',
    },
    nl: {
      predict: [
        'Heeft bij de standaardinstellingen samenwerking of defectie een hogere contante waarde bij δ=0,6?',
        'Wat is de minimale δ die nodig is voor rationele samenwerking onder de grimmige trigger?',
        'Als T stijgt van 5 naar 6, stijgt of daalt δ* dan?',
      ],
      breaks: [
        'De grimmige trigger vereist oneindige of onzekere herhaling. Met een bekend vast eindpunt ontrafeld achterwaartse inductie samenwerking.',
        'δ is de voortzettingswaarschijnlijkheid, niet per se een tijdsdisconteringsfactor.',
        '2R > T+S is vereist voor de PD-voorwaarde. Als geschonden is samenwerking geen sociaal optimum.',
        'Uitbetalingsschuifregelaars die T>R>P>S of 2R>T+S schenden genereren een waarschuwing.',
      ],
      derive: [
        'Grimmige trigger werkt samen als de contante waarde van samenwerking die van defectie overtreft.',
        'Kritische disconteringsfactor.',
        'dδ*/dT > 0 (hogere verleidingsuitbetaling verhoogt drempel, onafhankelijk van S).',
        'TFT-drempel (strenger).',
      ],
      research: {
        questions: [
          'Axelrod (niet geverifieerd) voerde toernooien uit waaruit bleek dat TFT wint. Waarom zou TFT de grimmige trigger kunnen overtreffen in een lawaaierige omgeving?',
          'Friedman (niet geverifieerd) toonde aan dat de grimmige trigger subgame-perfect is. Wat betekent "subgame-perfect"?',
        ],
        challenge: 'Simuleer een populatie van strategieën (Samenwerken, Defecteren, TFT, Grimmig) met δ=0,7 en T=5,R=3,P=1,S=0. Welke strategie domineert?',
      },
      notePlaceholder: 'Waarom vereist de grimmige trigger δ ≥ δ* voor samenwerking …',
    },
  },

  'reinforcement-learning': {
    de: {
      predict: [
        'Setze γ = 0,50 (unter γ* ≈ 0,56). Welches Terminal bevorzugt der Agent nach dem Training?',
        'Setze ε = 0 (rein gierig von Anfang an). Konvergiert der Agent zur optimalen Politik? Warum oder warum nicht?',
        'Setze α = 1. Wie ändern sich Konvergenzgeschwindigkeit und Stabilität im Vergleich zu α = 0,1?',
      ],
      breaks: [
        'Tabellarisches Q-Lernen skaliert nicht auf große oder kontinuierliche Zustandsräume.',
        'ε-gieriges Erkunden kann ineffizient sein; UCB oder Thompson-Sampling sind besser.',
        'Keine Funktionsapproximation: jedes (s,a) ist unabhängig — keine Verallgemeinerung über Zustände.',
        'Setzt stationäre MDP voraus; nicht-stationäre Belohnungen erfordern adaptive Lernraten.',
      ],
      derive: [
        'Bellman-Optimalität: Q*(s,a) = E[R + γ·max_a\' Q*(s\',a\') | s,a].',
        'Q-Lernen konvergiert zu Q* für endliche MDPs, wenn alle (s,a) unendlich oft besucht werden und α_t mit der richtigen Rate gegen 0 geht.',
        'Korridor-Schwellenwert: Agent bevorzugt +10 wenn γ^6·10 > γ^2·1 → γ^4 > 1/10 → γ > 10^{−1/4}.',
        'Spielerruinen-Formel: P(b erreichen | start=k, Schranken 0 und b) = k/b für unverzerrte Bewegung. Hier k=2, b=8 → P = 1/4.',
      ],
      research: {
        questions: [
          'Warum konvergiert Q-Lernen off-policy, während SARSA on-policy ist?',
          'Wie wägt der Diskontierungsfaktor γ zwischen sofortigen und verzögerten Belohnungen ab?',
        ],
        challenge: 'Leite das exakte Q* für jeden Zustand im Korridor für γ = 0,9 her und verifiziere es numerisch.',
      },
      notePlaceholder: 'Warum lässt ein höherer Diskontierungsfaktor den Agenten die ferne große Belohnung bevorzugen?',
    },
    fr: {
      predict: [
        'Pose γ = 0,50 (en dessous de γ* ≈ 0,56). Quel terminal l\'agent préfère-t-il après l\'entraînement ?',
        'Pose ε = 0 (purement gourmand dès le début). L\'agent converge-t-il vers la politique optimale ? Pourquoi ou pourquoi pas ?',
        'Pose α = 1. Comment la vitesse de convergence et la stabilité changent-elles par rapport à α = 0,1 ?',
      ],
      breaks: [
        'L\'apprentissage Q tabulaire ne passe pas à l\'échelle pour les grands espaces d\'états ou les espaces continus.',
        'L\'exploration ε-gourmande peut être inefficace ; UCB ou l\'échantillonnage de Thompson font mieux.',
        'Pas d\'approximation de fonction : chaque (s,a) est indépendant — pas de généralisation entre états.',
        'Suppose la stationnarité du MDP ; les récompenses non stationnaires nécessitent des taux d\'apprentissage adaptatifs.',
      ],
      derive: [
        'Optimalité de Bellman : Q*(s,a) = E[R + γ·max_a\' Q*(s\',a\') | s,a].',
        'L\'apprentissage Q converge vers Q* pour les MDP finis si tous les (s,a) sont visités infiniment souvent et α_t → 0 au bon rythme.',
        'Seuil corridor : l\'agent préfère +10 si γ^6·10 > γ^2·1 → γ^4 > 1/10 → γ > 10^{−1/4}.',
        'Formule de ruine du joueur : P(atteindre b | start=k, barrières 0 et b) = k/b pour une marche sans biais. Ici k=2, b=8 → P = 1/4.',
      ],
      research: {
        questions: [
          'Pourquoi l\'apprentissage Q converge-t-il hors-politique alors que SARSA est en-politique ?',
          'Comment le facteur d\'actualisation γ arbitre-t-il entre les récompenses immédiates et différées ?',
        ],
        challenge: 'Dérive le Q* exact pour chaque état dans le corridor pour γ = 0,9, puis vérifie numériquement.',
      },
      notePlaceholder: 'Pourquoi un facteur d\'actualisation plus élevé fait-il préférer à l\'agent la grande récompense distante ?',
    },
    es: {
      predict: [
        'Establece γ = 0,50 (por debajo de γ* ≈ 0,56). ¿Qué terminal prefiere el agente después del entrenamiento?',
        'Establece ε = 0 (puramente codicioso desde el principio). ¿El agente converge a la política óptima? ¿Por qué o por qué no?',
        'Establece α = 1. ¿Cómo cambian la velocidad de convergencia y la estabilidad en comparación con α = 0,1?',
      ],
      breaks: [
        'El aprendizaje Q tabular no escala a espacios de estados grandes o continuos.',
        'La exploración ε-codiciosa puede ser ineficiente; UCB o el muestreo de Thompson funcionan mejor.',
        'Sin aproximación de función: cada (s,a) es independiente — sin generalización entre estados.',
        'Asume estacionariedad del MDP; las recompensas no estacionarias requieren tasas de aprendizaje adaptativas.',
      ],
      derive: [
        'Optimalidad de Bellman: Q*(s,a) = E[R + γ·max_a\' Q*(s\',a\') | s,a].',
        'El aprendizaje Q converge a Q* para MDPs finitos si todos los (s,a) se visitan infinitamente a menudo y α_t → 0 a la tasa correcta.',
        'Umbral del corredor: el agente prefiere +10 si γ^6·10 > γ^2·1 → γ^4 > 1/10 → γ > 10^{−1/4}.',
        'Fórmula de ruina del jugador: P(alcanzar b | start=k, barreras 0 y b) = k/b para paseo sin sesgo. Aquí k=2, b=8 → P = 1/4.',
      ],
      research: {
        questions: [
          '¿Por qué el aprendizaje Q converge fuera de política mientras que SARSA es en política?',
          '¿Cómo pondera el factor de descuento γ entre recompensas inmediatas y diferidas?',
        ],
        challenge: 'Deriva el Q* exacto para cada estado en el corredor para γ = 0,9, luego verifica numéricamente.',
      },
      notePlaceholder: '¿Por qué un factor de descuento más alto hace que el agente prefiera la recompensa grande lejana?',
    },
    nl: {
      predict: [
        'Stel γ = 0,50 in (onder γ* ≈ 0,56). Welk eindpunt geeft de agent de voorkeur na training?',
        'Stel ε = 0 in (puur hebzuchtig vanaf het begin). Convergeert de agent naar het optimale beleid? Waarom of waarom niet?',
        'Stel α = 1 in. Hoe veranderen convergentiesnelheid en stabiliteit vergeleken met α = 0,1?',
      ],
      breaks: [
        'Tabellaire Q-learning schaalt niet naar grote of continue toestandsruimten.',
        'ε-hebzuchtige verkenning kan inefficiënt zijn; UCB of Thompson-sampling doen het beter.',
        'Geen functieapproximatie: elke (s,a) is onafhankelijk — geen generalisatie tussen toestanden.',
        'Veronderstelt MDP-stationariteit; niet-stationaire beloningen vereisen adaptieve leersnelheden.',
      ],
      derive: [
        'Bellman-optimaliteit: Q*(s,a) = E[R + γ·max_a\' Q*(s\',a\') | s,a].',
        'Q-learning convergeert naar Q* voor eindige MDPs als alle (s,a) oneindig vaak worden bezocht en α_t → 0 met de juiste snelheid.',
        'Corridordrempel: agent geeft voorkeur aan +10 als γ^6·10 > γ^2·1 → γ^4 > 1/10 → γ > 10^{−1/4}.',
        'Gokkerruïneformule: P(b bereiken | start=k, barrières 0 en b) = k/b voor onbevooroordeelde wandeling. Hier k=2, b=8 → P = 1/4.',
      ],
      research: {
        questions: [
          'Waarom convergeert Q-learning off-policy terwijl SARSA on-policy is?',
          'Hoe weegt de disconteringsfactor γ onmiddellijke tegen uitgestelde beloningen af?',
        ],
        challenge: 'Leid het exacte Q* af voor elke toestand in de corridor voor γ = 0,9, en verifieer numeriek.',
      },
      notePlaceholder: 'Waarom laat een hogere disconteringsfactor de agent de verre grote beloning prefereren?',
    },
  },

  'rescorla-wagner': {
    de: {
      predict: [
        'Nach 20 A-only-Versuchen (αβ=0,25, λ=1): Was ist V_A?',
        'Warum wird B in einem Blocking-Experiment nie konditioniert, obwohl es immer mit dem US gepaart wird?',
        'Wenn α_A=0,8 und α_B=0,2 (gleiche β): Was ist das langfristige Verhältnis V_A/V_B in einem Overshadowing-Experiment?',
      ],
      breaks: [
        'Latente Hemmung: Vorexposition eines CS vor der Konditionierung verlangsamt den Erwerb — nicht erfasst.',
        'Extinktion ist kein Verlernen: spontane Erholung nach Extinktion widerspricht V, das auf 0 zurückkehrt.',
        'Keine Aufmerksamkeitsänderungen: Mackintosh (1975) und Pearce-Hall (1980) fügen dynamisches α_i hinzu.',
        'Nur Versuchsebenen-Modell: keine Timing innerhalb eines Versuchs, keine Intervalle zwischen Versuchen.',
        'Menschliche Blocking-Ergebnisse sind gemischt: robust bei Tieren, inkonsistent beim Menschen.',
      ],
      derive: [
        'Regel: ΔV_i = α_i·β·(λ−ΣV). Gesamter Vorhersagefehler λ−ΣV wird von allen vorhandenen Reizen geteilt.',
        'Einzelner Hinweis: ΔV = αβ(λ−V) → V_{n+1}=(1−αβ)V_n+αβλ → V_n=λ(1−(1−αβ)^n).',
        'Blocking: V_A=λ vor AB-Phase → Fehler = λ−λ−V_B = −V_B ≈ 0 → B lernt nichts.',
        'Overshadowing: ΔV_A/ΔV_B = α_A/α_B immer → V_A/V_B = α_A/α_B im Gleichgewicht.',
        'Konditionierte Hemmung: A+ gibt V_A↑; AX− gibt λ=0, also wird V_X negativ getrieben, um V_A zu neutralisieren.',
      ],
      research: {
        questions: [
          'Wie erklärt das Rescorla-Wagner-Modell den inversen Basisraten-Effekt?',
          'Was ist der wesentliche Unterschied zwischen dem Rescorla-Wagner- und dem Mackintosh (1975)-Modell?',
        ],
        challenge: 'Zeige, dass im Overshadowing (AB+-Versuche von V_A=V_B=0) das Verhältnis V_A/V_B = α_A/α_B bei jedem Versuch aufrechterhalten wird, nicht nur im Asymptoten.',
      },
      notePlaceholder: 'Warum zeigt Blocking, dass Überraschung, nicht bloße Paarung, das Lernen antreibt?',
    },
    fr: {
      predict: [
        'Après 20 essais A seul (αβ=0,25, λ=1) : quel est V_A ?',
        'Dans une expérience de blocage, pourquoi B n\'est-il jamais conditionné même s\'il est toujours associé au SI ?',
        'Si α_A=0,8 et α_B=0,2 (même β) : quel est le ratio long terme V_A/V_B dans une expérience d\'ombrage ?',
      ],
      breaks: [
        'Inhibition latente : pré-exposer un SC avant le conditionnement retarde l\'acquisition — non capturé.',
        'L\'extinction n\'est pas un désapprentissage : la récupération spontanée après extinction contredit le retour de V à 0.',
        'Pas de changements d\'attention : Mackintosh (1975) et Pearce-Hall (1980) ajoutent un α_i dynamique.',
        'Modèle au niveau des essais uniquement : pas de temporalité dans un essai, pas d\'intervalles inter-essais.',
        'Les résultats humains de blocage sont mixtes : robustes chez les animaux, inconsistants chez les humains.',
      ],
      derive: [
        'Règle : ΔV_i = α_i·β·(λ−ΣV). L\'erreur de prédiction totale λ−ΣV est partagée par tous les stimuli présents.',
        'Indice unique : ΔV = αβ(λ−V) → V_{n+1}=(1−αβ)V_n+αβλ → V_n=λ(1−(1−αβ)^n).',
        'Blocage : V_A=λ avant la phase AB → erreur = λ−λ−V_B = −V_B ≈ 0 → B n\'apprend rien.',
        'Ombrage : ΔV_A/ΔV_B = α_A/α_B toujours → V_A/V_B = α_A/α_B à l\'équilibre.',
        'Inhibition conditionnée : A+ donne V_A↑ ; AX− donne λ=0, donc V_X est entraîné négatif pour annuler V_A.',
      ],
      research: {
        questions: [
          'Comment le modèle Rescorla-Wagner explique-t-il l\'effet de taux de base inverse ?',
          'Quelle est la différence clé entre les modèles Rescorla-Wagner et Mackintosh (1975) ?',
        ],
        challenge: 'Montre que dans l\'ombrage (essais AB+ depuis V_A=V_B=0), le ratio V_A/V_B = α_A/α_B est maintenu à chaque essai, pas seulement à l\'asymptote.',
      },
      notePlaceholder: 'Pourquoi le blocage démontre-t-il que la surprise, pas la simple association, conduit l\'apprentissage ?',
    },
    es: {
      predict: [
        'Después de 20 ensayos solo con A (αβ=0,25, λ=1): ¿cuál es V_A?',
        'En un experimento de bloqueo, ¿por qué B nunca se condiciona aunque siempre se empareja con el EI?',
        'Si α_A=0,8 y α_B=0,2 (misma β): ¿cuál es la razón a largo plazo V_A/V_B en un experimento de ensombrecimiento?',
      ],
      breaks: [
        'Inhibición latente: pre-exponer un EC antes del condicionamiento retrasa la adquisición — no captado.',
        'La extinción no es olvido: la recuperación espontánea tras la extinción contradice que V vuelva a 0.',
        'Sin cambios de atención: Mackintosh (1975) y Pearce-Hall (1980) añaden α_i dinámico.',
        'Solo modelo a nivel de ensayo: sin temporización dentro del ensayo, sin intervalos entre ensayos.',
        'Los resultados humanos de bloqueo son mixtos: robustos en animales, inconsistentes en humanos.',
      ],
      derive: [
        'Regla: ΔV_i = α_i·β·(λ−ΣV). El error de predicción total λ−ΣV es compartido por todos los estímulos presentes.',
        'Pista única: ΔV = αβ(λ−V) → V_{n+1}=(1−αβ)V_n+αβλ → V_n=λ(1−(1−αβ)^n).',
        'Bloqueo: V_A=λ antes de la fase AB → error = λ−λ−V_B = −V_B ≈ 0 → B no aprende nada.',
        'Ensombrecimiento: ΔV_A/ΔV_B = α_A/α_B siempre → V_A/V_B = α_A/α_B en el equilibrio.',
        'Inhibición condicionada: A+ da V_A↑; AX− da λ=0, así V_X se impulsa negativo para cancelar V_A.',
      ],
      research: {
        questions: [
          '¿Cómo explica el modelo Rescorla-Wagner el efecto de tasa base inversa?',
          '¿Cuál es la diferencia clave entre los modelos Rescorla-Wagner y Mackintosh (1975)?',
        ],
        challenge: 'Demuestra que en el ensombrecimiento (ensayos AB+ desde V_A=V_B=0), la razón V_A/V_B = α_A/α_B se mantiene en cada ensayo, no solo en la asíntota.',
      },
      notePlaceholder: '¿Por qué el bloqueo demuestra que la sorpresa, no el mero emparejamiento, impulsa el aprendizaje?',
    },
    nl: {
      predict: [
        'Na 20 alleen-A-proeven (αβ=0,25, λ=1): wat is V_A?',
        'Waarom wordt B in een blokkeringsexperiment nooit geconditioneerd, ook al wordt het altijd gekoppeld aan de US?',
        'Als α_A=0,8 en α_B=0,2 (zelfde β): wat is de langetermijnverhouding V_A/V_B in een overshadowing-experiment?',
      ],
      breaks: [
        'Latente remming: pre-blootstelling van een CS voor conditionering vertraagt acquisitie — niet gevangen.',
        'Extinctie is geen afleren: spontaan herstel na extinctie weerspreekt dat V terugkeert naar 0.',
        'Geen aandachtsveranderingen: Mackintosh (1975) en Pearce-Hall (1980) voegen dynamisch α_i toe.',
        'Alleen model op proefniveau: geen timing binnen een proef, geen tussenproefintervallen.',
        'Menselijke blokkeringsresultaten zijn gemengd: robuust bij dieren, inconsistent bij mensen.',
      ],
      derive: [
        'Regel: ΔV_i = α_i·β·(λ−ΣV). Totale voorspellingsfout λ−ΣV wordt gedeeld door alle aanwezige stimuli.',
        'Enkele aanwijzing: ΔV = αβ(λ−V) → V_{n+1}=(1−αβ)V_n+αβλ → V_n=λ(1−(1−αβ)^n).',
        'Blokkering: V_A=λ vóór AB-fase → fout = λ−λ−V_B = −V_B ≈ 0 → B leert niets.',
        'Overshadowing: ΔV_A/ΔV_B = α_A/α_B altijd → V_A/V_B = α_A/α_B in evenwicht.',
        'Geconditioneerde remming: A+ geeft V_A↑; AX− geeft λ=0, dus V_X wordt negatief gedreven om V_A te annuleren.',
      ],
      research: {
        questions: [
          'Hoe verklaart het Rescorla-Wagner-model het inverse basissnelheidseffect?',
          'Wat is het cruciale verschil tussen de modellen van Rescorla-Wagner en Mackintosh (1975)?',
        ],
        challenge: 'Laat zien dat bij overshadowing (AB+-proeven vanaf V_A=V_B=0) de verhouding V_A/V_B = α_A/α_B bij elke proef wordt gehandhaafd, niet alleen bij de asymptoot.',
      },
      notePlaceholder: 'Waarom toont blokkering aan dat verrassing, niet louter koppeling, leren aandrijft?',
    },
  },

  'signal-detection': {
    de: {
      predict: [
        'Wenn d′=2 und dein Kriterium unverzerrt ist (c=0), was sind H und FA?',
        'Was passiert mit der ROC-Kurve, wenn d′→0?',
        'Ein Radiologe möchte keinen Krebs verpassen. Sollte er ein liberales oder konservatives Kriterium verwenden?',
      ],
      breaks: [
        'Nur gleiche Varianz Gauß\'sch; reale Signalverteilungen haben oft höhere Varianz als Rauschen.',
        'Keine Reaktionszeit oder zeitliche Unsicherheit.',
        'A′ ist eine Näherung für H<FA — verwende den parametrischen AUC=Φ(d′/√2) als Hauptmaß.',
        'Keine Berücksichtigung von Vorabwahrscheinlichkeiten oder Auszahlungsmatrizen bei der Kriteriumseinstellung.',
      ],
      derive: [
        'Signal: X ~ N(d′, 1). Rauschen: X ~ N(0, 1). Beobachter sagt „Signal", wenn X > c_abs.',
        'Falscher Alarm: Beobachter sagt „Signal", wenn kein Signal vorhanden.',
        'c vom Mittelpunkt d′/2 messen: c_abs = d′/2 + c.',
        'AUC = Fläche unter ROC = Wahrscheinlichkeit korrekt in 2AFC.',
      ],
      research: {
        questions: [
          'Wie würdest du ein Experiment zur Messung von d′ für eine Radiologieaufgabe gestalten?',
          'Warum wird AUC gegenüber dem Prozentsatz korrekt als Sensitivitätsmaß bevorzugt?',
        ],
        challenge: 'Leite AUC=Φ(d′/√2) aus der Integraldefinition her: AUC = P(X_s > X_n), wobei X_s~N(d′,1) und X_n~N(0,1).',
      },
      notePlaceholder: 'Sensitivität (d′) ist unabhängig vom Kriterium. Die ROC zeigt alle möglichen Kompromisse …',
    },
    fr: {
      predict: [
        'Si d′=2 et que ton critère est non biaisé (c=0), quels sont H et FA ?',
        'Que se passe-t-il avec la courbe ROC quand d′→0 ?',
        'Un radiologue ne veut manquer aucun cancer. Doit-il utiliser un critère libéral ou conservateur ?',
      ],
      breaks: [
        'Gaussien à variance égale uniquement ; les vraies distributions de signal ont souvent une variance plus élevée que le bruit.',
        'Pas de temps de réponse ni d\'incertitude temporelle.',
        'A′ est une approximation pour H<FA — utilise l\'AUC paramétrique =Φ(d′/√2) comme mesure principale.',
        'Pas de prise en compte des probabilités a priori ni des matrices de gains dans le réglage du critère.',
      ],
      derive: [
        'Signal : X ~ N(d′, 1). Bruit : X ~ N(0, 1). L\'observateur dit « signal » quand X > c_abs.',
        'Fausse alarme : l\'observateur dit « signal » quand il n\'y a pas de signal.',
        'Mesurer c depuis le point médian d′/2 : c_abs = d′/2 + c.',
        'AUC = aire sous la courbe ROC = probabilité correcte en 2AFC.',
      ],
      research: {
        questions: [
          'Comment concevriez-vous une expérience pour mesurer d′ pour une tâche de radiologie ?',
          'Pourquoi l\'AUC est-elle préférée au pourcentage correct comme mesure de sensibilité ?',
        ],
        challenge: 'Dérive AUC=Φ(d′/√2) à partir de la définition intégrale : AUC = P(X_s > X_n) où X_s~N(d′,1) et X_n~N(0,1).',
      },
      notePlaceholder: 'La sensibilité (d′) est indépendante du critère. La ROC montre tous les compromis possibles …',
    },
    es: {
      predict: [
        'Si d′=2 y tu criterio es imparcial (c=0), ¿cuáles son H y FA?',
        '¿Qué ocurre con la curva ROC cuando d′→0?',
        'Un radiólogo no quiere perder ningún cáncer. ¿Debe usar un criterio liberal o conservador?',
      ],
      breaks: [
        'Solo gaussiano de varianza igual; las distribuciones reales de señal a menudo tienen mayor varianza que el ruido.',
        'Sin tiempo de respuesta ni incertidumbre temporal.',
        'A′ es una aproximación para H<FA — usa el AUC paramétrico =Φ(d′/√2) como medida principal.',
        'Sin consideración de probabilidades previas ni matrices de pagos en el ajuste del criterio.',
      ],
      derive: [
        'Señal: X ~ N(d′, 1). Ruido: X ~ N(0, 1). El observador dice "señal" cuando X > c_abs.',
        'Falsa alarma: el observador dice "señal" cuando no hay señal.',
        'Medir c desde el punto medio d′/2: c_abs = d′/2 + c.',
        'AUC = área bajo la curva ROC = probabilidad correcta en 2AFC.',
      ],
      research: {
        questions: [
          '¿Cómo diseñarías un experimento para medir d′ para una tarea de radiología?',
          '¿Por qué se prefiere el AUC al porcentaje correcto como medida de sensibilidad?',
        ],
        challenge: 'Deriva AUC=Φ(d′/√2) a partir de la definición integral: AUC = P(X_s > X_n) donde X_s~N(d′,1) y X_n~N(0,1).',
      },
      notePlaceholder: 'La sensibilidad (d′) es independiente del criterio. La ROC muestra todos los posibles compromisos …',
    },
    nl: {
      predict: [
        'Als d′=2 en je criterium onbevooroordeeld is (c=0), wat zijn dan H en FA?',
        'Wat gebeurt er met de ROC-curve wanneer d′→0?',
        'Een radioloog wil geen kanker missen. Moet hij een liberaal of conservatief criterium gebruiken?',
      ],
      breaks: [
        'Alleen gelijke-variantie Gaussiaans; echte signaaldistributies hebben vaak hogere variantie dan ruis.',
        'Geen reactietijd of temporele onzekerheid.',
        'A′ is een benadering voor H<FA — gebruik parametrische AUC=Φ(d′/√2) als primaire maat.',
        'Geen rekening met voorafkansen of uitbetalingsmatrices bij het instellen van het criterium.',
      ],
      derive: [
        'Signaal: X ~ N(d′, 1). Ruis: X ~ N(0, 1). Waarnemer zegt "signaal" wanneer X > c_abs.',
        'Vals alarm: waarnemer zegt "signaal" wanneer er geen signaal is.',
        'c meten vanaf het middelpunt d′/2: c_abs = d′/2 + c.',
        'AUC = oppervlakte onder ROC = kans correct in 2AFC.',
      ],
      research: {
        questions: [
          'Hoe zou je een experiment ontwerpen om d′ te meten voor een radiologietaak?',
          'Waarom heeft AUC de voorkeur boven percentage correct als gevoeligheidsmaat?',
        ],
        challenge: 'Leid AUC=Φ(d′/√2) af uit de integraaldefintie: AUC = P(X_s > X_n) waarbij X_s~N(d′,1) en X_n~N(0,1).',
      },
      notePlaceholder: 'Gevoeligheid (d′) is onafhankelijk van het criterium. De ROC toont alle mogelijke afwegingen …',
    },
  },

  'weber-fechner': {
    de: {
      predict: [
        'Helligkeit steigt um das 8-fache. Wie viele Fechner-Schritte kommen hinzu?',
        'Bei welcher Modalität erhöht eine Verdopplung des Reizes die Empfindung am stärksten?',
        'Wo bricht das Weber-Gesetz für akustische Reize zusammen?',
      ],
      breaks: [
        'Das Weber-Gesetz versagt nahe der absoluten Schwelle (I→0) und bei Sättigung.',
        'Fechners Herleitung setzt voraus, dass alle JNDs perceptuell gleich sind — empirisch nicht etabliert.',
        'Stevens-Exponenten sind empirisch angepasst und variieren je nach Beobachter, Reizbereich und Methode.',
        'Die Referenzvariable ist wichtig: Lautstärke n≈0,67 für SPL, n≈0,3 für Intensität.',
        'MODALITÄTSWERTE SIND UNGEPRÜFTE ILLUSTRATIVE SCHÄTZUNGEN — vor dem Unterrichten gegen Stevens (1957) oder Gescheider (1997) überprüfen.',
      ],
      derive: [
        'Weber: bei der Schwelle gilt ΔI/I = k_W (empirisches Gesetz).',
        'Fechner: Jeder JND sei eine Einheit der Empfindung. dS = dI/(k_W·I).',
        'Stevens: beobachtet empirisch ein Potenzgesetz. (I^n−1)/n → ln(I) für n→0 via L\'Hôpital.',
      ],
      research: {
        questions: [
          'Warum könnten gleiche JND-Schritte KEINE gleich wahrgenommenen Unterschiede erzeugen?',
          'Wie würdest du testen, ob der Potenzgesetz-Exponent n vom Beobachter oder vom Reiz abhängt?',
        ],
        challenge: 'Leite den Fechner-Stevens-Grenzwert her: zeige, dass (I^n − 1)/n → ln(I) für n→0 mit der L\'Hôpital\'schen Regel.',
      },
      notePlaceholder: 'Weber: gleiche Verhältnisse → gleiche JNDs. Fechner: integriert das zu logarithmischer Empfindung …',
    },
    fr: {
      predict: [
        'La luminosité augmente de 8×. Combien de pas Fechner cela ajoute-t-il ?',
        'Pour quelle modalité doubler le stimulus augmente-t-il le plus la sensation ?',
        'Où la loi de Weber s\'effondre-t-elle pour les stimuli auditifs ?',
      ],
      breaks: [
        'La loi de Weber échoue près du seuil absolu (I→0) et à la saturation.',
        'La dérivation de Fechner suppose que tous les JND sont perceptuellement égaux — non établi empiriquement.',
        'Les exposants de Stevens sont ajustés empiriquement et varient selon l\'observateur, la plage de stimuli et la méthode.',
        'La variable de référence est importante : intensité sonore n≈0,67 pour SPL, n≈0,3 pour l\'intensité.',
        'LES VALEURS DE MODALITÉ SONT DES ESTIMATIONS ILLUSTRATIVES NON VÉRIFIÉES — vérifier contre Stevens (1957) ou Gescheider (1997) avant d\'enseigner.',
      ],
      derive: [
        'Weber : au seuil, ΔI/I = k_W (loi empirique).',
        'Fechner : que chaque JND soit une unité de sensation. dS = dI/(k_W·I).',
        'Stevens : observe empiriquement une loi de puissance. (I^n−1)/n → ln(I) quand n→0 via L\'Hôpital.',
      ],
      research: {
        questions: [
          'Pourquoi des pas de JND égaux pourraient-ils NE PAS produire des différences perçues égales ?',
          'Comment testeriez-vous si l\'exposant de loi de puissance n dépend de l\'observateur ou du stimulus ?',
        ],
        challenge: 'Dérive la limite Fechner-Stevens : montre que (I^n − 1)/n → ln(I) quand n→0 en utilisant la règle de L\'Hôpital.',
      },
      notePlaceholder: 'Weber : ratios égaux → JNDs égaux. Fechner : intègre cela en sensation logarithmique …',
    },
    es: {
      predict: [
        'El brillo aumenta 8×. ¿Cuántos pasos de Fechner añade eso?',
        '¿Para qué modalidad duplicar el estímulo aumenta más la sensación?',
        '¿Dónde falla la ley de Weber para estímulos auditivos?',
      ],
      breaks: [
        'La ley de Weber falla cerca del umbral absoluto (I→0) y en la saturación.',
        'La derivación de Fechner asume que todos los UMDs son perceptualmente iguales — no establecido empíricamente.',
        'Los exponentes de Stevens se ajustan empíricamente y varían según el observador, el rango del estímulo y el método.',
        'La variable de referencia importa: sonoridad n≈0,67 para SPL, n≈0,3 para intensidad.',
        'LOS VALORES DE MODALIDAD SON ESTIMACIONES ILUSTRATIVAS NO VERIFICADAS — verificar contra Stevens (1957) o Gescheider (1997) antes de enseñar.',
      ],
      derive: [
        'Weber: en el umbral, ΔI/I = k_W (ley empírica).',
        'Fechner: que cada UMD sea una unidad de sensación. dS = dI/(k_W·I).',
        'Stevens: observa empíricamente una ley de potencia. (I^n−1)/n → ln(I) cuando n→0 via L\'Hôpital.',
      ],
      research: {
        questions: [
          '¿Por qué pasos de UMD iguales podrían NO producir diferencias percibidas iguales?',
          '¿Cómo probarías si el exponente de ley de potencia n depende del observador o del estímulo?',
        ],
        challenge: 'Deriva el límite Fechner-Stevens: demuestra que (I^n − 1)/n → ln(I) cuando n→0 usando la regla de L\'Hôpital.',
      },
      notePlaceholder: 'Weber: razones iguales → UMDs iguales. Fechner: integra eso en sensación logarítmica …',
    },
    nl: {
      predict: [
        'Helderheid neemt toe met 8×. Hoeveel Fechner-stappen voegt dat toe?',
        'Voor welke modaliteit vergroot het verdubbelen van de stimulus de gewaarwording het meest?',
        'Waar faalt de wet van Weber voor auditieve stimuli?',
      ],
      breaks: [
        'De wet van Weber faalt nabij de absolute drempel (I→0) en bij verzadiging.',
        'Fechners afleiding veronderstelt dat alle JNDs perceptueel gelijk zijn — empirisch niet vastgesteld.',
        'Stevens-exponenten worden empirisch gefit en variëren per waarnemer, stimulusbereik en methode.',
        'Referentievariabele is belangrijk: luidheid n≈0,67 voor SPL, n≈0,3 voor intensiteit.',
        'MODALITEITSWAARDEN ZIJN ONVERIFIEERDE ILLUSTRATIEVE SCHATTINGEN — verifieer tegen Stevens (1957) of Gescheider (1997) voor gebruik in onderwijs.',
      ],
      derive: [
        'Weber: bij drempel geldt ΔI/I = k_W (empirische wet).',
        'Fechner: laat elke JND één eenheid gewaarwording zijn. dS = dI/(k_W·I).',
        'Stevens: observeert empirisch een machtswet. (I^n−1)/n → ln(I) voor n→0 via L\'Hôpital.',
      ],
      research: {
        questions: [
          'Waarom zouden gelijke JND-stappen NIET gelijke waargenomen verschillen kunnen produceren?',
          'Hoe zou je testen of de machtswetexponent n afhangt van de waarnemer of de stimulus?',
        ],
        challenge: 'Leid de Fechner-Stevens-grens af: laat zien dat (I^n − 1)/n → ln(I) voor n→0 met de regel van L\'Hôpital.',
      },
      notePlaceholder: 'Weber: gelijke verhoudingen → gelijke JNDs. Fechner: integreert dat tot logaritmische gewaarwording …',
    },
  },
};

/**
 * Returns translated bench strings for (benchId, lang), or null for English / missing.
 */
export function getBenchTranslation(benchId, lang) {
  if (lang === 'en') return null;
  return BENCH_TRANSLATIONS[benchId]?.[lang] ?? null;
}

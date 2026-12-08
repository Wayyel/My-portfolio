// Questions des jeux suites, devinettes et maths (le moteur est dans fun.js).
// A = index de la bonne réponse, e = explication affichée après.
(function () {
  "use strict";
  const L = (fr, en) => ({ fr, en });
  window.FUN = {
    // Suites logiques
    suites: {
      mode: "choice", img: "puzzle",
      intro: L("Trouvez ce qui vient ensuite. Indice : ce n’est jamais « banane ».", "Find what comes next. Hint: it’s never “banana”."),
      items: [
        { big: "2 · 4 · 8 · 16 · ?", opts: ["24", "32", "30", "20"], a: 1,
          e: L("Chaque nombre double. C’était l’échauffement, ne vous emballez pas.", "Each number doubles. That was the warm-up, don’t get cocky.") },
        { big: "🌑 🌒 🌓 🌔 ?", opts: ["🌘", "🌕", "🌑", "⭐"], a: 1,
          e: L("La lune grossit jusqu’à être pleine. Elle aussi aime les bons repas.", "The moon grows until it’s full. It loves a good meal too.") },
        { big: "1 · 1 · 2 · 3 · 5 · 8 · ?", opts: ["11", "12", "13", "16"], a: 2,
          e: L("Chaque nombre est la somme des deux précédents : la suite de Fibonacci. Même les tournesols la connaissent par cœur.", "Each number is the sum of the two before it: the Fibonacci sequence. Even sunflowers know it by heart."),
        },
        { big: L("U · D · T · Q · C · ?", "O · T · T · F · F · ?"), opts: ["H", "S", "X", "R"], a: 1,
          e: L("Les initiales de Un, Deux, Trois, Quatre, Cinq… Six !", "The initials of One, Two, Three, Four, Five… Six!") },
        { big: "1 · 4 · 9 · 16 · 25 · ?", opts: ["30", "36", "49", "35"], a: 1,
          e: L("Des carrés : 1², 2², 3²… 6² = 36. Rien à voir avec les carrés de chocolat, hélas.", "Squares: 1², 2², 3²… 6² = 36. Nothing to do with chocolate squares, sadly.") },
        { big: "1 · 11 · 21 · 1211 · 111221 · ?", opts: ["1112221", "312211", "122111", "211211"], a: 1,
          e: L("On lit le terme précédent à voix haute : « trois 1, deux 2, un 1 » → 312211. Le boss final !", "Read the previous term out loud: “three 1s, two 2s, one 1” → 312211. Final boss!") },
        { big: "3 · 6 · 11 · 18 · 27 · ?", opts: ["36", "38", "40", "35"], a: 1,
          e: L("Les écarts sont 3, 5, 7, 9… puis 11 : 27 + 11 = 38. Les nombres impairs font le travail en coulisses.", "The gaps are 3, 5, 7, 9… then 11: 27 + 11 = 38. Odd numbers doing the work backstage.") },
        { big: L("L · M · M · J · V · ?", "M · T · W · T · F · ?"), opts: ["S", "D", "L", "M"], a: 0,
          e: L("Lundi, Mardi, Mercredi, Jeudi, Vendredi… Samedi ! La meilleure lettre de la semaine.", "Monday, Tuesday, Wednesday, Thursday, Friday… Saturday! The best letter of the week.") },
        { big: "🕐 🕒 🕔 🕖 ?", opts: ["🕗", "🕘", "🕙", "🕛"], a: 1,
          e: L("Deux heures de plus à chaque fois : 1 h, 3 h, 5 h, 7 h… 9 h. L’heure du premier café.", "Two hours more each time: 1, 3, 5, 7… 9 o’clock. First-coffee time.") },
        { big: "1 · 2 · 6 · 24 · 120 · ?", opts: ["240", "600", "720", "144"], a: 2,
          e: L("On multiplie par 2, 3, 4, 5… puis 6 : 120 × 6 = 720. Les mathématiciens appellent ça une factorielle, les autres un mal de tête.", "Multiply by 2, 3, 4, 5… then 6: 120 × 6 = 720. Mathematicians call it a factorial, everyone else a headache.") }
      ],
      end: [
        [6, L("Cerveau en mode turbo. Vous voyez des suites partout, même dans vos chaussettes.", "Brain in turbo mode. You see sequences everywhere, even in your socks.")],
        [4, L("Très bon ! Encore un café et vous battiez la machine.", "Very good! One more coffee and you’d have beaten the machine.")],
        [0, L("Les suites, c’est comme les séries télé : on finit toujours par trouver la logique. Rejouez !", "Sequences are like TV series: you always end up getting the plot. Play again!")]
      ]
    },

    // Devinettes
    devinettes: {
      mode: "choice", img: "thinking",
      intro: L("Six devinettes, quatre réponses chacune. Réfléchissez avant de cliquer… ou pas.", "Six riddles, four answers each. Think before you click… or don’t."),
      items: [
        { q: L("Plus on m’enlève de matière, plus je deviens grand. Qui suis-je ?", "The more you take away from me, the bigger I get. What am I?"),
          opts: [L("Un ballon", "A balloon"), L("Un trou", "A hole"), L("Une dette", "A debt"), L("Un nuage", "A cloud")], a: 1,
          e: L("Un trou ! Plus on creuse, plus il grandit. Comme l’appétit le dimanche.", "A hole! The more you dig, the bigger it gets. Like Sunday appetite.") },
        { q: L("J’ai des villes sans maisons, des forêts sans arbres et de l’eau sans poissons. Qui suis-je ?", "I have cities without houses, forests without trees and water without fish. What am I?"),
          opts: [L("Un rêve", "A dream"), L("Un désert", "A desert"), L("Une carte", "A map"), L("Un jeu vidéo", "A video game")], a: 2,
          e: L("Une carte ! Tout y est, sauf les embouteillages.", "A map! Everything’s there, except traffic jams.") },
        { q: L("Il est à vous, mais les autres l’utilisent bien plus que vous. Qu’est-ce que c’est ?", "It belongs to you, but other people use it far more than you do. What is it?"),
          opts: [L("Votre prénom", "Your name"), L("Votre téléphone", "Your phone"), L("Votre canapé", "Your sofa"), L("Votre Wi-Fi", "Your Wi-Fi")], a: 0,
          e: L("Votre prénom ! (Le Wi-Fi, c’était tentant, on sait.)", "Your name! (Wi-Fi was tempting, we know.)") },
        { q: L("Qu’est-ce qui monte et descend toute la journée sans jamais bouger ?", "What goes up and down all day without ever moving?"),
          opts: [L("Un ascenseur", "An elevator"), L("Un yo-yo", "A yo-yo"), L("Le moral", "Your mood"), L("Un escalier", "A staircase")], a: 3,
          e: L("L’escalier ! L’ascenseur, lui, bouge… et tombe en panne le lundi.", "The staircase! The elevator does move… and breaks down on Mondays.") },
        { q: L("Je parle sans bouche, j’entends sans oreilles, et je réponds toujours en montagne. Qui suis-je ?", "I speak without a mouth, hear without ears, and always answer back in the mountains. What am I?"),
          opts: [L("Un perroquet", "A parrot"), L("L’écho", "An echo"), L("Le vent", "The wind"), L("Une radio", "A radio")], a: 1,
          e: L("L’écho… l’écho… l’écho. Il a toujours le dernier mot.", "An echo… echo… echo. It always gets the last word.") },
        { q: L("J’ai des touches mais je n’ouvre aucune porte. J’ai des notes mais je ne vais pas à l’école. Qui suis-je ?", "I have keys but open no doors. I have notes but never go to school. What am I?"),
          opts: [L("Un concierge", "A janitor"), L("Un cadenas", "A padlock"), L("Un piano", "A piano"), L("Un professeur", "A teacher")], a: 2,
          e: L("Un piano ! Et contrairement au professeur, il ne donne jamais de devoirs.", "A piano! And unlike a teacher, it never gives homework.") },
        { q: L("Plus il y en a, moins on voit. Qu’est-ce que c’est ?", "The more of it there is, the less you see. What is it?"),
          opts: [L("La lumière", "Light"), L("L’obscurité", "Darkness"), L("Le soleil", "The sun"), L("Les lunettes", "Glasses")], a: 1,
          e: L("L’obscurité ! Idéale pour les films d’horreur, beaucoup moins pour chercher ses clés.", "Darkness! Perfect for horror films, much less for finding your keys.") },
        { q: L("J’ai un cou mais pas de tête. Qui suis-je ?", "I have a neck but no head. What am I?"),
          opts: [L("Une girafe", "A giraffe"), L("Une écharpe", "A scarf"), L("Une bouteille", "A bottle"), L("Un chapeau", "A hat")], a: 2,
          e: L("Une bouteille ! La girafe, elle, a une tête… et elle la garde bien haute.", "A bottle! The giraffe does have a head… and keeps it held high.") },
        { q: L("Je me brise dès qu’on prononce mon nom. Qui suis-je ?", "I break as soon as you say my name. What am I?"),
          opts: [L("Un verre", "A glass"), L("Le silence", "Silence"), L("Un secret", "A secret"), L("Une promesse", "A promise")], a: 1,
          e: L("Le silence ! Vous venez d’ailleurs de le briser en lisant à voix haute.", "Silence! And you just broke it by reading this out loud.") },
        { q: L("Je cours sans jamais marcher, j’ai un lit mais je ne dors jamais. Qui suis-je ?", "I run but never walk, I have a bed but never sleep. What am I?"),
          opts: [L("Une rivière", "A river"), L("Un marathonien", "A marathon runner"), L("Un chat", "A cat"), L("Un hôtel", "A hotel")], a: 0,
          e: L("Une rivière ! Le chat, lui, a un lit et y dort 16 heures par jour.", "A river! The cat has a bed too, and sleeps in it 16 hours a day.") }
      ],
      end: [
        [6, L("Sphinx en chef : vous mangez les devinettes au petit-déjeuner.", "Chief sphinx: you eat riddles for breakfast.")],
        [4, L("Bien joué ! Vous seriez redoutable à un repas de famille.", "Well played! You’d be formidable at a family dinner.")],
        [0, L("Les devinettes sont rusées, mais vous l’êtes plus. Prenez votre revanche !", "Riddles are sneaky, but you’re sneakier. Take your revenge!")]
      ]
    },

    // Maths piégées
    maths: {
      mode: "choice", img: "abacus",
      intro: L("Des problèmes qui ont l’air faciles. Ils ont l’air seulement.", "Problems that look easy. They only look easy."),
      items: [
        { q: L("Une baguette et un croissant coûtent 1,10 € en tout. La baguette coûte 1 € de plus que le croissant. Combien coûte le croissant ?", "A baguette and a croissant cost €1.10 in total. The baguette costs €1 more than the croissant. How much is the croissant?"),
          opts: [L("0,10 €", "€0.10"), L("0,05 €", "€0.05"), L("0,01 €", "€0.01"), L("0,15 €", "€0.15")], a: 1,
          e: L("5 centimes ! Avec 10 centimes, la baguette coûterait 1,10 € et le total 1,20 €. Le cerveau adore ce piège.", "5 cents! At 10 cents, the baguette would cost €1.10 and the total €1.20. Brains love this trap.") },
        { q: L("Des nénuphars doublent de surface chaque jour. Il leur faut 48 jours pour couvrir tout l’étang. Combien de jours pour en couvrir la moitié ?", "Lily pads double in size every day. It takes 48 days to cover the whole pond. How many days to cover half of it?"),
          opts: ["24", "47", "36", "12"], a: 1,
          e: L("47 jours : la veille, il en manquait juste la moitié. Les grenouilles ont paniqué au dernier moment.", "47 days: the day before, exactly half was missing. The frogs panicked at the last minute.") },
        { q: L("5 chats attrapent 5 souris en 5 minutes. Combien de temps faut-il à 100 chats pour attraper 100 souris ?", "5 cats catch 5 mice in 5 minutes. How long do 100 cats need to catch 100 mice?"),
          opts: ["100 min", "20 min", "5 min", "1 min"], a: 2,
          e: L("5 minutes : chaque chat attrape sa souris en 5 minutes, qu’ils soient 5 ou 100. (Les souris, elles, ne trouvent pas ça drôle.)", "5 minutes: each cat catches its mouse in 5 minutes, whether there are 5 or 100. (The mice don’t find it funny.)") },
        { q: L("Pendant une course, vous doublez le deuxième. À quelle place êtes-vous ?", "During a race, you overtake the person in second place. What position are you in?"),
          opts: [L("Premier", "First"), L("Deuxième", "Second"), L("Troisième", "Third"), L("Ça dépend du vent", "Depends on the wind")], a: 1,
          e: L("Deuxième ! Vous prenez sa place, pas celle du premier. Désolé pour le podium.", "Second! You take their place, not the leader’s. Sorry about the podium.") },
        { q: L("Un escargot grimpe un mur de 10 m. Le jour il monte de 3 m, la nuit il glisse de 2 m. En combien de jours atteint-il le sommet ?", "A snail climbs a 10 m wall. By day it climbs 3 m, at night it slides back 2 m. How many days to reach the top?"),
          opts: ["10", "8", "7", "5"], a: 1,
          e: L("8 jours : après 7 nuits il est à 7 m, et le 8e jour il monte à 10 m. Il ne redescend pas, il fête ça.", "8 days: after 7 nights it’s at 7 m, and on day 8 it climbs to 10 m. No sliding back, it celebrates.") },
        { q: L("Combien de fois peut-on soustraire 10 de 100 ?", "How many times can you subtract 10 from 100?"),
          opts: ["10", "9", L("Une seule fois", "Only once"), L("À l’infini", "Infinitely")], a: 2,
          e: L("Une seule fois : après, on soustrait 10 de 90. Oui, c’est une question de mauvaise foi.", "Only once: after that, you’re subtracting 10 from 90. Yes, it’s a cheeky one.") },
        { q: L("Un fermier a 17 moutons. Tous sauf 9 s’enfuient. Combien lui en reste-t-il ?", "A farmer has 17 sheep. All but 9 run away. How many are left?"),
          opts: ["8", "9", "17", "0"], a: 1,
          e: L("9 ! « Tous sauf 9 » s’enfuient, donc 9 restent. Les plus fidèles.", "9! “All but 9” run away, so 9 stay. The loyal ones.") },
        { q: L("Combien de mois de l’année ont 28 jours ?", "How many months of the year have 28 days?"),
          opts: ["1", "12", "2", L("Ça dépend de l’année", "Depends on the year")], a: 1,
          e: L("Les 12 ! Tous les mois ont au moins 28 jours. Février n’a juste pas eu de rab.", "All 12! Every month has at least 28 days. February just didn’t get seconds.") },
        { q: L("Dans le noir, avec une seule allumette, vous trouvez une bougie, une lampe à huile et un poêle. Qu’allumez-vous en premier ?", "In the dark, with a single match, you find a candle, an oil lamp and a stove. What do you light first?"),
          opts: [L("La bougie", "The candle"), L("La lampe", "The lamp"), L("Le poêle", "The stove"), L("L’allumette", "The match")], a: 3,
          e: L("L’allumette, évidemment ! Sans elle, rien ne s’allume.", "The match, of course! Without it, nothing lights up.") },
        { q: L("Un médecin vous donne 3 pilules, une toutes les demi-heures. En combien de temps les aurez-vous toutes prises ?", "A doctor gives you 3 pills, one every half hour. How long until you’ve taken them all?"),
          opts: [L("1 h 30", "1 h 30"), L("1 h", "1 hour"), L("30 min", "30 min"), L("2 h", "2 hours")], a: 1,
          e: L("1 heure : une tout de suite, une à 30 min, la dernière à 1 h. On compte les intervalles, pas les pilules.", "1 hour: one now, one at 30 min, the last at 1 hour. Count the gaps, not the pills.") }
      ],
      end: [
        [6, L("Imbattable ! Les pièges vous voient arriver et changent de trottoir.", "Unbeatable! Traps see you coming and cross the street.")],
        [4, L("Belle logique ! Un ou deux pièges vous ont eu, comme 80 % des gens.", "Nice logic! One or two traps got you, like 80% of people.")],
        [0, L("Ces problèmes piègent même les profs de maths. Une revanche ?", "These problems even fool maths teachers. Rematch?")]
      ]
    }
  };
})();

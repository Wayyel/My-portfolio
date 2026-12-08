// Le texte de "Mon histoire" (fr / en).
// Chaque chapitre : image, année, titre, texte et la petite équation de fin.
(function () {
  const TN = { fr: "Tunisie", en: "Tunisia" };
  const FR = { fr: "France", en: "France" };
  const ch = (id, era, img, country, year, title, text, eq) => ({ id, era, img, country, year, title, text, eq });

  window.STORY = {
    ui: {
      fr: { years: "ans", ageEq: "C’est le seul x dont personne ne peut déterminer la valeur", ageLabel: "{n} ans, et l’histoire continue", kicker: "Mon histoire", book: "L’équation d’une vie", by: "Un parcours guidé par la passion des données", chapter: "Chapitre", start: "Commencer", prev: "Page précédente", next: "Page suivante", hint: "Flèches, molette ou glisser pour tourner les pages", end: "Fin… pour l’instant", restart: "Revenir au début", cv: "Voir le CV interactif", page: "Page", of: "sur", epilogue: "Clôture" },
      en: { years: "years", ageEq: "The only x whose value nobody can determine", ageLabel: "{n} years old, and the story goes on", kicker: "Storybook", book: "The Equation of a Life", by: "A journey driven by a passion for data", chapter: "Chapter", start: "Start", prev: "Previous page", next: "Next page", hint: "Arrows, scroll or swipe to turn the pages", end: "The end… for now", restart: "Back to the beginning", cv: "See the interactive CV", page: "Page", of: "of", epilogue: "Closing" }
    },
    cover: { img: "books" },
    // Âge affiché sur la couverture ("33 ans / x") : seulement l'année et le mois, jamais la date exacte
    born: { year: 1993, month: 9 },

    // 12 chapitres, dans l'ordre du parcours (fr / en)
    chapters: [
      ch("naissance", "origins", "baby", TN, "1993",
        { fr: "Un nouveau venu", en: "A New Arrival" },
        { fr: ["Un petit garçon débarque dans une grande famille. Personne ne le sait encore, mais il vient d’ouvrir son tout premier dossier : celui des chiffres."],
          en: ["A little boy lands in a big family. Nobody knows it yet, but he has just opened his very first file: numbers."] },
        { fr: "1 bébé + 1 grande famille = ∞ amour", en: "1 baby + 1 big family = ∞ love" }),
      ch("ecole", "origins", "backpack", TN, "1999",
        { fr: "Un cartable plus grand que moi", en: "A Schoolbag Bigger Than Me" },
        { fr: ["Premier jour d’école, avec un cartable presque aussi grand que moi. Je pose tellement de « pourquoi » que la maîtresse aurait mérité une prime."],
          en: ["First day of school, with a bag almost as big as me. I ask so many “whys” that my teacher deserved a bonus."] },
        { fr: "1 cartable + 1 000 « pourquoi » = curiosité", en: "1 schoolbag + 1,000 “whys” = curiosity" }),
      ch("college", "origins", "medal", TN, "2006",
        { fr: "Abonné au podium", en: "A Podium Regular" },
        { fr: ["Le collège : nouveaux visages, même habitude, finir parmi les premiers. Sage en classe, infatigable dans la cour. À la maison, on me soupçonne d’avoir avalé une calculatrice."],
          en: ["Middle school: new faces, same habit — finishing near the top. Quiet in class, unstoppable in the playground. At home, they suspect I swallowed a calculator."] },
        { fr: "travail × régularité = podium", en: "work × consistency = podium" }),
      ch("lycee", "school", "abacus", TN, "2009 – 2012",
        { fr: "x, mon premier coup de foudre", en: "x, My First Crush" },
        { fr: ["Section maths, et c’est le coup de foudre… pour une inconnue : x. La semaine, je résous des équations ; le week-end, je cours après un ballon. Au tableau comme sur le terrain, même règle : on gagne en équipe. Bac en poche, direction la suite."],
          en: ["Maths stream, and I fall head over heels… for an unknown: x. Weekdays I solve equations; weekends I chase a football. On the board or on the pitch, same rule: you win as a team. Diploma in hand, on to the next level."] },
        { fr: "maths × foot = équilibre parfait", en: "maths × football = perfect balance" }),
      ch("prepa", "prepa", "book", TN, "2012 – 2014",
        { fr: "Deux ans en apnée", en: "Two Years Holding My Breath" },
        { fr: ["Deux ans de prépa : des montagnes de formules, des nuits d’exercices, du café au litre… et des amis en or, pour la vie."],
          en: ["Two years of prep school: mountains of formulas, all-night problem sets, coffee by the litre… and friends for life."] },
        { fr: "2 ans × formules² = amis pour la vie", en: "2 years × formulas² = friends for life" }),
      ch("ingenieur", "engineer", "grad", TN, "2014 – 2017",
        { fr: "L’école d’ingénieurs", en: "Engineering School" },
        { fr: ["Concours réussi, trois ans d’école d’ingénieurs. Entre clubs et associations, je découvre qu’à plusieurs on va toujours plus loin. Diplôme en poche."],
          en: ["Entrance exam passed, three years of engineering school. Through clubs and student societies, I discover that together you always go further. Degree in hand."] },
        { fr: "1 + 1 = 3 (en équipe)", en: "1 + 1 = 3 (as a team)" }),
      ch("travail", "career", "gear", TN, "2017 – 2022",
        { fr: "Premiers pas dans l’industrie", en: "First Steps in Industry" },
        { fr: ["Cinq ans dans l’industrie automobile à traquer chaque seconde perdue sur les lignes, puis quatre mois comme manager. De belles années… et une petite voix : « Et si tu faisais ce que tu aimes vraiment ? »"],
          en: ["Five years in the car industry hunting down every lost second on the lines, then four months as a manager. Great years… and a little voice: “What if you did what you truly love?”"] },
        { fr: "5 ans + 4 mois = expérience", en: "5 years + 4 months = experience" }),
      ch("mba", "data", "rocket", FR, "2022 – 2024",
        { fr: "Le grand virage", en: "The Big Turn" },
        { fr: ["Un jour, j’ai écouté la petite voix. J’ai laissé derrière moi un poste, un confort et cinq ans de réussites, j’ai bouclé ma valise et je suis retourné sur les bancs de l’école pour un MBA en data. Le pari le plus fou de ma vie… et le plus juste."],
          en: ["One day, I listened to that little voice. I left behind a job, a comfortable life and five years of success, packed my suitcase and went back to school for an MBA in data. The craziest bet of my life… and the best one."] },
        { fr: "confort − 100 % + passion = nouveau départ", en: "comfort − 100% + passion = fresh start" }),
      ch("alternance", "data", "chart", FR, "2023 – 2024",
        { fr: "Du cours au terrain", en: "From Classroom to Real World" },
        { fr: ["Un stage, puis une alternance comme Data Analyst. Mes tableaux de bord ne sont plus des exercices : de vraies équipes les ouvrent chaque matin, avec leur café."],
          en: ["An internship, then a work-study role as a Data Analyst. My dashboards are no longer homework: real teams open them every morning with their coffee."] },
        { fr: "études + pratique = Data Analyst", en: "studies + practice = Data Analyst" }),
      ch("cdd", "data", "medal", FR, "2024 – 2025",
        { fr: "Data Analyst, officiellement", en: "Officially a Data Analyst" },
        { fr: ["Diplôme obtenu et contrat signé dans la même entreprise. Quelque part, le petit garçon au cartable trop grand sourit."],
          en: ["Degree earned and contract signed with the same company. Somewhere, the little boy with the oversized schoolbag is smiling."] },
        { fr: "diplôme + contrat = ✓", en: "degree + contract = ✓" }),
      ch("consultant", "now", "city", FR, "2025",
        { fr: "Consultant, nouvelle ville", en: "Consultant, New City" },
        { fr: ["Je deviens consultant data. Nouvelle valise, nouvelle ville, nouvelle mission : les données parlent la même langue partout… et moi aussi."],
          en: ["I become a data consultant. New suitcase, new city, new mission: data speaks the same language everywhere… and so do I."] },
        { fr: "nouvelle ville + data = nouveau souffle", en: "new city + data = fresh air" }),
      ch("suite", "now", "pen", FR, "2026",
        { fr: "Le chapitre en cours", en: "The Current Chapter" },
        { fr: ["Encore une nouvelle ville, un nouveau client et de nouvelles données à faire parler. L’encre de ce chapitre n’est pas encore sèche."],
          en: ["Another new city, a new client and new data waiting to be heard. The ink on this chapter isn’t dry yet."] },
        { fr: "la suite = ?", en: "what’s next = ?" })
    ],

    // Clôture
    epilogue: { img: "sparkles",
      fr: ["Deux pays, plusieurs villes et toujours la même passion. Les variables changent ; les constantes restent : la famille, les amis et la curiosité. Et l’équation n’est pas toujours résolue… pour moi, c’est la partie la plus amusante."],
      en: ["Two countries, several cities and still the same passion. The variables change; the constants stay: family, friends and curiosity. And the equation isn’t always solved… for me, that’s the most fun part."] }
  };
})();

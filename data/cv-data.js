// Toutes les données du CV, au même endroit.
// Utilisé par le CV interactif, la page compétences et le tableau de bord.
// Modifier ici suffit, le reste du site suit.
window.CV = {
  person: {
    first: "Wael", last: "DHIFAOUI",
    title: { fr: "Data Analyst", en: "Data Analyst" },
    tagline: { fr: "Data Visualization • Process Automation • Business Intelligence", en: "Data Visualization • Process Automation • Business Intelligence" },
    profile: {
      fr: "Data Analyst spécialisé en Business Intelligence, visualisation de données et automatisation des processus. J’accompagne les équipes métier dans la valorisation des données à travers des tableaux de bord, des applications métiers et des solutions d’automatisation à fort impact. Mon expertise combine analyse de données, amélioration continue et transformation digitale pour améliorer la performance des organisations.",
      en: "Data Analyst specialised in Business Intelligence, data visualisation and process automation. I help business teams get value from their data through dashboards, business applications and high-impact automation solutions. My expertise combines data analysis, continuous improvement and digital transformation to boost organisational performance."
    },
    contacts: [
      { icon: "pin",      label: { fr: "Lyon, France", en: "Lyon, France" } },
      { icon: "mail",     label: "dhifaouiwael@gmail.com", href: "mailto:dhifaouiwael@gmail.com" },
      { icon: "phone",    label: "+33 7 83 47 91 03", href: "tel:+33783479103" },
      { icon: "linkedin", label: "dhifaouiwael", href: "https://www.linkedin.com/in/dhifaouiwael/" },
      { icon: "github",   label: "Wayyel", href: "https://github.com/Wayyel" },
      { icon: "car",      label: { fr: "Permis B", en: "Driving licence B" } }
    ],
    pdf: { fr: "assets/CV_DHIFAOUI_Wael_FR.pdf", en: "assets/CV_DHIFAOUI_Wael_EN.pdf" }
  },

  // Mêmes familles et mêmes compétences que le tableau périodique (pages/competences/skills.js) ; qualité au milieu
  skills: [
    { id: "bi", cat: { fr: "BI & visualisation", en: "BI & visualization" }, items: ["Power BI", "DAX", "Power Query", "Tableau", "Excel"] },
    { id: "pp", cat: { fr: "Automatisation", en: "Automation" }, items: ["Power Apps", "Power Automate", "SharePoint", "Forms", "VBA"] },
    { id: "lang", cat: { fr: "Langages & IA", en: "Languages & AI" }, items: ["SQL", "Python", "R", "Machine Learning"] },
    { id: "data", cat: { fr: "Data & cloud", en: "Data & cloud" }, items: ["Snowflake", "Databricks", "Dataiku", "KNIME", "Talend", "Airflow", "Docker"] },
    { id: "qual", cat: { fr: "Qualité & GxP", en: "Quality & GxP" },
      items: { fr: ["BPF / GMP", "CAPA", "Change Control", "Audits qualité"], en: ["GMP", "CAPA", "Change Control", "Quality audits"] } },
    { id: "ind", cat: { fr: "Systèmes industriels", en: "Industrial systems" }, items: ["SAP", "MES", "LIMS", "eTQ"] },
    { id: "web", cat: { fr: "Web", en: "Web" }, items: ["HTML", "CSS", "JavaScript"] },
    { id: "meth", cat: { fr: "Méthodes & outils", en: "Methods & tools" }, items: ["Lean", "Amélioration continue", "Agile Scrum", "Jira", "Confluence", "Trello"] },
    { id: "soft", cat: { fr: "Soft skills", en: "Soft skills" },
      items: { fr: ["Esprit analytique", "Communication", "Esprit de synthèse", "Collaboration transverse"], en: ["Analytical mindset", "Communication", "Synthesis skills", "Cross-functional collaboration"] } }
  ],

  // Client = filtre du tableau de bord
  experiences: [
    {
      id: "acurion", client: "Acurion", start: "2026-08", end: null,
      goal: { fr: "Digitalisation et pilotage des investissements industriels", en: "Digitalisation and steering of industrial investments" },
      role: { fr: "Consultant Data Analyst", en: "Data Analyst Consultant" },
      contract: { fr: "CDI", en: "Permanent contract" },
      company: "Agap2 – Lyon", mission: { fr: "Mission chez Acurion – Lyon", en: "Assignment at Acurion – Lyon" },
      summary: { fr: "Conception d’une solution de pilotage des investissements industriels : automatisation des données SAP, interfaces de saisie des budgets et reporting consolidé.", en: "Built an industrial investment management solution: automated SAP data, budget entry interfaces and consolidated reporting." },
      stack: ["Power BI", "DAX", "Power Query", "Excel", "Power Apps", "Power Automate", "SharePoint", "Forms", "SQL", "SAP", "Lean", "Amélioration continue", "Agile Scrum"],
      projects: [
        {
          "id": "invest",
          "tools": ["Power BI", "DAX", "Power Query", "Excel", "Power Apps", "Power Automate", "SharePoint", "Forms", "SQL", "SAP", "Lean", "Amélioration continue", "Agile Scrum"],
          "impact": {
            "fr": "≈ 3 h gagnées / jour",
            "en": "≈ 3 h saved / day"
          },
          "users": {
            "fr": "± 30 utilisateurs",
            "en": "± 30 users"
          },
          "short": {
            "fr": "Pilotage des investissements",
            "en": "Investment steering"
          },
          "title": {
            "fr": "Application de gestion et de suivi des budgets d’investissement",
            "en": "Investment budget management and tracking app"
          },
          "bullets": {"fr": ["Automatiser l’extraction des données SAP et les centraliser dans une source unique et fiable.", "Programmer la mise à jour des données et la détection automatique des écarts budgétaires.", "Développer un tableau de bord Power BI pour suivre les écarts et les budgets à risque de non-consommation.", "Mettre en place des relances automatiques des responsables pour le suivi de leurs budgets.", "Concevoir une application Power Apps de demande de budget avec validation automatique par Power Automate.", "Former les utilisateurs et rédiger la documentation fonctionnelle."], "en": ["Automated SAP data extraction and centralised it in one reliable source.", "Scheduled data refresh and automatic budget gap detection.", "Built a Power BI dashboard tracking gaps and budgets at risk of not being spent.", "Set up automatic reminders to owners to follow up their budgets.", "Designed a Power Apps budget request app with automatic approval through Power Automate.", "Trained users and wrote functional documentation."]}
        }
      ]
    },
    {
      id: "aptar", client: "Aptar Pharma", start: "2025-01", end: "2026-08",
      goal: { fr: "Digitalisation des processus de gestion des réclamations clients", en: "Digitalisation of customer complaint management processes" },
      role: { fr: "Consultant Data Analyst", en: "Data Analyst Consultant" },
      contract: { fr: "CDI", en: "Permanent contract" },
      company: "Agap2 – Paris", mission: { fr: "Mission chez Aptar Pharma – Granville", en: "Assignment at Aptar Pharma – Granville" },
      summary: { fr: "Digitalisation des processus qualité et laboratoire d’un site pharmaceutique : traçabilité des lots, applications Power Platform et tableaux de bord qualité, avec un temps d’investigation réduit de 4 h à moins de 5 min par lot.", en: "Digitalized the quality and laboratory processes of a pharmaceutical site: batch traceability, Power Platform applications and quality dashboards, cutting investigation time from 4 h to under 5 min per batch." },
      stack: ["Power BI", "DAX", "Power Query", "Excel", "Power Automate", "SharePoint", "SQL", "Python", "Databricks", "Dataiku", "KNIME", "SAP", "eTQ", "Lean", "Amélioration continue", "Agile Scrum", "Power Apps", "Machine Learning"],
      projects: [
        {
          "id": "trace",
          "tools": ["Power BI", "DAX", "Power Query", "Excel", "Power Automate", "SharePoint", "SQL", "Python", "Databricks", "Dataiku", "KNIME", "SAP", "eTQ", "Lean", "Amélioration continue", "Agile Scrum"],
          "impact": {
            "fr": "4 h → 3 min par lot",
            "en": "4 h → 3 min per batch"
          },
          "users": {
            "fr": "± 10 utilisateurs",
            "en": "± 10 users"
          },
          "short": {
            "fr": "Traçabilité des lots",
            "en": "Batch traceability"
          },
          "title": {
            "fr": "Traçabilité de l’historique de fabrication des lots",
            "en": "Batch manufacturing history traceability"
          },
          "bullets": {"fr": ["Recueillir les besoins du responsable Master Data, de la qualité et du service réclamations.", "Analyser et modéliser les données SAP et MES de l’historique de fabrication des lots.", "Développer un flux KNIME qui collecte, transforme et consolide automatiquement les données de production.", "Automatiser l’actualisation de la base pour garantir des données fiables et à jour.", "Créer un tableau de bord Power BI affichant l’historique complet d’un lot pour accélérer les enquêtes qualité.", "Assurer la maintenance et les évolutions de l’outil selon les retours des utilisateurs.", "Former les équipes qualité et réclamations, et rédiger le guide utilisateur."], "en": ["Gathered needs from the Master Data owner, quality and the complaints team.", "Analysed and modelled SAP and MES batch manufacturing data.", "Built a KNIME flow that automatically collects, transforms and consolidates production data.", "Automated the database refresh to guarantee reliable, up-to-date data.", "Created a Power BI dashboard showing a batch’s full history to speed up quality investigations.", "Maintained and improved the tool based on user feedback.", "Trained quality and complaints teams, and wrote the user guide."]}
        },
        {
          "id": "lab",
          "tools": ["Power BI", "DAX", "Power Query", "Excel", "Power Apps", "Power Automate", "SharePoint", "SQL", "Databricks", "Dataiku", "Lean", "Amélioration continue", "Agile Scrum"],
          "impact": {
            "fr": "1 h → 3 min par demande · 2 h gagnées / jour au labo",
            "en": "1 h → 3 min per request · 2 h saved / day in the lab"
          },
          "users": {
            "fr": "± 100 utilisateurs",
            "en": "± 100 users"
          },
          "short": {
            "fr": "Application laboratoire qualité",
            "en": "Quality lab app"
          },
          "title": {
            "fr": "Application laboratoire qualité : digitalisation des demandes d’analyses",
            "en": "Quality lab app: digitalising analysis requests"
          },
          "bullets": {"fr": ["Animer des ateliers avec le laboratoire pour cartographier le processus (VSM) et rédiger le cahier des charges.", "Identifier les points de blocage du processus Excel et papier existant.", "Développer une application Power Apps pour créer les demandes, gérer les bons de commande et suivre les analyses.", "Automatiser les notifications, les e-mails et les validations pour traiter les demandes plus vite.", "Concevoir une application Power Apps pour le laboratoire qui gère les demandes selon la méthode Kanban.", "Créer un tableau de bord Power BI pour piloter la capacité, la charge et la performance du laboratoire.", "Mettre en place un suivi en temps réel des demandes et la priorisation des analyses urgentes.", "Former les demandeurs et le laboratoire, accompagner le changement et rédiger la documentation."], "en": ["Ran workshops with the lab to map the process (VSM) and write the specifications.", "Identified the pain points of the existing Excel and paper process.", "Built a Power Apps app to create requests, manage purchase orders and track analyses.", "Automated notifications, e-mails and approvals to process requests faster.", "Designed a Power Apps app for the lab managing requests with the Kanban method.", "Created a Power BI dashboard to steer lab capacity, workload and performance.", "Set up real-time request tracking and prioritisation of urgent analyses.", "Trained requesters and lab teams, supported change and wrote documentation."]}
        },
        {
          "id": "gmp",
          "tools": ["Power BI", "DAX", "Power Query", "Excel", "Power Apps", "Power Automate", "SharePoint", "SQL", "Python", "Databricks", "Dataiku", "Lean", "Amélioration continue", "Agile Scrum"],
          "impact": {
            "fr": "1 h → 10 min par audit · 4 h / jour de traitement gagnées",
            "en": "1 h → 10 min per audit · 4 h / day of processing saved"
          },
          "users": {
            "fr": "± 250 utilisateurs",
            "en": "± 250 users"
          },
          "short": {
            "fr": "Audits BPF",
            "en": "GMP audits"
          },
          "title": {
            "fr": "Application mobile d’audits BPF",
            "en": "Mobile GMP audit app"
          },
          "bullets": {"fr": ["Analyser avec l’Assurance Qualité le processus d’audit, les contraintes terrain et les règles de planification.", "Développer un programme Python qui planifie les audits selon les zones et les auditeurs habilités disponibles.", "Concevoir une application qui remplace les fichiers Excel, les e-mails et les formulaires papier.", "Intégrer la prise de photos et la déclaration des non-conformités directement sur le terrain.", "Centraliser automatiquement les données d’audit dans des listes SharePoint.", "Construire un tableau de bord Power BI de suivi des audits, des non-conformités et des plans d’actions.", "Créer un flux de validation des audits et d’affectation des actions aux bonnes personnes.", "Former les auditeurs et accompagner l’adoption de l’outil."], "en": ["Analysed with Quality Assurance the audit process, field constraints and scheduling rules.", "Built a Python program scheduling audits based on areas and available qualified auditors.", "Designed an app replacing Excel files, e-mails and paper forms.", "Added field photos and non-conformity reporting directly on site.", "Centralised audit data automatically in SharePoint lists.", "Built a Power BI dashboard tracking audits, non-conformities and action plans.", "Created an audit approval flow assigning actions to the right people.", "Trained auditors and supported adoption of the tool."]}
        },
        {
          "id": "capa",
          "tools": ["Power BI", "DAX", "Power Query", "Excel", "SQL", "Databricks", "Dataiku", "eTQ", "Lean", "Amélioration continue", "Agile Scrum"],
          "impact": {
            "fr": "≈ 3 h gagnées / jour",
            "en": "≈ 3 h saved / day"
          },
          "users": {"fr": "± 50 utilisateurs", "en": "± 50 users"},
          "short": {
            "fr": "Tableau de bord CAPA",
            "en": "CAPA dashboard"
          },
          "title": {
            "fr": "Tableau de bord CAPA & Change Control",
            "en": "CAPA & Change Control dashboard"
          },
          "bullets": {"fr": ["Animer des ateliers avec les responsables qualité pour définir les indicateurs CAPA et Change Control.", "Définir les règles de suivi des échéances, des actions et de la conformité réglementaire.", "Automatiser la collecte, le nettoyage et la consolidation des données eTQ et RH.", "Centraliser les données dans une source unique pour supprimer les extractions Excel manuelles.", "Développer un tableau de bord Power BI de suivi des KPI, des échéances, des actions et des retards.", "Créer des indicateurs de performance pour repérer les points de vigilance des processus qualité.", "Programmer des relances par e-mail avec Power Automate pour respecter les délais.", "Former les équipes qualité à l’utilisation de l’outil et à la lecture des indicateurs."], "en": ["Ran workshops with quality managers to define CAPA and Change Control KPIs.", "Defined rules to track deadlines, actions and regulatory compliance.", "Automated collection, cleaning and consolidation of eTQ and HR data.", "Centralised data in one source to remove manual Excel extracts.", "Built a Power BI dashboard tracking KPIs, deadlines, actions and delays.", "Created performance indicators to spot watch points in quality processes.", "Scheduled e-mail reminders with Power Automate to meet deadlines.", "Trained quality teams on the tool and on reading the indicators."]}
        },
        {
          "id": "claims",
          "tools": ["Power BI", "DAX", "Power Query", "Excel", "SQL", "Machine Learning", "Databricks", "Dataiku", "KNIME", "eTQ", "Lean", "Amélioration continue", "Agile Scrum"],
          "impact": {
            "fr": "Suivi rapide et fiable des réclamations",
            "en": "Fast, reliable complaint tracking"
          },
          "users": {"fr": "± 20 utilisateurs", "en": "± 20 users"},
          "short": {
            "fr": "Réclamations clients",
            "en": "Customer complaints"
          },
          "title": {"fr": "Pilotage des réclamations clients", "en": "Customer complaint steering"},
          "bullets": {"fr": ["Animer des ateliers avec la qualité et le service réclamations pour définir les indicateurs clés.", "Consolider les données de production, de qualité et de réclamations dans un référentiel unique.", "Automatiser la collecte et la préparation des données pour fiabiliser les analyses.", "Développer un tableau de bord Power BI réunissant tous les indicateurs des réclamations clients.", "Identifier rapidement les réclamations en retard, hors délai ou prioritaires.", "Entraîner un modèle prédictif en Python pour estimer le volume futur des réclamations.", "Analyser les liens entre les réclamations et les équipements, outils ou lignes de production.", "Présenter les résultats aux équipes et les intégrer dans les revues de performance."], "en": ["Ran workshops with quality and the complaints team to define the key KPIs.", "Consolidated production, quality and complaint data into one reference source.", "Automated data collection and preparation for reliable analyses.", "Built a Power BI dashboard bringing together all customer complaint KPIs.", "Quickly identified late, overdue or priority complaints.", "Trained a Python predictive model estimating future complaint volumes.", "Analysed links between complaints and equipment, tools or production lines.", "Presented the results to the teams and added them to performance reviews."]}
        }
      ]
    },
    {
      id: "sanofi-m", client: "Sanofi", start: "2024-09", end: "2024-12",
      goal: { fr: "Migration des solutions vers Snowflake, optimisation des requêtes SQL", en: "Migration of solutions to Snowflake, SQL query optimisation" },
      role: { fr: "Data Analyst", en: "Data Analyst" },
      contract: { fr: "CDD", en: "Fixed-term contract" },
      company: "Manpower – Paris", mission: { fr: "Mission chez Sanofi – Maisons-Alfort", en: "Assignment at Sanofi – Maisons-Alfort" },
      summary: { fr: "Migration des solutions de l’équipe Data vers Snowflake, optimisation des performances des rapports BI et digitalisation des audits terrain.", en: "Migrated the Data team’s solutions to Snowflake, optimized BI report performance and digitalized field audits." },
      stack: ["Power BI", "DAX", "Power Query", "SQL", "Python", "Snowflake", "SAP", "MES", "Lean", "Amélioration continue", "Agile Scrum", "Jira", "Confluence", "Excel", "Power Apps", "Power Automate", "SharePoint", "Forms"],
      projects: [
        {
          "id": "snow",
          "tools": ["Power BI", "DAX", "Power Query", "SQL", "Python", "Snowflake", "SAP", "MES", "Lean", "Amélioration continue", "Agile Scrum", "Jira", "Confluence"],
          "impact": {
            "fr": "Actualisation 10 min → 2 min",
            "en": "Refresh 10 min → 2 min"
          },
          "users": {"fr": "Équipes Data", "en": "Data teams"},
          "short": {
            "fr": "Migration Snowflake",
            "en": "Snowflake migration"
          },
          "title": {
            "fr": "Migration vers Snowflake",
            "en": "Migration to Snowflake"
          },
          "bullets": {"fr": ["Analyser l’architecture existante et préparer la migration des solutions décisionnelles vers Snowflake.", "Migrer les modèles de données et les flux d’alimentation vers le nouvel environnement.", "Réécrire et optimiser les requêtes SQL pour gagner en performance et en maintenabilité.", "Optimiser les pipelines de données et diviser par 5 le temps d’actualisation des rapports Power BI.", "Réaliser les tests de non-régression et valider les résultats avec les utilisateurs métiers.", "Accompagner la mise en production, assurer le support et documenter la nouvelle architecture."], "en": ["Analysed the existing architecture and prepared the migration of BI solutions to Snowflake.", "Migrated data models and data feeds to the new environment.", "Rewrote and optimised SQL queries for performance and maintainability.", "Optimised data pipelines and cut Power BI report refresh time by 5.", "Ran regression tests and validated results with business users.", "Supported go-live, provided user support and documented the new architecture."]}
        },
        {
          "id": "vms",
          "tools": ["Power BI", "DAX", "Power Query", "Excel", "Power Apps", "Power Automate", "SharePoint", "Forms", "SQL", "Lean", "Amélioration continue", "Agile Scrum", "Jira", "Confluence"],
          "impact": {
            "fr": "30 min → 5 min par audit",
            "en": "30 min → 5 min per audit"
          },
          "users": {"fr": "± 50 utilisateurs", "en": "± 50 users"},
          "short": {
            "fr": "Audits VMS & VMQ",
            "en": "VMS & VMQ audits"
          },
          "title": {
            "fr": "Digitalisation des audits VMS & VMQ",
            "en": "Digitalisation of VMS & VMQ audits"
          },
          "bullets": {"fr": ["Développer des formulaires numériques qui remplacent le papier pour standardiser et sécuriser les audits.", "Automatiser la collecte et le stockage des données dans une base SQL centralisée et fiable.", "Mettre en place des contrôles automatiques pour garantir la qualité et la cohérence des saisies.", "Intégrer les résultats dans les tableaux de bord de management : audits, non-conformités et actions.", "Former les cadres auditeurs, accompagner le changement et rédiger le guide utilisateur."], "en": ["Built digital forms replacing paper to standardise and secure audits.", "Automated data collection and storage in a central, reliable SQL database.", "Set up automatic checks to guarantee the quality and consistency of entries.", "Integrated results into management dashboards: audits, non-conformities and actions.", "Trained lead auditors, supported change and wrote the user guide."]}
        }
      ]
    },
    {
      id: "sanofi-a", client: "Sanofi", start: "2023-09", end: "2024-09",
      goal: { fr: "Mise en place d’outils digitaux dans le cadre de projets de transformation digitale", en: "Implementation of digital tools as part of digital transformation projects" },
      role: { fr: "Chargé Digitalisation & Visualisation", en: "Digitalization & Visualization Officer" },
      contract: { fr: "Alternance", en: "Work-study program" },
      company: "SANOFI – Maisons-Alfort", mission: null,
      summary: { fr: "Automatisation du reporting qualité et industriel : rapports annuels qualité, performances de production et indicateurs de stérilisation, avec un standard de reporting réutilisable sur d’autres sites.", en: "Automated quality and industrial reporting: annual quality reports, production performance and sterilization indicators, with a reporting standard reusable on other sites." },
      stack: ["Power BI", "DAX", "Power Query", "Power Automate", "SQL", "Snowflake", "LIMS", "Lean", "Amélioration continue", "Agile Scrum", "Jira", "Confluence", "VBA", "SAP", "MES", "Airflow", "Talend", "Docker"],
      projects: [
        {
          "id": "annual",
          "tools": ["Power BI", "DAX", "Power Query", "Power Automate", "SQL", "Snowflake", "LIMS", "Lean", "Amélioration continue", "Agile Scrum", "Jira", "Confluence"],
          "impact": {
            "fr": "≈ 300 h gagnées / an",
            "en": "≈ 300 h saved / year"
          },
          "users": {
            "fr": "3 utilisateurs",
            "en": "3 users"
          },
          "short": {
            "fr": "Rapports annuels qualité",
            "en": "Annual quality reports"
          },
          "title": {
            "fr": "Digitalisation des rapports annuels qualité",
            "en": "Digitalisation of annual quality reports"
          },
          "bullets": {"fr": ["Recueillir avec l’équipe qualité les exigences des rapports annuels et les règles métier.", "Extraire, nettoyer et fiabiliser les données qualité issues du LIMS.", "Développer une application qui trace à la demande les courbes qualité selon les paramètres choisis.", "Automatiser les analyses statistiques et la mise en forme des rapports.", "Supprimer les retards de publication et réduire fortement le temps de production des rapports.", "Former les utilisateurs qualité et rédiger le mode opératoire de l’outil."], "en": ["Gathered annual report requirements and business rules with the quality team.", "Extracted, cleaned and secured quality data from the LIMS.", "Built an app plotting quality trend charts on demand from chosen parameters.", "Automated statistical analyses and report formatting.", "Removed publication delays and sharply cut report production time.", "Trained quality users and wrote the tool’s operating procedure."]}
        },
        {
          "id": "perf",
          "tools": ["Power BI", "DAX", "Power Query", "VBA", "SQL", "Snowflake", "SAP", "MES", "Lean", "Amélioration continue", "Agile Scrum", "Jira", "Confluence"],
          "impact": {
            "fr": "≈ 2 h gagnées / jour",
            "en": "≈ 2 h saved / day"
          },
          "users": {
            "fr": "± 20 utilisateurs",
            "en": "± 20 users"
          },
          "short": {
            "fr": "Performance industrielle (TRS)",
            "en": "Industrial performance (OEE)"
          },
          "title": {
            "fr": "Suivi de la performance industrielle (TRS)",
            "en": "Industrial performance tracking (OEE)"
          },
          "bullets": {"fr": ["Définir avec la production les indicateurs de rendement et de TRS à suivre.", "Extraire et préparer les données de production issues du MES.", "Automatiser la génération et l’envoi des rapports journaliers de production avec Power Automate.", "Développer un tableau de bord Power BI du rendement, du TRS et des arrêts par ligne.", "Animer la lecture des indicateurs en réunion de production pour orienter les actions.", "Former les responsables d’équipe à l’utilisation du tableau de bord."], "en": ["Defined the yield and OEE indicators to track with production.", "Extracted and prepared production data from the MES.", "Automated daily production report generation and delivery with Power Automate.", "Built a Power BI dashboard of yield, OEE and stoppages by line.", "Led KPI reviews in production meetings to guide actions.", "Trained team leaders on the dashboard."]}
        },
        {
          "id": "steril",
          "tools": ["Power BI", "DAX", "Power Query", "Power Automate", "SQL", "Snowflake", "SAP", "MES", "Lean", "Amélioration continue", "Agile Scrum", "Jira", "Confluence"],
          "impact": {
            "fr": "≈ 4 h gagnées / jour",
            "en": "≈ 4 h saved / day"
          },
          "users": {
            "fr": "10 utilisateurs",
            "en": "10 users"
          },
          "short": {
            "fr": "Indicateurs de stérilisation",
            "en": "Sterilisation KPIs"
          },
          "title": {
            "fr": "Suivi des indicateurs de stérilisation",
            "en": "Sterilisation KPI monitoring"
          },
          "bullets": {"fr": ["Recueillir les besoins de l’assurance qualité stérilité et les seuils de conformité.", "Consolider les prélèvements environnementaux issus du Data Lake et fiabiliser les données.", "Développer un tableau de bord des indicateurs de stérilisation, des tendances et des dépassements.", "Mettre en place des alertes visuelles sur les résultats hors limites.", "Créer un standard de reporting réutilisable et le partager avec d’autres sites Sanofi.", "Former les utilisateurs et documenter la solution."], "en": ["Gathered sterility assurance needs and compliance thresholds.", "Consolidated environmental sampling data from the Data Lake and made it reliable.", "Built a dashboard of sterilisation KPIs, trends and excursions.", "Set up visual alerts on out-of-limit results.", "Created a reusable reporting standard and shared it with other Sanofi sites.", "Trained users and documented the solution."]}
        },
        {
          "id": "batch",
          "tools": ["Power BI", "DAX", "Power Query", "SQL", "Snowflake", "Airflow", "LIMS", "Lean", "Amélioration continue", "Agile Scrum", "Jira", "Confluence"],
          "impact": {
            "fr": "4 h → 2 min par recherche",
            "en": "4 h → 2 min per search"
          },
          "users": {
            "fr": "3 utilisateurs",
            "en": "3 users"
          },
          "short": {
            "fr": "Historique des lots",
            "en": "Batch history"
          },
          "title": {
            "fr": "Historique de fabrication des lots de produits finis",
            "en": "Finished-product batch manufacturing history"
          },
          "bullets": {"fr": ["Analyser avec les équipes qualité le processus de constitution des dossiers de lot.", "Identifier les sources de données nécessaires et structurer les informations produit.", "Développer une application qui génère un dossier pré-rempli à partir du seul numéro de lot.", "Supprimer les recherches manuelles dans les archives papier.", "Accompagner les utilisateurs dans la prise en main de l’outil."], "en": ["Analysed the batch record process with quality teams.", "Identified the data sources needed and structured product information.", "Built an app generating a pre-filled record from the batch number alone.", "Removed manual searches in paper archives.", "Supported users in getting started with the tool."]}
        },
        {
          "id": "inspect",
          "tools": ["Power BI", "DAX", "Power Query", "SQL", "Snowflake", "Talend", "MES", "Lean", "Amélioration continue", "Agile Scrum", "Jira", "Confluence"],
          "impact": {
            "fr": "≈ 2 h gagnées / jour",
            "en": "≈ 2 h saved / day"
          },
          "users": {
            "fr": "± 10 utilisateurs",
            "en": "± 10 users"
          },
          "short": {
            "fr": "Défauts d’inspection",
            "en": "Inspection defects"
          },
          "title": {
            "fr": "Suivi des défauts d’inspection visuelle",
            "en": "Visual inspection defect tracking"
          },
          "bullets": {"fr": ["Recueillir les besoins de la production et de la maintenance sur le suivi des défauts.", "Nettoyer et structurer les données MES des caméras d’inspection.", "Développer un tableau de bord des défauts par type, pourcentage, quantité et ligne.", "Identifier les défauts récurrents et les machines concernées.", "Accélérer la détection des dérives et faciliter la prise de décision des responsables.", "Présenter les analyses aux équipes et former les utilisateurs."], "en": ["Gathered production and maintenance needs for defect tracking.", "Cleaned and structured MES data from inspection cameras.", "Built a dashboard of defects by type, percentage, quantity and line.", "Identified recurring defects and the machines involved.", "Sped up drift detection and supported managers’ decisions.", "Presented the analyses to the teams and trained users."]}
        },
        {
          "id": "deviation",
          "tools": ["Power BI", "DAX", "Power Query", "SQL", "Snowflake", "Docker", "LIMS", "Lean", "Amélioration continue"],
          "impact": {
            "fr": "≈ 1 h gagnée / jour",
            "en": "≈ 1 h saved / day"
          },
          "users": {
            "fr": "20+ utilisateurs",
            "en": "20+ users"
          },
          "short": {
            "fr": "Déviations qualité",
            "en": "Quality deviations"
          },
          "title": {
            "fr": "Application de suivi des déviations qualité",
            "en": "Quality deviation tracking app"
          },
          "bullets": {"fr": ["Définir avec l’assurance qualité les indicateurs de suivi des déviations.", "Collecter et nettoyer les données de déviation : volumes, ancienneté, motifs, actions et clôtures.", "Développer une application de suivi des déviations et de leurs actions.", "Créer des KPI qualité et repérer les déviations qui bloquent la libération des lots.", "Accélérer le traitement des déviations critiques grâce à des alertes et des priorités.", "Former les utilisateurs qualité et production."], "en": ["Defined deviation tracking KPIs with quality assurance.", "Collected and cleaned deviation data: volumes, age, reasons, actions and closures.", "Built an app tracking deviations and their actions.", "Created quality KPIs and spotted deviations blocking batch release.", "Sped up handling of critical deviations with alerts and priorities.", "Trained quality and production users."]}
        },
        {
          "id": "lims",
          "tools": [
            "Snowflake",
            "SQL",
            "LIMS",
            "Communication"
          ],
          "impact": {
            "fr": "Données fiables à 100 %",
            "en": "100% reliable data"
          },
          "users": {
            "fr": "± 150 utilisateurs",
            "en": "± 150 users"
          },
          "short": {
            "fr": "Master Data LIMS",
            "en": "LIMS master data"
          },
          "title": {
            "fr": "Master Data LIMS : nettoyage des données",
            "en": "LIMS master data clean-up"
          },
          "bullets": {
            "fr": [
              "Se former au logiciel LIMS du laboratoire pour comprendre la structure des données de référence.",
              "Repérer les données non fiables : doublons, fautes d’orthographe, champs vides, formats incohérents.",
              "Animer des ateliers avec les administrateurs LIMS pour présenter les analyses et prioriser les corrections.",
              "Sécuriser les champs de saisie (listes de valeurs, formats imposés) pour éliminer les erreurs à la source.",
              "Corriger les anomalies dans la base et suivre l’avancement avec les équipes du laboratoire."
            ],
            "en": [
              "Trained on the lab’s LIMS software to understand how its master data is structured.",
              "Analysed the database to flag unreliable data: duplicates, typos, empty fields, inconsistent formats.",
              "Ran workshops with LIMS administrators to present the findings and prioritise fixes.",
              "Locked down input fields (value lists, enforced formats) to stop errors at the source.",
              "Fixed the anomalies in the database and tracked progress with the lab teams."
            ]
          }
        }
      ]
    },
    {
      id: "ratp", client: "RATP", start: "2023-02", end: "2023-09", noDash: true,
      goal: { fr: "Étude de fiabilité des données OPUS (logiciel de planification de maintenance)", en: "Reliability study of OPUS data (maintenance planning software)" },
      role: { fr: "Data Analyst", en: "Data Analyst" },
      contract: { fr: "Stage", en: "Internship" },
      company: "RATP – Paris", mission: null,
      summary: { fr: "", en: "" },
      stack: ["Power BI", "DAX", "Power Query", "Excel", "Power Automate", "SharePoint", "VBA", "SQL", "Lean", "Amélioration continue"],
      projects: [
        { id: "opus", impact: { fr: "≈ 4 h gagnées / jour", en: "≈ 4 h saved / day" }, users: {"fr": "± 20 utilisateurs", "en": "± 20 users"}, tools: ["Power BI", "DAX", "Power Query", "Excel", "Power Automate", "SharePoint", "VBA", "SQL", "Lean", "Amélioration continue"], short: { fr: "Fiabilité OPUS", en: "OPUS reliability" },
          title: { fr: "Comparaison des données OPUS et GMAO : identification et correction des écarts", en: "Comparing OPUS and CMMS data: identifying and correcting gaps" },
          bullets: {"fr": ["Animer des ateliers avec les planificateurs pour comprendre leurs besoins et les règles métier.", "Analyser la structure des données OPUS et GMAO et définir les règles de contrôle.", "Rapprocher les deux sources avec SQL et Power Query.", "Développer une macro VBA qui détecte automatiquement les écarts entre les données.", "Créer un tableau de bord Power BI de qualité des données par type d’écart, site et équipe.", "Présenter les résultats et animer des ateliers de correction avec les équipes.", "Rédiger une procédure pour fiabiliser durablement la saisie des données."], "en": ["Ran workshops with planners to understand their needs and business rules.", "Analysed OPUS and CMMS data structures and defined control rules.", "Reconciled both sources with SQL and Power Query.", "Built a VBA macro that automatically detects gaps between the data.", "Created a Power BI data-quality dashboard by gap type, site and team.", "Presented the results and ran correction workshops with the teams.", "Wrote a procedure to make data entry reliable over time."]} }
      ]
    },
    {
      id: "draexlmaier", client: "Dräxlmaier", start: "2022-05", end: "2022-09", noDash: true,
      role: { fr: "Engineering Manager", en: "Engineering Manager" },
      contract: null,
      company: "Dräxlmaier – Tunisie", mission: null,
      summary: { fr: "", en: "" },
      tasks: {"fr": ["Manager l’équipe d’ingénierie industrielle : recrutement, formation et intégration des nouveaux arrivants.", "Animer les sessions de coaching et réaliser les évaluations de performance de l’équipe.", "Définir et suivre les KPI de l’ingénierie à l’aide d’analyses de données et statistiques.", "Concevoir les reportings et tableaux de bord Power BI pour la direction du groupe, à partir de SAP.", "Automatiser la collecte et la consolidation des données avec Excel, VBA et Power Query.", "Piloter l’amélioration des méthodes de travail selon les principes du Lean management.", "Analyser les données industrielles pour identifier et prioriser les gains de productivité."], "en": ["Managed the industrial engineering team: hiring, training and onboarding newcomers.", "Ran coaching sessions and team performance reviews.", "Defined and tracked engineering KPIs using data and statistical analysis.", "Designed Power BI reports and dashboards for group management, based on SAP.", "Automated data collection and consolidation with Excel, VBA and Power Query.", "Led the improvement of working methods following Lean management principles.", "Analysed industrial data to identify and prioritise productivity gains."]},
      stack: ["Power BI", "DAX", "Power Query", "Excel", "Power Apps", "Power Automate", "SharePoint", "Forms", "VBA", "SQL", "Python", "SAP", "MES", "Lean management", "Amélioration continue"],
      projects: []
    },
    {
      id: "leoni", client: "Leoni", start: "2017-07", end: "2022-05", noDash: true,
      role: { fr: "Ingénieur industriel – Data & amélioration continue", en: "Industrial Engineer – Data & continuous improvement" },
      contract: null,
      company: "Leoni – Tunisie", mission: null,
      summary: { fr: "", en: "" },
      tasks: {"fr": ["Analyser les données de flux pour concevoir et optimiser le layout de l’usine selon les contraintes Supply Chain.", "Développer des indicateurs pour suivre et améliorer l’efficacité des lignes d’assemblage et de contrôle.", "Piloter des projets Lean Manufacturing (VSM, Hoshin, chasse aux Muda) à partir des données terrain.", "Réaliser les analyses d’impact et gérer les modifications techniques selon les exigences clients.", "Équilibrer les postes de travail avec les standards MTM et PZC pour optimiser la productivité.", "Définir et suivre les KPI de production pour identifier les gisements de performance.", "Participer aux AMDEC et à la transformation des flux logistiques, dont la mise en place du Petit Train.", "Concevoir des tableaux de bord Power BI et automatiser les reportings à partir de SAP."], "en": ["Analysed flow data to design and optimise the plant layout within Supply Chain constraints.", "Built KPIs to track and improve the efficiency of assembly and inspection lines.", "Led Lean Manufacturing projects (VSM, Hoshin, Muda hunting) based on shop-floor data.", "Ran impact analyses and managed engineering changes in line with customer requirements.", "Balanced workstations with MTM and PZC standards to optimise productivity.", "Defined and tracked production KPIs to identify performance gains.", "Took part in FMEAs and logistics flow transformation, including the milk-run (Petit Train).", "Designed Power BI dashboards and automated SAP-based reporting."]},
      stack: ["Power BI", "DAX", "Power Query", "Excel", "Power Apps", "Power Automate", "SharePoint", "Forms", "VBA", "SQL", "Python", "SAP", "MES", "Lean manufacturing", "Amélioration continue", "MTM", "AMDEC"],
      projects: []
    }
  ],

  education: [
    { school: "ESTIAM Paris", years: "2022 – 2024", degree: { fr: "MBA Data Solutions Architect & NOW", en: "MBA Data Solutions Architect & NOW" } },
    { school: "École Nationale d’Ingénieurs de Tunis", years: "2014 – 2017", degree: { fr: "Diplôme National d’Ingénieur", en: "National Engineering Degree (Master’s level)" } },
    { school: "Institut Préparatoire aux Études d’Ingénieurs de Nabeul", years: "2012 – 2014", degree: { fr: "Classes Préparatoires MPSI", en: "Preparatory Classes for Engineering Schools (MPSI)" } }
  ],
  // Vie associative (école d'ingénieurs)
  associationsHidden: [
    { org: { fr: "Clubs et associations de l’École Nationale d’Ingénieurs de Tunis", en: "Clubs and associations of the National Engineering School of Tunis" }, years: "2014 – 2017",
      role: { fr: "Membre actif", en: "Active member" },
      text: { fr: "Organisation d’événements, de conférences et de projets étudiants ; travail en équipe et gestion de projet.", en: "Organised events, conferences and student projects; teamwork and project management." } }
  ],
  // Certifications : { name, issuer, year, url } - la section s'affiche dès qu'il y en a une
  certifications: [],

  // Compétences pratiquées pendant les études et pour ce portfolio (matrice Excel)
  studies: [{"id": "etudes-mba", "title": {"fr": "MBA Data – ESTIAM Paris", "en": "MBA Data – ESTIAM Paris"}, "tools": ["Tableau", "Excel", "SQL", "Python", "R", "Talend", "Airflow", "Docker"]}, {"id": "etudes-enit", "title": {"fr": "École d’ingénieurs – ENIT", "en": "Engineering school – ENIT"}, "tools": ["Excel", "VBA", "SQL", "Python", "Lean", "Amélioration continue", "Trello"]}, {"id": "etudes-prepa", "title": {"fr": "Classes préparatoires – IPEIN", "en": "Preparatory classes – IPEIN"}, "tools": ["Excel", "VBA", "Trello"]}, {"id": "portfolio", "title": {"fr": "Ce portfolio", "en": "This portfolio"}, "tools": ["HTML", "CSS", "JavaScript"]}],

  languages: [
    { name: { fr: "Français", en: "French" }, level: { fr: "Professionnel", en: "Professional" } },
    { name: { fr: "Anglais", en: "English" }, level: { fr: "Professionnel", en: "Professional" } }
  ],
  interests: { fr: ["Football", "Camping", "Lecture", "Voyages"], en: ["Football", "Camping", "Reading", "Travel"] }
};

// Petit utilitaire : texte dans la langue demandée (repli : anglais pour de/it/es, puis français)
window.CV.t = function (v, lang) {
  if (v == null || typeof v === "string" || Array.isArray(v)) return v;
  return v[lang] != null ? v[lang] : (lang !== "fr" && v.en != null ? v.en : v.fr);
};
// Langue mémorisée par le header (français si aucune)
window.CV.lang = function () {
  try { const l = sessionStorage.getItem("hd-lang"); return l === "en" ? "en" : "fr"; } catch (_) { return "fr"; }
};

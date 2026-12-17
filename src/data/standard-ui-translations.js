export const standardUiTranslations = {
  hr: {
    primaryNavigation: 'Glavna navigacija',
    featuresTitle: 'Glavne funkcije',
    featureHabits: 'Praćenje navika po danima',
    featurePlanner: 'Dnevni planer zadataka',
    featureStats: 'Statistika napretka i nizova',
    featureBackup: 'Lokalni JSON backup i vraćanje podataka',
    visitPortal: 'Posjeti Apps & Games',
  },
  en: {
    primaryNavigation: 'Primary navigation',
    featuresTitle: 'Key features',
    featureHabits: 'Daily habit tracking',
    featurePlanner: 'Daily task planner',
    featureStats: 'Progress and streak statistics',
    featureBackup: 'Local JSON backup and restore',
    visitPortal: 'Visit Apps & Games',
  },
  de: {
    primaryNavigation: 'Hauptnavigation',
    featuresTitle: 'Hauptfunktionen',
    featureHabits: 'Tägliches Gewohnheitstracking',
    featurePlanner: 'Tagesplaner für Aufgaben',
    featureStats: 'Fortschritts- und Serienstatistiken',
    featureBackup: 'Lokale JSON-Sicherung und Wiederherstellung',
    visitPortal: 'Apps & Games besuchen',
  },
  it: {
    primaryNavigation: 'Navigazione principale',
    featuresTitle: 'Funzioni principali',
    featureHabits: 'Monitoraggio quotidiano delle abitudini',
    featurePlanner: 'Planner giornaliero delle attività',
    featureStats: 'Statistiche di progresso e serie',
    featureBackup: 'Backup e ripristino JSON locale',
    visitPortal: 'Visita Apps & Games',
  },
  es: {
    primaryNavigation: 'Navegación principal',
    featuresTitle: 'Funciones principales',
    featureHabits: 'Seguimiento diario de hábitos',
    featurePlanner: 'Planificador diario de tareas',
    featureStats: 'Estadísticas de progreso y rachas',
    featureBackup: 'Copia y restauración JSON local',
    visitPortal: 'Visitar Apps & Games',
  },
};

standardUiTranslations.fr = {
  "primaryNavigation": "Navigation principale",
  "featuresTitle": "Fonctionnalités principales",
  "featureHabits": "Suivi quotidien des habitudes",
  "featurePlanner": "Planificateur quotidien des tâches",
  "featureStats": "Statistiques de progression et de séries",
  "featureBackup": "Sauvegarde et restauration JSON locales",
  "visitPortal": "Visiter Apps & Games"
};

const habitSafetyCopy = {"en": ["Privacy Policy", "Advertising is inactive in this version. Older or cached versions may still load ads. Shared privacy choices apply to other participating pages.", "Importing replaces all current habits, tasks, history and settings. Continue?", "Data changed while reading the backup. Import cancelled; select the backup again."], "hr": ["Pravila privatnosti", "Oglasi su neaktivni u ovoj verziji. Starije ili predmemorirane verzije jo\u0161 mogu u\u010ditavati oglase. Zajedni\u010dke postavke vrijede za ostale uklju\u010dene stranice.", "Uvoz zamjenjuje sve postoje\u0107e navike, dnevne planove, povijest i postavke. Nastaviti?", "Podaci su se promijenili tijekom \u010ditanja kopije. Uvoz je otkazan; ponovno odaberite kopiju."], "de": ["Datenschutzerkl\u00e4rung", "Werbung ist in dieser Version deaktiviert. \u00c4ltere oder zwischengespeicherte Versionen k\u00f6nnen weiterhin Werbung laden. Die gemeinsamen Einstellungen gelten auf anderen teilnehmenden Seiten.", "Der Import ersetzt alle Gewohnheiten, Tagespl\u00e4ne, den Verlauf und die Einstellungen. Fortfahren?", "Die Daten wurden w\u00e4hrend des Einlesens ge\u00e4ndert. Import abgebrochen; Sicherung erneut ausw\u00e4hlen."], "it": ["Informativa sulla privacy", "La pubblicit\u00e0 \u00e8 disattivata in questa versione. Le versioni precedenti o memorizzate nella cache possono ancora caricare annunci. Le scelte condivise valgono per le altre pagine partecipanti.", "L'importazione sostituisce tutte le abitudini, i piani giornalieri, la cronologia e le impostazioni. Continuare?", "I dati sono cambiati durante la lettura del backup. Importazione annullata; selezionare di nuovo il backup."], "es": ["Pol\u00edtica de privacidad", "La publicidad est\u00e1 desactivada en esta versi\u00f3n. Las versiones anteriores o almacenadas en cach\u00e9 a\u00fan pueden cargar anuncios. Las preferencias compartidas se aplican a otras p\u00e1ginas participantes.", "La importaci\u00f3n sustituye todos los h\u00e1bitos, planes, historial y ajustes. \u00bfContinuar?", "Los datos cambiaron al leer la copia. Importaci\u00f3n cancelada; selecciona la copia de nuevo."], "fr": ["Politique de confidentialit\u00e9", "La publicit\u00e9 est d\u00e9sactiv\u00e9e dans cette version. Les anciennes versions ou celles mises en cache peuvent encore charger des publicit\u00e9s. Vos choix partag\u00e9s s\u2019appliquent aux autres pages participantes.", "L\u2019importation remplace toutes les habitudes, les t\u00e2ches, l\u2019historique et les param\u00e8tres actuels. Continuer ?", "Les donn\u00e9es ont chang\u00e9 pendant la lecture de la sauvegarde. Importation annul\u00e9e ; s\u00e9lectionnez \u00e0 nouveau la sauvegarde."]};
for (const [language, words] of Object.entries(habitSafetyCopy)) {
  Object.assign(standardUiTranslations[language], { privacyPolicyLabel: words[0], advertisingPauseNote: words[1], importReplaceConfirm: words[2], importConflict: words[3] });
}

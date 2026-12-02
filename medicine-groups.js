(function () {
  "use strict";

  var groups = [
    {
      key: "cardio", title: "Сердечно-сосудистые средства",
      description: "Гипотензивные, антиангинальные, кардиотонические средства и диуретики.",
      icon: "heart", theme: "rose",
      searchTerms: "сердце сосуды давление мочегонные гипертония ингибиторы апф бета-блокаторы нитраты сердечные гликозиды"
    },
    {
      key: "autonomic", title: "Средства для вегетативной нервной системы",
      description: "Холиномиметики, холинолитики, адреномиметики и адреноблокаторы.",
      icon: "pulse", theme: "sky",
      searchTerms: "внс эфферентная система холинергические адренергические симпатолитики вегетатика"
    },
    {
      key: "cns", title: "Средства для ЦНС",
      description: "Нейролептики, транквилизаторы, седативные средства, психостимуляторы и ноотропы.",
      icon: "brain", theme: "lilac",
      searchTerms: "центральная нервная система психотропные анксиолитики снотворные"
    },
    {
      key: "analgesia", title: "Анальгетики и НПВС",
      description: "Опиоидные и неопиоидные анальгетики, жаропонижающие и противовоспалительные средства.",
      icon: "capsule", theme: "sand",
      searchTerms: "обезболивающие боль нестероидные противовоспалительные нпвп"
    },
    {
      key: "anesthesia", title: "Анестетики и миорелаксанты",
      description: "Средства для общего наркоза, местной анестезии и расслабления скелетных мышц.",
      icon: "vial", theme: "mint",
      searchTerms: "анестезия наркоз миорелаксация"
    },
    {
      key: "antiinfective", title: "Противомикробные средства",
      description: "Антибиотики, антисептики и другие противомикробные препараты.",
      icon: "microbe", theme: "lime",
      searchTerms: "антибактериальные пенициллины макролиды тетрациклины цефалоспорины аминогликозиды фторхинолоны"
    },
    {
      key: "blood", title: "Средства, влияющие на кровь",
      description: "Препараты железа, антиагреганты, антикоагулянты, тромболитики и гемостатики.",
      icon: "drop", theme: "rose",
      searchTerms: "кроветворение гемостаз свертывание анемия тромбоз"
    },
    {
      key: "hormones", title: "Гормональные препараты",
      description: "Инсулины, тиреоидные гормоны, глюкокортикостероиды и средства для щитовидной железы.",
      icon: "flask", theme: "lilac",
      searchTerms: "эндокринология эндокринная система гкс стероиды гормоны сахарный диабет тиреостатики"
    },
    {
      key: "respiratory", title: "Средства для органов дыхания",
      description: "Бронхолитики, муколитики, противокашлевые и отхаркивающие средства.",
      icon: "lungs", theme: "sky",
      searchTerms: "дыхательная система бронходилататоры кашель бронхи нос простуда"
    },
    {
      key: "digestion", title: "Средства для пищеварения",
      description: "Антациды, антисекреторные, желчегонные, противодиарейные и слабительные средства.",
      icon: "stomach", theme: "sand",
      searchTerms: "жкт желудок кишечник печень пищеварительная система спазмолитики ингибиторы протонной помпы"
    },
    {
      key: "allergy", title: "Противоаллергические средства",
      description: "Антигистаминные препараты и стабилизаторы мембран тучных клеток.",
      icon: "shield", theme: "mint",
      searchTerms: "аллергия антиаллергические блокаторы гистаминовых рецепторов"
    },
    {
      key: "formulations", title: "Лекарственные формы и общая фармакология",
      description: "Пути введения, растворы, вспомогательные вещества и примеры из общей рецептуры.",
      icon: "layers", theme: "sky",
      searchTerms: "рецептура порошки мази инъекции витамины инфузионные растворы фармакокинетика"
    }
  ];

  // Use the subject of the question when it differs from its source chapter.
  var chapterGroups = {
    "general": "formulations",
    "prescription": "formulations",
    "efferent": "autonomic",
    "central": "cns",
    "cardio": "cardio",
    "antimicrobials": "antiinfective",
    "blood": "blood",
    "hormones": "hormones",
    "respiratory": "respiratory",
    "digestion": "digestion",
    "allergy": "allergy",
    "notes-analgesics-psychotropics": "cns",
    "notes-anesthesia": "anesthesia",
    "notes-analgesics-summary": "analgesia",
    "notes-cardiovascular": "cardio",
    "notes-autonomic": "autonomic",
    "notes-cholinergic": "autonomic"
  };
  var exceptions = {
    cardio: [
      "drug-captopril-example", "drug-validol", "cov-course-general-08", "cov-notes-dobutamine-support",
      "cov-notes-dobutamine-ectopy"
    ],
    autonomic: [
      "drug-catecholamines", "drug-reserpine", "drug-resp-atropine", "drug-resp-belladonna",
      "drug-resp-platyphylline"
    ],
    cns: [
      "cov-notes-chlorpromazine-phenothiazine", "cov-notes-diazepam-muscle", "cov-notes-diazepam-anxiety"
    ],
    analgesia: [
      "drug-nurofen", "cov-course-general-04", "cov-course-general-05", "cov-course-general-06",
      "cov-course-general-07", "cov-course-general-09", "drug-butadion", "drug-opium-poppy",
      "drug-morphine", "drug-omnopon", "drug-codeine", "drug-fentanyl", "drug-tramadol", "drug-promedol",
      "drug-analgin", "drug-indomethacin", "drug-ibuprofen", "drug-ketorol", "drug-diclofenac",
      "drug-nimesil", "drug-movalis", "drug-celecoxib", "drug-paracetamol", "cov-notes-diclofenac",
      "cov-notes-ibuprofen-inflammation", "cov-notes-ibuprofen-menstrual"
    ],
    anesthesia: [
      "drug-anesthesin", "cov-course-prescription-04", "cov-course-prescription-09", "drug-pipecuronium",
      "drug-rocuronium", "drug-tolperisone", "cov-course-efferent-06", "cov-course-efferent-07",
      "cov-course-efferent-10", "drug-neuroleptanalgesia", "drug-diethyl-ether", "drug-halothane",
      "drug-nitrous-oxide", "drug-thiopental", "drug-hexenal", "drug-ketamine", "drug-propofol",
      "drug-sodium-oxybate", "cov-course-central-02", "cov-notes-rocuronium-muscle-target"
    ],
    antiinfective: [
      "cov-course-general-10", "drug-norsulfazole", "drug-xeroform", "drug-chloramine",
      "cov-course-prescription-08", "drug-dig-furazolidone", "drug-dig-enterofuril"
    ],
    blood: [
      "drug-acetylsalicylic-acid"
    ],
    hormones: [
      "drug-insulin", "cov-course-general-03", "drug-allergy-gcs-example"
    ],
    respiratory: [
      "drug-euphylline", "cov-course-prescription-05", "cov-course-prescription-10",
      "drug-galazolin-rinostop", "drug-berodual", "drug-allergy-tussive-context",
      "cov-notes-albuterol-bronchospasm", "cov-notes-tiotropium-maintenance"
    ],
    digestion: [
      "drug-drotaverine", "drug-castor-oil"
    ],
    allergy: [
      "drug-diprazine", "cov-course-prescription-03", "cov-course-prescription-06",
      "cov-course-prescription-07", "drug-hydroxyzine"
    ],
    formulations: [
      "drug-unithiol", "drug-blood-totema", "drug-blood-ringer", "drug-blood-electrolytes",
      "drug-blood-rehydron", "drug-blood-reopolyglucin", "drug-blood-dextrose", "drug-blood-gelofusine",
      "drug-blood-voluven", "drug-dig-plantain", "drug-resp-falimint"
    ]
  };

  var groupByKey = Object.create(null);
  var exceptionByQuestion = Object.create(null);
  groups.forEach(function (group) {
    group.questions = [];
    groupByKey[group.key] = group;
  });
  Object.keys(exceptions).forEach(function (key) {
    exceptions[key].forEach(function (id) { exceptionByQuestion[id] = key; });
  });
  Object.keys(window.PHARM_DRUG_QUESTIONS).forEach(function (chapter) {
    window.PHARM_DRUG_QUESTIONS[chapter].forEach(function (question) {
      var key = exceptionByQuestion[question.id] || chapterGroups[chapter];
      groupByKey[key].questions.push(question);
    });
  });
  window.PHARM_MEDICINE_GROUPS = groups;
})();

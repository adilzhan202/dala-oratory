/* ==========================================================================
   DALA ORATORY — Educational Content, Historical Orators, AREL & Quiz Data
   ========================================================================== */

const PLATFORM_DATA = {
  levels: [
    { name: "Beginner", minXP: 0 },
    { name: "Apprentice", minXP: 100 },
    { name: "Speaker", minXP: 250 },
    { name: "Debater", minXP: 500 },
    { name: "Master Orator", minXP: 850 },
    { name: "Grand Biys", minXP: 1300 }
  ],

  achievements: [
    { id: "first_argument", title: "First Argument", desc: "Submit your first argument in the AI Debate Room or AREL Builder.", xp: 25, icon: "🗣️" },
    { id: "arel_master", title: "AREL Master", desc: "Compile a complete 4-part AREL argument and complete an academy exercise.", xp: 40, icon: "🏛️" },
    { id: "debate_champion", title: "Debate Champion", desc: "Finish a full AI debate evaluation with an overall score of 75+.", xp: 60, icon: "🏆" },
    { id: "history_explorer", title: "History Explorer", desc: "Inspect profiles of the Great Kazakh Biys and Orators.", xp: 30, icon: "📜" },
    { id: "critical_thinker", title: "Critical Thinker", desc: "Score 80% or higher on any interactive knowledge quiz.", xp: 50, icon: "🧠" },
    { id: "english_speaker", title: "English Speaker", desc: "Use the AI English Writing Assistant or master 3 flashcards.", xp: 35, icon: "✨" }
  ],

  dailyWisdoms: [
    "Clarity of thought precedes eloquence of speech: state your claim, prove it with reason, ground it in evidence, and unite it with justice.",
    "In Kazakh oratory, a true biy listens deeply to both sides before speaking — strong rebuttals begin with understanding.",
    "A strong assertion without reasoning is an opinion; with reasoning and evidence, it becomes a persuasive argument.",
    "Diplomacy and firmness can coexist: speak respectfully, yet never abandon logical precision."
  ],

  orators: [
    {
      id: "tole_bi",
      nameEn: "Tole Bi",
      nameKz: "Төле би Әлібекұлы",
      category: "biy",
      isThreeGreat: true,
      period: "c. 1663 – 1756",
      zhuz: "Senior Zhuz (Ұлы жүз)",
      accentColor: "#D4AF37",
      hatStyle: "boryk",
      shortBio: "Renowned statesman, judge, and Senior Zhuz biy who played a pivotal role in codifying Kazakh customary law (Zheti Zhargy) and uniting the Kazakh tribes.",
      background: "Born in the Shu River region (modern Jambyl Region), Tole Bi rose to prominence during the era of Tauke Khan when the Kazakh Khanate faced external threats and internal divisions.",
      contributions: "Co-authored the Zheti Zhargy legal code alongside Kazybek Bi and Aiteke Bi; mediated inter-tribal disputes and championed peaceful unity and fair governance.",
      oratoryStyle: "Philosophical, balanced, deeply ethical, and focused on social harmony, foresight, and moral responsibility.",
      significance: "Remembered as a symbol of wisdom, impartiality, and national unity in Kazakh history.",
      facts: [
        "Served as a chief advisor and judge during the reign of Tauke Khan.",
        "Known in historical tradition for resolving complex property and family disputes through ethical reasoning rather than harsh punishment."
      ],
      keyLessons: [
        "Seek balance between individual rights and community harmony.",
        "Anchor every argument in fairness and long-term consequences."
      ],
      modernDebateLesson: "Modern debaters can learn from Tole Bi how to frame ethical principles (justice, social responsibility) as the foundation of an Assertion and Link Back.",
      themes: ["Justice & Fairness", "Social Responsibility", "National Unity", "Ethical Governance"],
      debatePersonality: {
        roleLabel: "Philosophical & Justice-Centered",
        focus: "justice, wisdom, balance, and social responsibility",
        openingStyle: "philosophical_question",
        challengePrompt: "Justice is the foundation of a strong society. However, can a society truly be fair if its citizens have unequal opportunities? Defend your position using the AREL model.",
        followUpQuestions: [
          "An interesting claim. Yet how do you balance individual freedom with collective responsibility in practice?",
          "Your reasoning touches on fairness, but what if a policy meant to help one group unintentionally harms another? Support your view with a concrete example.",
          "Wise words require solid proof. Can you connect your evidence back to why this benefits society as a whole?"
        ]
      }
    },
    {
      id: "kazybek_bi",
      nameEn: "Kazybek Bi",
      nameKz: "Қазыбек би Келдібекұлы",
      category: "biy",
      isThreeGreat: true,
      period: "c. 1667 – 1764",
      zhuz: "Middle Zhuz (Орта жүз)",
      accentColor: "#14B8A6",
      hatStyle: "saukele_biy",
      shortBio: "Celebrated diplomat, orator, and Middle Zhuz biy famous for fearless negotiation, eloquence, and defending Kazakh sovereignty.",
      background: "Born along the Syr Darya, Kazybek Bi became one of the most influential diplomats of the Kazakh Khanate, leading missions to protect captives and negotiate peace.",
      contributions: "Co-developed Zheti Zhargy and conducted high-stakes diplomatic negotiations with neighboring rulers using persuasive, dignified speech.",
      oratoryStyle: "Confident, direct, diplomatic yet firm under pressure, using sharp rhetorical contrasts.",
      significance: "Celebrated in Kazakh history as 'Kaz Dauysty Kazybek' (Clear-Voiced Kazybek) for the power and clarity of his public speaking.",
      facts: [
        "Led diplomatic delegations at a young age to secure the release of Kazakh captives.",
        "His name became synonymous with diplomatic courage and rhetorical precision."
      ],
      keyLessons: [
        "Speak with composure even when facing a powerful opponent.",
        "Use direct, memorable contrasts to expose weak counterarguments."
      ],
      modernDebateLesson: "Modern debaters can adopt Kazybek Bi's poise under pressure: deliver crisp Assertions and direct Rebuttals without losing diplomatic respect.",
      themes: ["Diplomacy", "Courageous Speech", "Sovereignty", "Persuasion Under Pressure"],
      debatePersonality: {
        roleLabel: "Diplomatic & Persuasive Under Pressure",
        focus: "confidence, diplomacy, strong reasoning, and persuasive speech",
        openingStyle: "direct_challenge",
        challengePrompt: "True diplomacy requires both courage and reason. Should a nation prioritize peaceful negotiation even when its core interests are threatened? State your stance clearly.",
        followUpQuestions: [
          "That is a bold assertion, but diplomacy without leverage can fail. How would you defend your position against a stronger opponent?",
          "You state your view confidently, yet your reasoning needs sharper logic. Why should an opponent accept your premise?",
          "Strong speakers back words with reality. Give a real-world or historical example where persuasion succeeded or failed."
        ]
      }
    },
    {
      id: "aiteke_bi",
      nameEn: "Aiteke Bi",
      nameKz: "Әйтеке би Бәйбекұлы",
      category: "biy",
      isThreeGreat: true,
      period: "c. 1644 – 1700",
      zhuz: "Junior Zhuz (Кіші жүз)",
      accentColor: "#60A5FA",
      hatStyle: "kalpak_biy",
      shortBio: "Master jurist, strategist, and Junior Zhuz biy renowned for sharp legal logic, impartiality, and defending the rule of law.",
      background: "Educated in Samarkand and Bukhara, Aiteke Bi combined broad scholarly learning with deep knowledge of steppe traditions.",
      contributions: "Contributed significantly to the legal structure of Zheti Zhargy, emphasizing clear evidence, accountability, and fair judicial procedures.",
      oratoryStyle: "Analytical, concise, evidence-driven, and focused on exposing logical gaps.",
      significance: "Honored as a pillar of Kazakh jurisprudence and critical legal reasoning.",
      facts: [
        "Fluent in multiple languages and trained in classical jurisprudence.",
        "Advocated for unified defense and strict adherence to fair legal principles."
      ],
      keyLessons: [
        "Never make a claim you cannot substantiate with evidence.",
        "Test every argument for hidden contradictions and logical gaps."
      ],
      modernDebateLesson: "Aiteke Bi's analytical rigor mirrors the 'R' (Reasoning) and 'E' (Evidence) stages of AREL — demanding proof and tight logical links.",
      themes: ["Rule of Law", "Logical Rigor", "Evidence & Proof", "Critical Thinking"],
      debatePersonality: {
        roleLabel: "Analytical, Legal & Evidence-Driven",
        focus: "logic, fairness, law, evidence, and critical thinking",
        openingStyle: "logical_audit",
        challengePrompt: "A law is only just if it applies equally to all citizens and rests on clear evidence. Should strict rules always override personal exceptions in justice? Prove your case.",
        followUpQuestions: [
          "I see a logical gap in your reasoning: how does your premise actually lead to your conclusion?",
          "Your claim sounds appealing, but where is your verifiable evidence? An assertion without proof cannot stand in court or debate.",
          "Consider the counter-case: if we follow your rule strictly, what happens in an unprecedented edge case?"
        ]
      }
    },
    {
      id: "boltirik_sheshen",
      nameEn: "Boltirik Sheshen",
      nameKz: "Бөлтірік шешен Әлменұлы",
      category: "sheshen",
      isThreeGreat: false,
      period: "1771 – 1854",
      zhuz: "Senior Zhuz",
      accentColor: "#F59E0B",
      hatStyle: "boryk",
      shortBio: "Master orator and mediator of the 18th–19th centuries known for witty, incisive speech and resolving disputes peacefully.",
      background: "Lived in southern Kazakhstan and became widely respected across regions for his sharp wit and ability to defuse tense conflicts.",
      contributions: "Preserved and enriched the Kazakh sheshen (oratorical) tradition, demonstrating how concise metaphors can settle complex disagreements.",
      oratoryStyle: "Quick-witted, incisive, metaphorical, and focused on practical human psychology.",
      significance: "Regarded as one of the finest masters of spontaneous rhetorical skill in Kazakh oral heritage.",
      facts: ["Famous in oral tradition for turning hostile debates into mutual understanding through well-timed wit."],
      keyLessons: ["Precision and brevity often persuade better than long, unfocused speeches."],
      modernDebateLesson: "Great for practicing crisp Rebuttals and memorable Link Backs.",
      themes: ["Conflict Resolution", "Wit & Brevity", "Practical Wisdom"],
      debatePersonality: {
        roleLabel: "Incisive & Conflict-Resolving",
        focus: "concise wit, practical consequences, and peaceful resolution",
        challengePrompt: "Words can either start a conflict or end it. In public debates, is sharp criticism more effective than empathetic persuasion? Defend your stance.",
        followUpQuestions: [
          "You used many words, but what is the core point? State your reasoning more concisely.",
          "How would your argument persuade someone who strongly disagrees with you?"
        ]
      }
    },
    {
      id: "syrym_datuly",
      nameEn: "Syrym Datuly",
      nameKz: "Сырым Датұлы",
      category: "sheshen",
      isThreeGreat: false,
      period: "c. 1712 – 1802",
      zhuz: "Junior Zhuz",
      accentColor: "#EF4444",
      hatStyle: "kalpak_biy",
      shortBio: "Legendary batyr, political leader, and orator who championed people's rights and led resistance movements in western Kazakhstan.",
      background: "A prominent leader of the Junior Zhuz during the late 18th century who combined military leadership with fearless public advocacy.",
      contributions: "Advocated for communal justice, land rights, and accountability of rulers before the people.",
      oratoryStyle: "Bold, principled, fearless, and focused on freedom, dignity, and civic courage.",
      significance: "Remembered as both a defender of his people and a powerful voice of civic eloquence.",
      facts: ["Known for speaking truth to power in councils and defending ordinary communities."],
      keyLessons: ["Courageous debate means defending principled positions even when unpopular."],
      modernDebateLesson: "Inspires persuasive Assertions on human rights, leadership, and civic responsibility.",
      themes: ["Civic Courage", "Leadership Accountability", "Rights & Dignity"],
      debatePersonality: {
        roleLabel: "Bold & Civic-Minded",
        focus: "civic courage, leadership accountability, and people's rights",
        challengePrompt: "A leader's legitimacy comes from serving the people, not holding title alone. When is it justified for citizens to challenge established authority? Argue with AREL.",
        followUpQuestions: [
          "Does your argument protect ordinary citizens, or only those already in power?",
          "Give a concrete historical or modern example where principled opposition created positive change."
        ]
      }
    },
    {
      id: "zhirenshe_sheshen",
      nameEn: "Zhirenshe Sheshen",
      nameKz: "Жиренше шешен",
      category: "sheshen",
      isThreeGreat: false,
      period: "Traditional Oral Heritage (c. 15th c. era)",
      zhuz: "Kazakh Oral Tradition",
      accentColor: "#A855F7",
      hatStyle: "boryk",
      shortBio: "Iconic figure of Kazakh oral folklore celebrated for extraordinary cleverness, riddles, and philosophical humor.",
      background: "Known primarily through Kazakh oral folklore and traditional tales rather than archival records, often paired with the wise Karashash.",
      contributions: "Represents the folk ideal of sharp intellect triumphing over arrogance or rigid authority through clever reasoning.",
      oratoryStyle: "Playful, Socratic, riddle-based, and skilled at exposing hidden assumptions.",
      significance: "A timeless cultural archetype of intelligence, humor, and critical questioning.",
      facts: ["Known through oral tradition for using analogies and riddles to test listeners' logic."],
      keyLessons: ["Asking the right question can dismantle a weak argument faster than a lecture."],
      modernDebateLesson: "Teaches Socratic questioning and spotting logical fallacies.",
      themes: ["Critical Questioning", "Analogies", "Intellectual Agility"],
      debatePersonality: {
        roleLabel: "Socratic & Riddle-Based",
        focus: "exposing hidden assumptions through clever questions and analogies",
        challengePrompt: "Cleverness without wisdom can mislead, yet rigid rules without flexibility can fail. Which matters more in problem-solving: strict logic or creative thinking?",
        followUpQuestions: [
          "Interesting! Let me test your assumption: what if your own rule is turned around on you?",
          "Can you explain your point using a simple analogy or real-life example?"
        ]
      }
    },
    {
      id: "maiky_bi",
      nameEn: "Maiky Bi",
      nameKz: "Майқы би",
      category: "biy",
      isThreeGreat: false,
      period: "Early Steppe Tradition",
      zhuz: "Early Turkic-Kazakh Tradition",
      accentColor: "#10B981",
      hatStyle: "saukele_biy",
      shortBio: "Venerated ancient sage and judge in Kazakh and Turkic traditional genealogy, remembered as a foundational symbol of wise counsel.",
      background: "Preserved in traditional steppe genealogy and oral memory as an early lawgiver and unifying counselor; exact archival dates are not established.",
      contributions: "Symbolizes the foundational roots of steppe council governance and aphoristic wisdom.",
      oratoryStyle: "Foundational, aphoristic, calm, and focused on timeless principles and unity.",
      significance: "Honored in Kazakh tradition as an early archetype of the wise biy.",
      facts: ["In traditional memory, his name is associated with foundational wisdom and collective counsel."],
      keyLessons: ["Great arguments rest on timeless first principles."],
      modernDebateLesson: "Helps debaters define clear foundational definitions at the start of a speech.",
      themes: ["First Principles", "Collective Counsel", "Tradition & Order"],
      debatePersonality: {
        roleLabel: "Foundational & Aphoristic",
        focus: "first principles, definitions, and collective wisdom",
        challengePrompt: "Every lasting society rests on shared values. Can modern technological progress thrive if a society forgets its foundational ethical traditions?",
        followUpQuestions: [
          "Before we debate details, how do you define your key term clearly?",
          "Why does your argument hold true not just today, but across generations?"
        ]
      }
    },
    {
      id: "baidaly_bi",
      nameEn: "Baidaly Bi",
      nameKz: "Байдалы би",
      category: "biy",
      isThreeGreat: false,
      period: "18th Century",
      zhuz: "Middle Zhuz",
      accentColor: "#38BDF8",
      hatStyle: "kalpak_biy",
      shortBio: "Respected 18th-century biy and counselor associated in oral tradition with the era of Abylai Khan.",
      background: "Remembered in historical accounts and oral heritage as a thoughtful advisor who valued measured counsel and fairness.",
      contributions: "Exemplified calm, principled mediation during turbulent political periods.",
      oratoryStyle: "Measured, reflective, strategic, and focused on foresight.",
      significance: "Represents steady, principled judgment in times of uncertainty.",
      facts: ["Associated in Kazakh oral tradition with wise counsel during the 18th century."],
      keyLessons: ["Consider second-order consequences before defending a policy."],
      modernDebateLesson: "Strengthens impact analysis in the Link Back (L) stage.",
      themes: ["Strategic Foresight", "Measured Counsel", "Fairness"],
      debatePersonality: {
        roleLabel: "Measured & Strategic",
        focus: "long-term consequences, prudence, and strategic balance",
        challengePrompt: "A hasty decision can undo years of progress. Should societies prioritize rapid innovation or cautious, well-tested reform?",
        followUpQuestions: [
          "What are the long-term unintended consequences of the policy you are defending?",
          "Support your forecast with concrete evidence rather than speculation."
        ]
      }
    },
    {
      id: "dosbol_sheshen",
      nameEn: "Dosbol Sheshen",
      nameKz: "Досбол шешен Қорлыбайұлы",
      category: "sheshen",
      isThreeGreat: false,
      period: "19th Century",
      zhuz: "Southern Kazakhstan",
      accentColor: "#EC4899",
      hatStyle: "boryk",
      shortBio: "19th-century Kazakh orator and biy known for eloquence, moral clarity, and defending fairness in local governance.",
      background: "Lived in southern Kazakhstan during the 19th century and earned recognition for his persuasive public speeches and fair mediation.",
      contributions: "Carried forward the classical sheshen art into the 19th century, mentoring younger speakers in clear, ethical rhetoric.",
      oratoryStyle: "Expressive, morally grounded, clear, and attentive to community welfare.",
      significance: "Bridge between classical steppe oratory and modern public advocacy.",
      facts: ["Celebrated in regional oral history for defending ordinary people through eloquent argument."],
      keyLessons: ["Clarity and empathy make logical arguments far more memorable."],
      modernDebateLesson: "Models how to combine pathos (empathy) with logos (AREL logic).",
      themes: ["Ethical Advocacy", "Community Welfare", "Eloquent Clarity"],
      debatePersonality: {
        roleLabel: "Expressive & Morally Grounded",
        focus: "human impact, clarity, and ethical advocacy",
        challengePrompt: "True eloquence serves the welfare of ordinary people. Should education focus primarily on career skills, or on moral character and civic speaking?",
        followUpQuestions: [
          "Who benefits most from your proposal, and who might be left behind?",
          "Make your explanation more vivid with a specific real-world example."
        ]
      }
    },
    {
      id: "bala_bi",
      nameEn: "Bala Bi",
      nameKz: "Бала би Есенәліұлы",
      category: "sheshen",
      isThreeGreat: false,
      period: "19th Century",
      zhuz: "Kazakh Oral Tradition",
      accentColor: "#FBBF24",
      hatStyle: "saukele_biy",
      shortBio: "19th-century orator famed in Kazakh tradition for demonstrating wisdom and impartiality beyond his years.",
      background: "Known in Kazakh oral heritage as a young judge whose sharp perception and fairness earned the title 'Bala Bi' (Young Biy).",
      contributions: "Proved that intellectual maturity and rhetorical fairness belong to any generation willing to think critically.",
      oratoryStyle: "Energetic, sharp, inquisitive, and encouraging of young voices.",
      significance: "An inspiring role model for young debaters and students learning public speaking.",
      facts: ["Earned respect from elders in oral tradition through clear, impartial reasoning at a young age."],
      keyLessons: ["Age is no barrier to rigorous logic and persuasive speaking."],
      modernDebateLesson: "Encourages student debaters to speak with confidence and precision.",
      themes: ["Youth Leadership", "Impartiality", "Sharp Reasoning"],
      debatePersonality: {
        roleLabel: "Energetic & Youth-Empowering",
        focus: "fresh perspective, impartiality, and confident youth reasoning",
        challengePrompt: "Wisdom is measured by clarity of thought, not age alone. Should young people have a stronger voice in shaping national education and technology policies?",
        followUpQuestions: [
          "If adults argue that experience matters more, how do you prove youth perspectives add unique value?",
          "Back up your enthusiasm with structured AREL evidence!"
        ]
      }
    }
  ],

  timeline: [
    { year: "1644", title: "Aiteke Bi Born", desc: "Born in the Junior Zhuz; later educated in Samarkand and Bukhara." },
    { year: "1663", title: "Tole Bi Born", desc: "Born in the Shu River valley; rises as Senior Zhuz statesman and judge." },
    { year: "1667", title: "Kazybek Bi Born", desc: "Born along the Syr Darya; becomes renowned Middle Zhuz diplomat." },
    { year: "Late 17th–18th c.", title: "Zheti Zhargy & Unity", desc: "The Three Great Biys collaborate under Tauke Khan to codify customary law and strengthen unity." }
  ],

  arelPillars: {
    A: {
      letter: "A",
      name: "Assertion",
      tagline: "Make a clear, confident, and debatable claim.",
      explanation: "An Assertion is the headline of your argument. It tells the judge and your opponent exactly what you are proving in one crisp sentence. Avoid vague wishes or questions.",
      weak: "\"I think maybe AI in schools is kind of good sometimes because students like phones.\"",
      strong: "\"Integrating AI debate trainers into English classrooms significantly accelerates students' critical thinking and argumentation skills.\"",
      sampleFull: "Assertion: AI debate trainers democratize high-level English coaching for all students.",
      exercise: {
        prompt: "Which of the following is the strongest AREL Assertion?",
        options: [
          { text: "Why don't more students learn debate?", correct: false, why: "A question is not an assertion; state a clear claim." },
          { text: "Mandatory debate training improves students' analytical writing and civic confidence.", correct: true, why: "Clear, confident, specific, and debatable!" },
          { text: "Debate is nice and Tole Bi was very famous.", correct: false, why: "Too vague and mixes two unconnected ideas." }
        ]
      }
    },
    R: {
      letter: "R",
      name: "Reasoning",
      tagline: "Explain WHY your assertion is true using causal logic.",
      explanation: "Reasoning bridges your claim to reality. Use logical connectors like 'because', 'since', 'therefore', and 'as a result' to explain the mechanism behind your assertion.",
      weak: "\"AI trainers are helpful because they are modern technology.\"",
      strong: "\"This occurs because AI trainers provide immediate, personalized feedback on logical gaps and grammar, allowing students to iterate rapidly without fear of public embarrassment.\"",
      sampleFull: "Reasoning: Because AI offers instant, judgment-free counterarguments, learners practice defending claims more frequently.",
      exercise: {
        prompt: "Which connector best introduces the Reasoning stage?",
        options: [
          { text: "For instance, in 2024...", correct: false, why: "That introduces Evidence, not Reasoning." },
          { text: "This happens because...", correct: true, why: "Correct! 'Because' signals causal reasoning." },
          { text: "In conclusion, our side wins.", correct: false, why: "That belongs to Link Back." }
        ]
      }
    },
    E: {
      letter: "E",
      name: "Evidence",
      tagline: "Support your reasoning with facts, examples, data, or historical references.",
      explanation: "Evidence proves your reasoning is not just a theory. Cite real-world examples, educational studies, statistics, or verified historical precedents.",
      weak: "\"Everyone knows students get better when they practice.\"",
      strong: "\"For example, structured debate programs in secondary schools consistently report higher essay organization scores and stronger English speaking fluency compared to passive memorization.\"",
      sampleFull: "Evidence: In Kazakh tradition, biys resolved disputes by citing precedent and concrete community facts; similarly, modern debaters cite studies and real cases.",
      exercise: {
        prompt: "What makes Evidence strong in an English debate?",
        options: [
          { text: "Repeating your assertion in louder words.", correct: false, why: "Repetition is not evidence." },
          { text: "Specific real-world examples, data, or verified historical precedents.", correct: true, why: "Exactly! Concrete proof grounds your logic." },
          { text: "Saying 'I strongly believe this is true.'", correct: false, why: "Personal belief is not objective evidence." }
        ]
      }
    },
    L: {
      letter: "L",
      name: "Link Back",
      tagline: "Connect your evidence back to your main assertion and the debate motion.",
      explanation: "Never leave the judge guessing why your evidence matters. Link Back explicitly explains how your proof wins the motion under debate.",
      weak: "\"So yeah, that's my example.\"",
      strong: "\"Therefore, by combining instant AI feedback with structured practice, schools fulfill the motion's goal of preparing articulate, critical thinkers.\"",
      sampleFull: "Link Back: Thus, AI-assisted AREL training directly bridges traditional oratory values with modern English academic success.",
      exercise: {
        prompt: "What is the primary job of 'Link Back'?",
        options: [
          { text: "Introduce a brand-new unrelated topic.", correct: false, why: "Never introduce an unrelated topic at the end." },
          { text: "Tie the evidence directly back to the assertion and motion.", correct: true, why: "Correct! It closes the logical loop." },
          { text: "Apologize for your argument.", correct: false, why: "Stay confident and clear." }
        ]
      }
    }
  },

  biysArelBridge: [
    {
      title: "1. Ethical Framing → Assertion (A)",
      desc: "Kazakh biys began councils by establishing a clear moral or legal principle. In AREL, your Assertion sets a principled, unmistakable stance."
    },
    {
      title: "2. Cause & Consequence → Reasoning (R)",
      desc: "Biys weighed how a decision would affect families and tribes over time. In AREL, Reasoning traces cause and effect logically."
    },
    {
      title: "3. Precedent & Customary Law → Evidence (E)",
      desc: "Under Zheti Zhargy, rulings relied on concrete facts and known precedents. In AREL, Evidence anchors claims in verifiable proof."
    },
    {
      title: "4. Harmony & Resolution → Link Back (L)",
      desc: "Traditional oratory aimed to resolve the dispute and restore balance. In AREL, Link Back shows why your argument resolves the debate motion."
    }
  ],

  debateTopics: [
    { id: "t1", title: "AI trainers should be used to teach English debate in schools.", category: "Education & AI" },
    { id: "t2", title: "Justice requires equal opportunities even when outcomes differ.", category: "Law & Ethics" },
    { id: "t3", title: "Preserving traditional oratory heritage is essential in the digital age.", category: "Culture & Society" },
    { id: "t4", title: "Diplomatic persuasion is more powerful than strict enforcement.", category: "Diplomacy" },
    { id: "t5", title: "Social media weakens young people's critical thinking skills.", category: "Technology" },
    { id: "t6", title: "Youth voices should have formal representation in education policy.", category: "Civic Leadership" }
  ],

  randomArguments: [
    "Assertion: AI debate trainers improve student equity. Reasoning: Because rural and urban students alike gain 24/7 access to structured feedback. Evidence: For example, digital platforms allow learners in remote regions to practice English rebuttals anytime. Link Back: Therefore, AI technology narrows educational gaps.",
    "Assertion: Studying Kazakh biys strengthens modern English debate. Reasoning: Since traditional biys mastered ethical framing, audience awareness, and concise logic. Evidence: For instance, Zheti Zhargy mediation emphasized hearing both sides before judging. Link Back: Thus, steppe heritage directly enriches modern AREL debating.",
    "Assertion: Strict logic must be paired with empathy in public speaking. Reasoning: Because facts alone rarely persuade an audience that feels unheard. Evidence: Research in rhetoric shows that ethos and pathos reinforce logos. Link Back: Consequently, great debaters balance evidence with respectful tone."
  ],

  quizQuestions: [
    { cat: "arel", type: "mcq", q: "What does the 'R' in the AREL debate model stand for?", options: ["Rebuttal", "Reasoning", "Reference", "Rhetoric"], ans: 1, exp: "AREL stands for Assertion, Reasoning, Evidence, and Link Back." },
    { cat: "arel", type: "mcq", q: "Which sentence is the strongest Assertion?", options: ["Maybe homework is bad.", "Excessive homework reduces students' sleep and creative learning.", "Do students like homework?", "Homework was invented long ago."], ans: 1, exp: "A strong assertion is a clear, confident, debatable claim." },
    { cat: "arel", type: "tf", q: "True or False: 'Link Back' introduces a completely new, unrelated argument at the end of a speech.", options: ["True", "False"], ans: 1, exp: "False! Link Back connects your evidence back to your main assertion and the motion." },
    { cat: "history", type: "mcq", q: "Which Three Great Biys are traditionally associated with codifying Zheti Zhargy?", options: ["Tole Bi, Kazybek Bi, Aiteke Bi", "Syrym Datuly, Maiky Bi, Dosbol Sheshen", "Boltirik Sheshen, Bala Bi, Zhirenshe", "Abai, Shakarim, Alikhan"], ans: 0, exp: "Tole Bi (Senior Zhuz), Kazybek Bi (Middle Zhuz), and Aiteke Bi (Junior Zhuz) are celebrated as the Three Great Biys." },
    { cat: "history", type: "mcq", q: "Which biy was renowned as 'Kaz Dauysty' (Clear-Voiced) for his diplomatic eloquence?", options: ["Aiteke Bi", "Kazybek Bi", "Tole Bi", "Maiky Bi"], ans: 1, exp: "Kazybek Bi of the Middle Zhuz is famously remembered for his clear-voiced diplomatic courage." },
    { cat: "history", type: "mcq", q: "Which biy studied in Samarkand and Bukhara and is remembered for legal rigor and logic?", options: ["Aiteke Bi", "Boltirik Sheshen", "Zhirenshe Sheshen", "Bala Bi"], ans: 0, exp: "Aiteke Bi of the Junior Zhuz was educated in Samarkand and Bukhara and emphasized legal precision." },
    { cat: "vocab", type: "mcq", q: "In English debate, what is a 'Rebuttal'?", options: ["Your opening greeting", "A response that disproves or weakens an opponent's argument", "A list of vocabulary words", "The final applause"], ans: 1, exp: "A rebuttal directly challenges and refutes an opponent's claim or evidence." },
    { cat: "vocab", type: "mcq", q: "What does 'Motion' mean in formal English debate?", options: ["Hand gestures", "The official topic or statement being debated", "Walking off stage", "A time limit"], ans: 1, exp: "The 'motion' is the formal proposition debated by the FOR (Proposition) and AGAINST (Opposition) teams." },
    { cat: "critical", type: "tf", q: "True or False: Saying 'Everyone knows this is true' counts as strong Evidence in the AREL model.", options: ["True", "False"], ans: 1, exp: "False! That is an unsupported generalization. Strong evidence uses specific facts, studies, or examples." },
    { cat: "critical", type: "mcq", q: "An opponent attacks your personality instead of your argument. Which logical fallacy is this?", options: ["Ad Hominem", "Causal Link", "AREL Synthesis", "Analogy"], ans: 0, exp: "Ad Hominem attacks the person rather than addressing the logic of their argument." }
  ],

  flashcards: [
    { cat: "AREL", word: "Assertion", kz: "Негізгі тұжырым / Дәлелдеме", def: "A clear, confident statement of your main claim.", ex: "Assertion: AI tools enhance English debate fluency." },
    { cat: "AREL", word: "Reasoning", kz: "Логикалық негіздеу", def: "The logical explanation of why your assertion is valid.", ex: "This happens because learners receive instant feedback." },
    { cat: "AREL", word: "Evidence", kz: "Дерек / Айғақ", def: "Facts, data, or real examples supporting your reasoning.", ex: "For example, structured drills improve speaking accuracy." },
    { cat: "AREL", word: "Link Back", kz: "Қорытынды байланыс", def: "Connecting your evidence back to the main debate motion.", ex: "Therefore, AI training fulfills our educational goal." },
    { cat: "Debate", word: "Rebuttal", kz: "Қарсы уәж / Тойтарыс", def: "A direct response that refutes an opponent's point.", ex: "Our rebuttal exposes the gap in their evidence." },
    { cat: "Debate", word: "Motion", kz: "Пікірталас тақырыбы", def: "The formal proposition debated by both sides.", ex: "This house believes AI should assist debate teachers." },
    { cat: "Rhetoric", word: "Impartiality", kz: "Әділдік / Бейтараптық", def: "Fair judgment without bias toward either side.", ex: "A biy must judge every dispute with impartiality." },
    { cat: "Rhetoric", word: "Consensus", kz: "Ортақ келісім", def: "General agreement reached through respectful dialogue.", ex: "The council sought consensus for social harmony." },
    { cat: "Logic", word: "Fallacy", kz: "Логикалық қате", def: "A flaw in reasoning that weakens an argument.", ex: "Attacking the speaker is an ad hominem fallacy." },
    { cat: "Rhetoric", word: "Eloquence", kz: "Шешендік", def: "Fluent, persuasive, and graceful speaking.", ex: "Kazakh sheshens prized clarity and eloquence." },
    { cat: "Debate", word: "Counterargument", kz: "Қарсы дәлел", def: "An argument put forward to oppose another idea.", ex: "Always anticipate your opponent's counterargument." },
    { cat: "Law", word: "Precedent", kz: "Бұрынғы үлгі / Прецедент", def: "An earlier event or ruling used as a guide.", ex: "Legal debates often rely on historical precedent." }
  ],

  practicePrompts: [
    "Motion: 'Traditional oratory should be taught alongside coding in modern schools.' Write a 3-sentence AREL response.",
    "Motion: 'AI feedback helps shy students become confident English speakers.' Defend or oppose using Assertion + Reasoning.",
    "Motion: 'Fairness is more important than speed in making community decisions.' Give 1 piece of Evidence and a Link Back."
  ],

  faqs: [
    { q: "What is the AREL model in English debate?", a: "AREL stands for Assertion (your claim), Reasoning (why it is true), Evidence (facts/examples), and Link Back (connecting back to the motion). It is widely used in school and university debate." },
    { q: "How does this platform connect Kazakh biys with AI?", a: "The platform pairs the ethical, diplomatic, and logical traditions of Kazakh biys and sheshens with an interactive AI simulator that tests your English arguments and gives structured AREL feedback." },
    { q: "Are the AI Biys' responses real historical quotes?", a: "No. To maintain strict historical accuracy, the AI never invents historical quotes. Every conversation is clearly labeled as an educational simulation inspired by each figure's historical legacy." },
    { q: "Does the AI Debate Trainer work without an API key?", a: "Yes! It includes a built-in contextual simulated AI engine that analyzes your text for AREL structure, reasoning connectors, evidence, grammar, and vocabulary — and you can optionally connect an external API in settings." },
    { q: "Is my XP and progress saved?", a: "Yes, all XP, levels, achievements, quiz accuracy, debate history, and flashcards mastered are saved automatically in your browser's localStorage." }
  ],

  leaderboard: [
    { name: "Aigerim S.", level: "Master Orator", xp: 940 },
    { name: "Daniyar K.", level: "Debater", xp: 680 },
    { name: "Madina T.", level: "Speaker", xp: 410 },
    { name: "Nursultan B.", level: "Apprentice", xp: 185 }
  ]
};

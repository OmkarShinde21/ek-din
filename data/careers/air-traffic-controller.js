/* Air Traffic Controller. Researched and fact-checked 2026-12-09. Story, airlines and people are fictional (no real flight is described).
   Recruitment follows Airports Authority of India (AAI) Junior Executive (ATC) notifications; duty rules follow DGCA and a 2025 parliamentary report. */
EkDin.add({
  id: 'air-traffic-controller',
  theme: '#2f55c8',
  scene: 'tower',
  cardHour: 18.6,
  title: { en: 'Air Traffic Controller', hi: 'एयर ट्रैफ़िक कंट्रोलर' },
  hook: { en: 'Storms over central India, 28 planes on your screen and a pilot who has just said “Mayday”.', hi: 'मध्य भारत पर तूफ़ान, आपकी स्क्रीन पर 28 विमान और एक पायलट जिसने अभी-अभी “मेडे” कहा है।' },
  persona: { en: 'You are Arjun Meshram, 27, an air traffic controller at the Area Control Centre in Nagpur. From a dim room full of radar screens, you guide planes crossing the middle of India.', hi: 'आप हैं अर्जुन मेश्राम, 27 साल, नागपुर के एरिया कंट्रोल सेंटर में एयर ट्रैफ़िक कंट्रोलर। रडार स्क्रीनों से भरे एक धीमी रोशनी वाले कमरे से आप भारत के बीचोंबीच से गुज़रते विमानों को राह दिखाते हैं।' },
  streams: ['pcm'],
  facts: {
    stream: { en: 'Science with Physics & Maths (PCM)', hi: 'विज्ञान, भौतिकी और गणित (PCM)' },
    exam: { en: 'AAI Junior Executive (ATC) online exam', hi: 'AAI जूनियर एग्ज़ीक्यूटिव (ATC) ऑनलाइन परीक्षा' },
    years: { en: '3–4 yr degree, then paid training', hi: '3–4 साल की डिग्री, फिर वेतन सहित ट्रेनिंग' },
    start: { en: '₹40,000 basic + allowances / month', hi: '₹40,000 मूल वेतन + भत्ते / माह' }
  },
  stats: [
    { id: 'safety', icon: 'radar', label: { en: 'Safe separation', hi: 'सुरक्षित दूरी' } },
    { id: 'flow', icon: 'plane', label: { en: 'Traffic flow', hi: 'ट्रैफ़िक का बहाव' } },
    { id: 'calm', icon: 'chat', label: { en: 'Clear radio', hi: 'साफ़ रेडियो' } }
  ],
  start: 'intro',
  nodes: {
    intro: {
      type: 'scene', time: '16:40',
      place: { en: 'Area Control Centre, Nagpur', hi: 'एरिया कंट्रोल सेंटर, नागपुर' },
      text: {
        en: 'You plug your headset into the console and take over the sector from Priya. The briefing: a line of thunderstorms is building across central India. On your screen, 28 aircraft are crossing at around 35,000 feet: Delhi to Chennai, Mumbai to Kolkata, and flights from abroad passing over. Everything you say on the radio is recorded.',
        hi: 'आप कंसोल में हेडसेट लगाते हैं और प्रिया से सेक्टर सँभालते हैं। ब्रीफ़िंग: मध्य भारत के ऊपर गरज वाले बादलों की एक कतार बन रही है। आपकी स्क्रीन पर 28 विमान लगभग 35,000 फ़ुट पर गुज़र रहे हैं: दिल्ली से चेन्नई, मुंबई से कोलकाता, और ऊपर से गुज़रती विदेशी उड़ानें। रेडियो पर आपकी कही हर बात रिकॉर्ड होती है।'
      },
      next: 'a'
    },

    a: {
      type: 'choice', time: '17:05',
      place: { en: 'Radar console, upper sector', hi: 'रडार कंसोल, ऊपरी सेक्टर' },
      text: {
        en: 'Storm cells are blooming on the weather radar. Within one minute, three pilots call: “Saarang 211, request 20 miles left of track due weather.” “Neelam 702, same request.” “Tarang 455, request deviation left.” If all three turn left at once, their paths will cross.',
        hi: 'मौसम रडार पर तूफ़ानी बादल फैल रहे हैं। एक ही मिनट में तीन पायलट पुकारते हैं: “सारंग 211, मौसम के कारण रास्ते से 20 मील बाईं ओर जाने की अनुमति चाहिए।” “नीलम 702, वही अनुरोध।” “तरंग 455, बाईं ओर हटने की अनुमति।” अगर तीनों एक साथ बाईं ओर मुड़े, तो उनके रास्ते आपस में कटेंगे।'
      },
      choices: [
        {
          label: { en: 'Handle them one at a time: check the screen, then give each a clear heading or height that keeps it apart from the others.', hi: 'एक-एक करके सँभालो: स्क्रीन देखो, फिर हर विमान को साफ़ दिशा या ऊँचाई दो जो उसे बाक़ियों से दूर रखे।' },
          fx: { safety: 1, flow: 1, calm: 1 }, pro: true,
          out: {
            en: 'Ninety tense seconds. “Saarang 211, deviation approved, report clear of weather.” One by one, the three planes slide around the storm, well apart.',
            hi: 'नब्बे तनाव भरे सेकंड। “सारंग 211, हटने की अनुमति है, मौसम से निकलकर बताएँ।” एक-एक करके तीनों विमान तूफ़ान के किनारे से, एक-दूसरे से दूर, निकल जाते हैं।'
          },
          real: {
            en: 'Pilots decide how to avoid dangerous weather, and controllers keep planes apart while they do it. Short, clear instructions to one aircraft at a time avoid confusion on a busy frequency.',
            hi: 'ख़तरनाक मौसम से कैसे बचना है, यह पायलट तय करते हैं, और कंट्रोलर इस दौरान विमानों को दूर रखते हैं। व्यस्त फ़्रीक्वेंसी पर एक बार में एक विमान को छोटे, साफ़ निर्देश उलझन से बचाते हैं।'
          },
          check: 'ok'
        },
        {
          label: { en: '“All stations: deviations approved as requested.” It’s faster.', hi: '“सभी विमान: अनुरोध के अनुसार हटने की अनुमति है।” यह तेज़ है।' },
          fx: { flow: 1, safety: -2 }, set: 'rush',
          out: {
            en: 'The radio goes quiet. Then a warning flashes on your screen: two of them are now heading for each other at the same height.',
            hi: 'रेडियो शांत हो जाता है। फिर आपकी स्क्रीन पर चेतावनी चमकती है: उनमें से दो अब एक ही ऊँचाई पर एक-दूसरे की ओर बढ़ रहे हैं।'
          },
          real: {
            en: 'A blanket approval saves seconds but can put planes on crossing paths. Radar systems have conflict alerts, but they are a last safety net, not a plan.',
            hi: 'सबको एक साथ अनुमति देने से कुछ सेकंड बचते हैं, पर विमान आपस में कटते रास्तों पर आ सकते हैं। रडार सिस्टम में टकराव की चेतावनी होती है, पर वह आख़िरी सुरक्षा जाल है, योजना नहीं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Refuse every deviation until the storm passes.', hi: 'तूफ़ान गुज़रने तक हर अनुरोध ठुकरा दो।' },
          fx: { flow: -2, calm: -1 },
          out: {
            en: '“Neelam 702, unable. Deviating left due weather.” Pilots may do this when safety demands it. Now you are reacting instead of planning, and the queue behind them slows down.',
            hi: '“नीलम 702, संभव नहीं। मौसम के कारण बाईं ओर हट रहे हैं।” सुरक्षा के लिए ज़रूरी हो तो पायलट ऐसा कर सकते हैं। अब आप योजना बनाने की जगह सिर्फ़ प्रतिक्रिया दे रहे हैं, और पीछे की कतार धीमी हो जाती है।'
          },
          real: {
            en: 'Under international rules, the pilot in command is responsible for the safety of the flight and can depart from a clearance in an emergency. Refusing everything doesn’t remove the storm; it removes your control of the picture.',
            hi: 'अंतरराष्ट्रीय नियमों के तहत उड़ान की सुरक्षा की ज़िम्मेदारी कैप्टन की होती है, और आपात स्थिति में वे निर्देश से हट सकते हैं। सब कुछ ठुकराने से तूफ़ान नहीं हटता; बस हालात पर आपका नियंत्रण हट जाता है।'
          },
          check: 'ok'
        }
      ],
      next: 'task'
    },

    task: {
      type: 'task', widget: 'radar', time: '17:20',
      place: { en: 'Radar console, upper sector', hi: 'रडार कंसोल, ऊपरी सेक्टर' },
      text: {
        en: 'Conflict alert! Two aircraft are heading for the same point at the same flight level. Read the labels on the radar, then pick one instruction.',
        hi: 'टकराव की चेतावनी! दो विमान एक ही फ़्लाइट लेवल पर एक ही बिंदु की ओर बढ़ रहे हैं। रडार पर लेबल पढ़िए, फिर एक निर्देश चुनिए।'
      },
      data: {
        q: { en: 'Which instruction keeps every plane safely apart?', hi: 'कौन-सा निर्देश हर विमान को सुरक्षित दूरी पर रखेगा?' },
        planes: [
          { cs: 'SRG211', fl: 350, from: [40, 190], to: [300, 190] },
          { cs: 'TRG455', fl: 350, from: [190, 330], to: [190, 50] },
          { cs: 'NLM702', fl: 360, from: [320, 230], to: [60, 170] }
        ],
        options: [
          {
            label: { en: 'Saarang 211 (SRG211), climb to flight level 360.', hi: 'सारंग 211 (SRG211), फ़्लाइट लेवल 360 पर चढ़ें।' },
            act: { p: 0, fl: 360 },
            why: { en: 'FL360 is not free: Neelam 702 is already there, on a path that crosses Saarang’s.', hi: 'FL360 ख़ाली नहीं है: नीलम 702 पहले से वहाँ है, ऐसे रास्ते पर जो सारंग के रास्ते को काटता है।' }
          },
          {
            label: { en: 'Tarang 455 (TRG455), descend to flight level 340.', hi: 'तरंग 455 (TRG455), फ़्लाइट लेवल 340 पर उतरें।' },
            act: { p: 1, fl: 340 }, right: true,
            why: { en: 'FL340 is empty, and a 1,000 ft descent takes about a minute, long before the two paths cross.', hi: 'FL340 ख़ाली है, और 1,000 फ़ुट उतरने में लगभग एक मिनट लगता है, रास्ते कटने से काफ़ी पहले।' }
          },
          {
            label: { en: 'Saarang 211 (SRG211), reduce speed slightly.', hi: 'सारंग 211 (SRG211), रफ़्तार थोड़ी कम करें।' },
            act: { p: 0, spd: 0.97 },
            why: { en: 'A small speed change takes many minutes to make a difference. With the crossing only minutes away, they would still meet too close.', hi: 'रफ़्तार में छोटा बदलाव असर दिखाने में कई मिनट लेता है। रास्ता कुछ ही मिनट में कटने वाला है, इसलिए वे फिर भी बहुत क़रीब आ जाएँगे।' }
          }
        ]
      },
      fx: { win: { safety: 2 }, lose: { safety: -2 } },
      real: {
        en: 'Controllers keep planes at least 1,000 feet apart in height, or a set distance apart on radar, often 5 nautical miles. Changing an aircraft’s level is often the quickest fix, but only to a level that is free.',
        hi: 'कंट्रोलर विमानों के बीच ऊँचाई में कम से कम 1,000 फ़ुट, या रडार पर तय दूरी, अक्सर 5 नॉटिकल मील, रखते हैं। विमान का लेवल बदलना अक्सर सबसे तेज़ उपाय है, पर सिर्फ़ उस लेवल पर जो ख़ाली हो।'
      },
      check: 'ok',
      next: [{ if: 'rush', go: 'b2' }, { go: 'b1' }]
    },

    b1: {
      type: 'choice', time: '18:10',
      place: { en: 'Radar console, upper sector', hi: 'रडार कंसोल, ऊपरी सेक्टर' },
      text: {
        en: '“MAYDAY, MAYDAY, MAYDAY. Tarang 455, we’ve lost cabin pressure, starting emergency descent.” The pilot’s voice is muffled by an oxygen mask. Below Tarang 455, two other aircraft are cruising.',
        hi: '“मेडे, मेडे, मेडे। तरंग 455, केबिन का दबाव ख़त्म हो गया है, आपात उतराई शुरू कर रहे हैं।” ऑक्सीजन मास्क के कारण पायलट की आवाज़ दबी हुई है। तरंग 455 के नीचे दो और विमान उड़ रहे हैं।'
      },
      choices: [
        {
          label: { en: 'Acknowledge, clear the airspace below it, and let the crew fly. Ask only what you need, when they can answer.', hi: 'पुकार स्वीकार करो, उसके नीचे का आसमान ख़ाली कराओ, और क्रू को उड़ाने दो। सिर्फ़ ज़रूरी सवाल पूछो, जब वे जवाब दे सकें।' },
          fx: { safety: 2, calm: 1 }, pro: true,
          out: {
            en: '“Tarang 455, Nagpur, roger Mayday. Descend at your discretion, airspace below is clear.” You turn two aircraft out of the way and set up a landing at Nagpur. Twenty minutes later Tarang 455 is on the ground, everyone safe.',
            hi: '“तरंग 455, नागपुर, मेडे समझ गए। अपनी सुविधा से उतरें, नीचे का आसमान ख़ाली है।” आप दो विमानों को रास्ते से हटाते हैं और नागपुर में उतरने की तैयारी करवाते हैं। बीस मिनट बाद तरंग 455 ज़मीन पर है, सब सुरक्षित।'
          },
          real: {
            en: 'Controllers train for emergencies with routines such as ASSIST: Acknowledge, Separate, Silence, Inform, Support, Time. After losing cabin pressure, crews put on oxygen masks and descend quickly to about 10,000 feet, where people can breathe normally.',
            hi: 'कंट्रोलर आपात स्थिति के लिए ASSIST जैसे तरीक़ों से प्रशिक्षित होते हैं: स्वीकार करो, दूरी बनाओ, बाक़ी रेडियो शांत कराओ, सूचना दो, मदद करो, समय दो। केबिन का दबाव जाने पर क्रू ऑक्सीजन मास्क लगाकर तेज़ी से लगभग 10,000 फ़ुट तक उतरता है, जहाँ लोग सामान्य साँस ले सकें।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Ask for full details first: people on board, fuel, the problem, their plans.', hi: 'पहले पूरी जानकारी माँगो: विमान में कितने लोग, ईंधन, समस्या, उनकी योजना।' },
          fx: { calm: -2, safety: -1 },
          out: {
            en: 'Silence. The crew, in oxygen masks and in a steep descent, is too busy to answer. Precious seconds pass before you clear the levels below them.',
            hi: 'सन्नाटा। ऑक्सीजन मास्क पहने, तेज़ उतराई में लगा क्रू जवाब देने में बहुत व्यस्त है। उनके नीचे के लेवल ख़ाली कराने से पहले क़ीमती सेकंड निकल जाते हैं।'
          },
          real: {
            en: 'Pilots follow “aviate, navigate, communicate”: flying comes first. In the first minutes of an emergency, a good controller asks for little and gives what helps.',
            hi: 'पायलट “उड़ाओ, राह पकड़ो, फिर बात करो” के क्रम पर चलते हैं: पहले उड़ान। आपात स्थिति के पहले मिनटों में अच्छा कंट्रोलर कम पूछता है और वह देता है जो मदद करे।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Tell them to switch to the lower sector’s frequency, since they are leaving your levels.', hi: 'उनसे कहो कि नीचे वाले सेक्टर की फ़्रीक्वेंसी पर जाएँ, क्योंकि वे आपके लेवल छोड़ रहे हैं।' },
          fx: { safety: -2, flow: -1 },
          out: {
            en: 'The crew has to retune their radio in the middle of an emergency. The next controller wasn’t warned, and for 40 seconds nobody is clearing their path.',
            hi: 'क्रू को आपात स्थिति के बीच रेडियो बदलना पड़ता है। अगले कंट्रोलर को पहले से नहीं बताया गया था, और 40 सेकंड तक कोई उनका रास्ता ख़ाली नहीं करा रहा।'
          },
          real: {
            en: 'Controllers usually avoid making an aircraft in an emergency change frequency. They keep it and coordinate with the next sector by phone line instead.',
            hi: 'कंट्रोलर आमतौर पर आपात स्थिति वाले विमान से फ़्रीक्वेंसी नहीं बदलवाते। वे उसे अपने पास रखते हैं और अगले सेक्टर से फ़ोन लाइन पर तालमेल करते हैं।'
          },
          check: 'varies'
        }
      ],
      next: 'c'
    },

    b2: {
      type: 'choice', time: '18:10',
      place: { en: 'Supervisor’s desk', hi: 'सुपरवाइज़र की डेस्क' },
      text: {
        en: 'The conflict is behind you, but for a few seconds two planes were closer than the minimum. No one was hurt, and no pilot complained. Your supervisor, Mrs. Deshpande, walks over: “The system logged an alert on your sector. What happened?”',
        hi: 'टकराव टल गया, पर कुछ सेकंड के लिए दो विमान न्यूनतम दूरी से ज़्यादा क़रीब थे। कोई घायल नहीं हुआ, किसी पायलट ने शिकायत नहीं की। आपकी सुपरवाइज़र, श्रीमती देशपांडे, पास आती हैं: “सिस्टम ने तुम्हारे सेक्टर पर एक अलर्ट दर्ज किया है। क्या हुआ था?”'
      },
      choices: [
        {
          label: { en: 'Tell her exactly what happened and file the occurrence report.', hi: 'उन्हें सब कुछ सच-सच बताओ और घटना की रिपोर्ट दर्ज करो।' },
          fx: { safety: 2, calm: 1 }, pro: true,
          out: {
            en: 'She nods. “Thank you. We’ll review how storm deviations are handled across the whole shift.” Your report becomes a training case for new controllers.',
            hi: 'वे सिर हिलाती हैं। “धन्यवाद। हम देखेंगे कि पूरी शिफ़्ट में तूफ़ान से हटने के अनुरोध कैसे सँभाले जाते हैं।” आपकी रिपोर्ट नए कंट्रोलरों के प्रशिक्षण का उदाहरण बनती है।'
          },
          real: {
            en: 'Aviation safety depends on reporting mistakes. International safety rules require countries to run reporting systems, and a “just culture” aims to learn from honest errors rather than punish them. How well this works differs between organisations.',
            hi: 'विमानन की सुरक्षा ग़लतियों की रिपोर्ट पर टिकी है। अंतरराष्ट्रीय सुरक्षा नियम देशों से रिपोर्टिंग सिस्टम चलाने को कहते हैं, और “जस्ट कल्चर” का लक्ष्य ईमानदार ग़लतियों से सीखना है, सज़ा देना नहीं। यह कितना अच्छा चलता है, यह संस्था पर निर्भर है।'
          },
          check: 'varies'
        },
        {
          label: { en: 'Say it was a radar glitch.', hi: 'कह दो कि रडार में गड़बड़ी थी।' },
          fx: { safety: -2, calm: -2 },
          out: {
            en: 'The recorded radio calls and the radar replay tell the real story in ten minutes. Now it isn’t just a mistake. It’s dishonesty.',
            hi: 'रिकॉर्ड की गई रेडियो बातचीत और रडार रीप्ले दस मिनट में असली कहानी बता देते हैं। अब यह सिर्फ़ ग़लती नहीं, बेईमानी है।'
          },
          real: {
            en: 'Radar data and radio calls are recorded and can be replayed. Hiding a safety event is treated far more seriously than the event itself.',
            hi: 'रडार डेटा और रेडियो बातचीत रिकॉर्ड होती है और दोबारा चलाई जा सकती है। सुरक्षा घटना छिपाना उस घटना से कहीं ज़्यादा गंभीर माना जाता है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Say nothing more. It was only a few seconds.', hi: 'और कुछ मत कहो। बस कुछ सेकंड की बात थी।' },
          fx: { safety: -1, calm: -1 },
          out: {
            en: 'The alert is investigated anyway. Your silence makes it take longer, and a week later the same kind of blanket approval causes a closer call on another shift.',
            hi: 'अलर्ट की जाँच फिर भी होती है। आपकी चुप्पी से जाँच लंबी खिंचती है, और एक हफ़्ते बाद दूसरी शिफ़्ट में वैसी ही “सबको अनुमति” और भी नज़दीकी ख़तरा पैदा करती है।'
          },
          real: {
            en: 'A loss of separation is a reportable event. Small events reported early help prevent big ones.',
            hi: 'न्यूनतम दूरी टूटना रिपोर्ट करने लायक़ घटना है। जल्दी रिपोर्ट हुई छोटी घटनाएँ बड़ी घटनाओं को रोकने में मदद करती हैं।'
          },
          check: 'ok'
        }
      ],
      next: 'c'
    },

    c: {
      type: 'choice', time: '21:30',
      place: { en: 'Area Control Centre, break room', hi: 'एरिया कंट्रोल सेंटर, विश्राम कक्ष' },
      text: {
        en: 'Your relief controller calls: her bus has broken down and she’ll be 90 minutes late. Another 90 minutes on the console would take you past your duty-time limit, and your eyes are already burning. The supervisor asks: “Can you carry on?”',
        hi: 'आपकी जगह लेने वाली कंट्रोलर का फ़ोन आता है: उनकी बस ख़राब हो गई है और वे 90 मिनट देर से आएँगी। कंसोल पर 90 मिनट और बैठना आपको ड्यूटी-समय की सीमा से आगे ले जाएगा, और आँखें पहले से जल रही हैं। सुपरवाइज़र पूछती हैं: “क्या तुम जारी रख सकते हो?”'
      },
      choices: [
        {
          label: { en: 'Say honestly that you’re too tired to work safely, and help find another way, such as merging two quiet sectors or calling a standby controller.', hi: 'ईमानदारी से कहो कि आप सुरक्षित काम करने के लिए बहुत थके हैं, और दूसरा रास्ता खोजने में मदद करो, जैसे दो शांत सेक्टर मिलाना या स्टैंडबाय कंट्रोलर बुलाना।' },
          fx: { safety: 1, flow: 1 }, pro: true,
          out: {
            en: 'The supervisor merges two quiet sectors and calls in a standby controller. You hand over carefully: the traffic, the storm, everything unusual from the shift. Then you go home and sleep.',
            hi: 'सुपरवाइज़र दो शांत सेक्टर मिला देती हैं और एक स्टैंडबाय कंट्रोलर बुलाती हैं। आप ध्यान से सब सौंपते हैं: ट्रैफ़िक, तूफ़ान, शिफ़्ट की हर असामान्य बात। फिर घर जाकर सो जाते हैं।'
          },
          real: {
            en: 'India’s aviation regulator, DGCA, sets duty-time limits for air traffic controllers, and controllers must not work when fatigued. In 2025 a parliamentary committee warned that staff shortages were pushing controllers past these limits.',
            hi: 'भारत का विमानन नियामक DGCA एयर ट्रैफ़िक कंट्रोलरों के लिए ड्यूटी-समय की सीमाएँ तय करता है, और थकान में कंट्रोलर काम नहीं कर सकते। 2025 में एक संसदीय समिति ने चेताया कि स्टाफ़ की कमी कंट्रोलरों को इन सीमाओं से आगे धकेल रही है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Push through. The sector needs you, and you don’t want to look weak.', hi: 'डटे रहो। सेक्टर को आपकी ज़रूरत है, और आप कमज़ोर नहीं दिखना चाहते।' },
          fx: { safety: -2, calm: -1 },
          out: {
            en: 'At 22:40 you give a climb meant for one flight to another. The pilot reads it back, and you almost miss it. A sharp-eared colleague catches it just in time.',
            hi: 'रात 10:40 बजे आप एक उड़ान के लिए दिया जाने वाला चढ़ने का निर्देश दूसरी को दे देते हैं। पायलट उसे दोहराता है, और आप लगभग चूक जाते हैं। तेज़ कान वाला एक साथी ठीक समय पर पकड़ लेता है।'
          },
          real: {
            en: 'Fatigue slows reactions and makes controllers miss wrong read-backs. That is why duty-time limits exist.',
            hi: 'थकान प्रतिक्रिया धीमी करती है और कंट्रोलर ग़लत दोहराए गए निर्देश चूक जाते हैं। इसीलिए ड्यूटी-समय की सीमाएँ हैं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Hand over to the trainee in the room and leave.', hi: 'कमरे में मौजूद ट्रेनी को काम सौंपकर चले जाओ।' },
          fx: { flow: -1, calm: -1 },
          out: {
            en: 'The supervisor stops you: “He isn’t rated for this sector yet.” You end up staying, now stressed as well as tired, until she finds cover.',
            hi: 'सुपरवाइज़र आपको रोकती हैं: “उसे अभी इस सेक्टर की रेटिंग नहीं मिली है।” आपको रुकना पड़ता है, अब थके होने के साथ तनाव में भी, जब तक वे कोई इंतज़ाम नहीं कर लेतीं।'
          },
          real: {
            en: 'Controllers need a rating for each unit and position. Trainees control traffic only under a qualified instructor.',
            hi: 'कंट्रोलर को हर यूनिट और पोज़ीशन के लिए रेटिंग चाहिए। ट्रेनी सिर्फ़ योग्य प्रशिक्षक की निगरानी में ट्रैफ़िक सँभालते हैं।'
          },
          check: 'ok'
        }
      ],
      next: 'end'
    }
  },

  endings: [
    {
      id: 'close', mood: 'low', if: { stat: 'safety', lte: 3 },
      title: { en: 'Too Close', hi: 'बहुत क़रीब' },
      text: {
        en: 'Every plane landed, but some of that was luck. In this job a good day is one where nothing exciting happens, and today you made things exciting.',
        hi: 'हर विमान उतर गया, पर उसमें कुछ क़िस्मत का हाथ था। इस काम में अच्छा दिन वह है जिसमें कुछ रोमांचक न हो, और आज आपने चीज़ें रोमांचक बना दीं।'
      }
    },
    {
      id: 'holding', mood: 'low', if: { stat: 'flow', lte: 3 },
      title: { en: 'Holding Pattern', hi: 'चक्कर लगाते विमान' },
      text: {
        en: 'Safe, but slow. Planes circled, fuel burned and the next sector got angry calls. A controller keeps traffic safe and moving.',
        hi: 'सुरक्षित, पर धीमा। विमान चक्कर लगाते रहे, ईंधन जलता रहा और अगले सेक्टर को नाराज़ फ़ोन आए। कंट्रोलर ट्रैफ़िक को सुरक्षित भी रखता है और चलता भी।'
      }
    },
    {
      id: 'calm', mood: 'best', if: { stat: '*', gte: 21 },
      title: { en: 'Calm Voice, Safe Skies', hi: 'शांत आवाज़, सुरक्षित आसमान' },
      text: {
        en: 'Storms, a conflict and a long shift, and every plane stayed safely apart. Thousands of passengers will never know your name, which is exactly how it should be.',
        hi: 'तूफ़ान, टकराव का ख़तरा और लंबी शिफ़्ट, फिर भी हर विमान सुरक्षित दूरी पर रहा। हज़ारों यात्रियों को आपका नाम कभी पता नहीं चलेगा, और ठीक ऐसा ही होना चाहिए।'
      }
    },
    {
      id: 'shift', mood: 'mid',
      title: { en: 'Long Shift', hi: 'लंबी शिफ़्ट' },
      text: {
        en: 'Some sharp calls, some close ones. Tomorrow you’ll be back on the headset, after a debrief and a few lessons from today.',
        hi: 'कुछ तेज़ फ़ैसले, कुछ बाल-बाल बचे। कल आप फिर हेडसेट पर होंगे, एक डीब्रीफ़ और आज के कुछ सबक़ों के बाद।'
      }
    }
  ],

  report: {
    pathShort: { en: 'Class 11–12 PCM → B.Sc (Physics & Maths) or B.E./B.Tech → AAI exam before age 27 → paid training → air traffic controller', hi: 'कक्षा 11–12 PCM → B.Sc (भौतिकी व गणित) या B.E./B.Tech → 27 साल से पहले AAI परीक्षा → वेतन सहित ट्रेनिंग → एयर ट्रैफ़िक कंट्रोलर' },
    salary: [
      {
        level: { en: 'Junior Executive (ATC), first job', hi: 'जूनियर एग्ज़ीक्यूटिव (ATC), पहली नौकरी' },
        range: { en: '₹40,000–1,40,000 basic pay scale', hi: '₹40,000–1,40,000 मूल वेतनमान' },
        note: { en: 'Plus allowances. Total yearly cost-to-company is often quoted at about ₹12–13 lakh; check the latest notification.', hi: 'साथ में भत्ते। कुल सालाना CTC अक्सर लगभग ₹12–13 लाख बताया जाता है; ताज़ा अधिसूचना ज़रूर देखें।' },
        check: 'varies'
      },
      {
        level: { en: 'Manager (ATC), after promotions', hi: 'मैनेजर (ATC), पदोन्नति के बाद' },
        range: { en: '₹60,000–1,80,000 basic pay scale', hi: '₹60,000–1,80,000 मूल वेतनमान' },
        note: { en: 'Coaching sites quote a total of about ₹21 lakh a year at this level. How fast promotions come varies.', hi: 'कोचिंग वेबसाइटें इस स्तर पर कुल लगभग ₹21 लाख सालाना बताती हैं। पदोन्नति की रफ़्तार अलग-अलग है।' },
        check: 'varies'
      },
      {
        level: { en: 'Senior controller or general manager', hi: 'वरिष्ठ कंट्रोलर या जनरल मैनेजर' },
        range: { en: '₹30 lakh+ / year (estimate)', hi: '₹30 लाख+ / साल (अनुमान)' },
        note: { en: 'Higher pay grades come with seniority. We found no reliable public figures.', hi: 'वरिष्ठता के साथ ऊँचे वेतनमान मिलते हैं। हमें भरोसेमंद सार्वजनिक आँकड़े नहीं मिले।' },
        check: 'unsure'
      }
    ],
    roadmap: [
      {
        when: { en: 'Now · Class 10', hi: 'अभी · कक्षा 10' },
        title: { en: 'Choose PCM', hi: 'PCM चुनें' },
        text: { en: 'The AAI exam needs a degree with Physics and Maths, so take PCM in Class 11–12.', hi: 'AAI परीक्षा के लिए भौतिकी और गणित वाली डिग्री चाहिए, इसलिए कक्षा 11–12 में PCM लें।' },
        check: 'ok'
      },
      {
        when: { en: 'College · 3–4 years', hi: 'कॉलेज · 3–4 साल' },
        title: { en: 'B.Sc or B.Tech', hi: 'B.Sc या B.Tech' },
        text: { en: 'A full-time, regular B.Sc with Physics and Maths, or a B.E./B.Tech in any branch with Physics and Maths in the course.', hi: 'भौतिकी और गणित के साथ पूर्णकालिक, नियमित B.Sc, या किसी भी ब्रांच में B.E./B.Tech जिसके पाठ्यक्रम में भौतिकी और गणित हो।' },
        check: 'ok'
      },
      {
        when: { en: 'Alongside', hi: 'साथ-साथ' },
        title: { en: 'Get confident in spoken English', hi: 'बोली जाने वाली अंग्रेज़ी में आत्मविश्वास' },
        text: { en: 'Pilots and controllers talk in English. The selection includes a voice test of how clearly you speak.', hi: 'पायलट और कंट्रोलर अंग्रेज़ी में बात करते हैं। चयन में एक वॉइस टेस्ट होता है कि आप कितना साफ़ बोलते हैं।' },
        check: 'ok'
      },
      {
        when: { en: 'Before age 27', hi: '27 साल की उम्र से पहले' },
        title: { en: 'Clear the AAI exam', hi: 'AAI परीक्षा पास करें' },
        text: { en: 'Airports Authority of India recruits Junior Executives (ATC) through an online exam, then document checks, a voice test, a medical exam and a psychoactive substance test. The age limit of 27 is relaxed for SC, ST, OBC and PwD candidates.', hi: 'भारतीय विमानपत्तन प्राधिकरण (AAI) ऑनलाइन परीक्षा से जूनियर एग्ज़ीक्यूटिव (ATC) भर्ती करता है, फिर दस्तावेज़ जाँच, वॉइस टेस्ट, मेडिकल जाँच और नशीले पदार्थों की जाँच। 27 साल की उम्र सीमा में SC, ST, OBC और दिव्यांग उम्मीदवारों को छूट है।' },
        check: 'ok'
      },
      {
        when: { en: 'After selection', hi: 'चयन के बाद' },
        title: { en: 'Paid training and ratings', hi: 'वेतन सहित ट्रेनिंग और रेटिंग' },
        text: { en: 'Classroom and simulator training, then on-the-job training at a unit. You earn a rating for each position before you control traffic on your own.', hi: 'क्लासरूम और सिम्युलेटर ट्रेनिंग, फिर किसी यूनिट में काम पर ट्रेनिंग। अकेले ट्रैफ़िक सँभालने से पहले हर पोज़ीशन की रेटिंग लेनी होती है।' },
        check: 'varies'
      },
      {
        when: { en: 'Career', hi: 'करियर' },
        title: { en: 'Tower, approach or area control', hi: 'टावर, अप्रोच या एरिया कंट्रोल' },
        text: { en: 'Towers handle planes on and near the runway, approach units guide them in and out of the airport area, and area centres handle cruising flights. Shifts run day and night, all year.', hi: 'टावर रनवे पर और उसके पास के विमान सँभालते हैं, अप्रोच यूनिट हवाई अड्डे के आसपास आते-जाते विमान, और एरिया सेंटर ऊँचाई पर उड़ते विमान। शिफ़्ट दिन-रात, साल भर चलती है।' },
        check: 'ok'
      }
    ],
    good: [
      { en: 'A government job with good pay and stability from day one.', hi: 'पहले दिन से अच्छे वेतन और स्थिरता वाली सरकारी नौकरी।' },
      { en: 'Every shift matters: you keep thousands of people safe.', hi: 'हर शिफ़्ट मायने रखती है: आप हज़ारों लोगों को सुरक्षित रखते हैं।' },
      { en: 'India’s air traffic is growing fast, and more controllers are needed.', hi: 'भारत में हवाई यातायात तेज़ी से बढ़ रहा है, और ज़्यादा कंट्रोलरों की ज़रूरत है।' }
    ],
    hard: [
      { en: 'Night, weekend and festival shifts.', hi: 'रात, सप्ताहांत और त्योहारों पर शिफ़्ट।' },
      { en: 'High pressure: one wrong word on the radio can matter.', hi: 'भारी दबाव: रेडियो पर एक ग़लत शब्द भी मायने रख सकता है।' },
      { en: 'Regular medical checks; you must stay fit to stay on the console.', hi: 'नियमित मेडिकल जाँच; कंसोल पर बने रहने के लिए फ़िट रहना ज़रूरी है।' }
    ],
    startNow: [
      { en: 'Learn the aviation alphabet (Alpha, Bravo, Charlie…) and spell your name with it.', hi: 'विमानन वर्णमाला (Alpha, Bravo, Charlie…) सीखें और उससे अपना नाम बोलकर देखें।' },
      { en: 'Watch a free online flight-tracking map for 10 minutes. Find two planes at the same height and work out whether their paths cross.', hi: 'किसी मुफ़्त ऑनलाइन फ़्लाइट-ट्रैकिंग नक़्शे को 10 मिनट देखें। एक ही ऊँचाई पर दो विमान खोजें और पता करें कि क्या उनके रास्ते कटते हैं।' },
      { en: 'Download a past AAI Junior Executive (ATC) paper and try the maths and physics questions.', hi: 'AAI जूनियर एग्ज़ीक्यूटिव (ATC) का पुराना पेपर डाउनलोड करें और गणित व भौतिकी के सवाल हल करें।' }
    ],
    related: ['drone-pilot', 'actuary'],
    alsoTry: [
      { en: 'Commercial pilot', hi: 'कमर्शियल पायलट' },
      { en: 'Aeronautical communication officer (AAI)', hi: 'एयरोनॉटिकल कम्युनिकेशन ऑफ़िसर (AAI)' },
      { en: 'Meteorologist (IMD)', hi: 'मौसम विज्ञानी (IMD)' },
      { en: 'Airport operations manager', hi: 'एयरपोर्ट ऑपरेशंस मैनेजर' }
    ],
    sources: [
      { label: { en: 'AAI Junior Executive (ATC) 2025 notification (copy)', hi: 'AAI जूनियर एग्ज़ीक्यूटिव (ATC) 2025 अधिसूचना (प्रति)' }, url: 'https://madeeasy.in/uploads/RecentJobs/aai-recruitment-2025-junior-executive.pdf', check: 'ok' },
      { label: { en: 'AAI: careers and recruitment', hi: 'AAI: करियर और भर्ती' }, url: 'https://www.aai.aero/en/careers/recruitment', check: 'ok' },
      { label: { en: 'News: AAI ATC 2025 recruitment, 309 posts', hi: 'ख़बर: AAI ATC 2025 भर्ती, 309 पद' }, url: 'https://www.freepressjournal.in/education/aai-atc-recruitment-2025-notification-out-for-309-junior-executive-apply-from-april-25', check: 'ok' },
      { label: { en: 'Parliament panel on controller fatigue and duty limits (Aug 2025)', hi: 'कंट्रोलरों की थकान और ड्यूटी सीमाओं पर संसदीय समिति (अगस्त 2025)' }, url: 'https://www.theweek.in/wire-updates/business/2025/08/20/del83-par-panel-aviation-fatigue.html', check: 'ok' },
      { label: { en: 'ICAO paper: fatigue management of air traffic controllers in India', hi: 'ICAO पेपर: भारत में एयर ट्रैफ़िक कंट्रोलरों की थकान का प्रबंधन' }, url: 'https://www.icao.int/sites/default/files/APAC/Meetings/2023/2023%20ATM%20SG%2011/4-Information%20Papers/IP15-Fatigue-Management-of-Air-Traffic-Controllers-in-India.pdf', check: 'ok' },
      { label: { en: 'AAI Manager pay and total pay estimate (coaching site)', hi: 'AAI मैनेजर वेतन और कुल वेतन का अनुमान (कोचिंग वेबसाइट)' }, url: 'https://www.pw.live/ssc/exams/aai-manager-salary', check: 'varies' },
      { label: { en: 'Junior Executive yearly pay estimate (coaching site)', hi: 'जूनियर एग्ज़ीक्यूटिव का सालाना वेतन अनुमान (कोचिंग वेबसाइट)' }, url: 'https://unacademy.com/content/sarkari-jobs/aai-recruitment-2022', check: 'varies' }
    ]
  }
});

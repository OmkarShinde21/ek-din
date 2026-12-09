/* Marine Biologist. Researched and fact-checked 2026-12-09. Story and people are fictional; the 2024 Lakshadweep bleaching event is real. */
EkDin.add({
  id: 'marine-biologist',
  theme: '#0f6e8c',
  scene: 'reef',
  cardHour: 8,
  title: { en: 'Marine Biologist', hi: 'समुद्री जीवविज्ञानी' },
  hook: { en: 'The coral reef is turning white. Today you find out how bad it is, eight metres underwater.', hi: 'मूँगे की चट्टानें सफ़ेद पड़ रही हैं। आज आपको आठ मीटर पानी के नीचे पता लगाना है कि हालत कितनी बुरी है।' },
  persona: { en: 'You are Ishita Rao, 27, a project associate on a coral reef survey team in Kavaratti, Lakshadweep.', hi: 'आप हैं इशिता राव, 27 साल, कवरत्ती (लक्षद्वीप) में मूँगा-चट्टान सर्वे टीम में प्रोजेक्ट एसोसिएट।' },
  streams: ['pcb'],
  facts: {
    stream: { en: 'Science (PCB)', hi: 'विज्ञान (PCB)' },
    exam: { en: 'CUET-UG / state exams', hi: 'CUET-UG / राज्य परीक्षाएँ' },
    years: { en: '5 yrs (BSc + MSc), PhD optional', hi: '5 साल (BSc + MSc), PhD वैकल्पिक' },
    start: { en: '₹25–31k / month', hi: '₹25–31 हज़ार / माह' }
  },
  stats: [
    { id: 'data', icon: 'chart', label: { en: 'Data quality', hi: 'डेटा की गुणवत्ता' } },
    { id: 'safety', icon: 'shield', label: { en: 'Dive safety', hi: 'गोताखोरी सुरक्षा' } },
    { id: 'ocean', icon: 'wave', label: { en: 'Ocean health', hi: 'समुद्र की सेहत' } }
  ],
  start: 'intro',
  nodes: {
    intro: {
      type: 'scene', time: '06:00',
      place: { en: 'Field station, Kavaratti island', hi: 'फ़ील्ड स्टेशन, कवरत्ती द्वीप' },
      text: {
        en: 'A marine heatwave has hit the Lakshadweep sea, and the fishermen say the reef is “turning white like rice”. Your team must survey three stretches of reef today and send numbers to the national report by night. You check your dive gear, your underwater slate and the tide table.',
        hi: 'लक्षद्वीप के समुद्र में गर्मी की लहर आई है, और मछुआरे कहते हैं कि चट्टानें “चावल जैसी सफ़ेद” हो रही हैं। आपकी टीम को आज चट्टान के तीन हिस्सों का सर्वे करके रात तक राष्ट्रीय रिपोर्ट के लिए आँकड़े भेजने हैं। आप अपना डाइव गियर, पानी में लिखने वाली स्लेट और ज्वार की तालिका जाँचती हैं।'
      },
      next: 'a'
    },

    a: {
      type: 'choice', time: '07:00',
      place: { en: 'Survey boat, Kavaratti lagoon', hi: 'सर्वे नाव, कवरत्ती लैगून' },
      text: {
        en: 'On the boat, your dive buddy Imran sniffs and rubs his ears. “Just a small cold,” he says. “I can dive.” The tide is perfect for the next two hours only.',
        hi: 'नाव पर आपका डाइव साथी इमरान नाक सुड़कता है और कान मलता है। “बस हल्की सर्दी है,” वह कहता है। “मैं डाइव कर लूँगा।” ज्वार सिर्फ़ अगले दो घंटे ठीक है।'
      },
      choices: [
        {
          label: { en: 'Trust him and dive together. The tide won’t wait.', hi: 'उस पर भरोसा करो और साथ डाइव करो। ज्वार इंतज़ार नहीं करेगा।' },
          fx: { safety: -1, data: -1 }, set: 'aborted',
          out: {
            en: 'At 4 metres Imran signals: his ears won’t clear and it hurts. You both go up slowly. You finish only two of the three stretches of reef.',
            hi: '4 मीटर पर इमरान इशारा करता है: उसके कान नहीं खुल रहे और दर्द हो रहा है। आप दोनों धीरे-धीरे ऊपर आते हैं। चट्टान के तीन में से सिर्फ़ दो हिस्सों का सर्वे हो पाता है।'
          },
          real: {
            en: 'A blocked nose often stops divers from “equalising”, balancing the pressure in their ears as they go down. Diving anyway can injure the eardrum. The rule taught in diving courses: if you are congested, don’t dive.',
            hi: 'बंद नाक की वजह से गोताखोर अक्सर नीचे जाते समय कानों का दबाव बराबर (“इक्वलाइज़”) नहीं कर पाते। फिर भी डाइव करने से कान का पर्दा फट सकता है। डाइविंग कोर्स का नियम: सर्दी-ज़ुकाम हो तो डाइव मत करो।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Keep Imran on the boat to log data, and dive with Aisha, the station’s other trained diver.', hi: 'इमरान को नाव पर डेटा लिखने दो, और स्टेशन की दूसरी प्रशिक्षित गोताखोर आयशा के साथ डाइव करो।' },
          fx: { safety: 2, data: 1 }, pro: true,
          out: {
            en: 'Imran grumbles but agrees. Aisha is quick and careful, and Imran logs every reading from the boat. You finish all three stretches before the tide turns.',
            hi: 'इमरान थोड़ा बड़बड़ाता है पर मान जाता है। आयशा तेज़ और सावधान है, और इमरान नाव से हर रीडिंग लिखता है। ज्वार बदलने से पहले तीनों हिस्सों का सर्वे पूरा हो जाता है।'
          },
          real: {
            en: 'Science dive teams plan a backup buddy and a surface person who watches the bubbles, keeps time and logs data. Fieldwork is teamwork.',
            hi: 'वैज्ञानिक डाइव टीमें एक बैकअप साथी और सतह पर एक व्यक्ति रखती हैं, जो बुलबुलों पर नज़र रखे, समय देखे और डेटा लिखे। फ़ील्डवर्क टीमवर्क है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Dive alone. It’s only 8 metres deep and you know this reef.', hi: 'अकेले डाइव करो। सिर्फ़ 8 मीटर गहरा है और यह चट्टान तुम्हें पता है।' },
          fx: { safety: -3, data: 1 },
          out: {
            en: 'You get the data. But at one point your fin strap snags on dead coral and you struggle for a long minute with no one beside you. Back on the boat, your hands are shaking.',
            hi: 'डेटा मिल जाता है। पर एक बार आपके फ़िन का पट्टा मरे हुए मूँगे में फँस जाता है, और आप एक लंबे मिनट तक अकेले जूझती हैं। नाव पर लौटकर आपके हाथ काँप रहे हैं।'
          },
          real: {
            en: '“Never dive alone” is one of the first rules in every scuba course. Even in shallow water, a tangle or an equipment problem can turn deadly without a buddy.',
            hi: '“कभी अकेले डाइव मत करो” हर स्कूबा कोर्स के पहले नियमों में से है। उथले पानी में भी, फँसने या उपकरण बिगड़ने पर साथी न हो तो जान जा सकती है।'
          },
          check: 'ok'
        }
      ],
      next: 'task'
    },

    task: {
      type: 'task', widget: 'reef', time: '08:30',
      place: { en: 'Reef transect, 8 m deep', hi: 'चट्टान ट्रांसेक्ट, 8 मीटर गहराई' },
      text: {
        en: 'You lay a 20-metre tape along the reef and photograph a square frame every few metres. Now count: tap every coral that is bleached white. Don’t count dead coral that is covered in brown-green algae.',
        hi: 'आप चट्टान पर 20 मीटर का फ़ीता बिछाती हैं और हर कुछ मीटर पर एक चौकोर फ़्रेम की फ़ोटो लेती हैं। अब गिनिए: हर उस मूँगे पर टैप करें जो सफ़ेद पड़ चुका है। भूरी-हरी काई से ढके मरे हुए मूँगे को मत गिनिए।'
      },
      data: { cells: 'BHBDBBHBHBDBHBHB' },
      fx: { win: { data: 2 }, lose: { data: -1 } },
      real: {
        en: 'This is called a line or belt transect with photo quadrats, a standard way to measure reef health. Bleached coral is alive but stressed: it has lost the tiny algae that live inside it. If the water cools soon, it can recover.',
        hi: 'इसे फ़ोटो क्वाड्रेट के साथ लाइन या बेल्ट ट्रांसेक्ट कहते हैं, चट्टान की सेहत मापने का मानक तरीक़ा। सफ़ेद पड़ा मूँगा ज़िंदा है पर तनाव में है: उसने अपने अंदर रहने वाली नन्ही शैवाल खो दी है। पानी जल्दी ठंडा हो जाए तो वह ठीक हो सकता है।'
      },
      check: 'ok',
      next: [{ if: 'aborted', go: 'b2' }, { go: 'b1' }]
    },

    b1: {
      type: 'choice', time: '11:00',
      place: { en: 'Heading back to the jetty', hi: 'जेटी की ओर वापसी' },
      text: {
        en: 'On the way back, Imran points: a green sea turtle is thrashing at the surface, wrapped in an old fishing net. One flipper is cut by the nylon.',
        hi: 'लौटते हुए इमरान इशारा करता है: एक हरा समुद्री कछुआ पुराने मछली-जाल में लिपटा सतह पर छटपटा रहा है। नायलॉन से उसका एक फ़्लिपर कट गया है।'
      },
      choices: [
        {
          label: { en: 'Cut the net away carefully, keep its head above water, note the location and report it to the forest department.', hi: 'जाल सावधानी से काटो, उसका सिर पानी के ऊपर रखो, जगह नोट करो और वन विभाग को सूचना दो।' },
          fx: { ocean: 2, data: 1 }, pro: true,
          out: {
            en: 'Ten minutes with a dive knife and the turtle swims off, a little slowly. You pull 15 kg of net into the boat so it can’t trap anything else.',
            hi: 'डाइव चाकू से दस मिनट की मेहनत के बाद कछुआ तैरकर चला जाता है, थोड़ा धीरे। आप 15 किलो जाल नाव में खींच लेती हैं ताकि वह किसी और को न फँसाए।'
          },
          real: {
            en: 'Lost “ghost nets” keep trapping turtles, fish and dolphins for years. Sea turtles are protected under Schedule I of India’s Wildlife (Protection) Act, so rescues and injuries are reported to the forest department.',
            hi: 'खोए हुए “घोस्ट नेट” सालों तक कछुओं, मछलियों और डॉल्फ़िनों को फँसाते रहते हैं। समुद्री कछुए भारत के वन्यजीव (संरक्षण) अधिनियम की अनुसूची I में संरक्षित हैं, इसलिए बचाव और चोट की सूचना वन विभाग को दी जाती है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Bring it to the field station and keep it overnight to watch the cut.', hi: 'उसे फ़ील्ड स्टेशन ले आओ और घाव देखने के लिए रात भर रखो।' },
          fx: { ocean: -1, data: -1 },
          out: {
            en: 'The turtle panics in a plastic tub. The forest officer arrives at 5 pm, unhappy: nobody asked permission, and the cut was minor. The turtle is released the next morning.',
            hi: 'प्लास्टिक के टब में कछुआ घबरा जाता है। शाम 5 बजे वन अधिकारी नाराज़ होकर आते हैं: किसी ने अनुमति नहीं ली, और घाव मामूली था। कछुए को अगली सुबह छोड़ा जाता है।'
          },
          real: {
            en: 'Keeping a protected animal, even with good intentions, needs the forest department’s permission. Minor injuries are usually best left to heal in the sea.',
            hi: 'संरक्षित जानवर को रखना, अच्छे इरादे से भी, वन विभाग की अनुमति माँगता है। मामूली चोटें आमतौर पर समुद्र में ही ठीक होने देना बेहतर है।'
          },
          check: 'varies'
        },
        {
          label: { en: 'Note the GPS location and report it later. Your data deadline comes first.', hi: 'GPS लोकेशन नोट करो और बाद में सूचना दो। पहले डेटा की डेडलाइन।' },
          fx: { ocean: -2, data: 1 },
          out: {
            en: 'You save 30 minutes. When a fisherman checks the spot in the evening, the turtle is gone, and so is half the net, back into the sea.',
            hi: 'आपके 30 मिनट बचते हैं। शाम को एक मछुआरा उस जगह जाता है, तो कछुआ वहाँ नहीं है, और आधा जाल भी बहकर वापस समुद्र में जा चुका है।'
          },
          real: {
            en: 'Marine biologists are often the only trained people on the water. Field teams usually treat rescues of entangled animals as urgent, because a trapped turtle can drown or lose a flipper.',
            hi: 'पानी पर अक्सर समुद्री जीवविज्ञानी ही अकेले प्रशिक्षित लोग होते हैं। फ़ील्ड टीमें फँसे हुए जानवरों के बचाव को ज़रूरी मानती हैं, क्योंकि फँसा कछुआ डूब सकता है या फ़्लिपर खो सकता है।'
          },
          check: 'ok'
        }
      ],
      next: 'c'
    },

    b2: {
      type: 'choice', time: '11:00',
      place: { en: 'Field station lab', hi: 'फ़ील्ड स्टेशन की प्रयोगशाला' },
      text: {
        en: 'Because the dive was cut short, stretch 3 is missing. Your supervisor messages: “The national report needs all three tonight.” Imran whispers: “Stretch 3 looked just like stretch 2. Copy the numbers. Nobody will know.”',
        hi: 'डाइव अधूरी रही, इसलिए तीसरे हिस्से का डेटा नहीं है। आपकी सुपरवाइज़र का मैसेज आता है: “राष्ट्रीय रिपोर्ट के लिए आज रात तीनों चाहिए।” इमरान धीरे से कहता है: “तीसरा हिस्सा बिल्कुल दूसरे जैसा दिखता था। आँकड़े कॉपी कर दो। किसी को पता नहीं चलेगा।”'
      },
      choices: [
        {
          label: { en: 'Copy stretch 2’s numbers into stretch 3. It looked the same anyway.', hi: 'दूसरे हिस्से के आँकड़े तीसरे में कॉपी कर दो। वैसे भी एक जैसा दिखता था।' },
          fx: { data: -3, ocean: -1 },
          out: {
            en: 'The file goes out on time. Three months later, a reviewer notices two stretches with identical numbers down to the decimal. Your team has to withdraw the data.',
            hi: 'फ़ाइल समय पर चली जाती है। तीन महीने बाद एक समीक्षक देखता है कि दो हिस्सों के आँकड़े दशमलव तक एक जैसे हैं। आपकी टीम को डेटा वापस लेना पड़ता है।'
          },
          real: {
            en: 'Making up data is called fabrication, and it is serious research misconduct. It can end a scientist’s career, and wrong data can lead to wrong decisions about the reef.',
            hi: 'आँकड़े गढ़ना “फ़ैब्रिकेशन” कहलाता है, और यह शोध में गंभीर कदाचार है। इससे वैज्ञानिक का करियर ख़त्म हो सकता है, और ग़लत आँकड़े चट्टान के बारे में ग़लत फ़ैसलों तक ले जा सकते हैं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Send two stretches, mark stretch 3 as “not surveyed”, and plan to dive it tomorrow.', hi: 'दो हिस्से भेजो, तीसरे पर “सर्वे नहीं हुआ” लिखो, और कल डाइव की योजना बनाओ।' },
          fx: { data: 1, ocean: 1 }, pro: true,
          out: {
            en: 'Your supervisor replies: “Good. Honest gaps are better than guesses.” Tomorrow’s dive is already on the calendar.',
            hi: 'सुपरवाइज़र जवाब देती हैं: “अच्छा। अंदाज़े से बेहतर है ईमानदार कमी।” कल की डाइव कैलेंडर में लग चुकी है।'
          },
          real: {
            en: 'Missing data is normal in field science, and datasets record it clearly. What matters is that every number can be traced back to a real photo or observation.',
            hi: 'फ़ील्ड विज्ञान में कुछ डेटा छूटना आम है, और डेटासेट में यह साफ़ लिखा जाता है। ज़रूरी यह है कि हर आँकड़ा किसी असली फ़ोटो या अवलोकन से जुड़ा हो।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Rush a second dive at noon with a tired team.', hi: 'थकी हुई टीम के साथ दोपहर में जल्दी से दूसरी डाइव करो।' },
          fx: { data: 1, safety: -2 },
          out: {
            en: 'The midday current is strong and visibility is poor. You get rough numbers, but the boat drifts away from your bubbles and Aisha has to surface early to find it.',
            hi: 'दोपहर में धारा तेज़ है और पानी धुँधला। मोटे-मोटे आँकड़े मिल जाते हैं, पर नाव आपके बुलबुलों से दूर बह जाती है और आयशा को उसे ढूँढने के लिए जल्दी ऊपर आना पड़ता है।'
          },
          real: {
            en: 'Divers plan rest time between dives and check the tide and current first. Tiredness and rushing are common causes of diving accidents.',
            hi: 'गोताखोर दो डाइव के बीच आराम का समय तय करते हैं और पहले ज्वार और धारा देखते हैं। थकान और जल्दबाज़ी डाइविंग दुर्घटनाओं के आम कारण हैं।'
          },
          check: 'ok'
        }
      ],
      next: 'c'
    },

    c: {
      type: 'choice', time: '17:30',
      place: { en: 'Island administration office', hi: 'द्वीप प्रशासन कार्यालय' },
      text: {
        en: 'The tourism officer wants to start daily snorkelling trips over the healthiest patch of reef left. Island families need the income. He asks for your opinion before he signs.',
        hi: 'पर्यटन अधिकारी चट्टान के सबसे स्वस्थ बचे हिस्से पर रोज़ स्नॉर्कलिंग यात्राएँ शुरू करना चाहते हैं। द्वीप के परिवारों को कमाई चाहिए। साइन करने से पहले वे आपकी राय माँगते हैं।'
      },
      choices: [
        {
          label: { en: 'Share your data and suggest rules: fixed moorings, a daily visitor limit, trained local guides, no touching or standing on coral.', hi: 'अपना डेटा दिखाओ और नियम सुझाओ: स्थायी मूरिंग, रोज़ के पर्यटकों की सीमा, प्रशिक्षित स्थानीय गाइड, मूँगे को छूना या उस पर खड़ा होना मना।' },
          fx: { ocean: 2, data: 1 }, pro: true,
          out: {
            en: 'He adds your rules to the permit and asks you to train the first batch of local guides next month.',
            hi: 'वे आपके नियम परमिट में जोड़ देते हैं और अगले महीने स्थानीय गाइडों के पहले बैच को प्रशिक्षण देने के लिए कहते हैं।'
          },
          real: {
            en: 'Marine biologists often advise governments on reef tourism. Common rules include fixed moorings instead of anchors, visitor limits and no-touch policies.',
            hi: 'समुद्री जीवविज्ञानी अक्सर सरकारों को चट्टान पर्यटन पर सलाह देते हैं। आम नियम हैं: लंगर की जगह स्थायी मूरिंग, पर्यटकों की सीमा और “छूना मना” नीति।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Say no. The reef must be closed to all tourists.', hi: 'मना करो। चट्टान सभी पर्यटकों के लिए बंद होनी चाहिए।' },
          fx: { ocean: -1 },
          out: {
            en: 'He thanks you politely and approves the trips anyway, without any of your conditions. Island families needed the work.',
            hi: 'वे विनम्रता से धन्यवाद देते हैं और फिर भी यात्राएँ मंज़ूर कर देते हैं, आपकी किसी शर्त के बिना। द्वीप के परिवारों को काम चाहिए था।'
          },
          real: {
            en: 'Conservation that ignores local livelihoods often fails. Scientists usually look for options that protect the reef and still let people earn.',
            hi: 'जो संरक्षण स्थानीय रोज़ी-रोटी को अनदेखा करता है, वह अक्सर नाकाम होता है। वैज्ञानिक आमतौर पर ऐसे रास्ते खोजते हैं जो चट्टान भी बचाएँ और लोगों की कमाई भी।'
          },
          check: 'varies'
        },
        {
          label: { en: 'Stay out of it. Scientists shouldn’t get into politics.', hi: 'दूर रहो। वैज्ञानिकों को राजनीति में नहीं पड़ना चाहिए।' },
          fx: { ocean: -2 },
          out: {
            en: 'The trips start next week. Boats drop anchor right on the coral. Your survey data sits unread in a folder.',
            hi: 'अगले हफ़्ते यात्राएँ शुरू हो जाती हैं। नावें सीधे मूँगे पर लंगर डालती हैं। आपके सर्वे के आँकड़े एक फ़ोल्डर में बिना पढ़े पड़े रहते हैं।'
          },
          real: {
            en: 'Data only protects a reef if decision-makers use it. Explaining your findings to officials and communities is a real part of the job.',
            hi: 'आँकड़े चट्टान को तभी बचाते हैं जब फ़ैसला लेने वाले उनका इस्तेमाल करें। अधिकारियों और समुदाय को अपने नतीजे समझाना इस काम का असली हिस्सा है।'
          },
          check: 'ok'
        }
      ],
      next: 'end'
    }
  },

  endings: [
    {
      id: 'rough', mood: 'low', if: { stat: 'safety', lte: 3 },
      title: { en: 'Rough Waters', hi: 'उफ़नता पानी' },
      text: {
        en: 'You came back with data, but you took risks the sea doesn’t forgive. The best marine biologists are careful divers first, because no dataset is worth a life.',
        hi: 'आप डेटा लेकर लौटीं, पर ऐसे जोखिम लिए जिन्हें समुद्र माफ़ नहीं करता। सबसे अच्छे समुद्री जीवविज्ञानी पहले सावधान गोताखोर होते हैं, क्योंकि कोई डेटा जान से क़ीमती नहीं।'
      }
    },
    {
      id: 'guardian', mood: 'best', if: { stat: '*', gte: 21 },
      title: { en: 'Reef Guardian', hi: 'चट्टान की रक्षक' },
      text: {
        en: 'Safe dives, honest numbers, and a reef with a better chance. Your survey will be part of how India understands what heatwaves are doing to its coral.',
        hi: 'सुरक्षित डाइव, ईमानदार आँकड़े, और चट्टान के बचने की बेहतर उम्मीद। आपका सर्वे इस बात का हिस्सा बनेगा कि भारत समझे, गर्मी की लहरें उसके मूँगों के साथ क्या कर रही हैं।'
      }
    },
    {
      id: 'salt', mood: 'mid',
      title: { en: 'Salt and Lessons', hi: 'नमक और सबक' },
      text: {
        en: 'A mixed day at sea, which is most days. Field science is slow and messy, and the people who stay in it love the water enough to keep coming back.',
        hi: 'समुद्र पर मिला-जुला दिन, और ज़्यादातर दिन ऐसे ही होते हैं। फ़ील्ड विज्ञान धीमा और उलझा हुआ है, और इसमें वही टिकते हैं जिन्हें पानी से इतना प्यार हो कि बार-बार लौटें।'
      }
    }
  ],

  report: {
    pathShort: { en: 'Class 11–12 with PCB → BSc (Zoology / Marine Science / Fisheries) → MSc Marine Biology → project jobs or PhD', hi: 'कक्षा 11–12 में PCB → BSc (प्राणीशास्त्र / समुद्री विज्ञान / मत्स्य) → MSc समुद्री जीवविज्ञान → प्रोजेक्ट नौकरी या PhD' },
    salary: [
      {
        level: { en: 'Starting out: project associate or field assistant', hi: 'शुरुआत: प्रोजेक्ट एसोसिएट या फ़ील्ड असिस्टेंट' },
        range: { en: '₹25,000–31,000 / month + HRA', hi: '₹25,000–31,000 / माह + HRA' },
        note: { en: 'Typical in government research project posts (for example at CMFRI or CSIR-NIO). Usually contract jobs tied to a project.', hi: 'सरकारी शोध परियोजनाओं (जैसे CMFRI या CSIR-NIO) में आम। आमतौर पर परियोजना से जुड़ी अनुबंध नौकरी।' },
        check: 'varies'
      },
      {
        level: { en: 'PhD research fellow (JRF → SRF)', hi: 'PhD शोध फ़ेलो (JRF → SRF)' },
        range: { en: '₹37,000 → ₹42,000 / month + HRA', hi: '₹37,000 → ₹42,000 / माह + HRA' },
        note: { en: 'Government fellowship rates since January 2023, after clearing NET or a similar exam.', hi: 'जनवरी 2023 से सरकारी फ़ेलोशिप दरें, NET या इसी तरह की परीक्षा पास करने के बाद।' },
        check: 'ok'
      },
      {
        level: { en: 'Scientist at a national institute', hi: 'राष्ट्रीय संस्थान में वैज्ञानिक' },
        range: { en: '₹1–1.5 lakh / month', hi: '₹1–1.5 लाख / माह' },
        note: { en: 'Rough estimate for permanent scientist posts after a PhD. These posts are few and competitive.', hi: 'PhD के बाद स्थायी वैज्ञानिक पदों का मोटा अनुमान। ऐसे पद कम हैं और प्रतियोगिता कड़ी है।' },
        check: 'unsure'
      }
    ],
    roadmap: [
      {
        when: { en: 'Now · Class 10', hi: 'अभी · कक्षा 10' },
        title: { en: 'Learn to swim, and love biology', hi: 'तैरना सीखें, और जीवविज्ञान से दोस्ती करें' },
        text: { en: 'Swimming well is the first field skill. Do it with a trained coach, in a pool or a safe, supervised place.', hi: 'अच्छी तरह तैरना पहला फ़ील्ड हुनर है। प्रशिक्षित कोच के साथ, पूल या किसी सुरक्षित, निगरानी वाली जगह पर सीखें।' }
      },
      {
        when: { en: 'Class 11–12', hi: 'कक्षा 11–12' },
        title: { en: 'Science stream with PCB', hi: 'विज्ञान स्ट्रीम, PCB के साथ' },
        text: { en: 'Biology is essential. Maths helps a lot, because marine science is full of data and statistics.', hi: 'जीवविज्ञान ज़रूरी है। गणित बहुत मदद करता है, क्योंकि समुद्री विज्ञान में ढेर सारा डेटा और सांख्यिकी है।' },
        check: 'ok'
      },
      {
        when: { en: '3–4 years', hi: '3–4 साल' },
        title: { en: 'BSc Zoology / Marine Science, or BFSc', hi: 'BSc प्राणीशास्त्र / समुद्री विज्ञान, या BFSc' },
        text: { en: 'Admission through CUET-UG or your state’s process. The 4-year Bachelor of Fisheries Science (BFSc) is another strong route.', hi: 'प्रवेश CUET-UG या आपके राज्य की प्रक्रिया से। 4 साल का बैचलर ऑफ़ फ़िशरीज़ साइंस (BFSc) भी एक मज़बूत रास्ता है।' },
        check: 'varies'
      },
      {
        when: { en: '2 years', hi: '2 साल' },
        title: { en: 'MSc Marine Biology', hi: 'MSc समुद्री जीवविज्ञान' },
        text: { en: 'For example at Annamalai University’s Centre of Advanced Study in Marine Biology (Parangipettai, Tamil Nadu) or CUSAT (Kochi, Kerala).', hi: 'जैसे अन्नामलाई विश्वविद्यालय का समुद्री जीवविज्ञान उन्नत अध्ययन केंद्र (परंगीपेट्टई, तमिलनाडु) या CUSAT (कोच्चि, केरल)।' },
        check: 'varies'
      },
      {
        when: { en: 'Alongside', hi: 'साथ-साथ' },
        title: { en: 'Get a scuba certification', hi: 'स्कूबा सर्टिफ़िकेशन लें' },
        text: { en: 'Many reef jobs ask for an Open Water or Advanced diving certificate. Courses cost money; some research projects train their own staff.', hi: 'चट्टान से जुड़ी कई नौकरियों में ओपन वॉटर या एडवांस्ड डाइविंग सर्टिफ़िकेट माँगा जाता है। कोर्स में ख़र्च होता है; कुछ शोध परियोजनाएँ अपने स्टाफ़ को ख़ुद सिखाती हैं।' },
        check: 'varies'
      },
      {
        when: { en: 'First job', hi: 'पहली नौकरी' },
        title: { en: 'Project associate, then maybe a PhD', hi: 'प्रोजेक्ट एसोसिएट, फिर शायद PhD' },
        text: { en: 'At national institutes like CMFRI or CSIR-NIO, or with conservation NGOs. Clearing NET or GATE opens PhD fellowships.', hi: 'CMFRI या CSIR-NIO जैसे राष्ट्रीय संस्थानों में, या संरक्षण NGOs के साथ। NET या GATE पास करने से PhD फ़ेलोशिप के रास्ते खुलते हैं।' },
        check: 'varies'
      }
    ],
    good: [
      { en: 'Your office is the sea: boats, islands, reefs and research ships.', hi: 'आपका दफ़्तर समुद्र है: नावें, द्वीप, चट्टानें और शोध जहाज़।' },
      { en: 'Your numbers shape how India protects its coasts and its fishing families.', hi: 'आपके आँकड़े तय करते हैं कि भारत अपने तटों और मछुआरा परिवारों की रक्षा कैसे करे।' },
      { en: 'Climate change is making ocean science more important every year.', hi: 'जलवायु परिवर्तन के साथ समुद्र विज्ञान हर साल और ज़रूरी होता जा रहा है।' }
    ],
    hard: [
      { en: 'Many years of study, and early jobs are short contracts with modest pay.', hi: 'कई साल की पढ़ाई, और शुरुआती नौकरियाँ कम वेतन वाले छोटे अनुबंध।' },
      { en: 'Permanent scientist posts are few, and the competition is tough.', hi: 'स्थायी वैज्ञानिक पद कम हैं, और प्रतियोगिता कड़ी है।' },
      { en: 'Seasickness, remote islands and weeks away from home.', hi: 'समुद्री मतली, दूर-दराज़ द्वीप और हफ़्तों घर से दूर।' }
    ],
    startNow: [
      { en: 'Learn to swim with a trained coach. Ask your school or district sports office where.', hi: 'किसी प्रशिक्षित कोच से तैरना सीखें। अपने स्कूल या ज़िला खेल कार्यालय से पूछें कि कहाँ।' },
      { en: 'Visit a fish market and list 10 species with their local names. Find out which come from the sea.', hi: 'मछली बाज़ार जाएँ और 10 प्रजातियों के स्थानीय नाम लिखें। पता करें कि कौन-सी समुद्र से आती हैं।' },
      { en: 'Photograph 10 creatures in a pond, river or beach near you and identify them on the free iNaturalist app.', hi: 'पास के तालाब, नदी या समुद्र-तट पर 10 जीवों की फ़ोटो लें और मुफ़्त iNaturalist ऐप पर उन्हें पहचानें।' }
    ],
    related: ['wildlife-vet', 'drone-pilot'],
    alsoTry: [
      { en: 'Fisheries scientist', hi: 'मत्स्य वैज्ञानिक' },
      { en: 'Oceanographer', hi: 'समुद्र विज्ञानी' },
      { en: 'Aquaculture manager', hi: 'जलीय कृषि प्रबंधक' },
      { en: 'Science journalist', hi: 'विज्ञान पत्रकार' }
    ],
    sources: [
      { label: { en: 'CMFRI: record coral bleaching in Lakshadweep, 2024', hi: 'CMFRI: लक्षद्वीप में रिकॉर्ड मूँगा ब्लीचिंग, 2024' }, url: 'https://eprints.cmfri.org.in/18421/', check: 'ok' },
      { label: { en: 'Explainer: how coral bleaching threatens Lakshadweep (Business Standard, May 2024)', hi: 'व्याख्या: मूँगा ब्लीचिंग लक्षद्वीप के लिए ख़तरा कैसे (बिज़नेस स्टैंडर्ड, मई 2024)' }, url: 'https://www.business-standard.com/india-news/how-coral-bleaching-threatens-lakshadweep-s-marine-ecosystem-explained-124050600832_1.html', check: 'ok' },
      { label: { en: 'DST raises JRF to ₹37,000 and SRF to ₹42,000 (news report)', hi: 'DST ने JRF ₹37,000 और SRF ₹42,000 किया (समाचार)' }, url: 'https://news.careers360.com/dst-hikes-jrf-srf-phd-fellowship-stipends-mixed-reactions-from-phd-scholars-research', check: 'ok' },
      { label: { en: 'CMFRI project staff notice (example of starting pay)', hi: 'CMFRI प्रोजेक्ट स्टाफ़ सूचना (शुरुआती वेतन का उदाहरण)' }, url: 'https://www.cmfri.org.in/uploads/jobs/career_6a6344c577195.pdf', check: 'varies' },
      { label: { en: 'CUSAT: MSc Marine Biology syllabus', hi: 'CUSAT: MSc समुद्री जीवविज्ञान पाठ्यक्रम' }, url: 'https://iqac.cusat.ac.in/uploads/web/files/MARINE_BIOLOGY_FINAL10-7-24.pdf', check: 'ok' },
      { label: { en: 'Annamalai University: Faculty of Marine Sciences, Parangipettai', hi: 'अन्नामलाई विश्वविद्यालय: समुद्री विज्ञान संकाय, परंगीपेट्टई' }, url: 'https://www.annamalaiuniversity.ac.in/T00_info.php?fc=T00', check: 'ok' },
      { label: { en: 'BFSc course and admission routes (aggregator)', hi: 'BFSc कोर्स और प्रवेश के रास्ते (एग्रीगेटर)' }, url: 'https://www.careers360.com/courses/fisheries-science-course', check: 'varies' }
    ]
  }
});

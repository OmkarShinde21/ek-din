/* Drone Pilot. Researched and fact-checked 2026-12-09. Story and people are fictional; rules follow India's Drone Rules 2021 and the DigitalSky airspace map. */
EkDin.add({
  id: 'drone-pilot',
  theme: '#c27a00',
  scene: 'fields',
  cardHour: 6.2,
  title: { en: 'Drone Pilot', hi: 'ड्रोन पायलट' },
  hook: { en: 'Sunrise over the grape fields. 40 acres to spray, bees next door and an airport 10 km away.', hi: 'अंगूर के खेतों पर सूरज उग रहा है। 40 एकड़ में छिड़काव, बगल में मधुमक्खियाँ और 10 किलोमीटर दूर हवाई अड्डा।' },
  persona: { en: 'You are Kavya Pawar, 23, a certified drone pilot who runs a crop-spraying service for farmers around Niphad, Nashik district.', hi: 'आप हैं काव्या पवार, 23 साल, प्रमाणित ड्रोन पायलट, जो नासिक ज़िले के निफाड़ के आसपास किसानों के लिए फ़सल-छिड़काव सेवा चलाती हैं।' },
  streams: ['pcm', 'pcb', 'commerce', 'arts'],
  facts: {
    stream: { en: 'Any (Class 10 pass)', hi: 'कोई भी (कक्षा 10 पास)' },
    exam: { en: 'No entrance exam; DGCA-approved training', hi: 'कोई प्रवेश परीक्षा नहीं; DGCA-मान्य ट्रेनिंग' },
    years: { en: 'Days to weeks of training, then practice', hi: 'कुछ दिन से हफ़्तों की ट्रेनिंग, फिर अभ्यास' },
    start: { en: '₹15–30k / month (varies)', hi: '₹15–30 हज़ार / माह (अलग-अलग)' }
  },
  stats: [
    { id: 'safety', icon: 'shield', label: { en: 'Safety', hi: 'सुरक्षा' } },
    { id: 'rules', icon: 'doc', label: { en: 'Rules', hi: 'नियम' } },
    { id: 'mission', icon: 'target', label: { en: 'Job done', hi: 'काम पूरा' } }
  ],
  start: 'intro',
  nodes: {
    intro: {
      type: 'scene', time: '05:30',
      place: { en: 'Bhausaheb’s grape farm, Niphad', hi: 'भाऊसाहेब का अंगूर का खेत, निफाड़' },
      text: {
        en: 'Your pickup truck smells of diesel and tea. In the back: a spraying drone with a 10-litre tank, six batteries and a generator. Farmer Bhausaheb needs his 40 acres of grapes sprayed against mildew before the sun gets hot. First, the pre-flight checks.',
        hi: 'आपकी पिकअप गाड़ी में डीज़ल और चाय की महक है। पीछे रखे हैं: 10 लीटर टैंक वाला छिड़काव ड्रोन, छह बैटरियाँ और एक जनरेटर। किसान भाऊसाहेब को धूप तेज़ होने से पहले अपने 40 एकड़ अंगूरों पर फफूँद से बचाव का छिड़काव करवाना है। पहले, उड़ान से पहले की जाँच।'
      },
      next: 'task'
    },

    task: {
      type: 'task', widget: 'preflight', time: '05:50',
      place: { en: 'Edge of the vineyard', hi: 'अंगूर के बाग़ का किनारा' },
      text: {
        en: 'Every flight starts with a checklist. For each item, decide: is it safe to fly (GO) or not (NO-GO)?',
        hi: 'हर उड़ान एक चेकलिस्ट से शुरू होती है। हर बिंदु पर तय कीजिए: उड़ना सुरक्षित है (GO) या नहीं (NO-GO)?'
      },
      data: {
        checks: [
          { icon: 'battery', go: true,
            title: { en: 'Battery', hi: 'बैटरी' },
            reading: { en: '98% charged. Cells balanced. No swelling.', hi: '98% चार्ज। सेल संतुलित। कोई फुलाव नहीं।' },
            why: { en: 'A full, healthy battery. Swollen or unbalanced batteries are a no-go: they can fail or catch fire.', hi: 'पूरी, स्वस्थ बैटरी। फूली हुई या असंतुलित बैटरी पर उड़ान नहीं: वह फ़ेल हो सकती है या आग पकड़ सकती है।' } },
          { icon: 'fan', go: false,
            title: { en: 'Propellers', hi: 'प्रोपेलर' },
            reading: { en: 'Propeller 3 has a hairline crack near the centre.', hi: 'प्रोपेलर 3 में बीच के पास बाल जितनी पतली दरार है।' },
            why: { en: 'A cracked propeller can break apart in the air and bring the drone down. Replace it first. It takes two minutes.', hi: 'दरार वाला प्रोपेलर हवा में टूट सकता है और ड्रोन गिर सकता है। पहले उसे बदलें। दो मिनट लगते हैं।' } },
          { icon: 'wind', go: true,
            title: { en: 'Wind', hi: 'हवा' },
            reading: { en: '9 km/h, gusts up to 12 km/h. This drone’s manual allows spraying up to 18 km/h.', hi: '9 किमी/घंटा, झोंके 12 किमी/घंटा तक। इस ड्रोन का मैनुअल 18 किमी/घंटा तक छिड़काव की अनुमति देता है।' },
            why: { en: 'Within the limit. Wind matters twice when spraying, because it can carry chemicals away from the crop.', hi: 'सीमा के अंदर। छिड़काव में हवा दोगुनी मायने रखती है, क्योंकि वह दवा को फ़सल से दूर उड़ा ले जा सकती है।' } },
          { icon: 'map', go: true,
            title: { en: 'Airspace', hi: 'हवाई क्षेत्र' },
            reading: { en: 'Airspace map: green zone, 10 km from the airport. You will fly about 3 metres above the vines.', hi: 'हवाई क्षेत्र का नक़्शा: ग्रीन ज़ोन, हवाई अड्डे से 10 किमी। आप बेलों से लगभग 3 मीटर ऊपर उड़ेंगी।' },
            why: { en: 'Between 8 and 12 km from an airport, you can fly up to 200 feet (about 60 m) without permission. You’re far below that.', hi: 'हवाई अड्डे से 8 से 12 किमी के बीच 200 फ़ुट (लगभग 60 मीटर) तक बिना अनुमति उड़ान हो सकती है। आप उससे बहुत नीचे हैं।' } },
          { icon: 'people', go: false,
            title: { en: 'People', hi: 'लोग' },
            reading: { en: 'Two children are playing at the edge of the field, downwind.', hi: 'खेत के किनारे, हवा की दिशा में, दो बच्चे खेल रहे हैं।' },
            why: { en: 'Never spray with people in or downwind of the spray area. Ask them to move well away, then check again.', hi: 'छिड़काव वाली जगह में या उसकी हवा की दिशा में लोग हों तो कभी छिड़काव नहीं। उन्हें दूर जाने को कहें, फिर दोबारा जाँचें।' } },
          { icon: 'id', go: true,
            title: { en: 'Papers', hi: 'काग़ज़' },
            reading: { en: 'Drone registered with its UIN. Your Remote Pilot Certificate is valid.', hi: 'ड्रोन UIN के साथ पंजीकृत। आपका रिमोट पायलट सर्टिफ़िकेट वैध है।' },
            why: { en: 'Under India’s Drone Rules 2021, drones need a Unique Identification Number, and pilots of commercial drones need a Remote Pilot Certificate.', hi: 'भारत के ड्रोन नियम 2021 के तहत ड्रोन को एक यूनिक आइडेंटिफ़िकेशन नंबर (UIN) चाहिए, और व्यावसायिक ड्रोन के पायलट को रिमोट पायलट सर्टिफ़िकेट।' } }
        ]
      },
      fx: { win: { safety: 2 }, lose: { safety: -1, mission: -1 } },
      real: {
        en: 'Pilots check the drone, the weather, the airspace, the people around and their documents before every flight. The airspace map on DGCA’s DigitalSky platform shows green, yellow and red zones across India.',
        hi: 'पायलट हर उड़ान से पहले ड्रोन, मौसम, हवाई क्षेत्र, आसपास के लोग और अपने काग़ज़ जाँचते हैं। DGCA के डिजिटल स्काई प्लेटफ़ॉर्म पर हवाई क्षेत्र का नक़्शा पूरे भारत के ग्रीन, येलो और रेड ज़ोन दिखाता है।'
      },
      check: 'ok',
      next: 'a'
    },

    a: {
      type: 'choice', time: '06:20',
      place: { en: 'Vineyard, east boundary', hi: 'अंगूर का बाग़, पूर्वी किनारा' },
      text: {
        en: 'Propeller replaced, children sent home, drone ready. Then you notice: in the next field, a beekeeper has placed 20 bee boxes to pollinate onion seed crops. The light breeze is blowing towards them. Bhausaheb says, “Spray everything. I’m paying by the acre.”',
        hi: 'प्रोपेलर बदल गया, बच्चे घर भेज दिए, ड्रोन तैयार। तभी आप देखती हैं: बगल के खेत में प्याज़ के बीज की फ़सल के परागण के लिए एक मधुमक्खी पालक ने 20 बक्से रखे हैं। हल्की हवा उन्हीं की ओर बह रही है। भाऊसाहेब कहते हैं, “सब छिड़को। मैं एकड़ के हिसाब से पैसे दे रहा हूँ।”'
      },
      choices: [
        {
          label: { en: 'Call the beekeeper to close the boxes, leave a no-spray strip near the bees, and spray the far side first.', hi: 'मधुमक्खी पालक को बक्से बंद करने के लिए फ़ोन करो, मधुमक्खियों के पास बिना छिड़काव की पट्टी छोड़ो, और पहले दूर वाला हिस्सा छिड़को।' },
          fx: { safety: 1, rules: 1, mission: 1 }, pro: true,
          out: {
            en: 'The beekeeper rushes over and closes the boxes. You finish 38 acres by 9:30 and do the last strip when the wind turns. Bhausaheb grumbles about the wait, but the job is done.',
            hi: 'मधुमक्खी पालक दौड़कर आते हैं और बक्से बंद कर देते हैं। आप 9:30 तक 38 एकड़ पूरे करती हैं और हवा बदलने पर आख़िरी पट्टी। भाऊसाहेब इंतज़ार पर बड़बड़ाते हैं, पर काम पूरा है।'
          },
          real: {
            en: 'Many crop sprays are toxic to bees, and spray drift travels with the wind. Good practice: leave a buffer zone, spray when the wind is calm, and warn beekeepers in advance.',
            hi: 'फ़सल पर छिड़की जाने वाली कई दवाएँ मधुमक्खियों के लिए ज़हरीली होती हैं, और छिड़काव हवा के साथ बहता है। अच्छा तरीक़ा: बफ़र ज़ोन छोड़ें, हवा शांत हो तब छिड़कें, और मधुमक्खी पालकों को पहले से बताएँ।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Spray all 40 acres now. The breeze is light.', hi: 'अभी सारे 40 एकड़ छिड़को। हवा हल्की है।' },
          fx: { mission: 1, rules: -1, safety: -1 }, set: 'drift',
          out: {
            en: 'Done by 8:00, your fastest job this month. At noon your phone rings. It’s the beekeeper, and he is shouting: there are dead bees in front of every box.',
            hi: '8 बजे तक काम ख़त्म, इस महीने का सबसे तेज़ काम। दोपहर को फ़ोन बजता है। मधुमक्खी पालक हैं, और चिल्ला रहे हैं: हर बक्से के आगे मरी हुई मधुमक्खियाँ पड़ी हैं।'
          },
          real: {
            en: 'Even a light wind can carry fine spray droplets far beyond the field. Drones spray close to the crop, which helps, but drift still happens.',
            hi: 'हल्की हवा भी छिड़काव की बारीक बूँदों को खेत से काफ़ी दूर ले जा सकती है। ड्रोन फ़सल के पास से छिड़कते हैं, जिससे मदद मिलती है, पर बहाव फिर भी होता है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Refuse to spray anything today.', hi: 'आज कुछ भी छिड़कने से मना कर दो।' },
          fx: { mission: -2, safety: 1 },
          out: {
            en: 'Bhausaheb is angry. By 8:00 he has called another operator, who sprays the whole farm with no buffer at all.',
            hi: 'भाऊसाहेब नाराज़ हैं। 8 बजे तक वे दूसरे ऑपरेटर को बुला लेते हैं, जो बिना किसी बफ़र के पूरा खेत छिड़क देता है।'
          },
          real: {
            en: 'Saying no is sometimes right, but usually a professional pilot looks for a safe way to do the job: changing the timing, the order or the area.',
            hi: 'मना करना कभी-कभी सही होता है, पर पेशेवर पायलट आमतौर पर काम का सुरक्षित तरीक़ा खोजते हैं: समय, क्रम या जगह बदलकर।'
          },
          check: 'varies'
        }
      ],
      next: [{ if: 'drift', go: 'b2' }, { go: 'b1' }]
    },

    b1: {
      type: 'choice', time: '13:30',
      place: { en: 'Roadside dhaba, Niphad', hi: 'सड़क किनारे ढाबा, निफाड़' },
      text: {
        en: 'Over lunch, a construction company calls: “We need drone video of our new bridge for a brochure. ₹15,000 for 20 minutes.” You open the airspace map. The bridge is right next to a defence area, inside a red zone.',
        hi: 'दोपहर के खाने पर एक कंस्ट्रक्शन कंपनी का फ़ोन आता है: “हमारे नए पुल का ड्रोन वीडियो चाहिए, ब्रोशर के लिए। 20 मिनट के ₹15,000।” आप हवाई क्षेत्र का नक़्शा खोलती हैं। पुल एक रक्षा क्षेत्र के ठीक पास है, रेड ज़ोन में।'
      },
      choices: [
        {
          label: { en: 'Explain that a red zone needs Central Government permission, and offer to apply and shoot once it’s approved.', hi: 'समझाओ कि रेड ज़ोन में केंद्र सरकार की अनुमति चाहिए, और अनुमति के लिए आवेदन कर मंज़ूरी के बाद शूट करने की पेशकश करो।' },
          fx: { rules: 2, safety: 1 }, pro: true,
          out: {
            en: 'The manager sighs: “Fine, apply.” You lose today’s money, but the company asks you to film three other projects that are in green zones.',
            hi: 'मैनेजर आह भरते हैं: “ठीक है, आवेदन करो।” आज के पैसे गए, पर कंपनी आपको तीन और प्रोजेक्ट शूट करने को कहती है जो ग्रीन ज़ोन में हैं।'
          },
          real: {
            en: 'Red zones include areas near sensitive government and defence sites, and flying there needs Central Government permission. The map is on DGCA’s DigitalSky platform.',
            hi: 'रेड ज़ोन में संवेदनशील सरकारी और रक्षा ठिकानों के पास के इलाक़े आते हैं, और वहाँ उड़ान के लिए केंद्र सरकार की अनुमति चाहिए। नक़्शा DGCA के डिजिटल स्काई प्लेटफ़ॉर्म पर है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Fly low and fast. Five minutes, nobody will notice.', hi: 'नीचे और तेज़ उड़ाओ। पाँच मिनट, किसी को पता नहीं चलेगा।' },
          fx: { rules: -3, mission: 1 },
          out: {
            en: 'Security staff spot the drone in two minutes. The police seize it, and you spend the evening at the police station explaining yourself.',
            hi: 'सुरक्षाकर्मी दो मिनट में ड्रोन देख लेते हैं। पुलिस उसे ज़ब्त कर लेती है, और आपकी शाम थाने में सफ़ाई देते बीतती है।'
          },
          real: {
            en: 'Breaking the Drone Rules can bring penalties, and flying near defence sites can also lead to police action. Your Remote Pilot Certificate can be suspended.',
            hi: 'ड्रोन नियम तोड़ने पर जुर्माना हो सकता है, और रक्षा ठिकानों के पास उड़ान पर पुलिस कार्रवाई भी हो सकती है। आपका रिमोट पायलट सर्टिफ़िकेट निलंबित हो सकता है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Stand outside the boundary fence. The drone will only cross over for a minute.', hi: 'बाउंड्री की बाड़ के बाहर खड़े रहो। ड्रोन बस एक मिनट के लिए अंदर जाएगा।' },
          fx: { rules: -2, mission: 1 },
          out: {
            en: 'You get the shot. A week later, the company receives a notice, and your name is on the flight log they share.',
            hi: 'शॉट मिल जाता है। एक हफ़्ते बाद कंपनी को नोटिस आता है, और उनके दिए उड़ान रिकॉर्ड में आपका नाम है।'
          },
          real: {
            en: 'Zones apply to where the drone flies, not where the pilot stands. A minute inside a red zone is still a violation.',
            hi: 'ज़ोन इस पर लागू होते हैं कि ड्रोन कहाँ उड़ रहा है, न कि पायलट कहाँ खड़ा है। रेड ज़ोन के अंदर एक मिनट भी उल्लंघन है।'
          },
          check: 'ok'
        }
      ],
      next: 'c'
    },

    b2: {
      type: 'choice', time: '13:30',
      place: { en: 'Beekeeper’s field, Niphad', hi: 'मधुमक्खी पालक का खेत, निफाड़' },
      text: {
        en: 'The taluka agriculture officer has come to look at the dead bees. The beekeeper is furious, and Bhausaheb is staying very quiet. The officer turns to you: “What exactly did you spray, where and when?”',
        hi: 'तालुका कृषि अधिकारी मरी हुई मधुमक्खियाँ देखने आए हैं। मधुमक्खी पालक ग़ुस्से में हैं, और भाऊसाहेब बिल्कुल चुप हैं। अधिकारी आपकी ओर मुड़ते हैं: “ठीक-ठीक बताइए, आपने क्या, कहाँ और कब छिड़का?”'
      },
      choices: [
        {
          label: { en: 'Show your flight log and spray record, admit the mistake, and offer to share the beekeeper’s loss.', hi: 'अपना उड़ान रिकॉर्ड और छिड़काव रिकॉर्ड दिखाओ, ग़लती मानो, और मधुमक्खी पालक के नुक़सान में हिस्सा देने की पेशकश करो।' },
          fx: { rules: 2, mission: 1 }, pro: true,
          out: {
            en: 'The officer notes your honesty. The beekeeper calms down when you offer to pay for two new colonies. You write a new rule in your notebook: “Check for bee boxes before every job.”',
            hi: 'अधिकारी आपकी ईमानदारी दर्ज करते हैं। दो नई कॉलोनियों का ख़र्च देने की पेशकश पर मधुमक्खी पालक शांत होते हैं। आप अपनी नोटबुक में नया नियम लिखती हैं: “हर काम से पहले मधुमक्खी के बक्से देखो।”'
          },
          real: {
            en: 'Drone operators keep records of their flights, and spray operators record what chemical was used, where and when. These records protect everyone when something goes wrong.',
            hi: 'ड्रोन ऑपरेटर अपनी उड़ानों का रिकॉर्ड रखते हैं, और छिड़काव करने वाले दर्ज करते हैं कि कौन-सी दवा कहाँ और कब डाली। कुछ ग़लत होने पर ये रिकॉर्ड सबकी रक्षा करते हैं।'
          },
          check: 'varies'
        },
        {
          label: { en: 'Blame the farmer. He told you to spray everything.', hi: 'किसान पर दोष डालो। उन्होंने ही सब छिड़कने को कहा था।' },
          fx: { rules: -1, mission: -1 },
          out: {
            en: 'Bhausaheb shouts back. The officer writes down that the pilot did not take responsibility, and word spreads among the farmers you work for.',
            hi: 'भाऊसाहेब भी चिल्लाते हैं। अधिकारी लिखते हैं कि पायलट ने ज़िम्मेदारी नहीं ली, और यह बात उन किसानों में फैल जाती है जिनके लिए आप काम करती हैं।'
          },
          real: {
            en: 'The pilot is responsible for how the drone is flown, whoever is paying. That’s why pilots are trained and certified.',
            hi: 'ड्रोन कैसे उड़ाया गया, इसकी ज़िम्मेदारी पायलट की है, पैसे कोई भी दे। इसीलिए पायलटों को प्रशिक्षण और प्रमाणपत्र मिलता है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Quietly delete today’s flight logs from the app first.', hi: 'पहले चुपचाप ऐप से आज के उड़ान रिकॉर्ड मिटा दो।' },
          fx: { rules: -3 },
          out: {
            en: 'The officer asks for the logs. “The app crashed,” you say. He doesn’t believe you, and now it’s a much bigger complaint.',
            hi: 'अधिकारी रिकॉर्ड माँगते हैं। “ऐप क्रैश हो गया,” आप कहती हैं। उन्हें यक़ीन नहीं होता, और अब शिकायत कहीं बड़ी हो गई है।'
          },
          real: {
            en: 'Hiding or destroying records turns a mistake into misconduct. Many drone apps also back up flight data automatically, so deleted logs can often be recovered.',
            hi: 'रिकॉर्ड छिपाने या मिटाने से ग़लती, कदाचार बन जाती है। कई ड्रोन ऐप उड़ान का डेटा अपने-आप बैकअप भी करते हैं, इसलिए मिटाए गए रिकॉर्ड अक्सर वापस मिल जाते हैं।'
          },
          check: 'varies'
        }
      ],
      next: 'c'
    },

    c: {
      type: 'choice', time: '18:30',
      place: { en: 'Home, Niphad', hi: 'घर, निफाड़' },
      text: {
        en: 'Your cousin calls: “Kavya! The wedding baraat starts in an hour. Bring the drone, everyone wants an aerial video!” The venue is 6 km from the airport, and 300 guests will be there.',
        hi: 'चचेरे भाई का फ़ोन आता है: “काव्या! एक घंटे में बारात निकलेगी। ड्रोन लेकर आओ, सबको ऊपर से वीडियो चाहिए!” शादी की जगह हवाई अड्डे से 6 किमी दूर है, और वहाँ 300 मेहमान होंगे।'
      },
      choices: [
        {
          label: { en: 'Check the map: it’s a yellow zone. Explain it needs air traffic control permission, and offer to film from the ground instead.', hi: 'नक़्शा देखो: यह येलो ज़ोन है। समझाओ कि इसके लिए एयर ट्रैफ़िक कंट्रोल की अनुमति चाहिए, और ज़मीन से शूट करने की पेशकश करो।' },
          fx: { rules: 2, safety: 1 }, pro: true,
          out: {
            en: 'Your cousin groans, then laughs. You film the baraat from the roof of a jeep with a phone gimbal, and everyone still loves the video.',
            hi: 'भाई पहले कराहता है, फिर हँस देता है। आप जीप की छत से फ़ोन गिंबल पर बारात शूट करती हैं, और वीडियो फिर भी सबको पसंद आता है।'
          },
          real: {
            en: 'Within 8 km of an airport’s perimeter is a yellow zone, where flying needs permission from the air traffic control authority. The map shows each zone on DGCA’s DigitalSky platform.',
            hi: 'हवाई अड्डे की सीमा से 8 किमी के भीतर येलो ज़ोन है, जहाँ उड़ान के लिए एयर ट्रैफ़िक कंट्रोल प्राधिकरण की अनुमति चाहिए। DGCA के डिजिटल स्काई प्लेटफ़ॉर्म का नक़्शा हर ज़ोन दिखाता है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Fly it. It’s family, and only ten minutes.', hi: 'उड़ा दो। परिवार की बात है, और सिर्फ़ दस मिनट।' },
          fx: { rules: -1, safety: -3, mission: 1 },
          out: {
            en: 'The drone hovers over 300 guests. A gust pushes it toward the band’s tent wires, and you just manage to land it on the road. Nobody was hurt, this time.',
            hi: 'ड्रोन 300 मेहमानों के ऊपर मँडराता है। हवा का झोंका उसे बैंड के तंबू के तारों की ओर धकेलता है, और आप किसी तरह उसे सड़क पर उतार पाती हैं। इस बार कोई घायल नहीं हुआ।'
          },
          real: {
            en: 'Flying over crowds is risky: a falling drone can seriously hurt someone. And in a yellow zone, any flight needs permission first, even a short one.',
            hi: 'भीड़ के ऊपर उड़ान ख़तरनाक है: गिरता ड्रोन किसी को गंभीर चोट पहुँचा सकता है। और येलो ज़ोन में हर उड़ान के लिए पहले अनुमति चाहिए, छोटी उड़ान के लिए भी।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Fly, but stay low at 30 feet and away from the crowd.', hi: 'उड़ाओ, पर 30 फ़ुट नीचे और भीड़ से दूर रहो।' },
          fx: { rules: -1, mission: 1 },
          out: {
            en: 'The video looks fine and nothing goes wrong. But you flew in a yellow zone without permission, and a guest’s Instagram post shows exactly where.',
            hi: 'वीडियो ठीक बनता है और कुछ ग़लत नहीं होता। पर आपने बिना अनुमति येलो ज़ोन में उड़ान भरी, और एक मेहमान की इंस्टाग्राम पोस्ट ठीक-ठीक दिखाती है कि कहाँ।'
          },
          real: {
            en: 'In a yellow zone, flying low doesn’t remove the need for permission. The height limits that apply without permission are for green zones.',
            hi: 'येलो ज़ोन में नीचे उड़ने से अनुमति की ज़रूरत ख़त्म नहीं होती। बिना अनुमति वाली ऊँचाई की सीमाएँ ग्रीन ज़ोन के लिए हैं।'
          },
          check: 'ok'
        }
      ],
      next: 'end'
    }
  },

  endings: [
    {
      id: 'grounded', mood: 'low', if: { stat: 'rules', lte: 3 },
      title: { en: 'Grounded', hi: 'उड़ान पर रोक' },
      text: {
        en: 'Your flying skills are real, but the rules caught up with you. In this job, your Remote Pilot Certificate is your livelihood: lose it and the drone stays in the truck.',
        hi: 'आपका उड़ाने का हुनर असली है, पर नियमों ने आपको पकड़ लिया। इस काम में रिमोट पायलट सर्टिफ़िकेट ही आपकी रोज़ी है: वह गया तो ड्रोन गाड़ी में ही पड़ा रहेगा।'
      }
    },
    {
      id: 'lucky', mood: 'low', if: { stat: 'safety', lte: 3 },
      title: { en: 'Lucky Landing', hi: 'क़िस्मत से उतरे' },
      text: {
        en: 'Nobody got hurt, but that was luck, not skill. Good pilots are the ones who make luck unnecessary, with every check, every time.',
        hi: 'कोई घायल नहीं हुआ, पर वह क़िस्मत थी, हुनर नहीं। अच्छे पायलट वो हैं जिन्हें क़िस्मत की ज़रूरत ही न पड़े: हर बार, हर जाँच।'
      }
    },
    {
      id: 'smooth', mood: 'best', if: { stat: '*', gte: 21 },
      title: { en: 'Smooth Skies', hi: 'साफ़ आसमान' },
      text: {
        en: 'Safe flights, happy farmers, rules respected and bees still buzzing. This is what a trusted village drone service looks like.',
        hi: 'सुरक्षित उड़ानें, ख़ुश किसान, नियमों का सम्मान, और मधुमक्खियाँ अब भी भनभना रही हैं। भरोसेमंद गाँव की ड्रोन सेवा ऐसी ही दिखती है।'
      }
    },
    {
      id: 'charging', mood: 'mid',
      title: { en: 'Batteries Charging', hi: 'बैटरियाँ चार्ज हो रही हैं' },
      text: {
        en: 'Some good calls, some shortcuts. Tomorrow starts at 5:30 again, with six batteries on charge and a few lessons learned.',
        hi: 'कुछ अच्छे फ़ैसले, कुछ शॉर्टकट। कल फिर सुबह 5:30 से शुरुआत, छह बैटरियाँ चार्ज पर और कुछ नए सबक।'
      }
    }
  ],

  report: {
    pathShort: { en: 'Class 10 pass → age 18+ → DGCA-authorised drone school (RPTO) → Remote Pilot Certificate → spraying, survey or filming work', hi: 'कक्षा 10 पास → 18+ उम्र → DGCA-मान्य ड्रोन स्कूल (RPTO) → रिमोट पायलट सर्टिफ़िकेट → छिड़काव, सर्वे या फ़िल्मिंग का काम' },
    salary: [
      {
        level: { en: 'Spraying service pilot (often self-employed)', hi: 'छिड़काव सेवा पायलट (अक्सर स्व-रोज़गार)' },
        range: { en: '₹200–800 per acre sprayed', hi: '₹200–800 प्रति एकड़ छिड़काव' },
        note: { en: 'Income depends on the season and how many farms you serve. Some women pilots under Namo Drone Didi report about ₹1–2 lakh a year.', hi: 'आमदनी मौसम और खेतों की संख्या पर निर्भर है। नमो ड्रोन दीदी योजना की कुछ महिला पायलट सालाना लगभग ₹1–2 लाख बताती हैं।' },
        check: 'varies'
      },
      {
        level: { en: 'Survey or inspection pilot at a company', hi: 'कंपनी में सर्वे या निरीक्षण पायलट' },
        range: { en: '₹15,000–35,000 / month', hi: '₹15,000–35,000 / माह' },
        note: { en: 'Mapping roads, mines, land and solar farms. Usually needs extra mapping-software skills. Reliable salary data is scarce.', hi: 'सड़कों, खदानों, ज़मीन और सोलर फ़ार्म की मैपिंग। आमतौर पर मैपिंग सॉफ़्टवेयर का अतिरिक्त हुनर चाहिए। भरोसेमंद वेतन आँकड़े कम हैं।' },
        check: 'unsure'
      },
      {
        level: { en: 'Senior pilot, instructor or drone business owner', hi: 'सीनियर पायलट, प्रशिक्षक या ड्रोन व्यवसाय के मालिक' },
        range: { en: '₹50,000+ / month', hi: '₹50,000+ / माह' },
        note: { en: 'Instructors and successful service owners can earn more, but there are few surveys.', hi: 'प्रशिक्षक और सफल सेवा मालिक ज़्यादा कमा सकते हैं, पर सर्वे कम हैं।' },
        check: 'unsure'
      }
    ],
    roadmap: [
      {
        when: { en: 'Now · Class 10', hi: 'अभी · कक्षा 10' },
        title: { en: 'Pass Class 10', hi: 'कक्षा 10 पास करें' },
        text: { en: 'That is the minimum school qualification for a Remote Pilot Certificate. Science, maps and geography will help you understand flight, batteries and weather.', hi: 'रिमोट पायलट सर्टिफ़िकेट के लिए यही न्यूनतम स्कूली योग्यता है। विज्ञान, नक़्शे और भूगोल उड़ान, बैटरी और मौसम समझने में मदद करेंगे।' },
        check: 'ok'
      },
      {
        when: { en: 'Age 18', hi: '18 साल की उम्र' },
        title: { en: 'Old enough to certify', hi: 'प्रमाणपत्र के लिए सही उम्र' },
        text: { en: 'Remote pilots must be between 18 and 65 years old. Meanwhile, finish school or a course in any subject you like.', hi: 'रिमोट पायलट की उम्र 18 से 65 साल के बीच होनी चाहिए। तब तक स्कूल या अपनी पसंद का कोई भी कोर्स पूरा करें।' },
        check: 'ok'
      },
      {
        when: { en: 'Days to weeks', hi: 'कुछ दिन से हफ़्ते' },
        title: { en: 'Train at a DGCA-authorised school (RPTO)', hi: 'DGCA-मान्य स्कूल (RPTO) में ट्रेनिंग' },
        text: { en: 'Theory, simulator and real flying. Course length and fees differ between schools, so compare several and ask how many hours you actually fly.', hi: 'थ्योरी, सिम्युलेटर और असली उड़ान। कोर्स की अवधि और फ़ीस स्कूल के हिसाब से अलग है, कई की तुलना करें और पूछें कि असल में कितने घंटे उड़ाने को मिलेंगे।' },
        check: 'varies'
      },
      {
        when: { en: 'After training', hi: 'ट्रेनिंग के बाद' },
        title: { en: 'Remote Pilot Certificate', hi: 'रिमोट पायलट सर्टिफ़िकेट' },
        text: { en: 'Issued through DGCA’s DigitalSky platform. The government fee is ₹100 and the certificate is valid for 10 years.', hi: 'DGCA के डिजिटल स्काई प्लेटफ़ॉर्म से जारी। सरकारी शुल्क ₹100 है और सर्टिफ़िकेट 10 साल तक मान्य है।' },
        check: 'ok'
      },
      {
        when: { en: 'Specialise', hi: 'विशेषज्ञता' },
        title: { en: 'Pick your kind of flying', hi: 'अपनी तरह की उड़ान चुनें' },
        text: { en: 'Crop spraying (learn safe pesticide use too), land and road surveys, inspecting power lines and solar farms, or filming.', hi: 'फ़सल छिड़काव (कीटनाशक के सुरक्षित इस्तेमाल के साथ), ज़मीन और सड़क सर्वे, बिजली लाइनों और सोलर फ़ार्म का निरीक्षण, या फ़िल्मिंग।' },
        check: 'ok'
      },
      {
        when: { en: 'For women’s SHGs', hi: 'महिला स्वयं सहायता समूहों के लिए' },
        title: { en: 'Namo Drone Didi', hi: 'नमो ड्रोन दीदी' },
        text: { en: 'A central scheme approved in 2023 that pays 80% of a drone’s cost, up to ₹8 lakh, for women’s Self-Help Groups to offer spraying services.', hi: '2023 में मंज़ूर केंद्र सरकार की योजना, जो महिला स्वयं सहायता समूहों को छिड़काव सेवा के लिए ड्रोन की 80% क़ीमत, अधिकतम ₹8 लाख, देती है।' },
        check: 'ok'
      }
    ],
    good: [
      { en: 'Short training: you can be working within months of turning 18.', hi: 'छोटी ट्रेनिंग: 18 साल के होने के कुछ महीनों में काम शुरू हो सकता है।' },
      { en: 'Farmers, surveyors, film crews and solar farms all need pilots.', hi: 'किसान, सर्वेयर, फ़िल्म टीमें और सोलर फ़ार्म, सबको पायलट चाहिए।' },
      { en: 'You can work in your own village or start your own service.', hi: 'आप अपने गाँव में काम कर सकते हैं या अपनी सेवा शुरू कर सकते हैं।' }
    ],
    hard: [
      { en: 'Income can be seasonal, especially for spraying.', hi: 'आमदनी मौसमी हो सकती है, ख़ासकर छिड़काव में।' },
      { en: 'Strict rules and real risks: chemicals, crowds, wires and weather.', hi: 'सख़्त नियम और असली ख़तरे: रसायन, भीड़, तार और मौसम।' },
      { en: 'Your own drone costs lakhs of rupees, and repairs add up.', hi: 'अपना ड्रोन लाखों रुपये का होता है, और मरम्मत का ख़र्च भी।' }
    ],
    startNow: [
      { en: 'Open the airspace map on DGCA’s DigitalSky website and find which zone your school is in.', hi: 'DGCA की डिजिटल स्काई वेबसाइट पर हवाई क्षेत्र का नक़्शा खोलें और पता करें कि आपका स्कूल किस ज़ोन में है।' },
      { en: 'For one week, note the wind speed and gusts from a weather app every morning. Would you fly today?', hi: 'एक हफ़्ते तक हर सुबह मौसम ऐप से हवा की रफ़्तार और झोंके लिखें। क्या आज आप उड़ान भरते?' },
      { en: 'Ask your district’s Krishi Vigyan Kendra (KVK) or a local farmer whether drones spray crops near you, and who flies them.', hi: 'अपने ज़िले के कृषि विज्ञान केंद्र (KVK) या किसी किसान से पूछें कि क्या आपके इलाक़े में ड्रोन से छिड़काव होता है, और उन्हें कौन उड़ाता है।' }
    ],
    related: ['wildlife-vet', 'sound-engineer'],
    alsoTry: [
      { en: 'Drone repair technician', hi: 'ड्रोन रिपेयर टेक्नीशियन' },
      { en: 'GIS and mapping analyst', hi: 'GIS और मैपिंग विश्लेषक' },
      { en: 'Agriculture officer', hi: 'कृषि अधिकारी' },
      { en: 'Commercial airline pilot', hi: 'कमर्शियल एयरलाइन पायलट' }
    ],
    sources: [
      { label: { en: 'PIB: Drone Rules 2021 notified (age, Class 10, RPC, ₹100 fee)', hi: 'PIB: ड्रोन नियम 2021 अधिसूचित (उम्र, कक्षा 10, RPC, ₹100 शुल्क)' }, url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1749154', check: 'ok' },
      { label: { en: 'PIB: drone airspace map (green, yellow, red zones)', hi: 'PIB: ड्रोन हवाई क्षेत्र नक़्शा (ग्रीन, येलो, रेड ज़ोन)' }, url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=1757850', check: 'ok' },
      { label: { en: 'DGCA DigitalSky: remote pilot training syllabus', hi: 'DGCA डिजिटल स्काई: रिमोट पायलट ट्रेनिंग पाठ्यक्रम' }, url: 'https://digitalsky.dgca.gov.in/assets/files/DTC-02-of-2022-Syllabus.pdf', check: 'ok' },
      { label: { en: 'Cabinet approves drones for women’s Self-Help Groups (Namo Drone Didi)', hi: 'मंत्रिमंडल ने महिला स्वयं सहायता समूहों के लिए ड्रोन योजना मंज़ूर की (नमो ड्रोन दीदी)' }, url: 'https://www.pmindia.gov.in/en/news_updates/cabinet-approves-central-sector-scheme-for-providing-drones-to-the-women-self-help-groups/', check: 'ok' },
      { label: { en: 'NITI Aayog: women drone pilots spraying 4,000 acres', hi: 'नीति आयोग: 4,000 एकड़ पर छिड़काव करती महिला ड्रोन पायलट' }, url: 'https://frontiertech.niti.gov.in/story/from-fields-to-flight-paths-women-drone-pilots-enable-precision-spraying-on-4000-acres-of-farmland/', check: 'varies' },
      { label: { en: 'Example per-acre spraying rates (drone company page)', hi: 'प्रति एकड़ छिड़काव दरों का उदाहरण (ड्रोन कंपनी का पेज)' }, url: 'https://www.xboom.in/agriculture-drones', check: 'varies' }
    ]
  }
});

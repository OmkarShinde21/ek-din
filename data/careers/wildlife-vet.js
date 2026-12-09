/* Wildlife Vet. Researched and fact-checked 2026-12-09. Story and people are fictional; Junnar is a real leopard-conflict landscape. */
EkDin.add({
  id: 'wildlife-vet',
  theme: '#1e7a4c',
  scene: 'vet',
  cardHour: 6.6,
  title: { en: 'Wildlife Vet', hi: 'वन्यजीव पशु-चिकित्सक' },
  hook: { en: 'A leopard is trapped in a village well. You are the one with the dart gun.', hi: 'गाँव के कुएँ में एक तेंदुआ फँसा है। डार्ट गन आपके हाथ में है।' },
  persona: { en: 'You are Dr. Meera Kulkarni, 31, wildlife veterinarian at a leopard rescue centre near Junnar, Maharashtra.', hi: 'आप हैं डॉ. मीरा कुलकर्णी, 31 साल, जुन्नर (महाराष्ट्र) के पास एक तेंदुआ बचाव केंद्र में वन्यजीव पशु-चिकित्सक।' },
  streams: ['pcb'],
  facts: {
    stream: { en: 'Science (PCB)', hi: 'विज्ञान (PCB)' },
    exam: { en: 'NEET-UG', hi: 'NEET-UG' },
    years: { en: '5.5 yrs BVSc + 2 yrs MVSc', hi: '5.5 साल BVSc + 2 साल MVSc' },
    start: { en: '₹30–50k / month', hi: '₹30–50 हज़ार / माह' }
  },
  stats: [
    { id: 'animal', icon: 'paw', label: { en: 'Animal welfare', hi: 'जानवर की भलाई' } },
    { id: 'trust', icon: 'people', label: { en: 'Trust', hi: 'भरोसा' } },
    { id: 'safety', icon: 'shield', label: { en: 'Safety', hi: 'सुरक्षा' } }
  ],
  start: 'intro',
  nodes: {
    intro: {
      type: 'scene', time: '05:40',
      place: { en: 'Staff quarters, rescue centre', hi: 'बचाव केंद्र, स्टाफ़ क्वार्टर' },
      text: {
        en: 'Your phone rings before sunrise. The range forest officer: “A leopard has fallen into an open well in Pimpalgaon, 20 km away. Half the village is already there.” You grab the dart kit, the medicine box and a torch.',
        hi: 'सूरज निकलने से पहले फ़ोन बजता है। रेंज फ़ॉरेस्ट ऑफ़िसर कहते हैं: “20 किलोमीटर दूर पिंपलगाँव में एक तेंदुआ खुले कुएँ में गिर गया है। आधा गाँव वहाँ जमा है।” आप डार्ट किट, दवाओं का डिब्बा और टॉर्च उठाती हैं।'
      },
      next: 'a'
    },

    a: {
      type: 'choice', time: '06:30',
      place: { en: 'The well, Pimpalgaon village', hi: 'कुआँ, पिंपलगाँव' },
      text: {
        en: 'Eight metres down, a young female leopard clings to a pipe, paddling and tired. Around the well, 200 people shout and film on their phones. The forest team is looking at you. What do you do first?',
        hi: 'आठ मीटर नीचे एक जवान मादा तेंदुआ पाइप से चिपकी है, थकी हुई, पानी में हाथ-पैर मारती हुई। कुएँ के चारों ओर 200 लोग चिल्ला रहे हैं और फ़ोन से वीडियो बना रहे हैं। वन विभाग की टीम आपकी ओर देख रही है। सबसे पहले आप क्या करेंगी?'
      },
      choices: [
        {
          label: { en: 'Dart her now from the edge. Every minute counts.', hi: 'अभी किनारे से डार्ट मारो। हर मिनट क़ीमती है।' },
          fx: { animal: -2, safety: -1 }, next: 'b1',
          out: {
            en: 'The dart hits. Within minutes she turns drowsy and starts slipping under the water. Your team scrambles to lower a net. They pull her out, but it was far too close.',
            hi: 'डार्ट लगता है। कुछ ही मिनटों में वह सुस्त होकर पानी में डूबने लगती है। टीम जल्दी-जल्दी जाल नीचे उतारती है। उसे बाहर निकाल लिया जाता है, पर यह बहुत ख़तरनाक था।'
          },
          real: {
            en: 'Vets avoid sedating an animal that is in water: a drowsy animal can’t keep its head up and may drown. Darting happens once the animal is on dry, safe ground or inside a cage.',
            hi: 'पशु-चिकित्सक पानी में फँसे जानवर को बेहोशी की दवा देने से बचते हैं: सुस्त जानवर सिर ऊपर नहीं रख पाता और डूब सकता है। डार्ट तब मारा जाता है जब जानवर सूखी, सुरक्षित जगह या पिंजरे में हो।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Lower a trap cage into the well so she can climb in herself.', hi: 'कुएँ में पिंजरा उतारो, ताकि वह ख़ुद उसमें चढ़ जाए।' },
          fx: { animal: 2, safety: 1 }, pro: true, next: 'b2',
          out: {
            en: 'It takes 40 tense minutes. Then, looking for something dry to stand on, she steps into the cage. The door drops shut. The crowd erupts.',
            hi: '40 मिनट का तनाव भरा इंतज़ार। फिर सूखी जगह खोजते हुए वह पिंजरे में चढ़ जाती है। दरवाज़ा बंद। भीड़ ख़ुशी से चिल्ला उठती है।'
          },
          real: {
            en: 'Lowering a cage, or a rope-tied cot (charpai), into the well is a common rescue method in India. The animal climbs out of the water by itself, with no drugs needed.',
            hi: 'कुएँ में पिंजरा, या रस्सी से बँधी चारपाई, उतारना भारत में बचाव का आम तरीक़ा है। जानवर बिना किसी दवा के ख़ुद पानी से बाहर चढ़ आता है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'First, get the police to push the crowd 50 metres back.', hi: 'पहले पुलिस से भीड़ को 50 मीटर पीछे करवाओ।' },
          fx: { safety: 2, trust: 1, animal: -1 }, next: 'b2',
          out: {
            en: 'Fifteen minutes of arguing later, the noise drops, and so does the leopard’s panic. Your team lowers a cage and she climbs in.',
            hi: 'पंद्रह मिनट की बहस के बाद शोर कम होता है, और तेंदुए की घबराहट भी। टीम पिंजरा उतारती है और वह उसमें चढ़ जाती है।'
          },
          real: {
            en: 'Crowd control is a big part of wildlife rescue. Noise stresses the animal, and people get hurt when a frightened animal bolts toward them.',
            hi: 'भीड़ को सँभालना वन्यजीव बचाव का बड़ा हिस्सा है। शोर से जानवर घबराता है, और डरा हुआ जानवर भागे तो लोग घायल हो सकते हैं।'
          },
          check: 'ok'
        }
      ]
    },

    b1: {
      type: 'choice', time: '07:20',
      place: { en: 'Beside the well', hi: 'कुएँ के पास' },
      text: {
        en: 'She’s out of the water but deeply sedated. Her breathing is slow, only 8 breaths a minute, and her gums look pale. The team waits for your call.',
        hi: 'वह पानी से बाहर है, पर गहरी बेहोशी में। उसकी साँस धीमी है, एक मिनट में सिर्फ़ 8 बार, और मसूड़े फीके दिख रहे हैं। टीम आपके फ़ैसले का इंतज़ार कर रही है।'
      },
      choices: [
        {
          label: { en: 'Lay her on her side, clear her airway, keep her cool and check her vitals every 5 minutes.', hi: 'उसे करवट लिटाओ, साँस का रास्ता साफ़ करो, शरीर ठंडा रखो और हर 5 मिनट में जाँच करो।' },
          fx: { animal: 2, trust: 1 }, pro: true,
          out: {
            en: 'Slowly her breathing steadies at 14 a minute. Once she is moved into the cage, you give the reversal drug and watch her lift her head.',
            hi: 'धीरे-धीरे उसकी साँस 14 प्रति मिनट पर स्थिर होती है। पिंजरे में पहुँचाने के बाद आप होश में लाने की दवा देती हैं, और वह सिर उठाती है।'
          },
          real: {
            en: 'During anaesthesia, wildlife vets track breathing, heart rate, body temperature and gum colour, and keep the airway clear. This is called monitoring, and it is most of the job once the dart hits.',
            hi: 'बेहोशी के दौरान वन्यजीव चिकित्सक साँस, धड़कन, शरीर का तापमान और मसूड़ों का रंग देखते रहते हैं और साँस का रास्ता खुला रखते हैं। इसे मॉनिटरिंग कहते हैं, और डार्ट लगने के बाद असली काम यही है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Give the reversal drug right now to wake her up.', hi: 'होश में लाने की दवा अभी दे दो।' },
          fx: { animal: 1, safety: -3 },
          out: {
            en: 'She wakes in two minutes, still outside the cage. She lurches up, snarling. The team throws a net and pushes her into the cage just in time, but a forest guard gets a deep scratch.',
            hi: 'दो मिनट में वह जाग जाती है, अभी भी पिंजरे से बाहर। वह गुर्राते हुए उठती है। टीम जाल डालकर उसे ठीक समय पर पिंजरे में धकेलती है, पर एक वनरक्षक को गहरी खरोंच लग जाती है।'
          },
          real: {
            en: 'Reversal drugs are given only after the animal is secured in a cage or crate. An animal that wakes up in the open can panic and attack.',
            hi: 'होश में लाने वाली दवा तभी दी जाती है जब जानवर पिंजरे में सुरक्षित हो। खुले में जागा जानवर घबराकर हमला कर सकता है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Load her into the van and race to the centre, 45 minutes away.', hi: 'उसे गाड़ी में डालो और केंद्र की ओर भागो, 45 मिनट दूर।' },
          fx: { animal: -2, trust: -1 },
          out: {
            en: 'On the bumpy road nobody can watch her breathing. By the time you arrive, her temperature is dangerously high. She pulls through, just.',
            hi: 'ऊबड़-खाबड़ रास्ते पर कोई उसकी साँस नहीं देख पाता। केंद्र पहुँचते-पहुँचते उसका तापमान ख़तरनाक रूप से बढ़ जाता है। वह बच जाती है, मुश्किल से।'
          },
          real: {
            en: 'A sedated animal should be stable before a long journey, and someone must keep watching it on the way. Sedation can upset body temperature.',
            hi: 'लंबे सफ़र से पहले बेहोश जानवर का स्थिर होना ज़रूरी है, और रास्ते भर कोई उस पर नज़र रखे। बेहोशी में शरीर का तापमान बिगड़ सकता है।'
          },
          check: 'ok'
        }
      ],
      next: 'task'
    },

    b2: {
      type: 'choice', time: '07:30',
      place: { en: 'Beside the cage', hi: 'पिंजरे के पास' },
      text: {
        en: 'She’s safe in the cage, with a deep cut on her front paw. The sarpanch steps forward: “Take her far away, 200 km! Otherwise she will come back for our goats.” The crowd nods.',
        hi: 'वह पिंजरे में सुरक्षित है, पर उसके अगले पंजे पर गहरा घाव है। सरपंच आगे आते हैं: “इसे दूर ले जाओ, 200 किलोमीटर! वरना ये हमारी बकरियों के लिए लौट आएगी।” भीड़ सहमति में सिर हिलाती है।'
      },
      choices: [
        {
          label: { en: 'Promise to release her in a faraway forest.', hi: 'वादा करो कि उसे दूर के जंगल में छोड़ेंगे।' },
          fx: { trust: 2, animal: -1 }, set: 'promised',
          out: {
            en: 'The crowd cheers and lets the van go. But you have promised something that is not yours to decide, and may not be best for her.',
            hi: 'भीड़ ख़ुश होकर गाड़ी को जाने देती है। पर आपने ऐसा वादा किया है जिसका फ़ैसला आपके हाथ में नहीं, और जो शायद उसके लिए सही भी न हो।'
          },
          real: {
            en: 'In Junnar, researchers found that after leopards were moved far away, attacks on people rose from about 4 a year to 17 a year. The moved leopards didn’t stay put. Experts now focus on helping people live safely alongside leopards.',
            hi: 'जुन्नर में शोधकर्ताओं ने पाया कि तेंदुओं को दूर छोड़ने के बाद इंसानों पर हमले लगभग 4 प्रति वर्ष से बढ़कर 17 प्रति वर्ष हो गए। छोड़े गए तेंदुए वहाँ टिके नहीं। विशेषज्ञ अब लोगों को तेंदुओं के साथ सुरक्षित रहना सिखाने पर ज़ोर देते हैं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Explain honestly: she will be treated first, and her release will follow forest department rules.', hi: 'सच बताओ: पहले उसका इलाज होगा, और छोड़ने का फ़ैसला वन विभाग के नियमों से होगा।' },
          fx: { trust: 1, animal: 1 }, pro: true,
          out: {
            en: 'Some people grumble, but the sarpanch shakes your hand: “At least you didn’t lie to us.” You promise to come back and talk to the village.',
            hi: 'कुछ लोग बड़बड़ाते हैं, पर सरपंच हाथ मिलाते हैं: “कम से कम आपने झूठ तो नहीं बोला।” आप वादा करती हैं कि गाँव से बात करने वापस आएँगी।'
          },
          real: {
            en: 'Release decisions are made by the forest department under wildlife law, based on the animal’s health, age and where it was caught. The vet advises; the vet doesn’t decide alone.',
            hi: 'छोड़ने का फ़ैसला वन विभाग वन्यजीव क़ानून के तहत करता है: जानवर की सेहत, उम्र और पकड़े जाने की जगह देखकर। पशु-चिकित्सक सलाह देते हैं, अकेले फ़ैसला नहीं करते।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Avoid the argument. Load the cage and drive off.', hi: 'बहस से बचो। पिंजरा चढ़ाओ और निकल जाओ।' },
          fx: { trust: -2, safety: -1 },
          out: {
            en: 'Angry villagers block the road for 20 minutes. Someone throws a stone at the van. The leopard panics and hurts her paw again.',
            hi: 'नाराज़ गाँव वाले 20 मिनट तक रास्ता रोकते हैं। कोई गाड़ी पर पत्थर फेंकता है। तेंदुआ घबराकर अपना पंजा फिर से ज़ख़्मी कर लेता है।'
          },
          real: {
            en: 'Wildlife vets work with people as much as with animals. When villagers feel ignored, rescues get harder and anger can turn against the animals.',
            hi: 'वन्यजीव चिकित्सक जितना जानवरों के साथ काम करते हैं, उतना ही लोगों के साथ। जब गाँव वालों को अनदेखा लगता है, तो बचाव मुश्किल होता है और ग़ुस्सा जानवरों पर निकल सकता है।'
          },
          check: 'ok'
        }
      ],
      next: 'task'
    },

    task: {
      type: 'task', widget: 'dose', time: '10:30',
      place: { en: 'Treatment room, rescue centre', hi: 'इलाज कक्ष, बचाव केंद्र' },
      text: {
        en: 'Back at the centre, her paw needs stitches, so she must be sedated safely. You weighed the cage with her and without her: she is 32 kg. Work out the dose.',
        hi: 'केंद्र में उसके पंजे पर टाँके लगाने हैं, इसलिए उसे सुरक्षित बेहोश करना होगा। आपने पिंजरे को उसके साथ और उसके बिना तौला: उसका वज़न 32 किलो है। दवा की मात्रा निकालिए।'
      },
      data: { kg: 32, rate: 2, conc: 100 },
      fx: { win: { animal: 1 }, lose: { animal: -1 } },
      real: {
        en: 'Vets measure or estimate the animal’s weight, then calculate the dose from the drug’s milligrams-per-kilogram rate: the same ratio maths you learn in school. The numbers here are illustrative, not a real drug protocol.',
        hi: 'पशु-चिकित्सक जानवर का वज़न मापते या अनुमान लगाते हैं, फिर दवा की मि.ग्रा.-प्रति-किलो दर से मात्रा निकालते हैं: वही अनुपात वाला गणित जो आप स्कूल में सीखते हैं। यहाँ के अंक उदाहरण हैं, असली दवा का प्रोटोकॉल नहीं।'
      },
      check: 'ok',
      next: [{ if: 'promised', go: 'c1' }, { go: 'c2' }]
    },

    c1: {
      type: 'choice', time: '14:00',
      place: { en: 'Your office, rescue centre', hi: 'आपका दफ़्तर, बचाव केंद्र' },
      text: {
        en: 'The paw is stitched and healing well. The Deputy Conservator of Forests calls: the sarpanch has told a TV channel the leopard will be released 200 km away. Your report must recommend what happens next.',
        hi: 'पंजे पर टाँके लग गए हैं और घाव ठीक हो रहा है। उप वन संरक्षक का फ़ोन आता है: सरपंच ने एक टीवी चैनल से कह दिया है कि तेंदुए को 200 किलोमीटर दूर छोड़ा जाएगा। आपकी रिपोर्ट को बताना है कि आगे क्या हो।'
      },
      choices: [
        {
          label: { en: 'Recommend the faraway release. I gave my word.', hi: 'दूर छोड़ने की सिफ़ारिश करो। मैंने वादा किया था।' },
          fx: { trust: 1, animal: -2 },
          out: {
            en: 'She is released 200 km away, in a strange forest that already has resident leopards. Nobody knows if she survives the fights over territory.',
            hi: 'उसे 200 किलोमीटर दूर, अनजाने जंगल में छोड़ा जाता है जहाँ पहले से तेंदुए रहते हैं। कोई नहीं जानता कि इलाक़े की लड़ाई में वह बचेगी या नहीं।'
          },
          real: {
            en: 'A big cat moved into another leopard’s territory may get into fights, or try to walk home across roads and villages.',
            hi: 'किसी बड़ी बिल्ली को दूसरे तेंदुए के इलाक़े में छोड़ने से लड़ाई हो सकती है, या वह सड़कें और गाँव पार कर घर लौटने की कोशिश कर सकती है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Recommend release in the nearest suitable forest, then call the sarpanch and explain why.', hi: 'पास के सही जंगल में छोड़ने की सिफ़ारिश करो, फिर सरपंच को फ़ोन करके कारण समझाओ।' },
          fx: { animal: 2, trust: -1, safety: 1 }, pro: true,
          out: {
            en: 'The call is hard. The sarpanch is upset, but he agrees to let you run a leopard-safety meeting in the village next week.',
            hi: 'बातचीत मुश्किल है। सरपंच नाराज़ हैं, पर अगले हफ़्ते गाँव में तेंदुआ-सुरक्षा पर बैठक करने देने के लिए मान जाते हैं।'
          },
          real: {
            en: 'Sometimes you have to take back a promise, and being honest about it is part of the job. Evidence, not pressure, should decide what happens to the animal.',
            hi: 'कभी-कभी किया हुआ वादा वापस लेना पड़ता है, और तब सच बोलना भी इस काम का हिस्सा है। जानवर के साथ क्या हो, यह दबाव से नहीं, सबूत से तय होना चाहिए।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Recommend she stays at the centre for life. Safest for everyone.', hi: 'सिफ़ारिश करो कि वह उम्र भर केंद्र में रहे। सबके लिए सबसे सुरक्षित।' },
          fx: { animal: -2, safety: 1 },
          out: {
            en: 'A healthy young leopard would now spend 15 years in an enclosure. The forest department sends your report back and asks for a better plan.',
            hi: 'एक स्वस्थ जवान तेंदुआ अब 15 साल बाड़े में बिताता। वन विभाग आपकी रिपोर्ट लौटा देता है और बेहतर योजना माँगता है।'
          },
          real: {
            en: 'Lifelong captivity is meant for animals that can’t survive in the wild, for example those badly injured or raised by humans.',
            hi: 'उम्र भर क़ैद उन जानवरों के लिए होती है जो जंगल में जी नहीं सकते, जैसे बुरी तरह घायल या इंसानों के बीच पले जानवर।'
          },
          check: 'ok'
        }
      ],
      next: 'end'
    },

    c2: {
      type: 'choice', time: '16:30',
      place: { en: 'Village school, Pimpalgaon', hi: 'गाँव का स्कूल, पिंपलगाँव' },
      text: {
        en: 'The range officer asks you to speak to 300 students and parents in Pimpalgaon about living with leopards. You have 10 minutes before the light fades.',
        hi: 'रेंज ऑफ़िसर चाहते हैं कि आप पिंपलगाँव के 300 विद्यार्थियों और अभिभावकों से तेंदुओं के साथ रहने के बारे में बात करें। अँधेरा होने से पहले आपके पास 10 मिनट हैं।'
      },
      choices: [
        {
          label: { en: 'Teach practical safety: walls around wells, lit paths, goats in closed sheds, no children out alone after dark.', hi: 'काम की बातें सिखाओ: कुओं के चारों ओर दीवार, रास्तों पर रोशनी, बकरियाँ बंद बाड़े में, अँधेरे में बच्चे अकेले बाहर नहीं।' },
          fx: { safety: 2, trust: 1 }, pro: true,
          out: {
            en: 'A girl in the front row asks how to tell a leopard’s pugmark from a dog’s. Three parents promise to build a wall around their well this month.',
            hi: 'आगे बैठी एक लड़की पूछती है कि तेंदुए और कुत्ते के पंजों के निशान में फ़र्क़ कैसे पहचानें। तीन अभिभावक इसी महीने अपने कुएँ के चारों ओर दीवार बनाने का वादा करते हैं।'
          },
          real: {
            en: 'Walled wells, lit paths, closed animal sheds and not sending children out alone after dark are among the steps conservation teams teach in leopard areas.',
            hi: 'कुओं पर दीवार, रोशन रास्ते, बंद बाड़े और अँधेरे में बच्चों को अकेले न भेजना: तेंदुए वाले इलाक़ों में संरक्षण टीमें यही उपाय सिखाती हैं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Show photos from this morning’s rescue and talk about how amazing leopards are.', hi: 'सुबह के बचाव की फ़ोटो दिखाओ और बताओ कि तेंदुए कितने अद्भुत हैं।' },
          fx: { trust: 1 },
          out: {
            en: 'The children love it. But a worried mother asks, “So what should we do tonight?” You have one minute left.',
            hi: 'बच्चों को बहुत मज़ा आता है। पर एक चिंतित माँ पूछती हैं, “तो आज रात हम क्या करें?” आपके पास एक मिनट बचा है।'
          },
          real: {
            en: 'Inspiring people matters, but families living next to leopards mainly need safety steps they can use tonight.',
            hi: 'प्रेरित करना ज़रूरी है, पर तेंदुओं के पास रहने वाले परिवारों को सबसे ज़्यादा ऐसे सुरक्षा उपाय चाहिए जो वे आज रात ही अपना सकें।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Skip it. You have three rescue reports to write.', hi: 'रहने दो। तीन बचाव रिपोर्टें लिखनी हैं।' },
          fx: { trust: -2, safety: -1 },
          out: {
            en: 'The reports get done. A week later, another leopard falls into another open well in the same village.',
            hi: 'रिपोर्टें पूरी हो जाती हैं। एक हफ़्ते बाद उसी गाँव में एक और तेंदुआ एक और खुले कुएँ में गिर जाता है।'
          },
          real: {
            en: 'Paperwork is a real part of the job: rescue records are required by law. But prevention often saves more animals than rescue does.',
            hi: 'काग़ज़ी काम इस नौकरी का असली हिस्सा है: बचाव के रिकॉर्ड क़ानूनन ज़रूरी हैं। पर रोकथाम अक्सर बचाव से ज़्यादा जानें बचाती है।'
          },
          check: 'varies'
        }
      ],
      next: 'end'
    }
  },

  endings: [
    {
      id: 'close', mood: 'low', if: { stat: 'safety', lte: 3 },
      title: { en: 'Close Call', hi: 'बाल-बाल बचे' },
      text: {
        en: 'Everyone went home tonight, but only just. Wildlife vets learn this early: the calmest plan is usually the fastest one, and safety comes before speed.',
        hi: 'आज रात सब घर पहुँचे, पर बाल-बाल। वन्यजीव चिकित्सक यह जल्दी सीख लेते हैं: सबसे शांत योजना ही अक्सर सबसे तेज़ होती है, और रफ़्तार से पहले सुरक्षा।'
      }
    },
    {
      id: 'calm', mood: 'best', if: { stat: '*', gte: 21 },
      title: { en: 'Calm Hands', hi: 'शांत हाथ' },
      text: {
        en: 'The leopard is healing, the village trusts the forest team a little more, and nobody got hurt. Days like this are why people train for 7+ years to do this job.',
        hi: 'तेंदुआ ठीक हो रहा है, गाँव का वन विभाग पर भरोसा थोड़ा बढ़ा है, और कोई घायल नहीं हुआ। ऐसे ही दिनों के लिए लोग इस काम के लिए 7 साल से ज़्यादा पढ़ाई और ट्रेनिंग करते हैं।'
      }
    },
    {
      id: 'long', mood: 'mid',
      title: { en: 'Long Day, Lessons Learned', hi: 'लंबा दिन, नई सीख' },
      text: {
        en: 'Not every call went perfectly, and that’s real. Even experienced wildlife vets replay their decisions at night. Tomorrow the phone will ring before sunrise again.',
        hi: 'हर फ़ैसला सही नहीं रहा, और यही असलियत है। अनुभवी वन्यजीव चिकित्सक भी रात में अपने फ़ैसलों के बारे में सोचते हैं। कल फिर सूरज निकलने से पहले फ़ोन बजेगा।'
      }
    }
  ],

  report: {
    pathShort: { en: 'Class 11–12 with PCB → NEET-UG → BVSc & AH (5.5 yrs) → MVSc in wildlife', hi: 'कक्षा 11–12 में PCB → NEET-UG → BVSc & AH (5.5 साल) → वन्यजीव में MVSc' },
    salary: [
      {
        level: { en: 'Starting out: NGO or contract wildlife vet', hi: 'शुरुआत: NGO या कॉन्ट्रैक्ट पर वन्यजीव चिकित्सक' },
        range: { en: '₹30,000–50,000 / month', hi: '₹30,000–50,000 / माह' },
        note: { en: 'Few of these jobs are advertised publicly, and pay depends heavily on the organisation.', hi: 'ऐसी नौकरियाँ कम ही विज्ञापित होती हैं, और वेतन संस्था पर बहुत निर्भर करता है।' },
        check: 'unsure'
      },
      {
        level: { en: 'Government veterinary officer (state)', hi: 'सरकारी पशु-चिकित्सा अधिकारी (राज्य)' },
        range: { en: '₹65,000–95,000 / month', hi: '₹65,000–95,000 / माह' },
        note: { en: 'Starting basic pay is often Pay Level 8–10 (₹44,900–56,100) plus allowances. It differs from state to state.', hi: 'शुरुआती मूल वेतन अक्सर पे-लेवल 8–10 (₹44,900–56,100) और भत्ते। यह हर राज्य में अलग है।' },
        check: 'varies'
      },
      {
        level: { en: 'Senior wildlife vet or specialist', hi: 'वरिष्ठ वन्यजीव चिकित्सक या विशेषज्ञ' },
        range: { en: '₹1–1.5 lakh+ / month', hi: '₹1–1.5 लाख+ / माह' },
        note: { en: 'A rough estimate. Senior wildlife posts are few.', hi: 'मोटा अनुमान। वरिष्ठ वन्यजीव पद कम हैं।' },
        check: 'unsure'
      }
    ],
    roadmap: [
      {
        when: { en: 'Now · Class 10', hi: 'अभी · कक्षा 10' },
        title: { en: 'Get strong in Science and Maths', hi: 'विज्ञान और गणित मज़बूत करें' },
        text: { en: 'Biology and Chemistry will matter most. If you can, spend holidays helping at a government vet hospital or animal shelter.', hi: 'जीवविज्ञान और रसायन सबसे ज़्यादा काम आएँगे। हो सके तो छुट्टियों में किसी सरकारी पशु अस्पताल या शेल्टर में मदद करें।' }
      },
      {
        when: { en: 'Class 11–12', hi: 'कक्षा 11–12' },
        title: { en: 'Science stream with PCB', hi: 'विज्ञान स्ट्रीम, PCB के साथ' },
        text: { en: 'Physics, Chemistry, Biology and English are needed for veterinary admission.', hi: 'पशु-चिकित्सा प्रवेश के लिए भौतिकी, रसायन, जीवविज्ञान और अंग्रेज़ी ज़रूरी हैं।' },
        check: 'ok'
      },
      {
        when: { en: 'After Class 12', hi: 'कक्षा 12 के बाद' },
        title: { en: 'Crack NEET-UG', hi: 'NEET-UG पास करें' },
        text: { en: 'The same exam as for MBBS. 15% of seats in government vet colleges are filled through the Veterinary Council of India’s all-India counselling; most of the rest through your state’s counselling.', hi: 'वही परीक्षा जो MBBS के लिए होती है। सरकारी पशु-चिकित्सा कॉलेजों की 15% सीटें भारतीय पशु-चिकित्सा परिषद (VCI) की अखिल भारतीय काउंसलिंग से भरती हैं; बाकी ज़्यादातर आपके राज्य की काउंसलिंग से।' },
        check: 'ok'
      },
      {
        when: { en: '5.5 years', hi: '5.5 साल' },
        title: { en: 'BVSc & AH degree', hi: 'BVSc & AH डिग्री' },
        text: { en: 'Bachelor of Veterinary Science & Animal Husbandry, including a compulsory 1-year internship. Government college fees are roughly ₹15,000–1.8 lakh a year; private colleges can cost ₹5–8 lakh a year.', hi: 'बैचलर ऑफ़ वेटरनरी साइंस एंड एनिमल हस्बेंड्री, जिसमें 1 साल की अनिवार्य इंटर्नशिप शामिल है। सरकारी कॉलेजों की फ़ीस लगभग ₹15,000–1.8 लाख सालाना; निजी कॉलेजों में ₹5–8 लाख सालाना तक।' },
        check: 'varies'
      },
      {
        when: { en: 'After the degree', hi: 'डिग्री के बाद' },
        title: { en: 'Register as a vet', hi: 'पशु-चिकित्सक के रूप में पंजीकरण' },
        text: { en: 'Register with your State Veterinary Council or the VCI to practise legally.', hi: 'क़ानूनी रूप से प्रैक्टिस के लिए राज्य पशु-चिकित्सा परिषद या VCI में पंजीकरण करें।' },
        check: 'ok'
      },
      {
        when: { en: '2 years', hi: '2 साल' },
        title: { en: 'Specialise: MVSc in wildlife', hi: 'विशेषज्ञता: वन्यजीव में MVSc' },
        text: { en: 'For example at the School of Wildlife Forensic and Health, NDVSU Jabalpur. Many wildlife vets also learn on the job at zoos, tiger reserves and rescue centres.', hi: 'जैसे NDVSU जबलपुर का स्कूल ऑफ़ वाइल्डलाइफ़ फ़ॉरेंसिक एंड हेल्थ। कई वन्यजीव चिकित्सक चिड़ियाघरों, टाइगर रिज़र्व और बचाव केंद्रों में काम करते हुए भी सीखते हैं।' },
        check: 'varies'
      },
      {
        when: { en: 'First job', hi: 'पहली नौकरी' },
        title: { en: 'Zoo, forest department or rescue NGO', hi: 'चिड़ियाघर, वन विभाग या बचाव NGO' },
        text: { en: 'Many start at zoos, rescue centres or on project posts, or work as regular vets first and move into wildlife later.', hi: 'कई लोग चिड़ियाघर, बचाव केंद्र या प्रोजेक्ट पदों से शुरुआत करते हैं, या पहले सामान्य पशु-चिकित्सक बनकर बाद में वन्यजीव क्षेत्र में आते हैं।' },
        check: 'varies'
      }
    ],
    good: [
      { en: 'You save lives you can see, and help people live safely with wild animals.', hi: 'आप ऐसी जानें बचाते हैं जिन्हें आप अपनी आँखों से देखते हैं, और लोगों को जंगली जानवरों के साथ सुरक्षित रहने में मदद करते हैं।' },
      { en: 'It’s a rare skill: trained wildlife vets are few, so good ones get noticed.', hi: 'यह दुर्लभ हुनर है: प्रशिक्षित वन्यजीव चिकित्सक कम हैं, इसलिए अच्छे लोग पहचाने जाते हैं।' },
      { en: 'Every day is different: rescues, surgery, research, teaching villages.', hi: 'हर दिन अलग: बचाव, सर्जरी, शोध, गाँवों को सिखाना।' }
    ],
    hard: [
      { en: 'Very few dedicated wildlife posts; many vets start with farm animals or pets.', hi: 'वन्यजीव के लिए अलग पद बहुत कम हैं; कई चिकित्सक खेत के जानवरों या पालतू जानवरों से शुरुआत करते हैं।' },
      { en: 'Remote postings, night calls and real physical danger.', hi: 'दूर-दराज़ पोस्टिंग, रात के फ़ोन और असली शारीरिक ख़तरा।' },
      { en: 'You will lose animals despite your best effort, and that is emotionally heavy.', hi: 'पूरी कोशिश के बाद भी कुछ जानवर नहीं बचेंगे, और यह मन पर भारी पड़ता है।' }
    ],
    startNow: [
      { en: 'Ask your nearest government veterinary hospital if you can watch the doctor work for a day.', hi: 'अपने पास के सरकारी पशु अस्पताल से पूछें कि क्या आप एक दिन डॉक्टर को काम करते देख सकते हैं।' },
      { en: 'Keep a nature notebook: identify 20 birds, insects or animals near your home and note where you saw them.', hi: 'एक प्रकृति डायरी रखें: घर के पास 20 पक्षी, कीड़े या जानवर पहचानें और लिखें कि कहाँ देखे।' },
      { en: 'Read the “Animal Kingdom” chapter of NCERT Class 11 Biology early. It gives you a head start on what vets study.', hi: 'NCERT कक्षा 11 जीवविज्ञान का “प्राणि जगत” अध्याय पहले से पढ़ें। इससे पशु-चिकित्सा की पढ़ाई में शुरुआती बढ़त मिलती है।' }
    ],
    related: ['marine-biologist', 'drone-pilot'],
    alsoTry: [
      { en: 'Wildlife biologist', hi: 'वन्यजीव जीवविज्ञानी' },
      { en: 'Indian Forest Service officer', hi: 'भारतीय वन सेवा अधिकारी' },
      { en: 'Zoo keeper and animal care', hi: 'चिड़ियाघर में पशु-देखभाल' },
      { en: 'Livestock development officer', hi: 'पशुधन विकास अधिकारी' }
    ],
    sources: [
      { label: { en: 'Veterinary Council of India: BVSc & AH counselling, 15% all-India quota via NEET-UG', hi: 'भारतीय पशु-चिकित्सा परिषद: BVSc & AH काउंसलिंग, NEET-UG से 15% अखिल भारतीय कोटा' }, url: 'https://www.vci.dahd.gov.in/', check: 'ok' },
      { label: { en: 'VCI information bulletin: 5.5-year course including a 1-year internship', hi: 'VCI सूचना बुलेटिन: 1 साल की इंटर्नशिप सहित 5.5 साल का कोर्स' }, url: 'https://dahd.gov.in/sites/default/files/2023-07/InformationBulletin2020-21-2-1-2021.pdf', check: 'ok' },
      { label: { en: 'Athreya et al. (2011), leopard translocation in Junnar, Conservation Biology 25(1)', hi: 'अथ्रेया व अन्य (2011), जुन्नर में तेंदुओं का स्थानांतरण, Conservation Biology 25(1)' }, url: 'https://doi.org/10.1111/j.1523-1739.2010.01599.x', check: 'ok' },
      { label: { en: 'School of Wildlife Forensic and Health, NDVSU Jabalpur', hi: 'स्कूल ऑफ़ वाइल्डलाइफ़ फ़ॉरेंसिक एंड हेल्थ, NDVSU जबलपुर' }, url: 'https://ndvsu.org/index.php/swfh-history-of-college', check: 'ok' },
      { label: { en: 'Interview: a senior vet at a bear rescue centre on their path (Wildlife SOS)', hi: 'साक्षात्कार: भालू बचाव केंद्र के वरिष्ठ चिकित्सक का सफ़र (Wildlife SOS)' }, url: 'https://news.wildlifesos.org/an-interview-with-dr-arun-the-senior-vet-at-the-wildlife-sos-bannerghatta-bear-rescue-center/', check: 'ok' },
      { label: { en: 'BVSc fees at government and private colleges (aggregator, figures differ)', hi: 'सरकारी और निजी कॉलेजों में BVSc फ़ीस (एग्रीगेटर, आँकड़े अलग-अलग)' }, url: 'https://www.careers360.com/courses/bvsc-bachelor-of-veterinary-science', check: 'varies' },
      { label: { en: 'Veterinary officer pay levels in state recruitment (aggregator)', hi: 'राज्य भर्तियों में पशु-चिकित्सा अधिकारी के पे-लेवल (एग्रीगेटर)' }, url: 'https://testbook.com/amp/public-service-commission/veterinary-inspector-salary', check: 'varies' }
    ]
  }
});

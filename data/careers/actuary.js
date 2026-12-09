/* Actuary. Researched and fact-checked 2026-12-09. Story, company and people are fictional; the rainfall data is illustrative.
   Exam and appointment rules follow the Institute of Actuaries of India (IAI) and IRDAI; crop insurance follows India's weather-based scheme. */
EkDin.add({
  id: 'actuary',
  theme: '#b8325e',
  scene: 'chart',
  cardHour: 10,
  title: { en: 'Actuary', hi: 'एक्चुअरी' },
  hook: { en: 'A failing monsoon, a deadline and 2 lakh farmers. Set the price of the insurance that pays them when the rain doesn’t come.', hi: 'धोखा देता मानसून, एक डेडलाइन और 2 लाख किसान। उस बीमे की क़ीमत तय कीजिए जो बारिश न आने पर उन्हें पैसा देगा।' },
  persona: { en: 'You are Nandini Joshi, 25, an actuarial analyst at a general insurance company in Pune. You grew up in Latur and have passed 6 of the 13 actuarial exams so far.', hi: 'आप हैं नंदिनी जोशी, 25 साल, पुणे की एक जनरल इंश्योरेंस कंपनी में एक्चुअरियल एनालिस्ट। आप लातूर में पली-बढ़ी हैं और अब तक 13 में से 6 एक्चुअरियल परीक्षाएँ पास कर चुकी हैं।' },
  streams: ['pcm', 'commerce'],
  facts: {
    stream: { en: 'Maths in Class 11–12 (PCM or Commerce)', hi: 'कक्षा 11–12 में गणित (PCM या कॉमर्स)' },
    exam: { en: 'ACET (Actuarial Common Entrance Test)', hi: 'ACET (एक्चुअरियल कॉमन एंट्रेंस टेस्ट)' },
    years: { en: 'Degree + 13 exams, often 5–10 years', hi: 'डिग्री + 13 परीक्षाएँ, अक्सर 5–10 साल' },
    start: { en: '₹4–7 lakh / year (varies)', hi: '₹4–7 लाख / साल (अलग-अलग)' }
  },
  stats: [
    { id: 'fair', icon: 'umbrella', label: { en: 'Fair to farmers', hi: 'किसानों से न्याय' } },
    { id: 'model', icon: 'chart', label: { en: 'Accurate numbers', hi: 'सटीक आँकड़े' } },
    { id: 'money', icon: 'rupee', label: { en: 'Company health', hi: 'कंपनी की सेहत' } }
  ],
  start: 'intro',
  nodes: {
    intro: {
      type: 'scene', time: '09:20',
      place: { en: 'Insurance office, Pune', hi: 'बीमा कंपनी का दफ़्तर, पुणे' },
      text: {
        en: 'Rain drums on the office window in Pune, but a few hundred kilometres east, in Marathwada, many fields depend on a monsoon that often fails. Your company wants to bid for one district in the government’s weather-based crop insurance scheme: cover for about 2 lakh farmers that pays out when the rain fails. Your boss, Mr. Fernandes, is the company’s Appointed Actuary. He needs your price for the 5:30 pm meeting with the CEO. Bids close tomorrow.',
        hi: 'पुणे में दफ़्तर की खिड़की पर बारिश बरस रही है, पर कुछ सौ किलोमीटर पूरब, मराठवाड़ा में, कई खेत उस मानसून पर टिके हैं जो अक्सर धोखा दे जाता है। आपकी कंपनी सरकार की मौसम-आधारित फ़सल बीमा योजना में एक ज़िले के लिए बोली लगाना चाहती है: लगभग 2 लाख किसानों का बीमा, जो बारिश न होने पर पैसा देगा। आपके बॉस, मिस्टर फ़र्नांडिस, कंपनी के अपॉइंटेड एक्चुअरी हैं। उन्हें शाम 5:30 की CEO मीटिंग के लिए आपकी क़ीमत चाहिए। बोली कल बंद हो रही है।'
      },
      next: 'task'
    },

    task: {
      type: 'task', widget: 'premium', time: '10:15',
      place: { en: 'Your desk, 6th floor', hi: 'आपकी डेस्क, छठी मंज़िल' },
      text: {
        en: 'Pricing starts with the past. Here are 20 monsoons recorded at the district’s weather station. First find the years when the cover would have paid out, then set a price.',
        hi: 'क़ीमत तय करना अतीत से शुरू होता है। ये रहे ज़िले के मौसम केंद्र पर दर्ज 20 मानसून। पहले वे साल खोजिए जिनमें बीमा भुगतान करता, फिर क़ीमत तय कीजिए।'
      },
      data: {
        from: 2006,
        rain: [742, 815, 548, 690, 905, 760, 512, 698, 640, 870, 731, 566, 802, 655, 948, 709, 571, 688, 779, 836],
        trigger: 600, payout: 10000, min: 500, max: 5000, step: 100, start: 1000
      },
      fx: { win: { model: 2 }, lose: { model: -2 } },
      real: {
        en: 'Actuaries price weather insurance from decades of rainfall records: how often the trigger was hit and how much would have been paid. Then they add a margin for costs, uncertainty and climate trends. In India’s crop insurance schemes, farmers pay at most 2% of the sum insured for kharif crops; the central and state governments pay the rest of the premium.',
        hi: 'एक्चुअरी मौसम बीमा की क़ीमत दशकों के बारिश रिकॉर्ड से तय करते हैं: ट्रिगर कितनी बार छुआ गया और कितना भुगतान होता। फिर वे ख़र्च, अनिश्चितता और जलवायु के बदलते रुझान के लिए गुंजाइश जोड़ते हैं। भारत की फ़सल बीमा योजनाओं में ख़रीफ़ फ़सलों के लिए किसान बीमा राशि का अधिकतम 2% देते हैं; बाक़ी प्रीमियम केंद्र और राज्य सरकारें देती हैं।'
      },
      check: 'ok',
      next: 'a'
    },

    a: {
      type: 'choice', time: '12:30',
      place: { en: 'Meeting room, 6th floor', hi: 'मीटिंग रूम, छठी मंज़िल' },
      text: {
        en: 'Mr. Arora from sales storms in. “Our competitor will bid lower. Cut your price by 30% and we win the district. Two lakh farmers, think of the market share!”',
        hi: 'सेल्स से मिस्टर अरोड़ा तेज़ी से अंदर आते हैं। “हमारा प्रतिस्पर्धी कम बोली लगाएगा। अपनी क़ीमत 30% घटाओ और ज़िला हमारा। दो लाख किसान, मार्केट शेयर के बारे में सोचो!”'
      },
      choices: [
        {
          label: { en: 'Show him what a 30% cut means in a drought year, and offer safer ways to compete, such as sharing the risk with a reinsurer.', hi: 'उन्हें दिखाओ कि सूखे के साल में 30% कटौती का क्या मतलब है, और मुक़ाबले के सुरक्षित तरीक़े सुझाओ, जैसे जोखिम को किसी रीइंश्योरर के साथ बाँटना।' },
          fx: { money: 1, model: 1, fair: 1 }, pro: true,
          out: {
            en: 'He stares at your chart for a long minute: one dry year wipes out the profit of three good ones. “So we’d win the bid and lose the money?” He agrees to bid at your price, with reinsurance to share the worst years.',
            hi: 'वे काफ़ी देर तक आपका चार्ट देखते हैं: एक सूखा साल तीन अच्छे सालों का मुनाफ़ा डुबो देता है। “यानी बोली जीतेंगे और पैसा हारेंगे?” वे आपकी क़ीमत पर, सबसे बुरे सालों का बोझ बाँटने के लिए रीइंश्योरेंस के साथ, बोली लगाने को मान जाते हैं।'
          },
          real: {
            en: 'Insurers pass part of their biggest risks to reinsurers, which are insurance companies for insurance companies. Actuaries test a price against bad years, not just the average year.',
            hi: 'बीमा कंपनियाँ अपने सबसे बड़े जोखिम का हिस्सा रीइंश्योरर को देती हैं, जो बीमा कंपनियों की बीमा कंपनियाँ हैं। एक्चुअरी क़ीमत को सिर्फ़ औसत साल पर नहीं, बुरे सालों पर भी परखते हैं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Cut it by 30%. Winning matters, and maybe it will rain.', hi: '30% घटा दो। जीतना ज़रूरी है, और शायद बारिश हो जाए।' },
          fx: { money: -2, model: -1 }, set: 'cut',
          out: {
            en: 'Mr. Arora is delighted. Then your boss asks you to sign the pricing note, and it is your name on the page.',
            hi: 'मिस्टर अरोड़ा ख़ुश हो जाते हैं। फिर आपके बॉस आपसे प्राइसिंग नोट पर दस्तख़त करने को कहते हैं, और उस पन्ने पर आपका नाम है।'
          },
          real: {
            en: 'Underpricing to win business is a classic way for insurers to get into trouble. India’s insurance regulator, IRDAI, requires insurers to hold enough capital to keep paying claims in bad years.',
            hi: 'कारोबार जीतने के लिए कम क़ीमत लगाना बीमा कंपनियों के मुश्किल में पड़ने का पुराना तरीक़ा है। भारत का बीमा नियामक IRDAI चाहता है कि कंपनियों के पास बुरे सालों में भी दावे चुकाते रहने लायक़ पूँजी हो।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Raise the price instead. Better to lose the bid than take any risk.', hi: 'उल्टा क़ीमत बढ़ा दो। कोई भी जोखिम लेने से अच्छा है बोली हार जाना।' },
          fx: { fair: -2 },
          out: {
            en: 'The price climbs so high that the district would probably reject it. Your boss overrules you: “Our job is to take risk at a fair price, not to run from it.”',
            hi: 'क़ीमत इतनी ऊँची हो जाती है कि ज़िला शायद उसे ठुकरा दे। आपके बॉस आपका फ़ैसला पलट देते हैं: “हमारा काम सही क़ीमत पर जोखिम लेना है, उससे भागना नहीं।”'
          },
          real: {
            en: 'An insurer that refuses all risk has no business. Prices that are too high hurt too: in government schemes, taxpayers pay most of the premium.',
            hi: 'जो बीमा कंपनी हर जोखिम से बचे, उसका कोई कारोबार नहीं। बहुत ऊँची क़ीमत भी नुक़सान करती है: सरकारी योजनाओं में ज़्यादातर प्रीमियम करदाताओं के पैसे से जाता है।'
          },
          check: 'ok'
        }
      ],
      next: [{ if: 'cut', go: 'b2' }, { go: 'b1' }]
    },

    b1: {
      type: 'choice', time: '15:00',
      place: { en: 'Video call with the district office', hi: 'ज़िला कार्यालय के साथ वीडियो कॉल' },
      text: {
        en: 'On a video call with the district agriculture office, a farmer leader speaks up: “Last year the total rain was normal, but it all fell in two weeks, then nothing for 25 days. Our soybean dried up, and insurance like yours paid nothing. Why?”',
        hi: 'ज़िला कृषि कार्यालय के साथ वीडियो कॉल पर एक किसान नेता बोलते हैं: “पिछले साल कुल बारिश सामान्य थी, पर सब दो हफ़्ते में बरस गई, फिर 25 दिन कुछ नहीं। हमारा सोयाबीन सूख गया, और आपके जैसे बीमे ने कुछ नहीं दिया। क्यों?”'
      },
      choices: [
        {
          label: { en: 'Explain honestly why it didn’t pay, and propose a dry-spell trigger, so long gaps between rains also pay out.', hi: 'ईमानदारी से समझाओ कि भुगतान क्यों नहीं हुआ, और “सूखे अंतराल” का ट्रिगर जोड़ने का प्रस्ताव दो, ताकि बारिश के बीच लंबे अंतराल पर भी भुगतान हो।' },
          fx: { fair: 2, model: 1 }, pro: true,
          out: {
            en: 'He isn’t fully satisfied, but he understands. Your new trigger raises the price a little, and the district officer says the cover finally matches what farmers see in their fields.',
            hi: 'वे पूरी तरह संतुष्ट नहीं, पर बात समझ जाते हैं। आपका नया ट्रिगर क़ीमत थोड़ी बढ़ाता है, और ज़िला अधिकारी कहते हैं कि अब बीमा आख़िरकार वही दिखाता है जो किसान अपने खेत में देखते हैं।'
          },
          real: {
            en: 'Weather insurance pays on the rainfall measured at a weather station, not on the damage in each farm. That gap is called basis risk. India’s weather-based crop insurance can cover dry spells, deficit rain, excess rain and more, as set out in each term sheet.',
            hi: 'मौसम बीमा हर खेत के नुक़सान पर नहीं, मौसम केंद्र पर मापी गई बारिश पर भुगतान करता है। इस अंतर को “बेसिस रिस्क” कहते हैं। भारत का मौसम-आधारित फ़सल बीमा हर टर्म शीट के मुताबिक़ सूखे अंतराल, कम बारिश, ज़्यादा बारिश और कई चीज़ें कवर कर सकता है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Tell him the policy rules are fixed, and politely end the call.', hi: 'उन्हें बताओ कि पॉलिसी के नियम तय हैं, और विनम्रता से कॉल ख़त्म करो।' },
          fx: { fair: -2 },
          out: {
            en: 'Technically true. A week later a local newspaper runs the headline “Insurance that never pays”, and fewer farmers sign up next season.',
            hi: 'तकनीकी रूप से सही। एक हफ़्ते बाद स्थानीय अख़बार में सुर्ख़ी छपती है, “बीमा जो कभी देता ही नहीं”, और अगले सीज़न कम किसान जुड़ते हैं।'
          },
          real: {
            en: 'If people stop trusting insurance, they stop buying it. Actuaries have to think about how a product works for real customers, not only whether the formula is right.',
            hi: 'अगर लोग बीमे पर भरोसा खो दें, तो उसे ख़रीदना छोड़ देते हैं। एक्चुअरी को सोचना होता है कि उत्पाद असली ग्राहकों के लिए कैसे काम करता है, सिर्फ़ यह नहीं कि फ़ॉर्मूला सही है।'
          },
          check: 'varies'
        },
        {
          label: { en: 'Promise that the company will pay his village anyway.', hi: 'वादा कर दो कि कंपनी उनके गाँव को फिर भी भुगतान करेगी।' },
          fx: { fair: -1, money: -1 },
          out: {
            en: 'You have no power to make that promise. Your boss has to call back and withdraw it, and the farmers feel let down twice.',
            hi: 'आपके पास ऐसा वादा करने का अधिकार नहीं है। आपके बॉस को वापस फ़ोन करके वादा वापस लेना पड़ता है, और किसान दोहरा धोखा महसूस करते हैं।'
          },
          real: {
            en: 'Claims are paid by the policy terms. An actuary can improve the next product, but cannot promise payouts outside the contract.',
            hi: 'दावे पॉलिसी की शर्तों के मुताबिक़ चुकाए जाते हैं। एक्चुअरी अगला उत्पाद बेहतर बना सकता है, पर अनुबंध के बाहर भुगतान का वादा नहीं कर सकता।'
          },
          check: 'ok'
        }
      ],
      next: 'c'
    },

    b2: {
      type: 'choice', time: '15:00',
      place: { en: 'Your boss’s cabin', hi: 'बॉस का केबिन' },
      text: {
        en: 'Mr. Fernandes reads your pricing note twice. “At this price, one drought like the ones in your chart wipes out three years of profit. As Appointed Actuary, I answer to the board and to IRDAI for these numbers. What do you want to do?”',
        hi: 'मिस्टर फ़र्नांडिस आपका प्राइसिंग नोट दो बार पढ़ते हैं। “इस क़ीमत पर, आपके चार्ट जैसा एक सूखा तीन साल का मुनाफ़ा डुबो देगा। अपॉइंटेड एक्चुअरी के नाते इन आँकड़ों के लिए मैं बोर्ड और IRDAI को जवाबदेह हूँ। तुम क्या करना चाहती हो?”'
      },
      choices: [
        {
          label: { en: 'Admit the cut was a mistake, redo the numbers honestly and send corrected figures before the CEO meeting.', hi: 'मान लो कि कटौती ग़लती थी, ईमानदारी से आँकड़े दोबारा बनाओ और CEO मीटिंग से पहले सुधरे हुए आँकड़े भेजो।' },
          fx: { model: 2, money: 2 }, pro: true,
          out: {
            en: 'It’s embarrassing, and Mr. Arora is furious. But the corrected price, with reinsurance attached, reaches the CEO at 5:10 pm.',
            hi: 'शर्मिंदगी होती है, और मिस्टर अरोड़ा भड़क जाते हैं। पर रीइंश्योरेंस के साथ सुधरी हुई क़ीमत शाम 5:10 बजे CEO तक पहुँच जाती है।'
          },
          real: {
            en: 'Every Indian insurer must have an Appointed Actuary, who must be a Fellow of the Institute of Actuaries of India. Owning a mistake early costs far less than defending it later.',
            hi: 'भारत की हर बीमा कंपनी में एक अपॉइंटेड एक्चुअरी होना ज़रूरी है, जो इंस्टिट्यूट ऑफ़ एक्चुअरीज़ ऑफ़ इंडिया का फ़ेलो हो। ग़लती जल्दी मान लेना बाद में उसका बचाव करने से कहीं सस्ता है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Defend it: “Droughts like those won’t come back soon.”', hi: 'बचाव करो: “ऐसे सूखे जल्दी दोबारा नहीं आएँगे।”' },
          fx: { model: -1, money: -1 },
          out: {
            en: 'Mr. Fernandes points at your own chart: four dry years in twenty, two of them in the last ten. “Hope is not a pricing method.” He overrules you, and the room goes quiet.',
            hi: 'मिस्टर फ़र्नांडिस आपके ही चार्ट की ओर इशारा करते हैं: बीस में चार सूखे साल, उनमें से दो पिछले दस सालों में। “उम्मीद क़ीमत तय करने का तरीक़ा नहीं है।” वे आपका फ़ैसला पलट देते हैं, और कमरे में सन्नाटा छा जाता है।'
          },
          real: {
            en: 'The past can’t predict next year, but it is the best guide actuaries have, adjusted for trends such as climate change. Assuming the bad years won’t return is a classic mistake.',
            hi: 'अतीत अगले साल की भविष्यवाणी नहीं कर सकता, पर एक्चुअरी के पास यही सबसे अच्छा सहारा है, जिसे जलवायु परिवर्तन जैसे रुझानों के हिसाब से बदला जाता है। यह मान लेना कि बुरे साल नहीं लौटेंगे, पुरानी ग़लती है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Quietly change a few assumptions so the cheap price looks justified.', hi: 'चुपचाप कुछ धारणाएँ बदल दो ताकि सस्ती क़ीमत सही लगे।' },
          fx: { model: -2, fair: -1, money: -1 },
          out: {
            en: 'The spreadsheet now “works”. But Mr. Fernandes compares your assumptions with last year’s and spots the change in minutes. Now the problem isn’t the price. It’s trust.',
            hi: 'अब स्प्रेडशीट “चल” जाती है। पर मिस्टर फ़र्नांडिस आपकी धारणाओं की तुलना पिछले साल से करते हैं और कुछ ही मिनट में बदलाव पकड़ लेते हैं। अब समस्या क़ीमत नहीं, भरोसा है।'
          },
          real: {
            en: 'Bending assumptions to reach the answer someone wants is a serious breach of professional conduct. The Institute of Actuaries of India has conduct standards and can discipline its members.',
            hi: 'किसी की मनचाही संख्या तक पहुँचने के लिए धारणाएँ मोड़ना पेशेवर आचरण का गंभीर उल्लंघन है। इंस्टिट्यूट ऑफ़ एक्चुअरीज़ ऑफ़ इंडिया के आचरण मानक हैं और वह अपने सदस्यों पर अनुशासनात्मक कार्रवाई कर सकता है।'
          },
          check: 'ok'
        }
      ],
      next: 'c'
    },

    c: {
      type: 'choice', time: '17:30',
      place: { en: 'The CEO’s office', hi: 'CEO का दफ़्तर' },
      text: {
        en: 'The CEO has five minutes. “Give me one answer: will we make money on this district next year?”',
        hi: 'CEO के पास पाँच मिनट हैं। “मुझे एक जवाब दो: क्या अगले साल हम इस ज़िले से पैसा कमाएँगे?”'
      },
      choices: [
        {
          label: { en: 'Answer in plain words: “Most years, a modest profit. About one year in five, a loss. Over ten years we should come out ahead, with reinsurance for the worst years.”', hi: 'सीधे शब्दों में जवाब दो: “ज़्यादातर सालों में ठीक-ठाक मुनाफ़ा। लगभग पाँच में से एक साल घाटा। दस साल में हम फ़ायदे में रहेंगे, और सबसे बुरे सालों के लिए रीइंश्योरेंस है।”' },
          fx: { model: 1, money: 1, fair: 1 }, pro: true,
          out: {
            en: 'The CEO nods slowly. “The first time an actuary has explained it so I understood.” The bid is approved for tomorrow.',
            hi: 'CEO धीरे से सिर हिलाते हैं। “पहली बार किसी एक्चुअरी ने ऐसे समझाया कि मुझे समझ आया।” कल की बोली को मंज़ूरी मिल जाती है।'
          },
          real: {
            en: 'A big part of the job is explaining uncertainty to people who aren’t experts. Actuaries speak in ranges and chances, not promises.',
            hi: 'इस काम का बड़ा हिस्सा ग़ैर-विशेषज्ञों को अनिश्चितता समझाना है। एक्चुअरी वादों में नहीं, दायरों और संभावनाओं में बात करते हैं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Say “Yes, definitely.” The CEO wants confidence.', hi: 'कह दो “हाँ, बिल्कुल।” CEO को भरोसा चाहिए।' },
          fx: { model: -2, money: -1 },
          out: {
            en: 'Everyone relaxes. Next monsoon the rain fails, and the CEO remembers exactly what you promised.',
            hi: 'सब राहत की साँस लेते हैं। अगले मानसून बारिश नहीं होती, और CEO को ठीक-ठीक याद है कि आपने क्या वादा किया था।'
          },
          real: {
            en: 'No one can promise the weather. False certainty leads bosses to take risks they don’t understand.',
            hi: 'मौसम का वादा कोई नहीं कर सकता। झूठा भरोसा बॉस को ऐसे जोखिम लेने पर मजबूर करता है जिन्हें वे समझते नहीं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Walk the CEO through all 40 slides of your model. Let the numbers speak.', hi: 'CEO को अपने मॉडल की सारी 40 स्लाइड दिखाओ। आँकड़ों को बोलने दो।' },
          fx: { model: 1, money: -1 },
          out: {
            en: 'By slide 12 the CEO is checking his phone. “Come back when you can say it in one minute.” The approval slips to tomorrow morning, hours before bids close.',
            hi: 'स्लाइड 12 तक CEO अपना फ़ोन देखने लगते हैं। “जब एक मिनट में कह सको, तब आना।” मंज़ूरी कल सुबह तक टल जाती है, बोली बंद होने से कुछ ही घंटे पहले।'
          },
          real: {
            en: 'Detailed work matters, but decision-makers need the key message first. The actuarial exams even include a paper on communication.',
            hi: 'बारीक काम ज़रूरी है, पर फ़ैसला लेने वालों को पहले मुख्य बात चाहिए। एक्चुअरियल परीक्षाओं में तो कम्युनिकेशन का एक पेपर भी है।'
          },
          check: 'ok'
        }
      ],
      next: 'end'
    }
  },

  endings: [
    {
      id: 'sunk', mood: 'low', if: { stat: 'money', lte: 3 },
      title: { en: 'In the Red', hi: 'घाटे में' },
      text: {
        en: 'The price looked great on the day you set it. Insurers don’t fail on sunny days; they fail in the drought someone said wouldn’t come. Next time, test your price against the worst years.',
        hi: 'जिस दिन आपने क़ीमत तय की, वह बढ़िया लग रही थी। बीमा कंपनियाँ धूप वाले दिनों में नहीं डूबतीं; वे उस सूखे में डूबती हैं जिसके न आने की बात किसी ने कही थी। अगली बार क़ीमत को सबसे बुरे सालों पर परखिए।'
      }
    },
    {
      id: 'cold', mood: 'low', if: { stat: 'fair', lte: 3 },
      title: { en: 'Cold Numbers', hi: 'ठंडे आँकड़े' },
      text: {
        en: 'Your maths holds up, but you forgot the people. Insurance only works if the people who need it can afford it and trust it.',
        hi: 'आपका हिसाब सही है, पर आप लोगों को भूल गईं। बीमा तभी काम करता है जब ज़रूरतमंद उसे ख़रीद सकें और उस पर भरोसा कर सकें।'
      }
    },
    {
      id: 'trusted', mood: 'best', if: { stat: '*', gte: 21 },
      title: { en: 'The Number Everyone Trusts', hi: 'भरोसे का आँकड़ा' },
      text: {
        en: 'A fair price, honest assumptions and a CEO who finally understands the risk. In Marathwada, two lakh farmers are covered by numbers you can defend.',
        hi: 'सही क़ीमत, ईमानदार धारणाएँ, और एक CEO जो आख़िरकार जोखिम समझ गए। मराठवाड़ा में दो लाख किसान उन आँकड़ों से सुरक्षित हैं जिनका आप बचाव कर सकती हैं।'
      }
    },
    {
      id: 'grind', mood: 'mid',
      title: { en: 'Still Calculating', hi: 'हिसाब जारी है' },
      text: {
        en: 'Some sharp work, some shortcuts. Like every actuary, you’ll spend years learning which numbers to trust, and your next exam is in six weeks.',
        hi: 'कुछ बढ़िया काम, कुछ शॉर्टकट। हर एक्चुअरी की तरह आप सालों तक सीखेंगी कि किन आँकड़ों पर भरोसा करें, और आपकी अगली परीक्षा छह हफ़्ते बाद है।'
      }
    }
  ],

  report: {
    pathShort: { en: 'Class 11–12 with Maths → ACET → degree (Maths, Statistics, Economics, Commerce or Engineering) + actuarial exams → actuarial analyst → Fellow actuary', hi: 'कक्षा 11–12 में गणित → ACET → डिग्री (गणित, सांख्यिकी, अर्थशास्त्र, कॉमर्स या इंजीनियरिंग) + एक्चुअरियल परीक्षाएँ → एक्चुअरियल एनालिस्ट → फ़ेलो एक्चुअरी' },
    salary: [
      {
        level: { en: 'Actuarial analyst (a few exams passed)', hi: 'एक्चुअरियल एनालिस्ट (कुछ परीक्षाएँ पास)' },
        range: { en: '₹4–7 lakh / year', hi: '₹4–7 लाख / साल' },
        note: { en: 'Pay usually rises with every exam you pass. Some employers pay more.', hi: 'हर पास परीक्षा के साथ आमतौर पर वेतन बढ़ता है। कुछ कंपनियाँ ज़्यादा देती हैं।' },
        check: 'varies'
      },
      {
        level: { en: 'Part-qualified, several years in', hi: 'आंशिक योग्य, कई साल का अनुभव' },
        range: { en: '₹10–20 lakh / year', hi: '₹10–20 लाख / साल' },
        note: { en: 'Few public surveys. Depends on exams passed, employer and city.', hi: 'सार्वजनिक सर्वे कम हैं। पास परीक्षाओं, कंपनी और शहर पर निर्भर।' },
        check: 'unsure'
      },
      {
        level: { en: 'Fellow actuary (fully qualified)', hi: 'फ़ेलो एक्चुअरी (पूरी तरह योग्य)' },
        range: { en: '₹20–30 lakh+ / year', hi: '₹20–30 लाख+ / साल' },
        note: { en: 'Often 5–10 years after starting. Senior and appointed actuaries can earn much more.', hi: 'अक्सर शुरुआत के 5–10 साल बाद। वरिष्ठ और अपॉइंटेड एक्चुअरी इससे कहीं ज़्यादा कमा सकते हैं।' },
        check: 'varies'
      }
    ],
    roadmap: [
      {
        when: { en: 'Now · Class 10', hi: 'अभी · कक्षा 10' },
        title: { en: 'Choose Maths for Class 11–12', hi: 'कक्षा 11–12 में गणित चुनें' },
        text: { en: 'Actuarial exams are built on probability, statistics and calculus. Commerce with Maths or PCM both work.', hi: 'एक्चुअरियल परीक्षाएँ प्रायिकता, सांख्यिकी और कैलकुलस पर टिकी हैं। गणित के साथ कॉमर्स या PCM, दोनों चलेंगे।' },
        check: 'ok'
      },
      {
        when: { en: 'Class 12', hi: 'कक्षा 12' },
        title: { en: 'Take the ACET', hi: 'ACET दें' },
        text: { en: 'The Actuarial Common Entrance Test of the Institute of Actuaries of India (IAI). You can register once you have appeared for Class 12. It covers maths, statistics, data interpretation, English and logical reasoning.', hi: 'इंस्टिट्यूट ऑफ़ एक्चुअरीज़ ऑफ़ इंडिया (IAI) का एक्चुअरियल कॉमन एंट्रेंस टेस्ट। कक्षा 12 की परीक्षा देने के बाद आप पंजीकरण कर सकते हैं। इसमें गणित, सांख्यिकी, डेटा विश्लेषण, अंग्रेज़ी और तार्किक सोच के सवाल होते हैं।' },
        check: 'ok'
      },
      {
        when: { en: 'College · 3–4 years', hi: 'कॉलेज · 3–4 साल' },
        title: { en: 'Study and sit exams together', hi: 'पढ़ाई और परीक्षाएँ साथ-साथ' },
        text: { en: 'Do a degree in Maths, Statistics, Economics, Commerce or Engineering, and start the IAI exams alongside. Some universities offer actuarial science degrees.', hi: 'गणित, सांख्यिकी, अर्थशास्त्र, कॉमर्स या इंजीनियरिंग में डिग्री करें, और साथ में IAI की परीक्षाएँ शुरू करें। कुछ विश्वविद्यालय एक्चुअरियल साइंस की डिग्री भी देते हैं।' },
        check: 'ok'
      },
      {
        when: { en: 'First job', hi: 'पहली नौकरी' },
        title: { en: 'Join as an actuarial analyst', hi: 'एक्चुअरियल एनालिस्ट बनें' },
        text: { en: 'Life, health and general insurers, reinsurers, pension funds and consulting firms hire analysts, often after a few exams. Most jobs are in big cities such as Mumbai, Pune, Gurugram, Bengaluru and Hyderabad.', hi: 'लाइफ़, हेल्थ और जनरल इंश्योरेंस कंपनियाँ, रीइंश्योरर, पेंशन फ़ंड और कंसल्टिंग फ़र्म एनालिस्ट रखती हैं, अक्सर कुछ परीक्षाएँ पास होने के बाद। ज़्यादातर नौकरियाँ मुंबई, पुणे, गुरुग्राम, बेंगलुरु और हैदराबाद जैसे बड़े शहरों में हैं।' },
        check: 'varies'
      },
      {
        when: { en: 'While working', hi: 'नौकरी के साथ' },
        title: { en: 'Pass all 13 IAI subjects', hi: 'IAI के सभी 13 विषय पास करें' },
        text: { en: 'First core subjects such as statistics, finance and economics, then practice and specialist papers. Fellowship also needs the India Fellowship Seminar and at least 3 years of actuarial work. Many people take 5–10 years.', hi: 'पहले सांख्यिकी, वित्त और अर्थशास्त्र जैसे मूल विषय, फिर प्रैक्टिस और विशेषज्ञ पेपर। फ़ेलोशिप के लिए इंडिया फ़ेलोशिप सेमिनार और कम से कम 3 साल का एक्चुअरियल काम भी ज़रूरी है। कई लोगों को 5–10 साल लगते हैं।' },
        check: 'varies'
      },
      {
        when: { en: 'Top of the ladder', hi: 'सीढ़ी का शिखर' },
        title: { en: 'Become a Fellow (FIAI)', hi: 'फ़ेलो (FIAI) बनें' },
        text: { en: 'Fellows sign off key numbers. An insurer’s Appointed Actuary, who reports to its board and to the regulator, must be a Fellow.', hi: 'फ़ेलो अहम आँकड़ों पर अंतिम मुहर लगाते हैं। बीमा कंपनी का अपॉइंटेड एक्चुअरी, जो बोर्ड और नियामक को जवाब देता है, फ़ेलो होना चाहिए।' },
        check: 'ok'
      }
    ],
    good: [
      { en: 'You can start the professional exams right after Class 12, while you study.', hi: 'आप कक्षा 12 के तुरंत बाद, पढ़ाई के साथ-साथ, पेशेवर परीक्षाएँ शुरू कर सकते हैं।' },
      { en: 'It’s a small profession, so qualified actuaries stand out and are well paid.', hi: 'यह छोटा पेशा है, इसलिए योग्य एक्चुअरी अलग दिखते हैं और अच्छा कमाते हैं।' },
      { en: 'Your work decides whether insurance for farmers, families and patients is fair and can pay.', hi: 'आपका काम तय करता है कि किसानों, परिवारों और मरीज़ों का बीमा न्यायसंगत हो और भुगतान कर सके।' }
    ],
    hard: [
      { en: 'The exams are tough and take years; failing a paper and retaking it is normal.', hi: 'परीक्षाएँ कठिन हैं और सालों लगते हैं; किसी पेपर में फ़ेल होकर दोबारा देना आम बात है।' },
      { en: 'Lots of screen time with spreadsheets and code such as Excel, R or Python.', hi: 'स्प्रेडशीट और Excel, R या Python जैसे कोड के साथ स्क्रीन पर लंबा समय।' },
      { en: 'Few jobs outside big cities.', hi: 'बड़े शहरों के बाहर नौकरियाँ कम।' }
    ],
    startNow: [
      { en: 'Find your district’s monsoon rainfall for the last 10 years on the India Meteorological Department (IMD) website. How many years were below normal?', hi: 'भारतीय मौसम विज्ञान विभाग (IMD) की वेबसाइट पर अपने ज़िले की पिछले 10 साल की मानसूनी बारिश देखें। कितने साल सामान्य से कम रहे?' },
      { en: 'Look up the ACET syllabus and mock test on actuariesindia.org.', hi: 'actuariesindia.org पर ACET का पाठ्यक्रम और मॉक टेस्ट देखें।' },
      { en: 'Ask an adult at home what insurance the family has. Work out what it costs per day, and what it would pay.', hi: 'घर के किसी बड़े से पूछें कि परिवार के पास कौन-सा बीमा है। हिसाब लगाएँ कि रोज़ का कितना पड़ता है, और वह कितना देगा।' }
    ],
    related: ['forensic-accountant', 'chip-designer'],
    alsoTry: [
      { en: 'Data scientist', hi: 'डेटा साइंटिस्ट' },
      { en: 'Risk analyst at a bank', hi: 'बैंक में रिस्क एनालिस्ट' },
      { en: 'Statistician (Indian Statistical Service)', hi: 'सांख्यिकीविद (भारतीय सांख्यिकी सेवा)' },
      { en: 'Agricultural economist', hi: 'कृषि अर्थशास्त्री' }
    ],
    sources: [
      { label: { en: 'IAI: About ACET (who can take it, what it tests)', hi: 'IAI: ACET के बारे में (कौन दे सकता है, क्या पूछा जाता है)' }, url: 'https://actuariesindia.org/about-acet', check: 'ok' },
      { label: { en: 'IAI: ACET December 2026 registration announcement', hi: 'IAI: ACET दिसंबर 2026 पंजीकरण सूचना' }, url: 'https://actuariesindia.org/sites/default/files/2026-07/Registration%20Announcement_ACET%20December%202026.pdf', check: 'ok' },
      { label: { en: 'IAI: actuarial credentials (13 subjects, seminar, 3 years’ experience)', hi: 'IAI: एक्चुअरियल योग्यताएँ (13 विषय, सेमिनार, 3 साल का अनुभव)' }, url: 'https://actuariesindia.org/actuarial-credentials', check: 'ok' },
      { label: { en: 'IRDAI Appointed Actuary Regulations, 2022 (summary)', hi: 'IRDAI अपॉइंटेड एक्चुअरी विनियम, 2022 (सारांश)' }, url: 'https://taxguru.in/corporate-law/irdai-appointed-actuary-regulations-2022.html', check: 'ok' },
      { label: { en: 'Weather-based crop insurance prospectus (perils covered, term sheets)', hi: 'मौसम-आधारित फ़सल बीमा विवरणिका (कवर होने वाले जोखिम, टर्म शीट)' }, url: 'https://www.iffcotokio.co.in/content/dam/iffcotokio/prospectus/other-insurance/restructured-weather-based-crop-insurance-scheme.pdf', check: 'ok' },
      { label: { en: 'PMFBY: the national crop insurance portal', hi: 'PMFBY: राष्ट्रीय फ़सल बीमा पोर्टल' }, url: 'https://pmfby.gov.in/', check: 'ok' },
      { label: { en: 'Actuary salary ranges in India (education site)', hi: 'भारत में एक्चुअरी वेतन दायरे (शिक्षा वेबसाइट)' }, url: 'https://www.jaroeducation.com/blog/actuary-salary-in-india', check: 'varies' },
      { label: { en: 'AmbitionBox: actuarial analyst salaries', hi: 'AmbitionBox: एक्चुअरियल एनालिस्ट वेतन' }, url: 'https://ambitionbox.com/profile/actuarial-analyst-salary', check: 'varies' }
    ]
  }
});

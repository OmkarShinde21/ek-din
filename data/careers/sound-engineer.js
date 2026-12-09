/* Sound Engineer. Researched and fact-checked 2026-12-09. Story and people are fictional. */
EkDin.add({
  id: 'sound-engineer',
  theme: '#7a3fb0',
  scene: 'studio',
  cardHour: 21,
  title: { en: 'Sound Engineer', hi: 'साउंड इंजीनियर' },
  hook: { en: 'A singer’s first song, a buzzing cable and a 7 pm deadline. Your ears decide how it sounds.', hi: 'एक गायिका का पहला गाना, भनभनाती केबल और शाम 7 बजे की डेडलाइन। गाना कैसा सुनाई देगा, यह आपके कान तय करेंगे।' },
  persona: { en: 'You are Kabir Shaikh, 26, assistant sound engineer at a small recording studio in Andheri, Mumbai.', hi: 'आप हैं कबीर शेख़, 26 साल, अंधेरी (मुंबई) के एक छोटे रिकॉर्डिंग स्टूडियो में असिस्टेंट साउंड इंजीनियर।' },
  streams: ['pcb', 'pcm', 'commerce', 'arts'],
  facts: {
    stream: { en: 'Any stream (Physics helps)', hi: 'कोई भी स्ट्रीम (भौतिकी मददगार)' },
    exam: { en: 'Usually none; JET for FTII / SRFTI', hi: 'आमतौर पर नहीं; FTII / SRFTI के लिए JET' },
    years: { en: '6 months–3 yrs + years assisting', hi: '6 महीने–3 साल + सालों की असिस्टेंटी' },
    start: { en: '₹8–15k / month', hi: '₹8–15 हज़ार / माह' }
  },
  stats: [
    { id: 'sound', icon: 'headphones', label: { en: 'Sound quality', hi: 'आवाज़ की गुणवत्ता' } },
    { id: 'time', icon: 'clock', label: { en: 'On schedule', hi: 'समय पर काम' } },
    { id: 'client', icon: 'people', label: { en: 'Client happiness', hi: 'क्लाइंट की ख़ुशी' } }
  ],
  start: 'intro',
  nodes: {
    intro: {
      type: 'scene', time: '09:30',
      place: { en: 'Recording studio, Andheri West', hi: 'रिकॉर्डिंग स्टूडियो, अंधेरी वेस्ट' },
      text: {
        en: 'You unlock the studio, switch on the mixing desk and coil yesterday’s cables. Today Sayali, a 19-year-old singer from Kolhapur, records her first single. The music director, Raghav, wants the final mix by 7 pm for a launch tomorrow.',
        hi: 'आप स्टूडियो खोलते हैं, मिक्सिंग डेस्क चालू करते हैं और कल की केबलें लपेटते हैं। आज कोल्हापुर की 19 साल की गायिका सायली अपना पहला गाना रिकॉर्ड करेगी। म्यूज़िक डायरेक्टर राघव को कल के लॉन्च के लिए शाम 7 बजे तक फ़ाइनल मिक्स चाहिए।'
      },
      next: 'a'
    },

    a: {
      type: 'choice', time: '10:05',
      place: { en: 'Vocal booth', hi: 'वोकल बूथ' },
      text: {
        en: 'Sayali is nervous but ready. During the mic check, you hear a low, steady buzz in the headphones. Raghav taps his watch: “We’re already late. Just start.”',
        hi: 'सायली घबराई हुई है, पर तैयार है। माइक चेक के दौरान हेडफ़ोन में एक धीमी, लगातार भनभनाहट सुनाई देती है। राघव घड़ी थपथपाते हैं: “पहले ही देर हो चुकी है। बस शुरू करो।”'
      },
      choices: [
        {
          label: { en: 'Ask for five minutes and trace the buzz: swap cables one by one, check what is plugged in where.', hi: 'पाँच मिनट माँगो और भनभनाहट की जड़ खोजो: केबलें एक-एक कर बदलो, देखो क्या कहाँ लगा है।' },
          fx: { sound: 2, time: -1 }, pro: true,
          out: {
            en: 'It’s the guitar amp, plugged into a different power socket from the desk. You move it to the same power strip and the buzz disappears. Raghav nods: “Okay. Good ears.”',
            hi: 'गड़बड़ गिटार एम्प की थी, जो डेस्क से अलग सॉकेट में लगा था। आप उसे उसी पावर स्ट्रिप में लगाते हैं और भनभनाहट ग़ायब। राघव सिर हिलाते हैं: “ठीक है। अच्छे कान हैं।”'
          },
          real: {
            en: 'Hum and buzz often come from a “ground loop”, when connected equipment is plugged into different sockets, or from a damaged cable. Finding it step by step is a basic studio skill.',
            hi: 'हम और भनभनाहट अक्सर “ग्राउंड लूप” से आती है, जब आपस में जुड़े उपकरण अलग-अलग सॉकेट में लगे हों, या किसी ख़राब केबल से। इसे क़दम-दर-क़दम खोजना स्टूडियो का बुनियादी हुनर है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Start recording. You can clean the buzz up later in the mix.', hi: 'रिकॉर्डिंग शुरू करो। मिक्स में बाद में भनभनाहट साफ़ कर लेंगे।' },
          fx: { time: 1, sound: -1 }, set: 'buzz',
          out: {
            en: 'Sayali sings beautifully. Her third take is magic. The buzz is quietly recorded under every word.',
            hi: 'सायली बहुत सुंदर गाती है। उसका तीसरा टेक जादुई है। हर शब्द के नीचे भनभनाहट भी चुपचाप रिकॉर्ड हो गई।'
          },
          real: {
            en: 'Engineers have a saying: “fix it at the source, not in the mix.” Noise that is recorded together with a voice is hard to remove without damaging the voice.',
            hi: 'इंजीनियरों की कहावत है: “गड़बड़ी जड़ में ठीक करो, मिक्स में नहीं।” आवाज़ के साथ रिकॉर्ड हुआ शोर आवाज़ बिगाड़े बिना हटाना मुश्किल है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Stop the session and wait for the studio’s technician to come and check.', hi: 'सेशन रोको और स्टूडियो के टेक्नीशियन के आने का इंतज़ार करो।' },
          fx: { time: -2, client: -1, sound: 1 },
          out: {
            en: 'The technician arrives at 11:40 and fixes it in two minutes. Sayali’s voice is tired from waiting, and Raghav is annoyed.',
            hi: 'टेक्नीशियन 11:40 पर आता है और दो मिनट में ठीक कर देता है। इंतज़ार में सायली की आवाज़ थक चुकी है, और राघव नाराज़ हैं।'
          },
          real: {
            en: 'Most hum problems can be solved by the engineer in the room. Studios expect even assistants to troubleshoot cables and connections.',
            hi: 'ज़्यादातर हम की समस्याएँ कमरे में मौजूद इंजीनियर ख़ुद सुलझा सकता है। स्टूडियो असिस्टेंट से भी उम्मीद करते हैं कि वह केबल और कनेक्शन की गड़बड़ी खोज ले।'
          },
          check: 'varies'
        }
      ],
      next: 'task'
    },

    task: {
      type: 'task', widget: 'hum', time: '12:30',
      place: { en: 'Control room', hi: 'कंट्रोल रूम' },
      text: {
        en: 'The guitarist recorded his part at home last night, and there’s a steady hum under it. Find the hum’s frequency and tune the notch filter onto it. Watch the spikes in the spectrum, and use headphones if you can.',
        hi: 'गिटारिस्ट ने कल रात घर पर अपना हिस्सा रिकॉर्ड किया, और उसके नीचे लगातार हम है। हम की फ़्रीक्वेंसी पहचानिए और नॉच फ़िल्टर उस पर सेट कीजिए। स्पेक्ट्रम में उठे हुए निशान देखिए, और हो सके तो हेडफ़ोन लगाइए।'
      },
      data: { target: 50, start: 78 },
      fx: { win: { sound: 2 }, lose: { sound: -1, time: -1 } },
      real: {
        en: 'Electricity in India alternates 50 times a second (50 Hz), so electrical hum sits at 50 Hz and its multiples: 100, 150, 200… Engineers remove it with very narrow “notch” filters. In the USA it would be 60 Hz.',
        hi: 'भारत में बिजली एक सेकंड में 50 बार दिशा बदलती है (50 Hz), इसलिए बिजली की हम 50 Hz और उसके गुणकों पर होती है: 100, 150, 200… इंजीनियर इसे बहुत पतले “नॉच” फ़िल्टर से हटाते हैं। अमेरिका में यह 60 Hz होती।'
      },
      check: 'ok',
      next: [{ if: 'buzz', go: 'b2' }, { go: 'b1' }]
    },

    b1: {
      type: 'choice', time: '14:00',
      place: { en: 'Control room', hi: 'कंट्रोल रूम' },
      text: {
        en: 'The song sounds great. Then Raghav plays you four seconds of a drum beat from a famous hit song. “Put this in the intro. It’s only four seconds. Nobody will notice.”',
        hi: 'गाना शानदार लग रहा है। तभी राघव एक मशहूर हिट गाने की चार सेकंड की ड्रम बीट सुनाते हैं। “इसे इंट्रो में डाल दो। सिर्फ़ चार सेकंड है। किसी को पता नहीं चलेगा।”'
      },
      choices: [
        {
          label: { en: 'Explain the copyright risk, and offer to build an original beat with the same feel.', hi: 'कॉपीराइट का ख़तरा समझाओ, और उसी अंदाज़ में एक नई, अपनी बीट बनाने की पेशकश करो।' },
          fx: { client: 2, sound: 1, time: -1 }, pro: true,
          out: {
            en: 'It takes 40 minutes of layering a kick, a dholki and a clap. Raghav listens twice and grins: “This is better. It’s ours.”',
            hi: 'किक, ढोलकी और ताली की परतें जोड़ने में 40 मिनट लगते हैं। राघव दो बार सुनते हैं और मुस्कुराते हैं: “यह बेहतर है। यह हमारी अपनी है।”'
          },
          real: {
            en: 'Even a few seconds of someone else’s recording needs permission (a licence). Platforms like YouTube automatically scan uploads for copyrighted audio, and claims can mute or remove a song.',
            hi: 'किसी और की रिकॉर्डिंग के कुछ सेकंड के लिए भी अनुमति (लाइसेंस) चाहिए। YouTube जैसे प्लेटफ़ॉर्म अपलोड को कॉपीराइट वाले ऑडियो के लिए अपने-आप जाँचते हैं, और क्लेम से गाना म्यूट या हटाया जा सकता है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Do as he says. He is the client.', hi: 'जैसा वे कहें, करो। क्लाइंट वही हैं।' },
          fx: { time: 1, client: -2 },
          out: {
            en: 'Raghav is happy, for now. Two weeks after the launch, the song gets a copyright claim and is muted on YouTube. Raghav asks why the studio didn’t warn him.',
            hi: 'राघव अभी के लिए ख़ुश हैं। लॉन्च के दो हफ़्ते बाद गाने पर कॉपीराइट क्लेम आता है और YouTube पर वह म्यूट हो जाता है। राघव पूछते हैं कि स्टूडियो ने उन्हें चेतावनी क्यों नहीं दी।'
          },
          real: {
            en: 'Clients rely on engineers for technical and practical advice. Speaking up about a risk is part of the service, even when it’s awkward.',
            hi: 'क्लाइंट तकनीकी और व्यावहारिक सलाह के लिए इंजीनियर पर भरोसा करते हैं। ख़तरे के बारे में बोलना सेवा का हिस्सा है, भले ही यह अटपटा लगे।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Speed it up and change the pitch so YouTube can’t detect it.', hi: 'उसकी रफ़्तार और पिच बदल दो, ताकि YouTube पकड़ न पाए।' },
          fx: { time: -1, client: -1, sound: -1 },
          out: {
            en: 'The altered beat sounds slightly strange, and it’s still someone else’s recording. Raghav isn’t sure about it, and neither are you.',
            hi: 'बदली हुई बीट थोड़ी अजीब लगती है, और है तो वह अब भी किसी और की रिकॉर्डिंग। राघव को भरोसा नहीं, और आपको भी नहीं।'
          },
          real: {
            en: 'Changing the speed or pitch doesn’t make copying legal. Copyright still applies, and detection systems can often match altered audio.',
            hi: 'रफ़्तार या पिच बदलने से नक़ल क़ानूनी नहीं हो जाती। कॉपीराइट फिर भी लागू है, और जाँच प्रणालियाँ अक्सर बदले हुए ऑडियो को भी पहचान लेती हैं।'
          },
          check: 'varies'
        }
      ],
      next: 'c'
    },

    b2: {
      type: 'choice', time: '14:00',
      place: { en: 'Control room', hi: 'कंट्रोल रूम' },
      text: {
        en: 'You solo Sayali’s best vocal take. The morning’s buzz is woven right into her voice, and the notch filter alone doesn’t get it all. Raghav hasn’t noticed yet.',
        hi: 'आप सायली का सबसे अच्छा टेक अकेले सुनते हैं। सुबह की भनभनाहट उसकी आवाज़ में बुनी हुई है, और सिर्फ़ नॉच फ़िल्टर से पूरी नहीं जाती। राघव ने अभी तक ध्यान नहीं दिया है।'
      },
      choices: [
        {
          label: { en: 'Tell Raghav honestly, fix the cable, and re-record the two lines where the buzz is worst.', hi: 'राघव को सच बताओ, केबल ठीक करो, और जिन दो लाइनों में भनभनाहट सबसे ज़्यादा है, उन्हें दोबारा रिकॉर्ड करो।' },
          fx: { sound: 2, time: -2, client: 1 }, pro: true,
          out: {
            en: 'Raghav sighs, but Sayali is still in the building. Twenty minutes later, the new lines are clean. “Next time, fix it first,” Raghav says. You will.',
            hi: 'राघव आह भरते हैं, पर सायली अभी स्टूडियो में ही है। बीस मिनट बाद नई लाइनें साफ़ हैं। “अगली बार पहले ठीक करना,” राघव कहते हैं। आप ज़रूर करेंगे।'
          },
          real: {
            en: 'Owning a mistake early is respected in studios. Re-recording a few lines (called “punching in”) is routine and much better than a damaged final song.',
            hi: 'स्टूडियो में अपनी ग़लती जल्दी मान लेने की इज़्ज़त होती है। कुछ लाइनें दोबारा रिकॉर्ड करना (“पंच-इन”) आम बात है, और ख़राब फ़ाइनल गाने से कहीं बेहतर।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Turn the noise-reduction plugin up to maximum.', hi: 'नॉइज़-रिडक्शन प्लगइन को पूरा बढ़ा दो।' },
          fx: { sound: -2, time: 1 },
          out: {
            en: 'The buzz is gone, and so is the warmth in Sayali’s voice. Her high notes now sound watery and metallic.',
            hi: 'भनभनाहट चली गई, और सायली की आवाज़ की गर्माहट भी। उसके ऊँचे सुर अब पानी जैसे, धातु जैसे लगते हैं।'
          },
          real: {
            en: 'Noise-reduction tools help, but at strong settings they leave “artifacts”: watery, robotic sounds. Engineers use them gently.',
            hi: 'नॉइज़-रिडक्शन टूल मदद करते हैं, पर तेज़ सेटिंग पर वे “आर्टिफ़ैक्ट” छोड़ते हैं: पानी जैसी, रोबोट जैसी आवाज़ें। इंजीनियर इन्हें हल्के हाथ से इस्तेमाल करते हैं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Turn the music up so it covers the buzz.', hi: 'म्यूज़िक तेज़ कर दो ताकि भनभनाहट दब जाए।' },
          fx: { sound: -1, client: -1 },
          out: {
            en: 'The buzz is hidden, but now Sayali’s voice is buried too. Raghav frowns: “Why does she sound so far away?”',
            hi: 'भनभनाहट छिप गई, पर अब सायली की आवाज़ भी दब गई। राघव भौंहें सिकोड़ते हैं: “वह इतनी दूर क्यों लग रही है?”'
          },
          real: {
            en: 'In most songs the voice is the most important part of the mix. Hiding a problem under other sounds usually creates a new one.',
            hi: 'ज़्यादातर गानों में मिक्स का सबसे ज़रूरी हिस्सा आवाज़ होती है। किसी गड़बड़ी को दूसरी आवाज़ों के नीचे छिपाने से अक्सर नई गड़बड़ी पैदा होती है।'
          },
          check: 'ok'
        }
      ],
      next: 'c'
    },

    c: {
      type: 'choice', time: '18:15',
      place: { en: 'Control room, final mix', hi: 'कंट्रोल रूम, फ़ाइनल मिक्स' },
      text: {
        en: 'Final listen. Raghav leans in: “Make it LOUDER. Louder than every other song on the playlist. Push it till it hits the top!”',
        hi: 'आख़िरी बार सुनना। राघव झुककर कहते हैं: “इसे और तेज़ करो। प्लेलिस्ट के हर गाने से तेज़। आख़िर तक धकेल दो!”'
      },
      choices: [
        {
          label: { en: 'Explain that streaming apps turn loud songs down, and play him both versions at the same volume.', hi: 'समझाओ कि स्ट्रीमिंग ऐप तेज़ गानों को धीमा कर देते हैं, और दोनों वर्ज़न एक ही वॉल्यूम पर सुनाओ।' },
          fx: { sound: 2, client: 1 },
          pro: true,
          out: {
            en: 'At the same volume, the squashed version sounds flat and tiring. The natural one hits harder. Raghav laughs: “Okay, okay. Send the natural one.”',
            hi: 'एक ही वॉल्यूम पर दबाया हुआ वर्ज़न सपाट और थकाऊ लगता है। प्राकृतिक वाला ज़्यादा असर करता है। राघव हँसते हैं: “ठीक है, ठीक है। प्राकृतिक वाला भेजो।”'
          },
          real: {
            en: 'Streaming apps like Spotify and YouTube turn loud songs down towards a similar level (roughly −14 LUFS, though each platform differs). Squashing a song to be louder mostly just removes its punch.',
            hi: 'Spotify और YouTube जैसे स्ट्रीमिंग ऐप तेज़ गानों को लगभग एक जैसे स्तर तक धीमा कर देते हैं (मोटे तौर पर −14 LUFS, हर प्लेटफ़ॉर्म पर थोड़ा अलग)। गाने को दबाकर तेज़ करने से ज़्यादातर उसकी जान ही निकलती है।'
          },
          check: 'varies'
        },
        {
          label: { en: 'Push the limiter until it’s as loud as possible.', hi: 'लिमिटर को तब तक धकेलो जब तक गाना सबसे तेज़ न हो जाए।' },
          fx: { client: 1, sound: -2 },
          out: {
            en: 'It’s very loud. The drums stop punching and Sayali’s soft opening line is now as loud as the chorus. Raghav is happy tonight; listeners may not be.',
            hi: 'गाना बहुत तेज़ है। ड्रम का दम चला गया, और सायली की धीमी शुरुआती लाइन अब कोरस जितनी तेज़ है। राघव आज रात ख़ुश हैं; सुनने वाले शायद नहीं होंगे।'
          },
          real: {
            en: 'Pushing loudness too far is sometimes called the “loudness war”. It removes the difference between soft and loud parts, which is what makes music feel alive.',
            hi: 'आवाज़ को हद से ज़्यादा तेज़ करने को कभी-कभी “लाउडनेस वॉर” कहते हैं। इससे धीमे और तेज़ हिस्सों का फ़र्क़ मिट जाता है, और वही फ़र्क़ संगीत में जान डालता है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Refuse. “I’m the engineer. I know what sounds right.”', hi: 'मना कर दो। “इंजीनियर मैं हूँ। मुझे पता है क्या सही लगता है।”' },
          fx: { client: -2, sound: 1 },
          out: {
            en: 'The mix stays clean, but Raghav takes the files to another studio to “finish” them. He doesn’t book you again.',
            hi: 'मिक्स साफ़ रहता है, पर राघव फ़ाइलें “पूरी” करवाने दूसरे स्टूडियो ले जाते हैं। वे आपको दोबारा बुक नहीं करते।'
          },
          real: {
            en: 'Good engineers win arguments with their ears, not their ego, for example by comparing versions at equal volume. Most studio work comes from repeat clients.',
            hi: 'अच्छे इंजीनियर बहस अहंकार से नहीं, कानों से जीतते हैं, जैसे बराबर वॉल्यूम पर दोनों वर्ज़न सुनाकर। स्टूडियो का ज़्यादातर काम लौटकर आने वाले क्लाइंट से आता है।'
          },
          check: 'varies'
        }
      ],
      next: 'end'
    }
  },

  endings: [
    {
      id: 'buzzkill', mood: 'low', if: { stat: 'sound', lte: 3 },
      title: { en: 'Buzzkill', hi: 'बेसुरा दिन' },
      text: {
        en: 'The song came out, but not the way it could have. Every engineer has a mix they wish they could redo. The ones who grow learn to fix problems at the source.',
        hi: 'गाना निकल गया, पर वैसा नहीं जैसा बन सकता था। हर इंजीनियर के पास एक ऐसा मिक्स होता है जिसे वह दोबारा करना चाहता है। आगे वही बढ़ते हैं जो गड़बड़ी जड़ में ठीक करना सीखते हैं।'
      }
    },
    {
      id: 'golden', mood: 'best', if: { stat: '*', gte: 21 },
      title: { en: 'Golden Ears', hi: 'सुनहरे कान' },
      text: {
        en: 'Clean sound, an honest studio and a client who will come back. Sayali’s first song sounds like her. That’s the job done right.',
        hi: 'साफ़ आवाज़, ईमानदार स्टूडियो और ऐसा क्लाइंट जो लौटकर आएगा। सायली का पहला गाना उसी जैसा सुनाई देता है। काम ऐसे ही सही होता है।'
      }
    },
    {
      id: 'survivor', mood: 'mid',
      title: { en: 'Session Survivor', hi: 'सेशन पार' },
      text: {
        en: 'The mix went out on time, with a few compromises. Studio life is a balance of sound, time and people, and you get better at it one session at a time.',
        hi: 'कुछ समझौतों के साथ मिक्स समय पर चला गया। स्टूडियो की ज़िंदगी आवाज़, समय और लोगों के बीच संतुलन है, और हर सेशन के साथ आप इसमें बेहतर होते हैं।'
      }
    }
  ],

  report: {
    pathShort: { en: 'Any stream → course in sound / audio engineering (6 months–3 yrs) → studio assistant → engineer', hi: 'कोई भी स्ट्रीम → साउंड / ऑडियो इंजीनियरिंग कोर्स (6 महीने–3 साल) → स्टूडियो असिस्टेंट → इंजीनियर' },
    salary: [
      {
        level: { en: 'Starting out: intern or studio assistant', hi: 'शुरुआत: इंटर्न या स्टूडियो असिस्टेंट' },
        range: { en: '₹8,000–15,000 / month', hi: '₹8,000–15,000 / माह' },
        note: { en: 'Reported stipends in Mumbai studios. Some internships are unpaid.', hi: 'मुंबई के स्टूडियो में बताया गया स्टाइपेंड। कुछ इंटर्नशिप बिना वेतन की होती हैं।' },
        check: 'unsure'
      },
      {
        level: { en: 'Recording or mixing engineer', hi: 'रिकॉर्डिंग या मिक्सिंग इंजीनियर' },
        range: { en: '₹25,000–50,000 / month', hi: '₹25,000–50,000 / माह' },
        note: { en: 'Salary data for India is thin. Many engineers freelance and charge per song or per project.', hi: 'भारत के लिए वेतन के आँकड़े कम हैं। कई इंजीनियर फ़्रीलांस करते हैं और हर गाने या प्रोजेक्ट का शुल्क लेते हैं।' },
        check: 'unsure'
      },
      {
        level: { en: 'Senior mixer, film or live-sound head', hi: 'सीनियर मिक्सर, फ़िल्म या लाइव-साउंड प्रमुख' },
        range: { en: '₹1 lakh+ / month, often freelance', hi: '₹1 लाख+ / माह, अक्सर फ़्रीलांस' },
        note: { en: 'Top engineers in films and concerts can earn much more, but income can be irregular.', hi: 'फ़िल्मों और कॉन्सर्ट के शीर्ष इंजीनियर कहीं ज़्यादा कमा सकते हैं, पर आमदनी अनियमित हो सकती है।' },
        check: 'unsure'
      }
    ],
    roadmap: [
      {
        when: { en: 'Now · Class 10', hi: 'अभी · कक्षा 10' },
        title: { en: 'Train your ears', hi: 'अपने कानों को तैयार करें' },
        text: { en: 'Learn basic music (an instrument, or just rhythm and scales) and start recording on a phone or computer with free apps.', hi: 'संगीत की बुनियादी बातें सीखें (कोई वाद्य, या बस ताल और सुर) और फ़ोन या कंप्यूटर पर मुफ़्त ऐप से रिकॉर्डिंग शुरू करें।' }
      },
      {
        when: { en: 'Class 11–12', hi: 'कक्षा 11–12' },
        title: { en: 'Any stream works', hi: 'कोई भी स्ट्रीम चलेगी' },
        text: { en: 'Physics helps you understand sound waves and electricity, but people come into audio from every stream.', hi: 'भौतिकी ध्वनि तरंगें और बिजली समझने में मदद करती है, पर ऑडियो में हर स्ट्रीम से लोग आते हैं।' },
        check: 'ok'
      },
      {
        when: { en: '6 months – 3 years', hi: '6 महीने – 3 साल' },
        title: { en: 'Diploma or degree in audio', hi: 'ऑडियो में डिप्लोमा या डिग्री' },
        text: { en: 'Private institutes offer diplomas in sound or audio engineering; some universities offer BSc or BVoc degrees. Fees vary a lot, so compare carefully and ask about studio practice hours.', hi: 'निजी संस्थान साउंड या ऑडियो इंजीनियरिंग में डिप्लोमा देते हैं; कुछ विश्वविद्यालय BSc या BVoc डिग्री देते हैं। फ़ीस में बहुत फ़र्क़ है, ध्यान से तुलना करें और स्टूडियो अभ्यास के घंटे पूछें।' },
        check: 'varies'
      },
      {
        when: { en: 'After a degree', hi: 'डिग्री के बाद' },
        title: { en: 'FTII Pune or SRFTI Kolkata (optional)', hi: 'FTII पुणे या SRFTI कोलकाता (वैकल्पिक)' },
        text: { en: 'Government film institutes run a 3-year PG Diploma in sound recording and sound design, through the JET entrance exam. You need a bachelor’s degree; check the latest prospectus for subject rules.', hi: 'सरकारी फ़िल्म संस्थान JET प्रवेश परीक्षा के ज़रिए साउंड रिकॉर्डिंग और साउंड डिज़ाइन में 3 साल का PG डिप्लोमा चलाते हैं। स्नातक डिग्री चाहिए; विषय के नियमों के लिए नया प्रॉस्पेक्टस देखें।' },
        check: 'varies'
      },
      {
        when: { en: 'First job', hi: 'पहली नौकरी' },
        title: { en: 'Assist in a studio', hi: 'स्टूडियो में असिस्टेंट' },
        text: { en: 'Setting up mics, managing cables, preparing sessions, editing. Most engineers spend 1–3 years assisting and learning from seniors.', hi: 'माइक लगाना, केबल सँभालना, सेशन तैयार करना, एडिटिंग। ज़्यादातर इंजीनियर 1–3 साल असिस्टेंट बनकर सीनियर से सीखते हैं।' },
        check: 'varies'
      },
      {
        when: { en: 'Then', hi: 'फिर' },
        title: { en: 'Pick your world', hi: 'अपनी दुनिया चुनें' },
        text: { en: 'Music mixing, film sound (dubbing, foley, re-recording), live concerts, podcasts or game audio.', hi: 'म्यूज़िक मिक्सिंग, फ़िल्म साउंड (डबिंग, फ़ोली, री-रिकॉर्डिंग), लाइव कॉन्सर्ट, पॉडकास्ट या गेम ऑडियो।' },
        check: 'ok'
      }
    ],
    good: [
      { en: 'You get paid to listen: music, films, podcasts, games and concerts.', hi: 'सुनने के पैसे मिलते हैं: संगीत, फ़िल्में, पॉडकास्ट, गेम और कॉन्सर्ट।' },
      { en: 'Open to every stream: skill and ears matter more than marks.', hi: 'हर स्ट्रीम के लिए खुला: अंकों से ज़्यादा हुनर और कान मायने रखते हैं।' },
      { en: 'Streaming shows, podcasts and online creators are creating new audio work.', hi: 'स्ट्रीमिंग शो, पॉडकास्ट और ऑनलाइन क्रिएटर ऑडियो का नया काम पैदा कर रहे हैं।' }
    ],
    hard: [
      { en: 'Long, irregular hours and late nights before deadlines.', hi: 'लंबे, अनियमित घंटे और डेडलाइन से पहले देर रातें।' },
      { en: 'Low pay while assisting, sometimes for years, and a lot of freelance uncertainty.', hi: 'असिस्टेंट रहते कम वेतन, कभी-कभी सालों तक, और फ़्रीलांस काम की अनिश्चितता।' },
      { en: 'Most studio work is in big cities like Mumbai, Chennai, Hyderabad and Kolkata.', hi: 'स्टूडियो का ज़्यादातर काम मुंबई, चेन्नई, हैदराबाद और कोलकाता जैसे बड़े शहरों में है।' }
    ],
    startNow: [
      { en: 'Install a free audio app (Audacity on a computer, or BandLab on a phone) and make a 1-minute audio story.', hi: 'एक मुफ़्त ऑडियो ऐप लगाएँ (कंप्यूटर पर Audacity, या फ़ोन पर BandLab) और 1 मिनट की ऑडियो कहानी बनाएँ।' },
      { en: 'Put on headphones, play a favourite song, and write down every instrument you hear and where it sits: left, right or centre.', hi: 'हेडफ़ोन लगाएँ, पसंदीदा गाना चलाएँ, और हर वाद्य लिखें जो सुनाई दे और वह कहाँ है: बाएँ, दाएँ या बीच में।' },
      { en: 'Offer to help the sound person at a school function or local event, and watch how they set up mics and speakers.', hi: 'स्कूल के कार्यक्रम या किसी स्थानीय आयोजन में साउंड वाले की मदद करें, और देखें कि वे माइक और स्पीकर कैसे लगाते हैं।' }
    ],
    related: ['forensic-accountant', 'drone-pilot'],
    alsoTry: [
      { en: 'Music producer', hi: 'म्यूज़िक प्रोड्यूसर' },
      { en: 'Film editor', hi: 'फ़िल्म एडिटर' },
      { en: 'Live event technician', hi: 'लाइव इवेंट टेक्नीशियन' },
      { en: 'Podcast producer', hi: 'पॉडकास्ट प्रोड्यूसर' }
    ],
    sources: [
      { label: { en: 'FTII prospectus (JET): PG Diploma in Sound Recording & Sound Design', hi: 'FTII प्रॉस्पेक्टस (JET): साउंड रिकॉर्डिंग और साउंड डिज़ाइन में PG डिप्लोमा' }, url: 'https://ftii.ac.in/uploads/userfiles/files/Prospectus%20FTII%20JET2023-24.pdf', check: 'ok' },
      { label: { en: 'SRFTI admission overview (aggregator)', hi: 'SRFTI प्रवेश जानकारी (एग्रीगेटर)' }, url: 'https://www.careers360.com/media-journalism/articles/srfti-admission', check: 'varies' },
      { label: { en: 'Mains electricity by country: India uses 50 Hz', hi: 'देशों में बिजली की आपूर्ति: भारत में 50 Hz' }, url: 'https://en.wikipedia.org/wiki/Mains_electricity_by_country', check: 'ok' },
      { label: { en: 'EBU R 128: the broadcast loudness standard', hi: 'EBU R 128: प्रसारण में आवाज़ के स्तर का मानक' }, url: 'https://tech.ebu.ch/publications/r128', check: 'ok' },
      { label: { en: 'YouTube Help: how Content ID copyright matching works', hi: 'YouTube सहायता: Content ID कॉपीराइट मिलान कैसे काम करता है' }, url: 'https://support.google.com/youtube/answer/2797370', check: 'ok' },
      { label: { en: 'Sound engineer pay in Mumbai (self-reported survey)', hi: 'मुंबई में साउंड इंजीनियर का वेतन (स्व-रिपोर्टेड सर्वे)' }, url: 'https://www.payscale.com/research/IN/Job=Sound_Engineer/Salary/654f4e00/Mumbai', check: 'unsure' }
    ]
  }
});

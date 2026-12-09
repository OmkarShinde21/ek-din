/* Chip Design Engineer (VLSI design verification). Researched and fact-checked 2026-12-09. Story, company, chip and people are fictional.
   Programmes follow MeitY's Chips to Startup (C2S) and the India Semiconductor Mission; pay ranges come from salary surveys that disagree. */
EkDin.add({
  id: 'chip-designer',
  theme: '#527a00',
  scene: 'chip',
  cardHour: 14.5,
  title: { en: 'Chip Design Engineer', hi: 'चिप डिज़ाइन इंजीनियर' },
  hook: { en: 'Three days to tape-out. A chip for solar water pumps, 4,998 tests passing and 2 failing for no clear reason.', hi: 'टेप-आउट में तीन दिन। सोलर वॉटर पंप के लिए एक चिप, 4,998 टेस्ट पास और 2 बिना किसी साफ़ वजह के फ़ेल।' },
  persona: { en: 'You are Farhan Ansari, 24, a design verification engineer at a chip design company in Bengaluru. You grew up in Bhagalpur, Bihar, and studied electronics at a government engineering college.', hi: 'आप हैं फ़रहान अंसारी, 24 साल, बेंगलुरु की एक चिप डिज़ाइन कंपनी में डिज़ाइन वेरिफ़िकेशन इंजीनियर। आप बिहार के भागलपुर में पले-बढ़े और एक सरकारी इंजीनियरिंग कॉलेज से इलेक्ट्रॉनिक्स पढ़ा।' },
  streams: ['pcm'],
  facts: {
    stream: { en: 'Science with Physics & Maths (PCM)', hi: 'विज्ञान, भौतिकी और गणित (PCM)' },
    exam: { en: 'JEE Main or state CET; GATE for M.Tech (optional)', hi: 'JEE Main या राज्य CET; M.Tech के लिए GATE (वैकल्पिक)' },
    years: { en: '4-year B.Tech (+2-year M.Tech, optional)', hi: '4 साल B.Tech (+2 साल M.Tech, वैकल्पिक)' },
    start: { en: '₹4–7 lakh / year (varies)', hi: '₹4–7 लाख / साल (अलग-अलग)' }
  },
  stats: [
    { id: 'quality', icon: 'chip', label: { en: 'Bug-free chip', hi: 'बग-मुक्त चिप' } },
    { id: 'team', icon: 'people', label: { en: 'Teamwork', hi: 'टीमवर्क' } },
    { id: 'time', icon: 'clock', label: { en: 'On schedule', hi: 'समय पर काम' } }
  ],
  start: 'intro',
  nodes: {
    intro: {
      type: 'scene', time: '09:30',
      place: { en: 'Chip design office, Bengaluru', hi: 'चिप डिज़ाइन दफ़्तर, बेंगलुरु' },
      text: {
        en: 'Your team’s chip, code-named SURYA, will control the motors of solar water pumps on farms. In three days it goes for “tape-out”: the final design files are sent to a factory, called a fab, that prints the circuit onto silicon wafers. After that, every mistake is permanent. Your job is to prove the design works before then. Overnight, the computers ran 5,000 tests.',
        hi: 'आपकी टीम की चिप, जिसका कोड नाम SURYA है, खेतों के सोलर वॉटर पंपों की मोटर चलाएगी। तीन दिन में उसका “टेप-आउट” है: डिज़ाइन की अंतिम फ़ाइलें एक फ़ैक्टरी, जिसे फ़ैब कहते हैं, भेजी जाएँगी जो सर्किट को सिलिकॉन वेफ़र पर छापती है। उसके बाद हर ग़लती स्थायी है। आपका काम उससे पहले साबित करना है कि डिज़ाइन सही काम करता है। रात भर कंप्यूटरों ने 5,000 टेस्ट चलाए।'
      },
      next: 'a'
    },

    a: {
      type: 'choice', time: '10:15',
      place: { en: 'Your desk', hi: 'आपकी डेस्क' },
      text: {
        en: 'Results: 4,998 passed, 2 failed. Your teammate Rahul leans over: “Those two fail randomly sometimes. Just rerun them, they’ll pass. We don’t have time.”',
        hi: 'नतीजे: 4,998 पास, 2 फ़ेल। आपका साथी राहुल झुककर कहता है: “ये दोनों कभी-कभी यूँ ही फ़ेल हो जाते हैं। बस दोबारा चला दो, पास हो जाएँगे। हमारे पास समय नहीं है।”'
      },
      choices: [
        {
          label: { en: 'Rerun the two tests with the same random seed, so the failure repeats, and study the waveforms.', hi: 'दोनों टेस्ट उसी रैंडम सीड से दोबारा चलाओ, ताकि फ़ेल होना दोहराया जाए, और वेवफ़ॉर्म देखो।' },
          fx: { quality: 2 }, pro: true,
          out: {
            en: 'With the same seed, both tests fail again, every single time. It isn’t random at all: one exact situation triggers it. Now you can hunt it down.',
            hi: 'उसी सीड से दोनों टेस्ट फिर फ़ेल होते हैं, हर बार। यह बिल्कुल रैंडम नहीं: एक ख़ास स्थिति इसे पैदा करती है। अब आप इसे खोज सकते हैं।'
          },
          real: {
            en: 'Verification tests feed a design millions of random inputs to find surprising bugs. Each run has a “seed” number, so engineers can repeat exactly the same test to reproduce a failure.',
            hi: 'वेरिफ़िकेशन टेस्ट डिज़ाइन को लाखों रैंडम इनपुट देकर अनपेक्षित बग खोजते हैं। हर रन का एक “सीड” नंबर होता है, ताकि इंजीनियर बिल्कुल वही टेस्ट दोहराकर फ़ेलियर फिर से देख सकें।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Rerun them with new random inputs until they pass.', hi: 'नए रैंडम इनपुट से तब तक चलाओ जब तक पास न हो जाएँ।' },
          fx: { quality: -2, time: 1 }, set: 'hidden',
          out: {
            en: 'Second try: both pass. All green. Rahul gives you a high-five.',
            hi: 'दूसरी कोशिश: दोनों पास। सब हरा। राहुल आपको हाई-फ़ाइव देता है।'
          },
          real: {
            en: 'A test that passes on a rerun hasn’t fixed anything. Bugs that show up only with certain inputs are exactly the ones that escape into real chips.',
            hi: 'दोबारा चलाने पर पास होने वाले टेस्ट ने कुछ ठीक नहीं किया। जो बग सिर्फ़ कुछ ख़ास इनपुट पर दिखते हैं, वही असली चिप तक पहुँच जाते हैं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Mark them as known issues and report 99.96% passing.', hi: 'उन्हें “ज्ञात समस्या” लिखकर 99.96% पास की रिपोर्ट दो।' },
          fx: { quality: -1, team: -1 }, set: 'hidden',
          out: {
            en: '99.96% sounds great in the morning meeting. Then your lead asks one question: “What do those two tests check?” You don’t know.',
            hi: 'सुबह की मीटिंग में 99.96% बढ़िया सुनाई देता है। फिर आपकी लीड एक सवाल पूछती हैं: “वे दो टेस्ट क्या जाँचते हैं?” आपको नहीं पता।'
          },
          real: {
            en: 'A chip is judged by its worst case, not its average. One bug in the wrong place can make a whole batch of chips useless.',
            hi: 'चिप को उसके सबसे बुरे हाल से आँका जाता है, औसत से नहीं। ग़लत जगह एक बग पूरे बैच की चिपों को बेकार कर सकता है।'
          },
          check: 'ok'
        }
      ],
      next: 'task'
    },

    task: {
      type: 'task', widget: 'logic', time: '11:30',
      place: { en: 'Your desk', hi: 'आपकी डेस्क' },
      text: {
        en: 'Your lead, Shalini, asks you to check the pump-control block against its specification by hand. Flip the inputs like a real test, watch what the chip does, and report the input combination where it breaks the spec.',
        hi: 'आपकी लीड, शालिनी, आपसे पंप-कंट्रोल ब्लॉक को उसके स्पेसिफ़िकेशन से हाथ से जाँचने को कहती हैं। असली टेस्ट की तरह इनपुट बदलिए, देखिए चिप क्या करती है, और वह इनपुट जोड़ी रिपोर्ट कीजिए जहाँ वह नियम तोड़ती है।'
      },
      data: {
        spec: { en: 'The pump motor may run only when the tank is NOT full, AND either the timer is on OR the farmer presses the button.', hi: 'पंप मोटर तभी चल सकती है जब टंकी भरी न हो, और साथ में या तो टाइमर चालू हो या किसान बटन दबाए।' },
        inputs: [
          { label: { en: 'Tank full', hi: 'टंकी भरी' } },
          { label: { en: 'Timer on', hi: 'टाइमर चालू' } },
          { label: { en: 'Button', hi: 'बटन दबा' } }
        ],
        out: { en: 'Pump motor', hi: 'पंप मोटर' },
        fix: { en: 'The designer wired the button into the OR gate after the “tank not full” check, so pressing the button skips that check. The OR must come first: motor = NOT full AND (timer OR button).', hi: 'डिज़ाइनर ने बटन को “टंकी भरी नहीं” वाली जाँच के बाद OR गेट में जोड़ दिया, इसलिए बटन दबाने पर वह जाँच छूट जाती है। OR पहले आना चाहिए: मोटर = टंकी भरी नहीं AND (टाइमर OR बटन)।' }
      },
      fx: { win: { quality: 2 }, lose: { quality: -1, time: -1 } },
      real: {
        en: 'Verification engineers check a design against its specification, case by case. Real chips have far too many input combinations to try by hand, so engineers write automated tests and also use “formal” tools that check every case mathematically.',
        hi: 'वेरिफ़िकेशन इंजीनियर डिज़ाइन को उसके स्पेसिफ़िकेशन से एक-एक केस करके जाँचते हैं। असली चिप में इनपुट जोड़ियाँ इतनी ज़्यादा होती हैं कि हाथ से नहीं जाँची जा सकतीं, इसलिए इंजीनियर स्वचालित टेस्ट लिखते हैं और ऐसे “फ़ॉर्मल” टूल भी इस्तेमाल करते हैं जो हर केस गणित से जाँचते हैं।'
      },
      check: 'ok',
      next: [{ if: 'hidden', go: 'b2' }, { go: 'b1' }]
    },

    b1: {
      type: 'choice', time: '14:00',
      place: { en: 'Design team area', hi: 'डिज़ाइन टीम का हिस्सा' },
      text: {
        en: 'The pump-block bug explains both failing tests. The block was written by Venkat, a senior designer with 15 years’ experience. The deadline has everyone on edge, and Venkat has been snapping at people all week.',
        hi: 'पंप-ब्लॉक का बग दोनों फ़ेल टेस्ट की वजह समझा देता है। यह ब्लॉक वेंकट ने लिखा था, 15 साल के अनुभव वाले सीनियर डिज़ाइनर। डेडलाइन से सब तनाव में हैं, और वेंकट पूरे हफ़्ते लोगों पर झुँझलाते रहे हैं।'
      },
      choices: [
        {
          label: { en: 'File a clear bug report with the failing inputs, the waveform and the line of the spec, then walk over and show him.', hi: 'फ़ेल होने वाले इनपुट, वेवफ़ॉर्म और स्पेसिफ़िकेशन की लाइन के साथ साफ़ बग रिपोर्ट दर्ज करो, फिर उनके पास जाकर दिखाओ।' },
          fx: { team: 2, quality: 1 }, pro: true,
          out: {
            en: 'Venkat reads it, goes quiet, then laughs. “Good catch. That would have flooded someone’s field.” He fixes it in twenty minutes and asks you to review his fix.',
            hi: 'वेंकट पढ़ते हैं, चुप हो जाते हैं, फिर हँस पड़ते हैं। “बढ़िया पकड़ा। इससे किसी का खेत डूब जाता।” वे बीस मिनट में उसे ठीक कर देते हैं और आपसे अपने सुधार की समीक्षा करने को कहते हैं।'
          },
          real: {
            en: 'Bug reports with exact steps to reproduce get fixed fast. Good verification engineers criticise the design, never the designer.',
            hi: 'दोहराने के ठीक-ठीक तरीक़े वाली बग रिपोर्ट जल्दी ठीक होती हैं। अच्छे वेरिफ़िकेशन इंजीनियर डिज़ाइन की आलोचना करते हैं, डिज़ाइनर की कभी नहीं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Post in the team group: “Senior designer’s block is broken. Again.”', hi: 'टीम ग्रुप में लिखो: “सीनियर डिज़ाइनर का ब्लॉक फिर टूटा है।”' },
          fx: { team: -2, quality: 1 },
          out: {
            en: 'The bug gets fixed, but Venkat stops answering your messages. For the next two days, every question you ask him takes hours.',
            hi: 'बग ठीक हो जाता है, पर वेंकट आपके मैसेज का जवाब देना बंद कर देते हैं। अगले दो दिन उनसे पूछे गए हर सवाल में घंटों लगते हैं।'
          },
          real: {
            en: 'A chip is built by dozens or hundreds of engineers together. Public blame makes people hide problems, which is the worst thing that can happen on a chip project.',
            hi: 'एक चिप दर्जनों या सैकड़ों इंजीनियर मिलकर बनाते हैं। सबके सामने दोष देने से लोग समस्याएँ छिपाने लगते हैं, जो चिप प्रोजेक्ट में सबसे बुरी बात है।'
          },
          check: 'varies'
        },
        {
          label: { en: 'Quietly fix it yourself in his code. It’s faster.', hi: 'चुपचाप उनके कोड में ख़ुद ठीक कर दो। जल्दी होगा।' },
          fx: { time: 1, team: -1, quality: -2 },
          out: {
            en: 'Your fix passes your test but breaks a timing rule you didn’t know about. Venkat finds it the next morning: “Who changed my block?”',
            hi: 'आपका सुधार आपका टेस्ट पास कर लेता है, पर एक टाइमिंग नियम तोड़ देता है जिसके बारे में आपको पता नहीं था। अगली सुबह वेंकट पकड़ लेते हैं: “मेरा ब्लॉक किसने बदला?”'
          },
          real: {
            en: 'In real projects every change goes through version control and a review by the block’s owner. Untracked changes are a common source of new bugs.',
            hi: 'असली प्रोजेक्ट में हर बदलाव वर्ज़न कंट्रोल और ब्लॉक के मालिक की समीक्षा से गुज़रता है। बिना रिकॉर्ड के बदलाव नए बगों की आम वजह हैं।'
          },
          check: 'ok'
        }
      ],
      next: 'c'
    },

    b2: {
      type: 'choice', time: '14:00',
      place: { en: 'Shalini’s desk', hi: 'शालिनी की डेस्क' },
      text: {
        en: 'Shalini frowns at her screen. “This pump-block bug? This morning’s overnight run caught it too. Two failing tests. Why does your report say everything passed?”',
        hi: 'शालिनी अपनी स्क्रीन देखकर भौंहें सिकोड़ती हैं। “यह पंप-ब्लॉक वाला बग? आज सुबह रात भर वाले रन ने भी इसे पकड़ा था। दो फ़ेल टेस्ट। तुम्हारी रिपोर्ट में सब पास क्यों लिखा है?”'
      },
      choices: [
        {
          label: { en: 'Own it: “I reran them until they passed. That was wrong.” Then add both tests to the must-pass list.', hi: 'ज़िम्मेदारी लो: “मैंने उन्हें पास होने तक दोबारा चलाया। वह ग़लत था।” फिर दोनों टेस्ट को “पास होना ज़रूरी” वाली सूची में डालो।' },
          fx: { quality: 2, team: 1 }, pro: true,
          out: {
            en: 'Shalini nods slowly. “Everyone does that once. Only once.” She asks you to give the new hires a five-minute talk on random seeds.',
            hi: 'शालिनी धीरे से सिर हिलाती हैं। “हर कोई ऐसा एक बार करता है। बस एक बार।” वे आपसे नए लोगों को रैंडम सीड पर पाँच मिनट की बात बताने को कहती हैं।'
          },
          real: {
            en: 'An honest status report matters more than a perfect-looking one. Before tape-out, chip teams agree “sign-off” rules, such as which tests must pass and how much of the design the tests have covered.',
            hi: 'ईमानदार स्टेटस रिपोर्ट, बढ़िया दिखने वाली रिपोर्ट से ज़्यादा मायने रखती है। टेप-आउट से पहले चिप टीमें “साइन-ऑफ़” नियम तय करती हैं, जैसे कौन-से टेस्ट पास होने ज़रूरी हैं और टेस्ट ने डिज़ाइन का कितना हिस्सा जाँचा।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Blame the tool: “The simulator must be flaky.”', hi: 'टूल पर दोष डालो: “सिम्युलेटर में ही गड़बड़ होगी।”' },
          fx: { team: -2, quality: -1 },
          out: {
            en: 'Shalini reruns the test with the original seed. It fails every time. “The tool is fine,” she says, and from now on she double-checks all your reports.',
            hi: 'शालिनी मूल सीड से टेस्ट दोबारा चलाती हैं। वह हर बार फ़ेल होता है। “टूल ठीक है,” वे कहती हैं, और अब से आपकी हर रिपोर्ट दोबारा जाँचती हैं।'
          },
          real: {
            en: 'Given the same design, test and seed, a simulator gives the same result every time. “The tool is broken” is rarely the answer.',
            hi: 'वही डिज़ाइन, टेस्ट और सीड देने पर सिम्युलेटर हर बार वही नतीजा देता है। “टूल ख़राब है” शायद ही कभी सही जवाब होता है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Say Rahul told you to rerun them.', hi: 'कह दो कि राहुल ने दोबारा चलाने को कहा था।' },
          fx: { team: -2 },
          out: {
            en: '“You signed the report, not Rahul,” says Shalini. Rahul hears about it before lunch.',
            hi: '“रिपोर्ट पर दस्तख़त तुमने किए, राहुल ने नहीं,” शालिनी कहती हैं। दोपहर के खाने से पहले राहुल तक बात पहुँच जाती है।'
          },
          real: {
            en: 'Whoever signs a report owns it. In engineering teams, passing the blame damages trust far more than the original mistake.',
            hi: 'जो रिपोर्ट पर दस्तख़त करता है, वही उसका ज़िम्मेदार है। इंजीनियरिंग टीमों में दोष दूसरे पर डालना, मूल ग़लती से कहीं ज़्यादा भरोसा तोड़ता है।'
          },
          check: 'varies'
        }
      ],
      next: 'c'
    },

    c: {
      type: 'choice', time: '18:30',
      place: { en: 'Project review', hi: 'प्रोजेक्ट समीक्षा' },
      text: {
        en: 'The fix is in. But a full regression run takes 30 hours, and tape-out is in two days. The project manager asks: “Can we skip the full run and only retest the pump block? The fab slot is booked, and missing it costs weeks.”',
        hi: 'सुधार हो गया। पर पूरा रिग्रेशन रन 30 घंटे लेता है, और टेप-आउट दो दिन में है। प्रोजेक्ट मैनेजर पूछते हैं: “क्या हम पूरा रन छोड़कर सिर्फ़ पंप ब्लॉक दोबारा जाँच लें? फ़ैब का स्लॉट बुक है, और वह छूटा तो हफ़्तों की देरी।”'
      },
      choices: [
        {
          label: { en: 'Propose a plan: run the most important tests first, spread the full run across extra servers, and tape out only if everything passes.', hi: 'योजना रखो: सबसे ज़रूरी टेस्ट पहले चलाओ, पूरा रन अतिरिक्त सर्वरों पर बाँटो, और सब पास हो तभी टेप-आउट करो।' },
          fx: { quality: 1, time: 2, team: 1 }, pro: true,
          out: {
            en: 'The manager borrows 200 servers from another team. The full run finishes in 14 hours: all green. SURYA tapes out on time.',
            hi: 'मैनेजर दूसरी टीम से 200 सर्वर उधार लेते हैं। पूरा रन 14 घंटे में ख़त्म: सब हरा। SURYA समय पर टेप-आउट होती है।'
          },
          real: {
            en: 'Teams speed up verification with more computing power and smart test priorities. Skipping checks to hit a date is how bugs reach customers.',
            hi: 'टीमें ज़्यादा कंप्यूटिंग ताक़त और टेस्ट की समझदार प्राथमिकता से वेरिफ़िकेशन तेज़ करती हैं। तारीख़ पकड़ने के लिए जाँच छोड़ना ही वह रास्ता है जिससे बग ग्राहकों तक पहुँचते हैं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Skip the full run. The fix was tiny.', hi: 'पूरा रन छोड़ दो। सुधार बहुत छोटा था।' },
          fx: { time: 2, quality: -2 },
          out: {
            en: 'SURYA tapes out on schedule. Three months later the first chips arrive, and a different block, accidentally touched by the fix, doesn’t work.',
            hi: 'SURYA तय समय पर टेप-आउट होती है। तीन महीने बाद पहली चिपें आती हैं, और एक दूसरा ब्लॉक, जिसे सुधार ने ग़लती से छू दिया था, काम नहीं करता।'
          },
          real: {
            en: 'Small fixes can have side effects elsewhere, which is why full “regression” testing exists. A bug found after manufacturing can mean new masks for the fab, costing crores of rupees and months of delay; the cost depends on the technology.',
            hi: 'छोटे सुधार कहीं और असर डाल सकते हैं, इसीलिए पूरा “रिग्रेशन” टेस्ट होता है। बनने के बाद मिला बग फ़ैब के लिए नए मास्क माँग सकता है, जिसमें करोड़ों रुपये और महीनों की देरी लगती है; लागत तकनीक पर निर्भर है।'
          },
          check: 'varies'
        },
        {
          label: { en: 'Insist on delaying tape-out by a month, to be completely sure.', hi: 'पूरी तरह पक्का होने के लिए टेप-आउट एक महीना टालने पर अड़ जाओ।' },
          fx: { time: -3, quality: 1 },
          out: {
            en: 'The fab slot is lost, and the next one is six weeks away. The pump company, your customer, starts talking to another chip supplier.',
            hi: 'फ़ैब का स्लॉट चला जाता है, और अगला छह हफ़्ते बाद है। पंप कंपनी, आपकी ग्राहक, दूसरे चिप सप्लायर से बात करने लगती है।'
          },
          real: {
            en: 'No chip is ever “completely” verified. The skill is knowing when the evidence is strong enough, using agreed sign-off rules.',
            hi: 'कोई भी चिप कभी “पूरी तरह” जाँची नहीं जाती। हुनर यह जानना है कि सबूत कब काफ़ी मज़बूत है, तय साइन-ऑफ़ नियमों के आधार पर।'
          },
          check: 'ok'
        }
      ],
      next: 'end'
    }
  },

  endings: [
    {
      id: 'respin', mood: 'low', if: { stat: 'quality', lte: 3 },
      title: { en: 'Back to the Fab', hi: 'फिर से फ़ैब' },
      text: {
        en: 'The chips came back from the fab with a bug inside. There’s no “update” button for silicon: fixing it means new masks, months of delay and a very expensive lesson.',
        hi: 'फ़ैब से चिपें अंदर एक बग के साथ लौटीं। सिलिकॉन के लिए कोई “अपडेट” बटन नहीं: सुधार का मतलब नए मास्क, महीनों की देरी और बहुत महँगा सबक़।'
      }
    },
    {
      id: 'late', mood: 'low', if: { stat: 'time', lte: 3 },
      title: { en: 'Missed the Slot', hi: 'स्लॉट छूट गया' },
      text: {
        en: 'Careful work, but the schedule slipped. In the chip business, being late can cost you the customer, even with a perfect design.',
        hi: 'काम सावधानी से हुआ, पर समय फिसल गया। चिप के कारोबार में देर होने से ग्राहक जा सकता है, डिज़ाइन चाहे कितना भी बढ़िया हो।'
      }
    },
    {
      id: 'silicon', mood: 'best', if: { stat: '*', gte: 21 },
      title: { en: 'First Silicon Works!', hi: 'पहली चिप चल पड़ी!' },
      text: {
        en: 'Three months later the first chips arrive. You power one up, and in a test field a solar pump hums into life. The bug you caught is not inside a single one of them.',
        hi: 'तीन महीने बाद पहली चिपें आती हैं। आप एक को चालू करते हैं, और एक परीक्षण खेत में सोलर पंप गुनगुनाते हुए चल पड़ता है। आपका पकड़ा हुआ बग उनमें से किसी एक में भी नहीं है।'
      }
    },
    {
      id: 'grind', mood: 'mid',
      title: { en: 'Regression Running', hi: 'टेस्ट अब भी चल रहे हैं' },
      text: {
        en: 'Some good catches, some shortcuts. The servers hum through the night, and so does your to-do list.',
        hi: 'कुछ अच्छी पकड़, कुछ शॉर्टकट। सर्वर रात भर चलते रहते हैं, और आपकी कामों की सूची भी।'
      }
    }
  ],

  report: {
    pathShort: { en: 'Class 11–12 PCM → JEE Main / state CET → B.Tech in Electronics (ECE/EEE) → learn Verilog and verification → chip design job (optional: GATE → M.Tech in VLSI)', hi: 'कक्षा 11–12 PCM → JEE Main / राज्य CET → इलेक्ट्रॉनिक्स (ECE/EEE) में B.Tech → Verilog और वेरिफ़िकेशन सीखें → चिप डिज़ाइन की नौकरी (वैकल्पिक: GATE → VLSI में M.Tech)' },
    salary: [
      {
        level: { en: 'Fresher design or verification engineer', hi: 'फ़्रेशर डिज़ाइन या वेरिफ़िकेशन इंजीनियर' },
        range: { en: '₹4–7 lakh / year', hi: '₹4–7 लाख / साल' },
        note: { en: 'Big product companies can pay much more; small service firms often pay less. Sources disagree.', hi: 'बड़ी प्रोडक्ट कंपनियाँ कहीं ज़्यादा दे सकती हैं; छोटी सर्विस कंपनियाँ अक्सर कम। स्रोतों में मतभेद है।' },
        check: 'varies'
      },
      {
        level: { en: '2–5 years’ experience', hi: '2–5 साल का अनुभव' },
        range: { en: '₹7–15 lakh / year', hi: '₹7–15 लाख / साल' },
        note: { en: 'Verification and physical design skills are in demand.', hi: 'वेरिफ़िकेशन और फ़िज़िकल डिज़ाइन के हुनर की माँग है।' },
        check: 'varies'
      },
      {
        level: { en: '8+ years, senior or lead engineer', hi: '8+ साल, सीनियर या लीड इंजीनियर' },
        range: { en: '₹18–35 lakh+ / year', hi: '₹18–35 लाख+ / साल' },
        note: { en: 'Top product companies and chip architects can earn far more. Few reliable surveys.', hi: 'बड़ी प्रोडक्ट कंपनियाँ और चिप आर्किटेक्ट इससे कहीं ज़्यादा कमा सकते हैं। भरोसेमंद सर्वे कम हैं।' },
        check: 'unsure'
      }
    ],
    roadmap: [
      {
        when: { en: 'Now · Class 10', hi: 'अभी · कक्षा 10' },
        title: { en: 'Choose PCM', hi: 'PCM चुनें' },
        text: { en: 'Electronics engineering needs Physics and Maths in Class 11–12. Enjoy puzzles and logic? That is the heart of this job.', hi: 'इलेक्ट्रॉनिक्स इंजीनियरिंग के लिए कक्षा 11–12 में भौतिकी और गणित चाहिए। पहेलियाँ और तर्क पसंद हैं? यही इस काम का दिल है।' },
        check: 'ok'
      },
      {
        when: { en: 'Class 12', hi: 'कक्षा 12' },
        title: { en: 'JEE Main or your state CET', hi: 'JEE Main या अपने राज्य का CET' },
        text: { en: 'These lead to a B.Tech in Electronics & Communication (ECE) or Electrical & Electronics (EEE). Government and private colleges across India offer them.', hi: 'इनसे इलेक्ट्रॉनिक्स एंड कम्युनिकेशन (ECE) या इलेक्ट्रिकल एंड इलेक्ट्रॉनिक्स (EEE) में B.Tech मिलता है। पूरे भारत में सरकारी और निजी कॉलेज ये पढ़ाते हैं।' },
        check: 'ok'
      },
      {
        when: { en: 'B.Tech · 4 years', hi: 'B.Tech · 4 साल' },
        title: { en: 'Learn digital design and Verilog', hi: 'डिजिटल डिज़ाइन और Verilog सीखें' },
        text: { en: 'Logic gates, digital electronics and hardware languages such as Verilog and SystemVerilog. Build small projects on a low-cost FPGA board.', hi: 'लॉजिक गेट, डिजिटल इलेक्ट्रॉनिक्स और Verilog व SystemVerilog जैसी हार्डवेयर भाषाएँ। कम क़ीमत वाले FPGA बोर्ड पर छोटे प्रोजेक्ट बनाइए।' },
        check: 'ok'
      },
      {
        when: { en: 'In college', hi: 'कॉलेज में' },
        title: { en: 'Chips to Startup (C2S)', hi: 'चिप्स टू स्टार्टअप (C2S)' },
        text: { en: 'A Government of India programme (MeitY) that aims to train 85,000 chip design engineers, with training and design tools at hundreds of colleges. Ask whether your college takes part.', hi: 'भारत सरकार (MeitY) का कार्यक्रम, जिसका लक्ष्य 85,000 चिप डिज़ाइन इंजीनियर तैयार करना है, सैकड़ों कॉलेजों में ट्रेनिंग और डिज़ाइन टूल के साथ। पूछिए कि क्या आपका कॉलेज इसमें शामिल है।' },
        check: 'varies'
      },
      {
        when: { en: 'Optional · 2 years', hi: 'वैकल्पिक · 2 साल' },
        title: { en: 'GATE → M.Tech in VLSI', hi: 'GATE → VLSI में M.Tech' },
        text: { en: 'Helps for core design roles. IITs, NITs and other institutes offer M.Tech courses in VLSI and microelectronics.', hi: 'कोर डिज़ाइन भूमिकाओं में मदद करता है। IIT, NIT और दूसरे संस्थान VLSI और माइक्रोइलेक्ट्रॉनिक्स में M.Tech कराते हैं।' },
        check: 'ok'
      },
      {
        when: { en: 'First job', hi: 'पहली नौकरी' },
        title: { en: 'Join a chip design team', hi: 'चिप डिज़ाइन टीम से जुड़ें' },
        text: { en: 'Mostly in Bengaluru, Hyderabad and Noida. Common roles: design, verification, physical design and analog layout.', hi: 'ज़्यादातर बेंगलुरु, हैदराबाद और नोएडा में। आम भूमिकाएँ: डिज़ाइन, वेरिफ़िकेशन, फ़िज़िकल डिज़ाइन और एनालॉग लेआउट।' },
        check: 'varies'
      }
    ],
    good: [
      { en: 'India is building its chip industry, with government support through the India Semiconductor Mission.', hi: 'भारत इंडिया सेमीकंडक्टर मिशन के ज़रिए सरकारी मदद से अपना चिप उद्योग खड़ा कर रहा है।' },
      { en: 'Pay grows fast with skill, and your skills are valued worldwide.', hi: 'हुनर के साथ वेतन तेज़ी से बढ़ता है, और आपका हुनर दुनिया भर में क़ीमती है।' },
      { en: 'What you build ends up in phones, cars, pumps and satellites.', hi: 'आप जो बनाते हैं वह फ़ोन, गाड़ियों, पंपों और उपग्रहों में पहुँचता है।' }
    ],
    hard: [
      { en: 'Long hours before tape-out deadlines.', hi: 'टेप-आउट की डेडलाइन से पहले लंबे घंटे।' },
      { en: 'Tools change constantly; you never stop learning.', hi: 'टूल लगातार बदलते हैं; सीखना कभी नहीं रुकता।' },
      { en: 'Most jobs are in a few big cities.', hi: 'ज़्यादातर नौकरियाँ कुछ बड़े शहरों में हैं।' }
    ],
    startNow: [
      { en: 'Write a rule like “fan on if it’s hot AND someone is home” using AND, OR and NOT, then draw the gates.', hi: '“गर्मी हो AND कोई घर पर हो तो पंखा चालू” जैसा नियम AND, OR और NOT से लिखिए, फिर गेट बनाइए।' },
      { en: 'Try a free online logic-gate simulator and build a circuit that adds two 1-bit numbers (a half adder).', hi: 'कोई मुफ़्त ऑनलाइन लॉजिक-गेट सिम्युलेटर आज़माइए और दो 1-बिट संख्याएँ जोड़ने वाला सर्किट (हाफ़ ऐडर) बनाइए।' },
      { en: 'With an adult’s permission, open an old remote or toy, find the chips and look up their part numbers online.', hi: 'किसी बड़े की अनुमति से एक पुराना रिमोट या खिलौना खोलिए, उसकी चिपें खोजिए और उनके पार्ट नंबर ऑनलाइन देखिए।' }
    ],
    related: ['sound-engineer', 'actuary'],
    alsoTry: [
      { en: 'Embedded systems engineer', hi: 'एम्बेडेड सिस्टम इंजीनियर' },
      { en: 'PCB design engineer', hi: 'PCB डिज़ाइन इंजीनियर' },
      { en: 'Semiconductor fab technician', hi: 'सेमीकंडक्टर फ़ैब टेक्नीशियन' },
      { en: 'Electronics test engineer', hi: 'इलेक्ट्रॉनिक्स टेस्ट इंजीनियर' }
    ],
    sources: [
      { label: { en: 'PIB backgrounder: India’s semiconductor push and Chips to Startup', hi: 'PIB पृष्ठभूमि: भारत की सेमीकंडक्टर पहल और चिप्स टू स्टार्टअप' }, url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2211220', check: 'ok' },
      { label: { en: 'Digital India: Chips to Startup progress towards 85,000 engineers', hi: 'डिजिटल इंडिया: 85,000 इंजीनियरों के लक्ष्य की ओर चिप्स टू स्टार्टअप की प्रगति' }, url: 'https://www.digitalindia.gov.in/press_release/under-chips-to-startups-c2s-india-made-significant-progress-towards-its-target-of-training-85000-semiconductor-engineers/', check: 'ok' },
      { label: { en: 'Futurense: VLSI engineer pay by experience (2026)', hi: 'Futurense: अनुभव के हिसाब से VLSI इंजीनियर वेतन (2026)' }, url: 'https://futurense.com/blog/vlsi-engineer-salary-in-india', check: 'varies' },
      { label: { en: 'AmbitionBox: VLSI verification engineer salaries', hi: 'AmbitionBox: VLSI वेरिफ़िकेशन इंजीनियर वेतन' }, url: 'https://ambitionbox.com/profile/vlsi-verification-engineer-salary', check: 'varies' },
      { label: { en: 'Payscale: design verification engineer salaries in India', hi: 'Payscale: भारत में डिज़ाइन वेरिफ़िकेशन इंजीनियर वेतन' }, url: 'https://payscale.com/research/IN/Job=Design_Verification_Engineer/Salary', check: 'varies' }
    ]
  }
});

/* Forensic Accountant. Researched and fact-checked 2026-12-09. Kisan Seeds Ltd, its vendors and every person here are fictional. */
EkDin.add({
  id: 'forensic-accountant',
  theme: '#b0472a',
  scene: 'ledger',
  cardHour: 11,
  title: { en: 'Forensic Accountant', hi: 'फ़ॉरेंसिक अकाउंटेंट' },
  hook: { en: 'Somebody is stealing from a seed company. The proof is hiding in 10,000 rows of numbers.', hi: 'कोई एक बीज कंपनी से चोरी कर रहा है। सबूत 10,000 पंक्तियों के आँकड़ों में छिपा है।' },
  persona: { en: 'You are Rohan Verma, 29, a chartered accountant on the forensic team of an audit firm in Indore.', hi: 'आप हैं रोहन वर्मा, 29 साल, इंदौर की एक ऑडिट फ़र्म की फ़ॉरेंसिक टीम में चार्टर्ड अकाउंटेंट।' },
  streams: ['commerce', 'pcm', 'pcb', 'arts'],
  facts: {
    stream: { en: 'Commerce (any stream allowed)', hi: 'कॉमर्स (कोई भी स्ट्रीम चलेगी)' },
    exam: { en: 'CA Foundation', hi: 'CA फ़ाउंडेशन' },
    years: { en: '~5 yrs (CA) + forensic course', hi: '~5 साल (CA) + फ़ॉरेंसिक कोर्स' },
    start: { en: '₹65k–1 lakh / month (as a CA)', hi: '₹65 हज़ार–1 लाख / माह (CA बनने पर)' }
  },
  stats: [
    { id: 'evidence', icon: 'search', label: { en: 'Evidence', hi: 'सबूत' } },
    { id: 'integrity', icon: 'scale', label: { en: 'Integrity', hi: 'ईमानदारी' } },
    { id: 'time', icon: 'clock', label: { en: 'On schedule', hi: 'समय पर काम' } }
  ],
  start: 'intro',
  nodes: {
    intro: {
      type: 'scene', time: '09:00',
      place: { en: 'Kisan Seeds Ltd, Indore', hi: 'किसान सीड्स लिमिटेड, इंदौर' },
      text: {
        en: 'Kisan Seeds sells seeds to 40,000 farmers. Purchases have jumped 30% this year, but sales haven’t. Last week, an anonymous email reached the board’s audit committee: “Check the purchase department.” The committee has hired your firm. They want a first report by tonight.',
        hi: 'किसान सीड्स 40,000 किसानों को बीज बेचती है। इस साल ख़रीद 30% बढ़ गई है, पर बिक्री नहीं। पिछले हफ़्ते बोर्ड की ऑडिट कमेटी को एक गुमनाम ईमेल मिला: “ख़रीद विभाग को जाँचो।” कमेटी ने आपकी फ़र्म को बुलाया है। उन्हें आज रात तक पहली रिपोर्ट चाहिए।'
      },
      next: 'a'
    },

    a: {
      type: 'choice', time: '09:30',
      place: { en: 'Borrowed meeting room, 2nd floor', hi: 'दूसरी मंज़िल का एक मीटिंग रूम' },
      text: {
        en: 'You have a laptop, a desk and permission from the audit committee. Purchase manager P. Jain waves at you from across the corridor. Where do you start?',
        hi: 'आपके पास एक लैपटॉप, एक मेज़ और ऑडिट कमेटी की अनुमति है। गलियारे के उस पार से ख़रीद प्रबंधक पी. जैन हाथ हिलाते हैं। आप शुरुआत कहाँ से करेंगे?'
      },
      choices: [
        {
          label: { en: 'Quietly make a secure copy of the accounts and the purchase team’s emails before anyone knows what you’re looking at.', hi: 'किसी को पता चले, उससे पहले चुपचाप खातों और ख़रीद टीम के ईमेल की सुरक्षित कॉपी बना लो।' },
          fx: { evidence: 2, integrity: 1 }, pro: true,
          out: {
            en: 'With the IT head, you copy the accounting data and mailboxes onto a sealed drive and note the time. Nobody else knows what you’re looking for.',
            hi: 'IT प्रमुख के साथ मिलकर आप खातों का डेटा और मेलबॉक्स एक सील ड्राइव पर कॉपी करते हैं और समय लिख लेते हैं। किसी और को नहीं पता कि आप क्या खोज रहे हैं।'
          },
          real: {
            en: 'Investigators secure the data first, so nothing can be changed or deleted later. Tip-offs like this email are how most frauds are found: 43% of cases in a global study of occupational fraud (ACFE, 2024).',
            hi: 'जाँचकर्ता सबसे पहले डेटा सुरक्षित करते हैं, ताकि बाद में कुछ बदला या मिटाया न जा सके। ज़्यादातर धोखाधड़ी ऐसी ही सूचनाओं से पकड़ी जाती है: एक वैश्विक अध्ययन में 43% मामले (ACFE, 2024)।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Go straight to Mr Jain and ask him to explain the rise in purchases.', hi: 'सीधे जैन साहब के पास जाओ और ख़रीद बढ़ने का कारण पूछो।' },
          fx: { evidence: -2 }, set: 'tipped',
          out: {
            en: 'He is polite and very helpful. That evening, the IT team notices that 200 emails have been deleted from his mailbox.',
            hi: 'वे विनम्र हैं और बहुत मदद करते हैं। उसी शाम IT टीम देखती है कि उनके मेलबॉक्स से 200 ईमेल मिटा दिए गए हैं।'
          },
          real: {
            en: 'Talking to people who might be involved usually comes last, after documents are secured. Otherwise, evidence can disappear.',
            hi: 'जिन लोगों के शामिल होने का शक हो, उनसे बात आमतौर पर सबसे आख़िर में होती है, दस्तावेज़ सुरक्षित होने के बाद। वरना सबूत ग़ायब हो सकते हैं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Ask the finance team to send you the files they think are relevant.', hi: 'फ़ाइनेंस टीम से कहो कि जो फ़ाइलें उन्हें ज़रूरी लगें, भेज दें।' },
          fx: { evidence: -1, time: 1 },
          out: {
            en: 'A neat folder arrives in an hour. It’s tidy and complete-looking, and it’s missing the vendor payments from January.',
            hi: 'एक घंटे में एक साफ़-सुथरा फ़ोल्डर आ जाता है। देखने में पूरा लगता है, पर उसमें जनवरी के वेंडर भुगतान नहीं हैं।'
          },
          real: {
            en: 'Investigators take data directly from the systems. A set of files chosen by others, even with good intentions, can leave out exactly what matters.',
            hi: 'जाँचकर्ता डेटा सीधे सिस्टम से लेते हैं। दूसरों की चुनी हुई फ़ाइलें, अच्छे इरादे से भी, ठीक वही छोड़ सकती हैं जो सबसे ज़रूरी है।'
          },
          check: 'ok'
        }
      ],
      next: 'task'
    },

    task: {
      type: 'task', widget: 'ledger', time: '11:30',
      place: { en: 'Purchase ledger, January', hi: 'ख़रीद खाता, जनवरी' },
      text: {
        en: 'Here are eight January payments from the purchase ledger. Three of them have classic red flags. Tap the three you would investigate first.',
        hi: 'ये ख़रीद खाते से जनवरी के आठ भुगतान हैं। इनमें से तीन में जाने-पहचाने ख़तरे के संकेत हैं। जिन तीन की जाँच आप सबसे पहले करेंगे, उन पर टैप करें।'
      },
      data: {
        rows: [
          { date: { en: '3 Jan', hi: '3 जन.' }, vendor: { en: 'Malwa Fertilisers', hi: 'मालवा फ़र्टिलाइज़र्स' }, amount: '₹1,24,500', inv: 'MF-5521', by: { en: 'R. Mehta (CFO)', hi: 'आर. मेहता (CFO)' }, flag: false,
            why: { en: 'A regular supplier, approved by the CFO as the rule requires.', hi: 'नियमित सप्लायर, नियम के अनुसार CFO की मंज़ूरी।' } },
          { date: { en: '9 Jan', hi: '9 जन.' }, vendor: { en: 'Shree Agro Traders', hi: 'श्री एग्रो ट्रेडर्स' }, amount: '₹49,800', inv: 'SAT-0457', by: { en: 'P. Jain', hi: 'पी. जैन' }, flag: true,
            why: { en: 'Just ₹200 under the ₹50,000 limit, so it skipped the CFO’s approval. Amounts sized to dodge a check are a classic warning sign.', hi: '₹50,000 की सीमा से सिर्फ़ ₹200 कम, इसलिए CFO की मंज़ूरी से बच गया। जाँच से बचने के लिए तय की गई रक़म एक जाना-पहचाना चेतावनी संकेत है।' } },
          { date: { en: '12 Jan', hi: '12 जन.' }, vendor: { en: 'Narmada Transport', hi: 'नर्मदा ट्रांसपोर्ट' }, amount: '₹18,200', inv: 'NT-2231', by: { en: 'A. Sharma', hi: 'ए. शर्मा' }, flag: false,
            why: { en: 'A normal transport bill. (But watch for this invoice number again…)', hi: 'सामान्य परिवहन बिल। (पर यह बिल नंबर दोबारा दिखे तो ध्यान दें…)' } },
          { date: { en: '15 Jan', hi: '15 जन.' }, vendor: { en: 'Indore Packaging Co.', hi: 'इंदौर पैकेजिंग कं.' }, amount: '₹76,000', inv: 'IPC-8810', by: { en: 'R. Mehta (CFO)', hi: 'आर. मेहता (CFO)' }, flag: false,
            why: { en: 'Above ₹50,000 and correctly approved by the CFO.', hi: '₹50,000 से ज़्यादा और सही तरीक़े से CFO की मंज़ूरी।' } },
          { date: { en: '19 Jan', hi: '19 जन.' }, vendor: { en: 'Narmada Transport', hi: 'नर्मदा ट्रांसपोर्ट' }, amount: '₹18,200', inv: 'NT-2231', by: { en: 'P. Jain', hi: 'पी. जैन' }, flag: true,
            why: { en: 'Same vendor, same amount, same invoice number as 12 January. The bill has been paid twice.', hi: 'वही वेंडर, वही रक़म, वही बिल नंबर जो 12 जनवरी को था। बिल का दो बार भुगतान हुआ है।' } },
          { date: { en: '22 Jan', hi: '22 जन.' }, vendor: { en: 'Malwa Fertilisers', hi: 'मालवा फ़र्टिलाइज़र्स' }, amount: '₹98,000', inv: 'MF-5590', by: { en: 'R. Mehta (CFO)', hi: 'आर. मेहता (CFO)' }, flag: false,
            why: { en: 'A regular supplier with the right approval.', hi: 'नियमित सप्लायर, सही मंज़ूरी के साथ।' } },
          { date: { en: '26 Jan', hi: '26 जन.' }, vendor: { en: 'R.K. Enterprises', hi: 'आर.के. एंटरप्राइज़ेज़' }, amount: '₹40,000', inv: '0001', by: { en: 'P. Jain', hi: 'पी. जैन' }, flag: true,
            why: { en: 'Paid on Republic Day, when the office was closed. Invoice number 0001 means a brand-new vendor, and the amount is suspiciously round.', hi: 'गणतंत्र दिवस पर भुगतान, जब दफ़्तर बंद था। बिल नंबर 0001 यानी बिल्कुल नया वेंडर, और रक़म संदिग्ध रूप से गोल है।' } },
          { date: { en: '30 Jan', hi: '30 जन.' }, vendor: { en: 'Bharat Seed Testing Lab', hi: 'भारत सीड टेस्टिंग लैब' }, amount: '₹32,750', inv: 'BSL-3307', by: { en: 'A. Sharma', hi: 'ए. शर्मा' }, flag: false,
            why: { en: 'A routine seed quality test, with a normal-looking bill.', hi: 'बीज की गुणवत्ता की नियमित जाँच, सामान्य दिखने वाला बिल।' } }
        ]
      },
      fx: { win: { evidence: 2 }, lose: { evidence: -1, time: -1 } },
      real: {
        en: 'Forensic accountants look for patterns like amounts just under approval limits, duplicate invoices, brand-new vendors, round numbers and payments on holidays. Software can flag thousands of rows, but a person decides what is really suspicious.',
        hi: 'फ़ॉरेंसिक अकाउंटेंट ऐसे पैटर्न खोजते हैं: मंज़ूरी की सीमा से ठीक नीचे की रक़म, दोहराए गए बिल, बिल्कुल नए वेंडर, गोल रक़में और छुट्टी के दिन भुगतान। सॉफ़्टवेयर हज़ारों पंक्तियों पर निशान लगा सकता है, पर असली शक का फ़ैसला इंसान करता है।'
      },
      check: 'ok',
      next: [{ if: 'tipped', go: 'b2' }, { go: 'b1' }]
    },

    b1: {
      type: 'choice', time: '14:30',
      place: { en: 'Borrowed meeting room', hi: 'मीटिंग रूम' },
      text: {
        en: 'All three suspicious payments were approved by P. Jain. On the government’s GST portal, R.K. Enterprises’ address is a house in Vijay Nagar. The HR file shows Jain’s brother-in-law lives at the same address.',
        hi: 'तीनों संदिग्ध भुगतान पी. जैन ने मंज़ूर किए थे। सरकार के GST पोर्टल पर आर.के. एंटरप्राइज़ेज़ का पता विजय नगर का एक मकान है। HR फ़ाइल बताती है कि जैन के साले उसी पते पर रहते हैं।'
      },
      choices: [
        {
          label: { en: 'Keep digging: match bank accounts and documents, and record where every fact came from before telling anyone.', hi: 'और खोजो: बैंक खाते और दस्तावेज़ मिलाओ, और किसी को बताने से पहले हर तथ्य का स्रोत दर्ज करो।' },
          fx: { evidence: 2, integrity: 1, time: -1 }, pro: true,
          out: {
            en: 'By 5 pm you have a clear chain: the bank account that received ₹6.8 lakh over eight months belongs to the brother-in-law. Every step is backed by a document.',
            hi: 'शाम 5 बजे तक आपके पास साफ़ कड़ी है: आठ महीनों में ₹6.8 लाख पाने वाला बैंक खाता साले का है। हर क़दम के पीछे एक दस्तावेज़ है।'
          },
          real: {
            en: 'A forensic report may end up in court, so every finding must be traceable to its source. Investigators call this the evidence trail.',
            hi: 'फ़ॉरेंसिक रिपोर्ट अदालत तक जा सकती है, इसलिए हर नतीजे को उसके स्रोत तक जोड़ा जा सकना चाहिए। जाँचकर्ता इसे सबूतों की कड़ी कहते हैं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Confront Jain right now, in front of his team.', hi: 'जैन से अभी, उनकी टीम के सामने, सवाल करो।' },
          fx: { evidence: -2 },
          out: {
            en: 'Jain goes pale, denies everything and calls a lawyer. By evening, R.K. Enterprises’ phone number has stopped working.',
            hi: 'जैन का चेहरा उतर जाता है, वे सब कुछ नकारते हैं और वकील को फ़ोन करते हैं। शाम तक आर.के. एंटरप्राइज़ेज़ का फ़ोन नंबर बंद हो जाता है।'
          },
          real: {
            en: 'Interviews with a suspect are planned carefully, often with HR and lawyers, and usually happen after the evidence is secure.',
            hi: 'किसी संदिग्ध से बातचीत की योजना ध्यान से बनती है, अक्सर HR और वकीलों के साथ, और आमतौर पर सबूत सुरक्षित होने के बाद।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Call the managing director and say Jain is definitely guilty.', hi: 'मैनेजिंग डायरेक्टर को फ़ोन करो और कहो कि जैन पक्का दोषी है।' },
          fx: { integrity: -2, time: 1 },
          out: {
            en: 'The MD is shocked and asks, “Are you sure? Can you prove it?” Not yet. Your partner at the firm is not pleased.',
            hi: 'MD हैरान होकर पूछते हैं, “पक्का? साबित कर सकते हो?” अभी नहीं। आपकी फ़र्म के पार्टनर नाराज़ हैं।'
          },
          real: {
            en: 'Forensic accountants report facts and evidence. Deciding guilt is for the company’s disciplinary process and the courts. Accusing someone too early can also lead to a defamation case.',
            hi: 'फ़ॉरेंसिक अकाउंटेंट तथ्य और सबूत बताते हैं। दोष तय करना कंपनी की अनुशासन प्रक्रिया और अदालत का काम है। जल्दबाज़ी में आरोप लगाने से मानहानि का मुक़दमा भी हो सकता है।'
          },
          check: 'ok'
        }
      ],
      next: 'c'
    },

    b2: {
      type: 'choice', time: '14:30',
      place: { en: 'Office car park', hi: 'दफ़्तर की पार्किंग' },
      text: {
        en: 'Jain catches you by your car. He holds out a thick envelope. “₹2 lakh. Just write that it was an accounting error. Everyone makes mistakes, no?”',
        hi: 'जैन आपकी गाड़ी के पास आपको रोकते हैं। उनके हाथ में एक मोटा लिफ़ाफ़ा है। “₹2 लाख। बस लिख दो कि यह हिसाब की ग़लती थी। ग़लती तो सबसे होती है, है ना?”'
      },
      choices: [
        {
          label: { en: 'Refuse, write down exactly what he said and when, and report it to your firm and the audit committee.', hi: 'मना करो, उन्होंने जो कहा और कब कहा, ठीक-ठीक लिखो, और अपनी फ़र्म और ऑडिट कमेटी को बताओ।' },
          fx: { integrity: 2, evidence: 1 }, pro: true,
          out: {
            en: 'Your partner calls the audit committee chair within the hour. The bribe attempt becomes part of the case, and IT starts recovering the deleted emails from backup.',
            hi: 'आपके पार्टनर एक घंटे के भीतर ऑडिट कमेटी के अध्यक्ष को फ़ोन करते हैं। रिश्वत की कोशिश मामले का हिस्सा बन जाती है, और IT बैकअप से मिटाए गए ईमेल वापस लाने लगता है।'
          },
          real: {
            en: 'A bribe offer must be reported straight away. It is a crime, and it is also evidence. Professional ethics codes for accountants require independence and integrity.',
            hi: 'रिश्वत की पेशकश की सूचना तुरंत देनी होती है। यह अपराध है, और सबूत भी। अकाउंटेंट्स के पेशेवर आचार नियम स्वतंत्रता और ईमानदारी माँगते हैं।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Take it. Nobody will ever know.', hi: 'ले लो। किसी को कभी पता नहीं चलेगा।' },
          fx: { integrity: -4, time: 1 },
          out: {
            en: 'The envelope sits in your bag like a stone. You have just become part of the fraud you were hired to find.',
            hi: 'लिफ़ाफ़ा बैग में पत्थर की तरह पड़ा है। जिस धोखाधड़ी को पकड़ने आप आए थे, आप अब उसी का हिस्सा बन गए हैं।'
          },
          real: {
            en: 'Accepting a bribe is a crime and can end a chartered accountant’s career: the professional body can take away membership.',
            hi: 'रिश्वत लेना अपराध है और चार्टर्ड अकाउंटेंट का करियर ख़त्म कर सकता है: पेशेवर संस्था सदस्यता छीन सकती है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Refuse politely, and keep it to yourself to avoid drama.', hi: 'विनम्रता से मना करो, और झंझट से बचने के लिए किसी को मत बताओ।' },
          fx: { integrity: -1 },
          out: {
            en: 'Jain smiles thinly and walks away. Now only you know he tried to bribe you, and that knowledge helps no one.',
            hi: 'जैन हल्का-सा मुस्कुराकर चले जाते हैं। अब सिर्फ़ आप जानते हैं कि उन्होंने रिश्वत देने की कोशिश की, और यह जानकारी किसी के काम नहीं आ रही।'
          },
          real: {
            en: 'Saying no is good, but not enough. An unreported bribe attempt is lost evidence, and staying silent can later look like you were hiding something.',
            hi: 'मना करना अच्छा है, पर काफ़ी नहीं। रिश्वत की कोशिश की सूचना न दी जाए तो एक सबूत खो जाता है, और चुप्पी बाद में ऐसे भी दिख सकती है जैसे आप कुछ छिपा रहे थे।'
          },
          check: 'ok'
        }
      ],
      next: 'c'
    },

    c: {
      type: 'choice', time: '18:00',
      place: { en: 'Managing director’s office', hi: 'मैनेजिंग डायरेक्टर का दफ़्तर' },
      text: {
        en: 'The managing director closes the door. “Jain’s father-in-law is an old friend of mine. Write that it was a process lapse, not fraud. We’ll handle it quietly. Your firm wants our audit next year, no?”',
        hi: 'मैनेजिंग डायरेक्टर दरवाज़ा बंद करते हैं। “जैन के ससुर मेरे पुराने दोस्त हैं। लिख दो कि यह प्रक्रिया की चूक थी, धोखाधड़ी नहीं। हम चुपचाप सँभाल लेंगे। आपकी फ़र्म को अगले साल हमारा ऑडिट चाहिए, है ना?”'
      },
      choices: [
        {
          label: { en: 'Report the facts to the audit committee that hired you: what is proven, what isn’t yet, and the next steps.', hi: 'जिस ऑडिट कमेटी ने आपको बुलाया, उसे तथ्य बताओ: क्या साबित है, क्या अभी नहीं, और आगे क्या करना है।' },
          fx: { integrity: 2 }, pro: true,
          out: {
            en: 'The MD is cold, but the audit committee thanks you. They suspend the payments to R.K. Enterprises and ask your firm to continue the investigation.',
            hi: 'MD रूखे हो जाते हैं, पर ऑडिट कमेटी आपका धन्यवाद करती है। वे आर.के. एंटरप्राइज़ेज़ के भुगतान रोक देते हैं और आपकी फ़र्म से जाँच जारी रखने को कहते हैं।'
          },
          real: {
            en: 'Forensic accountants report to whoever appointed them, often the audit committee or board, precisely so that managers can’t bury the findings.',
            hi: 'फ़ॉरेंसिक अकाउंटेंट उसी को रिपोर्ट करते हैं जिसने उन्हें नियुक्त किया, अक्सर ऑडिट कमेटी या बोर्ड को, ठीक इसलिए कि मैनेजर नतीजों को दबा न सकें।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Soften it: call it a “control weakness” and leave out the brother-in-law link.', hi: 'नरम कर दो: इसे “नियंत्रण की कमज़ोरी” कहो और साले वाली कड़ी छोड़ दो।' },
          fx: { integrity: -3, time: 1 },
          out: {
            en: 'The MD smiles. The report is short and harmless. A year later, the losses have doubled, and regulators ask why your report missed it.',
            hi: 'MD मुस्कुराते हैं। रिपोर्ट छोटी और बेअसर है। एक साल बाद नुक़सान दोगुना हो चुका है, और नियामक पूछते हैं कि आपकी रिपोर्ट ने इसे क्यों नहीं पकड़ा।'
          },
          real: {
            en: 'Leaving out known facts makes a report misleading. Accountants can face disciplinary action from their professional body for it.',
            hi: 'जानते हुए तथ्य छोड़ने से रिपोर्ट भ्रामक हो जाती है। इसके लिए अकाउंटेंट पर उनकी पेशेवर संस्था अनुशासनात्मक कार्रवाई कर सकती है।'
          },
          check: 'ok'
        },
        {
          label: { en: 'Ask for one more week before writing anything at all.', hi: 'कुछ भी लिखने से पहले एक हफ़्ता और माँगो।' },
          fx: { time: -2, evidence: 1 },
          out: {
            en: 'The committee agrees, but is uneasy: payments to R.K. Enterprises continue for another week while you work.',
            hi: 'कमेटी मान जाती है, पर बेचैन है: आप काम करते रहते हैं और एक हफ़्ता और आर.के. एंटरप्राइज़ेज़ को भुगतान होते रहते हैं।'
          },
          real: {
            en: 'Full investigations often take weeks, but clients usually need an early update so they can stop ongoing losses.',
            hi: 'पूरी जाँच में अक्सर हफ़्तों लगते हैं, पर क्लाइंट को आमतौर पर जल्दी एक शुरुआती जानकारी चाहिए, ताकि चल रहा नुक़सान रोका जा सके।'
          },
          check: 'varies'
        }
      ],
      next: 'end'
    }
  },

  endings: [
    {
      id: 'compromised', mood: 'low', if: { stat: 'integrity', lte: 3 },
      title: { en: 'Compromised', hi: 'बिका हुआ सच' },
      text: {
        en: 'The numbers were right there, but the report didn’t tell the truth. In this job, your name on a report is your whole career.',
        hi: 'आँकड़े सामने थे, पर रिपोर्ट ने सच नहीं बताया। इस पेशे में रिपोर्ट पर आपका नाम ही आपका पूरा करियर है।'
      }
    },
    {
      id: 'trail', mood: 'best', if: { stat: '*', gte: 21 },
      title: { en: 'The Paper Trail', hi: 'काग़ज़ों की कड़ी' },
      text: {
        en: 'Data secured, red flags found, evidence linked and the truth reported. Forty thousand farmers buy from a company that is a little more honest tonight.',
        hi: 'डेटा सुरक्षित, ख़तरे के संकेत पकड़े, सबूत जुड़े और सच बताया। चालीस हज़ार किसान आज रात थोड़ी और ईमानदार कंपनी से ख़रीदते हैं।'
      }
    },
    {
      id: 'open', mood: 'mid',
      title: { en: 'Case Still Open', hi: 'जाँच जारी है' },
      text: {
        en: 'You found real problems, but the case isn’t closed. Most investigations take weeks of patient work, one document at a time.',
        hi: 'आपने असली गड़बड़ियाँ पकड़ीं, पर मामला अभी बंद नहीं हुआ। ज़्यादातर जाँचों में हफ़्तों का धैर्य भरा काम लगता है, एक-एक दस्तावेज़ करके।'
      }
    }
  ],

  report: {
    pathShort: { en: 'Commerce (or any stream) → CA Foundation → CA Intermediate + articleship → CA Final → forensic course', hi: 'कॉमर्स (या कोई भी स्ट्रीम) → CA फ़ाउंडेशन → CA इंटरमीडिएट + आर्टिकलशिप → CA फ़ाइनल → फ़ॉरेंसिक कोर्स' },
    salary: [
      {
        level: { en: 'Newly qualified CA in a forensic team', hi: 'फ़ॉरेंसिक टीम में नया CA' },
        range: { en: '₹8–12 lakh / year', hi: '₹8–12 लाख / साल' },
        note: { en: 'About ₹65,000–1 lakh a month at large firms. Smaller firms usually pay less.', hi: 'बड़ी फ़र्मों में लगभग ₹65,000–1 लाख महीना। छोटी फ़र्में आमतौर पर कम देती हैं।' },
        check: 'varies'
      },
      {
        level: { en: 'Forensic manager (about 5–8 years)', hi: 'फ़ॉरेंसिक मैनेजर (लगभग 5–8 साल)' },
        range: { en: '₹20–35 lakh / year', hi: '₹20–35 लाख / साल' },
        note: { en: 'A rough range from industry blogs and salary sites, not official data.', hi: 'इंडस्ट्री ब्लॉग और वेतन साइटों से मोटा अनुमान, आधिकारिक आँकड़े नहीं।' },
        check: 'unsure'
      },
      {
        level: { en: 'Director or partner', hi: 'डायरेक्टर या पार्टनर' },
        range: { en: '₹50 lakh+ / year', hi: '₹50 लाख+ / साल' },
        note: { en: 'Few people reach this level, and pay varies widely by firm.', hi: 'इस स्तर तक कम लोग पहुँचते हैं, और वेतन फ़र्म के हिसाब से बहुत बदलता है।' },
        check: 'unsure'
      }
    ],
    roadmap: [
      {
        when: { en: 'Now · Class 10', hi: 'अभी · कक्षा 10' },
        title: { en: 'Maths, English and patience', hi: 'गणित, अंग्रेज़ी और धैर्य' },
        text: { en: 'Get comfortable with numbers and careful reading. Under ICAI’s current scheme you can provisionally register for CA Foundation after Class 10.', hi: 'आँकड़ों और ध्यान से पढ़ने की आदत डालें। ICAI की मौजूदा योजना में कक्षा 10 के बाद CA फ़ाउंडेशन के लिए अस्थायी पंजीकरण हो सकता है।' },
        check: 'varies'
      },
      {
        when: { en: 'Class 11–12', hi: 'कक्षा 11–12' },
        title: { en: 'Commerce is easiest, any stream works', hi: 'कॉमर्स सबसे आसान, पर कोई भी स्ट्रीम चलेगी' },
        text: { en: 'Accountancy in Class 11–12 gives you a head start, but science and arts students also become CAs.', hi: 'कक्षा 11–12 में अकाउंटेंसी से शुरुआती बढ़त मिलती है, पर विज्ञान और कला के विद्यार्थी भी CA बनते हैं।' },
        check: 'ok'
      },
      {
        when: { en: 'After Class 12', hi: 'कक्षा 12 के बाद' },
        title: { en: 'CA Foundation exam', hi: 'CA फ़ाउंडेशन परीक्षा' },
        text: { en: 'The first level of the Chartered Accountancy course, run by the Institute of Chartered Accountants of India (ICAI).', hi: 'चार्टर्ड अकाउंटेंसी कोर्स का पहला स्तर, जिसे इंस्टिट्यूट ऑफ़ चार्टर्ड अकाउंटेंट्स ऑफ़ इंडिया (ICAI) चलाता है।' },
        check: 'ok'
      },
      {
        when: { en: 'About 3 years', hi: 'लगभग 3 साल' },
        title: { en: 'CA Intermediate + articleship', hi: 'CA इंटरमीडिएट + आर्टिकलशिप' },
        text: { en: 'Pass the Intermediate exams and train for about 2 years at a CA firm (articleship), with a monthly stipend. Ask to work on audits: that’s where forensic skills begin.', hi: 'इंटरमीडिएट परीक्षा पास करें और किसी CA फ़र्म में लगभग 2 साल ट्रेनिंग (आर्टिकलशिप) करें, मासिक स्टाइपेंड के साथ। ऑडिट पर काम माँगें: फ़ॉरेंसिक हुनर वहीं से शुरू होता है।' },
        check: 'varies'
      },
      {
        when: { en: 'Then', hi: 'फिर' },
        title: { en: 'CA Final and membership', hi: 'CA फ़ाइनल और सदस्यता' },
        text: { en: 'Clear the Final exams to become a Chartered Accountant. In total the CA route takes around 5 years, and many students need more than one attempt at some exams.', hi: 'फ़ाइनल परीक्षा पास कर चार्टर्ड अकाउंटेंट बनें। कुल मिलाकर CA का रास्ता लगभग 5 साल का है, और कई विद्यार्थियों को कुछ परीक्षाओं में एक से ज़्यादा प्रयास लगते हैं।' },
        check: 'varies'
      },
      {
        when: { en: 'Specialise', hi: 'विशेषज्ञता' },
        title: { en: 'Forensic accounting course', hi: 'फ़ॉरेंसिक अकाउंटिंग कोर्स' },
        text: { en: 'For example ICAI’s short Certificate Course on Forensic Accounting and Fraud Detection (for CA members), or the international Certified Fraud Examiner (CFE) credential.', hi: 'जैसे ICAI का छोटा सर्टिफ़िकेट कोर्स ऑन फ़ॉरेंसिक अकाउंटिंग एंड फ़्रॉड डिटेक्शन (CA सदस्यों के लिए), या अंतरराष्ट्रीय सर्टिफ़ाइड फ़्रॉड एग्ज़ामिनर (CFE)।' },
        check: 'ok'
      },
      {
        when: { en: 'First job', hi: 'पहली नौकरी' },
        title: { en: 'Forensic or risk team', hi: 'फ़ॉरेंसिक या रिस्क टीम' },
        text: { en: 'At large audit and consulting firms, in banks’ fraud units, or in companies’ internal audit teams.', hi: 'बड़ी ऑडिट और कंसल्टिंग फ़र्मों में, बैंकों की धोखाधड़ी जाँच इकाइयों में, या कंपनियों की आंतरिक ऑडिट टीमों में।' },
        check: 'varies'
      }
    ],
    good: [
      { en: 'You are a detective with numbers: every case is a new puzzle.', hi: 'आप आँकड़ों के जासूस हैं: हर मामला एक नई पहेली।' },
      { en: 'Banks, companies and courts need these skills, especially as fraud moves online.', hi: 'बैंकों, कंपनियों और अदालतों को इन हुनरों की ज़रूरत है, ख़ासकर जब धोखाधड़ी ऑनलाइन हो रही है।' },
      { en: 'Strong pay once you are a qualified CA.', hi: 'CA बनने के बाद अच्छा वेतन।' }
    ],
    hard: [
      { en: 'CA exams are tough, and many students need several attempts.', hi: 'CA की परीक्षाएँ कठिन हैं, और कई विद्यार्थियों को कई प्रयास लगते हैं।' },
      { en: 'Pressure from powerful people, long hours and cases you can never talk about.', hi: 'ताक़तवर लोगों का दबाव, लंबे घंटे और ऐसे मामले जिनके बारे में आप कभी बात नहीं कर सकते।' },
      { en: 'Most days are spreadsheets and documents, not chases.', hi: 'ज़्यादातर दिन स्प्रेडशीट और दस्तावेज़ों में बीतते हैं, पीछा करने में नहीं।' }
    ],
    startNow: [
      { en: 'Keep a money diary for a month: every rupee in and out, added up each week.', hi: 'एक महीने तक पैसों की डायरी रखें: हर आया-गया रुपया, हर हफ़्ते जोड़कर।' },
      { en: 'Ask a local shopkeeper how they keep accounts (khata or bill book) and how they catch mistakes.', hi: 'किसी दुकानदार से पूछें कि वे हिसाब (खाता या बिल बुक) कैसे रखते हैं और ग़लतियाँ कैसे पकड़ते हैं।' },
      { en: 'Check a few bills at home, like electricity or shop receipts, and see if the totals and GST add up.', hi: 'घर के कुछ बिल, जैसे बिजली या दुकान की रसीदें, जाँचें कि जोड़ और GST सही हैं या नहीं।' }
    ],
    related: ['sound-engineer', 'drone-pilot'],
    alsoTry: [
      { en: 'Chartered accountant (audit)', hi: 'चार्टर्ड अकाउंटेंट (ऑडिट)' },
      { en: 'Bank fraud officer', hi: 'बैंक धोखाधड़ी अधिकारी' },
      { en: 'Cyber-crime investigator', hi: 'साइबर अपराध जाँचकर्ता' },
      { en: 'Data analyst', hi: 'डेटा विश्लेषक' }
    ],
    sources: [
      { label: { en: 'ICAI: Certificate Course on Forensic Accounting and Fraud Detection', hi: 'ICAI: फ़ॉरेंसिक अकाउंटिंग और फ़्रॉड डिटेक्शन सर्टिफ़िकेट कोर्स' }, url: 'https://icai.org/post/certificate-course-on-forensic-accounting-and-fraud-detection', check: 'ok' },
      { label: { en: 'ICAI post-qualification courses: FAFD course page', hi: 'ICAI पोस्ट-क्वालिफ़िकेशन कोर्स: FAFD पेज' }, url: 'https://pqc.icai.org/course/fafd-cc-2', check: 'ok' },
      { label: { en: 'ICAI: the Chartered Accountancy course', hi: 'ICAI: चार्टर्ड अकाउंटेंसी कोर्स' }, url: 'https://www.icai.org/', check: 'ok' },
      { label: { en: 'ACFE Occupational Fraud 2024: A Report to the Nations', hi: 'ACFE ऑक्यूपेशनल फ़्रॉड 2024: रिपोर्ट टू द नेशंस' }, url: 'https://www.ivey.uwo.ca/media/kjljj5cy/2024-report-to-the-nations.pdf', check: 'ok' },
      { label: { en: 'Forensic accountant salaries in India (industry blog)', hi: 'भारत में फ़ॉरेंसिक अकाउंटेंट का वेतन (इंडस्ट्री ब्लॉग)' }, url: 'https://www.catusharmakkar.com/blog/forensic-accountant-salary-in-india-2026-big-4-mid-tier-firms-freelancing-income', check: 'varies' },
      { label: { en: 'Forensic accountant pay, early career (self-reported survey)', hi: 'फ़ॉरेंसिक अकाउंटेंट वेतन, शुरुआती करियर (स्व-रिपोर्टेड सर्वे)' }, url: 'https://www.payscale.com/research/IN/Job=Forensic_Accountant/Salary/7961c94e/Early-Career', check: 'unsure' }
    ]
  }
});

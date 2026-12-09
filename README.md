# Ek Din · एक दिन

**Career guidance you live through, instead of reading about.**

**[Try it live →](https://omkarshinde21.github.io/ek-din/)** Works on any phone, no sign-up, English and हिंदी.

<p align="center">
  <img src="docs/screenshots/home.png" width="190" alt="Home screen: Live one day in a job you've never heard of">
  <img src="docs/screenshots/pick-a-day.png" width="190" alt="Pick a day to live, filtered by the stream chosen after Class 10">
  <img src="docs/screenshots/decision.png" width="190" alt="A decision as a drone pilot: bees in the next field and a farmer who wants everything sprayed">
  <img src="docs/screenshots/path.png" width="190" alt="Your path from Class 10, with every step labelled Checked">
</p>

Students in small towns often choose a career from the five jobs they have heard of. Ek Din lets them live one working day as a **wildlife vet, marine biologist, sound engineer, forensic accountant or drone pilot**, or in one of three well-paid jobs most students have never heard of: **actuary, air traffic controller or chip design engineer**. They make real decisions, face real problems and see real pay. Then they get the exact path from Class 10 to that job.

- **2 minutes a day:** 3 decisions and one hands-on skill task. Every choice changes what happens next.
- **Grounded in the real job:** after every choice, an "In real life" note says what professionals actually do and why.
- **Honest labels:** every fact carries a badge: *Checked*, *Varies* or *Unsure*. You can tap any badge to see what it means.
- **The path from Class 10:** stream, entrance exam, years, fees, first job, three levels of pay and a reality check. It ends with three free things to try this week.
- **Built for a ₹6,000 phone:** static files, no sign-up, works offline, English and Hindi with one tap, and it reads the story aloud. A single-file version can be shared over WhatsApp.

## The 60-second demo (wildlife vet)

1. Open the app and tap **Try a 60-second day: Wildlife Vet**.
2. *5:40 am.* A leopard has fallen into a village well. Tap **Start the day**.
3. **Decision 1:** dart her now, lower a cage, or move the crowd back? Pick one. The sky moves on, the meters react, and the **In real life** note explains why vets don't sedate an animal in water.
4. **Decision 2** depends on your first choice. If she's in the cage, the sarpanch wants her taken 200 km away. The real note cites research from Junnar: moving leopards far away *raised* attacks on people from about 4 a year to 17.
5. **Skill task:** work out the dart dose (32 kg × 2 mg/kg, then mg to mL).
6. **Decision 3**, then the day ends with a stamped ending, a recap ("Same as most professionals"), the pay ladder and the **path from Class 10** (PCB → NEET-UG → BVSc & AH, 5.5 years → MVSc).

Tap **हिं** at any point to switch the whole day to Hindi.

## How Claude built it

| Step | What happens |
|---|---|
| Research | Claude searched government notices, exam bulletins, institute pages, research papers and job adverts for each career. It noted what the job really involves hour by hour and where the hard decisions are. |
| Writing | Claude wrote each day as a branching story. The stories use real tasks and the dilemmas professionals describe, with real places, exams, rules and pay, and fictional people. Each career also gets a "Class 10 → job" roadmap. |
| Fact-check | A separate pass rechecked every claim and labelled it: **Checked** (matches a primary source), **Varies** (true but changes by state, employer or year) or **Unsure** (could not confirm; treat as a rough guide). Pay data is often thin, and the app says so rather than guessing. |
| Validation | `tools/validate.mjs` walks every possible path through every story. It checks that every path has exactly 3 decisions, that every node and ending can be reached, that playing every professional choice reaches the best ending, and that every line exists in both English and Hindi. |

The same process is automated in [`pipeline/`](pipeline/), which adds a new career from a single command (see [pipeline/README.md](pipeline/README.md)).

## Run it

No build step and no server needed. The repository root is the website, so GitHub Pages can serve it as is (`.nojekyll` turns off Jekyll processing).

```bash
# open directly
xdg-open index.html            # or double-click index.html

# or serve it (enables offline install as an app)
python3 -m http.server 8000    # then open http://localhost:8000
```

Useful tools (Node 18+):

```bash
node tools/validate.mjs        # check all story content (paths, endings, Hindi, sources)
node tools/build-single.mjs    # → dist/ek-din.html, the whole app in one shareable file
python3 tools/make-icons.py    # regenerate app icons
```

When the app is deployed, you can set `window.EK_SHARE_URL = 'https://your-site/'` in `index.html`. Share messages will then include a link back to the day. Without it, they never contain a local file path.

## Inside

```
index.html                 entry page; loads the scripts below in order
css/app.css                all styles (light and dark, phone first, reduced motion)
js/core.js                 career registry: EkDin.add({...})
js/i18n.js                 every interface string in English and Hindi
js/art.js                  hand-made SVG scenes, the moving sky, icons, seals
js/widgets.js              the skill tasks: dose, hum (Web Audio), ledger, preflight, reef,
                           premium (price crop insurance), radar (separate aircraft),
                           logic (find a chip bug), quiz
js/app.js                  routing, story player, report, passport, sharing, read-aloud
data/careers/*.js          one file per career: story, endings, report, sources
sw.js, manifest.webmanifest  offline support and install-as-app
tools/                     validator, single-file builder, icon maker
pipeline/                  Claude research → write → fact-check pipeline
docs/SCHEMA.md             the career file format
```

No sign-up, no analytics, no tracking. Progress (the passport, checklists, language) stays in the browser's local storage and is never uploaded. The only outside request is for two Google Fonts (Baloo 2 and Mukta); if it is blocked or the phone is offline, the app falls back to system fonts.

## For teachers

Project a day on the classroom board and let the class vote A, B or C at each decision. The **Passport** page compares every career a student has lived: stream, exam, years, starting pay and how they felt about it.

## License

Code: [MIT](LICENSE). Career content in `data/careers/` and the app icons: [CC BY 4.0](LICENSE-CONTENT.md). You may reuse both if you credit Ek Din.

---

Stories and people are fictional. Places, exams, rules and pay are researched and labelled. Facts last checked 9 December 2026.

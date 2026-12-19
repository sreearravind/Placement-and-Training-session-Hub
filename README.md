# Placement & Training Hub

Mechanical and Aerospace Engineering · JJCET · Dr. Sreearravind M

[Open the student hub](https://sreearravind.github.io/Placement-and-Training-session-Hub/) after GitHub Pages is enabled.

Choose a year or search for a topic. Open a session, try the case questions and expand each discussion. Print / Save PDF includes the case answers. Copy a session URL to share it directly, for example [PLC fundamentals](https://sreearravind.github.io/Placement-and-Training-session-Hub/#10A).

| Session | Content | Practice |
|---|---|---|
| 01–03 | Industry roles, material selection, steel and cast iron | Combined review in 04 |
| 04 | Metallurgy and applications | 25 × 1 mark |
| 05 | Liberty ships, Comet fuselage and brake discs | Set A for Year 2 and Set B for Year 3, each 15 × 2 |
| 06 | Testing, NDT and quality | 15 × 2 |
| 07 | Casting and welding defects | 15 × 2 |
| 08 | Maintenance and predictive failure analysis | 15 × 2 |
| 09A | Automation and control | 15 × 2 |
| 09B | Sensors and instrumentation | 15 × 2 |
| 10A | PLC fundamentals and logic | 15 × 2 |

## Teaching notes and assessment

These are edited study summaries and classroom scenarios reconstructed from the available training material, including the Session 09B handout. Year filters indicate suggested study routes. Session 06 is available to both groups as NDT revision. Session 05 Set A was used for second year after the timetable change.

The nine practice sets use the original 145 question prompts. Session 04 retains the original choices and feedback. The other eight sets use reconstructed choices and keys. Choice order is shuffled on each attempt. Check these sets before adapting them for formal assessment.

Practice runs in the browser. No names, register numbers, responses or scores are submitted or saved. The answer keys are public. Use separately managed Google Forms for graded assessment. Keep response sheets and edit links private.

## Publish on GitHub Pages

1. Open [Settings → Pages](https://github.com/sreearravind/Placement-and-Training-session-Hub/settings/pages).
2. Under Build and deployment choose Deploy from a branch.
3. Select main and / (root), then Save.
4. Check Actions for the Pages deployment. Use Visit site once the deployment succeeds.

## Maintain the hub

Open index.html locally to preview. No build step is required. The layout is in style.css and navigation, print behaviour and scoring are in app.js.

Append question sets to quiz.js to keep existing links stable. Each question contains the prompt, four choices, the zero-based correct choice index and optional feedback. Add a row to sessions.js with a unique session code, year string (2, 3 or 23), title, notes, case pairs and quiz indexes. The first three sessions share the 04 review. For a different marking scheme update the point values in app.js. Test direct links, mobile layout and quiz scoring before committing to main.

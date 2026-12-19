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

## Sources and teaching material

Each lesson identifies the classroom material used to prepare it. The external readings below were added later to support revision. They are not a record of the original lecturer’s bibliography. Where the original notes were incomplete, the hub uses summaries and teaching examples. Session 09B draws directly from Session_09B_Industrial_Sensors_and_Instrumentation.pdf. The Session 04 quiz was adapted from Metallurgy_Session4_Google_Form_Quiz.gs.

Open a topic below for its references. Printed lessons include the publication names and URLs. For historical cases, consult the listed reports. The other scenarios are teaching exercises.

### [01 · Metallurgy on the factory floor](https://sreearravind.github.io/Placement-and-Training-session-Hub/#01-references)

Summary of the opening JJCET industry discussion and the Session 04 review questions. The shaft investigation is a classroom exercise.

- Processing and performance — [Penn State · MATSE 81, Lesson 10, Synthesis, Fabrication, and Processing of Materials](https://courses.ems.psu.edu/matse81/book/export/html/2180)
- Quality responsibilities — [ASQ · Quality Assurance vs Quality Control](https://asq.org/quality-resources/quality-assurance-vs-control)

### [02 · Engineering materials and selection](https://sreearravind.github.io/Placement-and-Training-session-Hub/#02-references)

Summary of the JJCET materials classification lesson and Session 04 application questions. The component comparisons are teaching examples.

- Material families — [Penn State · MATSE 81, Lesson 1, Materials Classification](https://courses.ems.psu.edu/matse81/book/export/html/2069)
- Choosing materials for a service environment — [The Open University · Introduction to Polymers, §6.3, Materials Selection](https://www.open.edu/openlearn/science-maths-technology/chemistry/introduction-polymers/content-section-6.3)

### [03 · Iron, alloy steels and cast irons](https://sreearravind.github.io/Placement-and-Training-session-Hub/#03-references)

Summary of the JJCET iron and steel lesson and the alloying and cast iron questions in Session 04. The gear example illustrates selection criteria.

- Cast iron microstructures and alloy steels — [H. K. D. H. Bhadeshia · Metallurgy of Engineering Materials, University of Cambridge](https://www.phase-trans.msm.cam.ac.uk/2026/CI-SG.html)
- How processing affects properties — [Penn State · MATSE 81, Lesson 10, Synthesis, Fabrication, and Processing of Materials](https://courses.ems.psu.edu/matse81/book/export/html/2180)

### [04 · Metallurgy and engineering applications](https://sreearravind.github.io/Placement-and-Training-session-Hub/#04-references)

Review of Sessions 01–03 based on the original Metallurgy Session 4 Google Forms script. The cold-service bracket is a practice scenario.

- Metallurgy review — [H. K. D. H. Bhadeshia · Metallurgy of Engineering Materials, University of Cambridge](https://www.phase-trans.msm.cam.ac.uk/2026/CI-SG.html)
- How mechanical tests differ — [Instron · Test Types](https://instron.com/en/resources/test-types/)
- Material selection — [The Open University · Introduction to Polymers, §6.3, Materials Selection](https://www.open.edu/openlearn/science-maths-technology/chemistry/introduction-polymers/content-section-6.3)

### [05 · Three industrial failure investigations](https://sreearravind.github.io/Placement-and-Training-session-Hub/#05-references)

Adapted from the Session 05 classroom discussion and quiz Sets A and B. The ship and aircraft cases summarise historical investigations. The brake disc is a teaching scenario based on a general failure mechanism.

- Liberty ships • low-temperature fracture — [Failure Knowledge Database · Brittle Fracture of Liberty Ships, CB1011020](https://www.shippai.org/fkd/en/cfen/CB1011020.html)
- Comet • cabin pressure cycling and structural failure — [Court of Inquiry · Report on the Comet G-ALYP and G-ALYY accidents (FAA archive, PDF)](https://www.faa.gov/sites/faa.gov/files/2022-10/G-ALYP_Report_0.pdf)
- Brake discs • thermal cycling and fatigue — [Y. Liu et al. (2025) · Thermomechanical Fatigue Behavior of Gray Cast Iron in Brake Rotors, SAE 2025-01-8319 (abstract)](https://saemobilus.sae.org/papers/thermomechanical-fatigue-behavior-gray-cast-iron-brake-rotors-2025-01-8319)

### [06 · Mechanical testing, NDT and quality control](https://sreearravind.github.io/Placement-and-Training-session-Hub/#06-references)

Reconstructed from Session 06 quiz topics and the NDT discussion. The inspection examples are classroom exercises. Actual acceptance criteria depend on the applicable specification.

- Mechanical testing — [Instron · Test Types](https://instron.com/en/resources/test-types/)
- NDT methods and applications — [American Society for Nondestructive Testing · What Is NDT?](https://www.asnt.org/what-is-nondestructive-testing)
- Quality assurance and control — [ASQ · Quality Assurance vs Quality Control](https://asq.org/quality-resources/quality-assurance-vs-control)

### [07 · Manufacturing defects and failure prevention](https://sreearravind.github.io/Placement-and-Training-session-Hub/#07-references)

Adapted from the Session 07 manufacturing defects lesson and quiz. The foundry and weld investigations are illustrative exercises.

- Gas and shrinkage defects — [NPTEL · Metal Casting, Lecture 15, Casting Defects](https://archive.nptel.ac.in/content/storage2/courses/112107144/metalcasting/lecture15.htm)
- Weld imperfections — [TWI · Production of Defective Welds](https://www.twi-global.com/what-we-do/services-and-support/technical-support/welding-engineering/production-of-defective-welds)
- Choosing an inspection method — [American Society for Nondestructive Testing · What Is NDT?](https://www.asnt.org/what-is-nondestructive-testing)

### [08 · Maintenance and predictive failure analysis](https://sreearravind.github.io/Placement-and-Training-session-Hub/#08-references)

Adapted from the Session 08 maintenance notes and quiz. The operating hours and repair times are practice data. The five scenarios illustrate diagnostic reasoning.

- Vibration monitoring and lubricant analysis — [U.S. Department of Energy · Operations & Maintenance Best Practices, Release 3.0, Ch. 6 (PDF)](https://www1.eere.energy.gov/femp/pdfs/om_6.pdf)
- Availability equation for a repairable system — [IBM Redbooks · High Availability in WebSphere Messaging Solutions, §1.1 (PDF, p. 20)](https://www.redbooks.ibm.com/redbooks/pdfs/sg247839.pdf#page=20)
- Failure rate over time — [NIST/SEMATECH · e-Handbook of Statistical Methods, §8.1.2.4, Bathtub Curve](https://itl.nist.gov/div898/handbook/apr/section1/apr124.htm)

### [09A · Industrial automation and control systems](https://sreearravind.github.io/Placement-and-Training-session-Hub/#09A-references)

Adapted from the Session 09A industrial automation lesson and quiz. The welding, bottling and door examples illustrate control sequences.

- Automation categories and applications — [NPTEL · Automation & Controls, Module 1, Introduction (PDF)](https://archive.nptel.ac.in/content/storage2/courses/112102011/downloads/faq%20of%20module%201.pdf)
- Sensors, controllers and actuators — [Control.com · Basics of Programmable Logic Controllers (PLCs)](https://control.com/textbook/programmable-logic-controllers/)

### [09B · Industrial sensors and instrumentation](https://sreearravind.github.io/Placement-and-Training-session-Hub/#09B-references)

Adapted from the JJCET handout “Session 09B — Industrial Sensors and Instrumentation” and the matching quiz. The 12 mA calculation and five applications come from the handout.

- Inductive and capacitive detection — [OMRON · Technical Explanation for Proximity Sensors (PDF)](https://www.ia.omron.com/data_pdf/guide/41/proximity_tg_e_6_1_1%28overview%29.pdf)
- Converting current to engineering units — [NI · How Can I Scale My 4–20 mA Sensor Data?](https://knowledge.ni.com/KnowledgeArticleDetails?id=kA00Z000000PASfSAO)

### [10A · PLC fundamentals and industrial control logic](https://sreearravind.github.io/Placement-and-Training-session-Hub/#10A-references)

Adapted from the Session 10A PLC fundamentals notes and quiz. The machine sequences are simplified classroom exercises for logic practice.

- PLC architecture and I/O — [Control.com · Basics of Programmable Logic Controllers (PLCs)](https://control.com/textbook/programmable-logic-controllers/)
- Ladder logic and timer examples — [AutomationDirect · PLC Ladder Logic tutorial (PDF, pp. 9–10)](https://www.automationdirect.com/resources/microsites/videos/take_aways/VID_L_PLC_001.pdf#page=9)
- Analog signal scaling — [NI · How Can I Scale My 4–20 mA Sensor Data?](https://knowledge.ni.com/KnowledgeArticleDetails?id=kA00Z000000PASfSAO)


// Session, year, title, notes, cases [scenario, discussion], practice set indexes.
const sessions = [
['01','3','Metallurgy on the factory floor',[
'Start with service conditions. A designer specifies loads, temperature, environment, life and allowable deformation. Materials engineers translate these into a grade, processing route and measurable acceptance criteria.',
'Follow a component from incoming stock through forming, machining, heat treatment and inspection. Processing changes microstructure. Microstructure influences properties, which determine performance in service.',
'Production controls process settings. Quality control checks conformance. Failure analysts preserve evidence and test possible causes. Traceability connects each part to its heat number, process batch and inspection results.'
],[['A returned shaft fractured at a shoulder. Which records would you request?','Preserve the fracture faces. Match the heat number to chemistry and heat treatment. Check the shoulder radius, machining marks, hardness profile and load history. Compare with an unfailed shaft before assigning a cause.']], [8]],
['02','3','Engineering materials and selection',[
'Ferrous alloys have iron as their base. Aluminium, titanium and copper alloys are non-ferrous. Many metals conduct heat and electricity and can deform plastically. Grade and processing determine how much.',
'Polymers often provide electrical insulation at low mass. Ceramics can withstand heat and wear but may be sensitive to cracks. Composites combine a matrix with reinforcement and can have direction-dependent properties.',
'Screen candidates against mandatory requirements first. Rank survivors by mass, cost, manufacturability and inspection needs. Specific strength is strength divided by density. High specific strength alone cannot predict fatigue life.'
],[['Should a wing bracket, marine fitting and exhaust manifold use the same selection criteria?','For a bracket compare strength per unit mass and fatigue performance. Check a marine fitting for localised corrosion and galvanic compatibility. For an exhaust manifold consider oxidation, thermal cycling and strength at temperature.']], [8]],
['03','3','Iron, alloy steels and cast irons',[
'Steel is primarily iron and carbon. Carbon content and heat treatment affect strength, hardness, ductility and weldability. Hardenability describes the ability to harden through a section during quenching.',
'Chromium improves hardenability and, at sufficient levels, supports a protective oxide in stainless steel. Nickel can improve low-temperature toughness. Silicon deoxidises steel. Vanadium can refine grains and strengthen by precipitation.',
'Tungsten forms hard carbides in high-speed steels. Cobalt helps some tool steels retain hardness at elevated temperature. Composition, processing and service temperature must be evaluated together.',
'Grey iron has graphite flakes and good damping. Nodular iron has graphite spheroids and greater ductility. White iron contains hard carbides and resists abrasion. Annealing suitable white iron produces malleable iron with temper carbon.'
],[['Why specify a hard surface and a tough core for a gear?','The tooth flank must resist contact damage while the root sees cyclic bending. A suitable case-hardening steel can meet both needs. Verify case depth, surface hardness and core properties separately.']], [8]],
['04','3','Metallurgy and engineering applications',[
'Review Sessions 01–03. Explain how a process change could affect the microstructure, a measured property and the eventual service response.',
'Separate strength from toughness. Strength describes resistance to yielding or failure under specified loading. Toughness concerns energy absorption before fracture. Hardness measures resistance to local indentation.',
'For each application, name the dominant failure risk, select a relevant property and propose a test. Allow 30 minutes for the combined 25-mark review.'
],[['A supplier offers a harder steel for a cold-service bracket. Is the hardness report enough?','Check the specified strength and notch toughness at the service temperature. Review the heat treatment, joining process and geometry. A hardness value alone cannot establish resistance to brittle fracture.']], [8]],
['05','23','Three industrial failure investigations',[
'Separate the observed damage from the mechanism and its underlying causes. Record the location, material, geometry, manufacturing history, loads and environment. Ask what evidence could disprove each explanation.',
'Compare a rapid fracture with little yielding, a crack that grows under mechanical cycles and a crack driven by thermal cycles. Each requires a different validation test.',
'Interview exercise • Explain one case in 60 seconds. State the evidence, likely mechanism, corrective action and how you would verify it. Allow 10 minutes for either practice set.'
],[
['Liberty ships · Why could a welded hull split in cold water?','Some hull steels had low notch toughness in the cold. Weld flaws or sharp transitions concentrated stress. Residual and operating stresses could drive rapid brittle fracture along continuous plate. Compare Charpy energy over temperature to study the ductile-to-brittle transition. Review weld quality, details and crack arrest provisions.'],
['de Havilland Comet · Why could a pressure cabin pass a proof test and later fail?','Repeated pressurisation cycled the aluminium skin. Local stresses around openings and fastener holes allowed fatigue cracks to grow. A single proof load cannot reproduce thousands of flights. Use representative full-scale cycling, smoother transitions, damage tolerance analysis and planned inspections.'],
['Grey iron brake disc · Why do short cracks appear after repeated braking?','Friction heats the track unevenly. Cooler material restrains expansion, creating cyclic thermal stresses on heating and cooling. Graphite flakes can concentrate local stress. Compare track temperatures, contact patterns and crack locations, then evaluate cooling and geometry with repeated braking tests.']
],[7,6]],
['06','23','Mechanical testing, NDT and quality control',[
'A tensile test gives yield strength, ultimate tensile strength and elongation. Engineering stress is load divided by original area. A 10 kN load over 50 mm² gives 200 MPa. A Vickers test measures indentation hardness. A Charpy test measures absorbed impact energy. Fatigue tests use repeated loads.',
'Non-destructive testing (NDT) examines a part without impairing its intended use. Start with visual inspection. Liquid penetrant reveals surface openings in clean, non-porous materials. Magnetic particles reveal surface and near-surface discontinuities in ferromagnetic materials.',
'Ultrasound uses reflected sound and is sensitive to orientation. Radiography uses penetrating radiation and can reveal volumetric porosity. Choose by material, expected flaw, access, thickness and approved procedure.',
'Quality assurance establishes procedures and confidence in the process. Quality control verifies incoming, in-process and finished items. Record out-of-tolerance parts and contain them for authorised disposition.'
],[['Which test suits a cracked aluminium bracket and which suits a porous casting?','Use penetrant for an accessible surface-breaking crack. Consider radiography for internal pores. Magnetic particle inspection requires a ferromagnetic material. A clean surface test cannot rule out subsurface damage.'],['How should a team verify 1,000 critical parts?','Check certification, lot identity and the applicable inspection plan. Use the specified sampling or full inspection requirement and retain traceable results.']], [5]],
['07','2','Manufacturing defects and failure prevention',[
'Gas pores are often rounded. Shrinkage cavities form when liquid feed is insufficient during solidification. A riser supplies molten metal. A cold shut forms when streams meet without fusing. Clean transfer and filtration help limit inclusions.',
'In welds, distinguish a groove at the toe (undercut), unfused interfaces (lack of fusion) and inadequate root depth (incomplete penetration). Contamination or ineffective shielding can cause gas pores.',
'An indication needs interpretation. Compare the discontinuity with the applicable acceptance criteria. Contain nonconforming parts, investigate the cause, implement a controlled correction and verify subsequent lots.'
],[['A foundry sees repeated rounded indications in aluminium housings. Should it enlarge the riser?','First distinguish gas pores from shrinkage by morphology and location. Compare melt gas levels, moisture and handling records by lot. Verify the trial using the same radiographic criteria.'],['A steel weld has a toe groove and a suspected internal planar flaw. What should be checked?','Measure the visible groove and use a suitable qualified ultrasonic examination for the internal concern. Review travel speed, fit-up and heat input. Verify the revised procedure on repeat welds.']], [4]],
['08','2','Maintenance and predictive failure analysis',[
'Breakdown maintenance follows failure. Preventive work follows an interval such as 5,000 km. Condition-based work responds to measured deterioration. Predictive maintenance estimates future condition or remaining useful life (RUL) under expected duty.',
'Mean time between failures (MTBF) = total operating time ÷ failures. For 600 operating hours and three failures, MTBF = 200 h. Mean time to repair (MTTR) = repair time ÷ repairs. Four repairs in 12 h give 3 h.',
'For a simple repairable system, availability ≈ MTBF ÷ (MTBF + MTTR). With 90 h and 10 h this is 90%. The bathtub curve describes early failures, a relatively steady period and wear-out.',
'Compare trends at similar speed, load and temperature. An anomaly calls for investigation. It cannot by itself identify the damaged component.'
],[['Aircraft engine · Vibration and temperature rise together.','Report the trend for approved evaluation. Compare matched operating conditions, sensor validity and maintenance history.'],['Welding robot · Joint vibration rises during one motion.','Compare repeat cycles and motor current. Check lubrication, alignment and bearing wear before attributing the signal to a bearing.'],['Wind turbine · Metal debris increases in gearbox oil.','Confirm the sample, compare particle trends and inspect filters. Correlate debris type with gear and bearing condition.'],['Aircraft wing · A crack grows below yield stress.','Review cyclic loads, stress concentrations and inspection history. Assess growth using approved fatigue and damage tolerance methods.'],['CNC tool · Can a model anticipate wear?','Pair force, current and vibration with measured flank wear. Validate on separate tools and cutting conditions. Compare predictions with inspection before scheduling changes.']], [3]],
['09A','2','Industrial automation and control systems',[
'Automation uses sensors, control decisions and actuators to carry out a process. A person filing a part controls the motion directly. A dedicated bottling line repeats a fixed sequence. A CNC (computer numerical control) machine changes jobs through programs. Flexible cells can switch products with limited changeover.',
'An open loop issues a command without measuring the controlled output. A closed loop measures the output and corrects deviation from the setpoint. A timed heater is open loop with respect to temperature. A furnace using temperature feedback is closed loop.',
'Pneumatic cylinders use compressed air for quick motion. Hydraulic cylinders use pressurised fluid for large forces. Electric drives offer precise motion. A programmable logic controller (PLC) coordinates the sequence.'
],[['Spot welding · What makes a robot repeatable?','A fixture locates the panels. The controller repeats position and timing. Electrode wear and weld quality still need monitoring.'],['Bottling · Does a bottle detector guarantee the fill volume?','The detector confirms presence and the controller commands a valve actuator. To control actual volume with feedback, measure flow or fill level.'],['Automatic door · Trace one command.','A presence sensor sends an input. The controller commands a motor drive. A position sensor can confirm that the door reached its target.']], [2]],
['09B','2','Industrial sensors and instrumentation',[
'A sensor detects a physical condition. A transducer converts one quantity or energy form into another. Follow the chain from physical quantity to sensor, signal and display or controller.',
'A contact limit switch needs physical touch. Inductive proximity sensors detect metal. Capacitive sensors can detect plastics, powders and liquids. Photoelectric sensors use light. Ultrasonic sensors estimate distance from echo travel time.',
'A thermocouple generates a voltage related to a temperature difference. Pressure transducers measure fluid pressure. A strain gauge changes resistance with strain. Encoders measure position and accelerometers measure vibration.',
'Digital signals use discrete values such as ON/OFF. Analog signals vary continuously. Accuracy concerns closeness to a reference. Precision concerns agreement among repeats. Calibration relates indications to a reference standard.',
'Range spans the measurement limits. Sensitivity is output change per input change. Resolution is the smallest distinguishable change. Response time describes the delay in responding to an input change.',
'A linear 0–100 bar transmitter gives 4–20 mA. At 12 mA, pressure = (12 − 4) ÷ (20 − 4) × 100 = 50 bar. The live zero is 4 mA. A reading of 0 mA is outside the stated range.'
],[['ABS · What indicates possible wheel lock?','Wheel-speed sensors reveal changes in rotation that the controller uses to adjust braking pressure.'],['Universal testing machine · Which readings produce a tensile curve?','A load cell measures force and an extensometer measures extension. Divide by initial area and gauge length respectively to obtain engineering stress and strain.'],['Furnace · Why measure temperature continuously?','Thermocouple feedback lets the controller adjust heat input as the load changes.'],['Motor bearing · Does higher vibration prove wear?','Compare acceleration trends and operating conditions. Check alignment and imbalance as alternative explanations.'],['CNC · How is commanded movement checked?','Rotary encoder feedback allows the drive to compare actual and commanded motor position.']], [1]],
['10A','2','PLC fundamentals and industrial control logic',[
'A programmable logic controller is an industrial computer for machine sequencing. Like an embedded controller it reads inputs and commands outputs. Modular I/O, diagnostics and ladder programming support maintenance on the factory floor.',
'The power supply energises the system. Input modules receive sensor signals. The CPU executes the stored program. Output modules command devices such as valve coils or motor contactors. Motor power passes through appropriately rated equipment.',
'Simplified scan cycle • Read inputs → execute the program → update outputs → repeat. A limit switch is a digital input. A continuous 4–20 mA furnace signal needs a compatible analog input.',
'In ladder logic, series tests implement AND, parallel paths implement OR and an inverted test implements NOT. For A = 1 and B = 0, AND gives 0, OR gives 1 and NOT B gives 1.',
'Timers track elapsed time. Counters count events such as rising edges. Interlocks prevent a sequence from proceeding unless required conditions hold. These examples illustrate logic only. Actual machinery requires independently validated safety functions.'
],[['Sorting conveyor · How can a controller separate metal parts?','An inductive sensor detects metal. Track travel to the sorting station before commanding a diverter. Check the position if belt speed varies.'],['Drilling machine · Can the spindle start with a part present and clamp unconfirmed?','The process condition is part present AND clamp confirmed. With inputs 1 and 0 the result is 0.'],['Hydraulic press · When should a ten-second dwell begin?','Begin timing when the required pressure is confirmed. Define the response to loss of confirmation separately.'],['Furnace · What if either temperature or vibration is excessive?','Scale the analog signal into engineering units. Combine the two high-condition flags with OR to request an alarm.'],['Bearing assembly · How can a box receive 100 pieces?','Count one rising edge per part. At the preset, request a stop. Account for parts already in transit and reset only for a new box.'],['Cooling pump · What if the command is on but flow is absent?','A command alone cannot confirm flow. Compare flow feedback with the expected state and flag a discrepancy after the permitted start interval.']], [0]]
]

// Supporting reading added after the teaching materials were prepared.
// Each identifier maps to a publication and its public URL.
const publications = {
  "0": [
    "Penn State · MATSE 81, Lesson 10, Synthesis, Fabrication, and Processing of Materials",
    "https://courses.ems.psu.edu/matse81/book/export/html/2180"
  ],
  "1": [
    "Penn State · MATSE 81, Lesson 1, Materials Classification",
    "https://courses.ems.psu.edu/matse81/book/export/html/2069"
  ],
  "2": [
    "ASQ · Quality Assurance vs Quality Control",
    "https://asq.org/quality-resources/quality-assurance-vs-control"
  ],
  "4": [
    "NPTEL · Automation & Controls, Module 1, Introduction (PDF)",
    "https://archive.nptel.ac.in/content/storage2/courses/112102011/downloads/faq%20of%20module%201.pdf"
  ],
  "5": [
    "OMRON · Technical Explanation for Proximity Sensors (PDF)",
    "https://www.ia.omron.com/data_pdf/guide/41/proximity_tg_e_6_1_1%28overview%29.pdf"
  ],
  "7": [
    "NPTEL · Metal Casting, Lecture 15, Casting Defects",
    "https://archive.nptel.ac.in/content/storage2/courses/112107144/metalcasting/lecture15.htm"
  ],
  "8": [
    "Instron · Test Types",
    "https://instron.com/en/resources/test-types/"
  ],
  "9": [
    "IBM Redbooks · High Availability in WebSphere Messaging Solutions, §1.1 (PDF, p. 20)",
    "https://www.redbooks.ibm.com/redbooks/pdfs/sg247839.pdf#page=20"
  ],
  "10": [
    "U.S. Department of Energy · Operations & Maintenance Best Practices, Release 3.0, Ch. 6 (PDF)",
    "https://www1.eere.energy.gov/femp/pdfs/om_6.pdf"
  ],
  "11": [
    "H. K. D. H. Bhadeshia · Metallurgy of Engineering Materials, University of Cambridge",
    "https://www.phase-trans.msm.cam.ac.uk/2026/CI-SG.html"
  ],
  "12": [
    "American Society for Nondestructive Testing · What Is NDT?",
    "https://www.asnt.org/what-is-nondestructive-testing"
  ],
  "13": [
    "TWI · Production of Defective Welds",
    "https://www.twi-global.com/what-we-do/services-and-support/technical-support/welding-engineering/production-of-defective-welds"
  ],
  "15": [
    "Y. Liu et al. (2025) · Thermomechanical Fatigue Behavior of Gray Cast Iron in Brake Rotors, SAE 2025-01-8319 (abstract)",
    "https://saemobilus.sae.org/papers/thermomechanical-fatigue-behavior-gray-cast-iron-brake-rotors-2025-01-8319"
  ],
  "16": [
    "The Open University · Introduction to Polymers, §6.3, Materials Selection",
    "https://www.open.edu/openlearn/science-maths-technology/chemistry/introduction-polymers/content-section-6.3"
  ],
  "17": [
    "Failure Knowledge Database · Brittle Fracture of Liberty Ships, CB1011020",
    "https://www.shippai.org/fkd/en/cfen/CB1011020.html"
  ],
  "18": [
    "Court of Inquiry · Report on the Comet G-ALYP and G-ALYY accidents (FAA archive, PDF)",
    "https://www.faa.gov/sites/faa.gov/files/2022-10/G-ALYP_Report_0.pdf"
  ],
  "19": [
    "Control.com · Basics of Programmable Logic Controllers (PLCs)",
    "https://control.com/textbook/programmable-logic-controllers/"
  ],
  "20": [
    "NIST/SEMATECH · e-Handbook of Statistical Methods, §8.1.2.4, Bathtub Curve",
    "https://itl.nist.gov/div898/handbook/apr/section1/apr124.htm"
  ],
  "21": [
    "NI · How Can I Scale My 4–20 mA Sensor Data?",
    "https://knowledge.ni.com/KnowledgeArticleDetails?id=kA00Z000000PASfSAO"
  ],
  "22": [
    "AutomationDirect · PLC Ladder Logic tutorial (PDF, pp. 9–10)",
    "https://www.automationdirect.com/resources/microsites/videos/take_aways/VID_L_PLC_001.pdf#page=9"
  ]
}

const sources = {
 '01':['Summary of the opening JJCET industry discussion and the Session 04 review questions. The shaft investigation is a classroom exercise.',[
 [0,'Processing and performance'],[2,'Quality responsibilities']]],
 '02':['Summary of the JJCET materials classification lesson and Session 04 application questions. The component comparisons are teaching examples.',[
 [1,'Material families'],[16,'Choosing materials for a service environment']]],
 '03':['Summary of the JJCET iron and steel lesson and the alloying and cast iron questions in Session 04. The gear example illustrates selection criteria.',[
 [11,'Cast iron microstructures and alloy steels'],[0,'How processing affects properties']]],
 '04':['Review of Sessions 01–03 based on the original Metallurgy Session 4 Google Forms script. The cold-service bracket is a practice scenario.',[
 [11,'Metallurgy review'],[8,'How mechanical tests differ'],[16,'Material selection']]],
 '05':['Adapted from the Session 05 classroom discussion and quiz Sets A and B. The ship and aircraft cases summarise historical investigations. The brake disc is a teaching scenario based on a general failure mechanism.',[
 [17,'Liberty ships • low-temperature fracture'],[18,'Comet • cabin pressure cycling and structural failure'],[15,'Brake discs • thermal cycling and fatigue']]],
 '06':['Reconstructed from Session 06 quiz topics and the NDT discussion. The inspection examples are classroom exercises. Actual acceptance criteria depend on the applicable specification.',[
 [8,'Mechanical testing'],[12,'NDT methods and applications'],[2,'Quality assurance and control']]],
 '07':['Adapted from the Session 07 manufacturing defects lesson and quiz. The foundry and weld investigations are illustrative exercises.',[
 [7,'Gas and shrinkage defects'],[13,'Weld imperfections'],[12,'Choosing an inspection method']]],
 '08':['Adapted from the Session 08 maintenance notes and quiz. The operating hours and repair times are practice data. The five scenarios illustrate diagnostic reasoning.',[
 [10,'Vibration monitoring and lubricant analysis'],[9,'Availability equation for a repairable system'],[20,'Failure rate over time']]],
 '09A':['Adapted from the Session 09A industrial automation lesson and quiz. The welding, bottling and door examples illustrate control sequences.',[
 [4,'Automation categories and applications'],[19,'Sensors, controllers and actuators']]],
 '09B':['Adapted from the JJCET handout “Session 09B — Industrial Sensors and Instrumentation” and the matching quiz. The 12 mA calculation and five applications come from the handout.',[
 [5,'Inductive and capacitive detection'],[21,'Converting current to engineering units']]],
 '10A':['Adapted from the Session 10A PLC fundamentals notes and quiz. The machine sequences are simplified classroom exercises for logic practice.',[
 [19,'PLC architecture and I/O'],[22,'Ladder logic and timer examples'],[21,'Analog signal scaling']]]
}

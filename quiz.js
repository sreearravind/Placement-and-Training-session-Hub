const quizzes = [
 [
  [
   "What does PLC stand for?",
   [
    "Programmable Logic Controller",
    "Process Load Converter",
    "Program Line Counter",
    "Power Logic Contactor"
   ],
   0
  ],
  [
   "What is the primary function of a PLC in a manufacturing industry?",
   [
    "Execute machine control logic",
    "Supply three-phase power",
    "Measure pressure directly",
    "Provide mechanical clamping"
   ],
   0
  ],
  [
   "Which component of a PLC executes the stored control program?",
   [
    "CPU",
    "Input terminal",
    "Power supply",
    "Output relay"
   ],
   0
  ],
  [
   "Which sequence represents the simplified PLC scan cycle?",
   [
    "Read inputs → execute logic → update outputs",
    "Update outputs → erase program → read inputs",
    "Run logic → switch off → read inputs",
    "Read outputs → write sensors → reset"
   ],
   0
  ],
  [
   "Which device normally provides an input signal to a PLC?",
   [
    "Limit switch",
    "Solenoid coil",
    "Indicator lamp",
    "Contactor coil"
   ],
   0
  ],
  [
   "Which PLC programming language resembles electrical relay control circuits?",
   [
    "Ladder diagram",
    "Sequential function chart",
    "Structured text",
    "Function block diagram"
   ],
   0
  ],
  [
   "For an AND logic operation, what is the output when input A is 1 and input B is 0?",
   [
    "0",
    "1",
    "Previous state",
    "Undefined"
   ],
   0
  ],
  [
   "If the input to a NOT logic operation is 0, what is the output?",
   [
    "1",
    "0",
    "Previous state",
    "Undefined"
   ],
   0
  ],
  [
   "An automatic drilling machine should operate only when a component is present and clamping is confirmed. Which logic is suitable?",
   [
    "AND",
    "OR",
    "XOR",
    "NOT"
   ],
   0
  ],
  [
   "An alarm must activate when excessive temperature or excessive vibration is detected. Which logic is required?",
   [
    "OR",
    "AND",
    "XOR",
    "NOR"
   ],
   0
  ],
  [
   "A hydraulic press must maintain pressure for 10 seconds before releasing the component. Which PLC function controls this duration?",
   [
    "Timer",
    "Counter",
    "Comparator alone",
    "Latch alone"
   ],
   0
  ],
  [
   "A conveyor must stop after exactly 100 components have passed a photoelectric sensor. Which PLC function is most suitable?",
   [
    "Counter with a preset",
    "On-delay timer",
    "Analog scaler",
    "Clock relay"
   ],
   0
  ],
  [
   "A heat-treatment furnace uses a temperature transmitter with a continuously varying 4-20 mA signal. What type of PLC input is required?",
   [
    "Analog current input",
    "Digital input",
    "Analog output",
    "Pulse output"
   ],
   0
  ],
  [
   "A machine cycle must not start unless its required operating conditions are satisfied. What is this control arrangement called?",
   [
    "Interlock",
    "Signal scaling",
    "Calibration",
    "Speed regulation"
   ],
   0
  ],
  [
   "A PLC must control a high-power three-phase conveyor motor. Which device can switch the motor power based on the PLC command?",
   [
    "Motor-rated contactor",
    "Proximity switch",
    "Thermocouple",
    "PLC input card"
   ],
   0
  ]
 ],
 [
  [
   "What is the primary function of a sensor?",
   [
    "Detect a condition and produce a signal",
    "Deliver mechanical power",
    "Store the program",
    "Regulate mains voltage"
   ],
   0
  ],
  [
   "Which is an example of a contact sensor?",
   [
    "Mechanical limit switch",
    "Inductive proximity probe",
    "Ultrasonic rangefinder",
    "Photoelectric beam"
   ],
   0
  ],
  [
   "Which proximity sensor is specifically suited to detecting metallic components?",
   [
    "Inductive",
    "Capacitive only for liquids",
    "Ultrasonic range sensor",
    "Thermocouple"
   ],
   0
  ],
  [
   "Which proximity sensor operates through changes in capacitance?",
   [
    "Capacitive",
    "Inductive",
    "Photoelectric",
    "Magnetic reed"
   ],
   0
  ],
  [
   "Which sensor uses a light beam to detect passing objects?",
   [
    "Photoelectric",
    "Inductive",
    "Thermocouple",
    "Strain gauge"
   ],
   0
  ],
  [
   "Which sensor measures distance using reflected sound waves?",
   [
    "Ultrasonic",
    "Optical encoder",
    "Capacitive",
    "Load cell"
   ],
   0
  ],
  [
   "Which sensor is commonly used for measuring furnace temperature?",
   [
    "Thermocouple",
    "Load cell",
    "Encoder",
    "Accelerometer"
   ],
   0
  ],
  [
   "Which sensor is used to measure hydraulic fluid pressure?",
   [
    "Pressure transducer",
    "Thermocouple",
    "Rotary encoder",
    "Flow switch"
   ],
   0
  ],
  [
   "During a tensile test, an engineer wants to measure the force applied to the specimen. Which device is required?",
   [
    "Load cell",
    "Extensometer",
    "Tachometer",
    "Thermistor"
   ],
   0
  ],
  [
   "A CNC machine requires accurate angular position feedback from its motor. Which device is suitable?",
   [
    "Rotary encoder",
    "Pressure sensor",
    "Load cell",
    "Limit switch alone"
   ],
   0
  ],
  [
   "A factory motor develops abnormal vibration due to possible bearing wear. Which sensor is most suitable for monitoring it?",
   [
    "Accelerometer",
    "Static pressure gauge",
    "Thermocouple",
    "Level switch"
   ],
   0
  ],
  [
   "Which is an example of an analog industrial signal?",
   [
    "Continuous 4–20 mA current",
    "Relay open or closed",
    "Binary flag",
    "Pulse count"
   ],
   0
  ],
  [
   "Repeated measurements are close to one another but far from the true value. The instrument has:",
   [
    "High precision and low accuracy",
    "High accuracy and low precision",
    "Both high",
    "Both low"
   ],
   0
  ],
  [
   "A linear pressure transmitter measures 0-100 bar using a 4-20 mA output. What pressure corresponds to 12 mA?",
   [
    "50 bar",
    "12 bar",
    "60 bar",
    "75 bar"
   ],
   0
  ],
  [
   "An automotive ABS system detects differences in wheel rotational speeds. Which physical quantity is monitored by the wheel-speed sensors?",
   [
    "Angular speed",
    "Brake fluid pressure",
    "Linear acceleration of the body",
    "Disc temperature"
   ],
   0
  ]
 ],
 [
  [
   "What is the primary objective of industrial automation?",
   [
    "Control processes consistently with less manual intervention",
    "Remove all inspection",
    "Increase handling time",
    "Eliminate maintenance"
   ],
   0
  ],
  [
   "Which is an example of manual manufacturing?",
   [
    "Operator filing a part by hand",
    "Robot placing parts",
    "Programmed CNC turning",
    "Automatic filling"
   ],
   0
  ],
  [
   "A dedicated bottling line producing identical products is an example of:",
   [
    "Fixed automation",
    "Manual production",
    "Flexible job shop",
    "Hand assembly"
   ],
   0
  ],
  [
   "A CNC machine manufacturing different components by changing its program represents:",
   [
    "Programmable automation",
    "Fixed automation",
    "Manual machining",
    "Passive inspection"
   ],
   0
  ],
  [
   "Which element processes sensor signals and makes control decisions?",
   [
    "Controller",
    "Actuator",
    "Workpiece",
    "Transducer alone"
   ],
   0
  ],
  [
   "Which device converts a control command into physical movement?",
   [
    "Actuator",
    "Sensor",
    "Controller memory",
    "Signal conditioner"
   ],
   0
  ],
  [
   "Which control system operates without output feedback?",
   [
    "Open loop",
    "Closed loop",
    "Feedback control",
    "Servo position loop"
   ],
   0
  ],
  [
   "A furnace automatically adjusts its heater using measured temperature. This is an example of:",
   [
    "Closed-loop control",
    "Open-loop heating",
    "Manual control",
    "Uncontrolled cooling"
   ],
   0
  ],
  [
   "What is the working medium in a pneumatic actuator?",
   [
    "Compressed air",
    "Hydraulic oil",
    "Steam only",
    "Liquid coolant"
   ],
   0
  ],
  [
   "Which actuator is generally suitable for high-force metal forming?",
   [
    "Hydraulic cylinder",
    "Small air cylinder",
    "Solenoid indicator",
    "Stepper pointer"
   ],
   0
  ],
  [
   "What does PLC stand for?",
   [
    "Programmable Logic Controller",
    "Power Line Converter",
    "Process Level Circuit",
    "Program Load Connector"
   ],
   0
  ],
  [
   "What does CNC stand for?",
   [
    "Computer Numerical Control",
    "Central Network Circuit",
    "Controlled Numeric Current",
    "Computer Normal Calibration"
   ],
   0
  ],
  [
   "An automotive company introduces robotic spot welding. What is the major advantage?",
   [
    "Repeatable weld placement and timing",
    "No need for fixtures",
    "Zero electrode wear",
    "No need for quality checks"
   ],
   0
  ],
  [
   "A bottling machine detects a bottle and opens a filling valve. Which component physically operates the valve?",
   [
    "Valve actuator",
    "Bottle detector",
    "PLC memory",
    "Counter"
   ],
   0
  ],
  [
   "An automatic door detects a person and opens using an electric motor. Which sequence correctly represents its operation?",
   [
    "Sensor → controller → motor",
    "Motor → controller → sensor only",
    "Controller → door → input only",
    "Power supply → sensor only"
   ],
   0
  ]
 ],
 [
  [
   "What is the primary objective of industrial maintenance?",
   [
    "Preserve equipment function and reliability",
    "Maximise breakdowns",
    "Increase unplanned stops",
    "Replace every asset daily"
   ],
   0
  ],
  [
   "Replacing a motor only after it has stopped functioning is an example of:",
   [
    "Breakdown maintenance",
    "Scheduled preventive maintenance",
    "Predictive maintenance",
    "Design improvement"
   ],
   0
  ],
  [
   "Changing engine oil after every 5,000 km is an example of:",
   [
    "Scheduled preventive maintenance",
    "Breakdown maintenance",
    "Predictive modelling",
    "Emergency repair"
   ],
   0
  ],
  [
   "Which maintenance approach uses sensor data to forecast equipment failures?",
   [
    "Predictive maintenance",
    "Run to failure",
    "Fixed calendar maintenance alone",
    "Unplanned replacement"
   ],
   0
  ],
  [
   "Which technique is most suitable for identifying imbalance in a rotating shaft?",
   [
    "Vibration analysis",
    "Dye penetrant inspection",
    "Hardness testing",
    "Chemical analysis"
   ],
   0
  ],
  [
   "An aircraft engine shows continuously increasing vibration. What is the most appropriate initial action?",
   [
    "Report the trend and initiate approved diagnostic checks",
    "Ignore until failure",
    "Assume a specific bearing has failed",
    "Suppress the warning"
   ],
   0
  ],
  [
   "What does MTBF stand for?",
   [
    "Mean time between failures",
    "Mean time before fitting",
    "Maximum time between faults",
    "Minimum time before failure"
   ],
   0
  ],
  [
   "A machine operates for 600 hours and experiences 3 failures. What is its estimated MTBF?",
   [
    "200 h",
    "600 h",
    "1800 h",
    "300 h"
   ],
   0
  ],
  [
   "A machine requires 12 hours of total repair time for 4 repairs. What is its MTTR?",
   [
    "3 h",
    "4 h",
    "12 h",
    "48 h"
   ],
   0
  ],
  [
   "A machine has an MTBF of 90 hours and an MTTR of 10 hours. What is its steady-state availability?",
   [
    "90%",
    "10%",
    "80%",
    "100%"
   ],
   0
  ],
  [
   "Which stage of the bathtub curve is typically associated with manufacturing defects?",
   [
    "Early life",
    "Steady useful life",
    "Wear-out only",
    "End of overhaul"
   ],
   0
  ],
  [
   "Increasing metallic particles in wind turbine gearbox lubricant may indicate:",
   [
    "Internal wear",
    "Improved lubrication by itself",
    "Lower friction guaranteed",
    "Normal oil colour change only"
   ],
   0
  ],
  [
   "An aircraft structural component develops a crack under repeated loading below its yield strength. This phenomenon is called:",
   [
    "Fatigue",
    "Creep alone",
    "Yielding in a single pull",
    "Thermal expansion"
   ],
   0
  ],
  [
   "What does Remaining Useful Life (RUL) represent?",
   [
    "Estimated operating life left to a defined limit",
    "Elapsed operating time",
    "Repair duration",
    "Time since purchase"
   ],
   0
  ],
  [
   "How can machine learning help identify cutting tool deterioration in a CNC machine?",
   [
    "Learn wear patterns from force and vibration histories",
    "Use part number alone",
    "Assume every tool lasts equally long",
    "Ignore changes in cutting speed"
   ],
   0
  ]
 ],
 [
  [
   "Small rounded cavities caused by trapped gas in a metal casting are known as:",
   [
    "Gas porosity",
    "Cold shuts",
    "Hot tears",
    "Mismatch"
   ],
   0
  ],
  [
   "What is the principal purpose of a riser in a casting process?",
   [
    "Feed liquid metal during shrinkage",
    "Vent gas only",
    "Add sand",
    "Accelerate freezing in the feeder"
   ],
   0
  ],
  [
   "Two streams of molten metal meet inside a mould but fail to fuse properly. Which casting defect can result?",
   [
    "Cold shut",
    "Gas pore",
    "Undercut",
    "Flash"
   ],
   0
  ],
  [
   "Which manufacturing practice helps minimise non-metallic inclusions in cast components?",
   [
    "Clean melt handling and filtration",
    "Turbulent pouring",
    "Mix slag into the stream",
    "Remove all filters"
   ],
   0
  ],
  [
   "Which welding defect occurs when the weld metal fails to fuse adequately with the base metal?",
   [
    "Lack of fusion",
    "Undercut",
    "Overlap of mould halves",
    "Gas porosity"
   ],
   0
  ],
  [
   "A groove is observed in the base metal along the toe of a weld. What is this defect called?",
   [
    "Undercut",
    "Root porosity",
    "Spatter",
    "Excess reinforcement"
   ],
   0
  ],
  [
   "Which practice is particularly useful for reducing gas porosity during gas-shielded welding?",
   [
    "Clean surfaces and maintain proper shielding gas coverage",
    "Increase drafts",
    "Leave oil on the joint",
    "Block the gas nozzle"
   ],
   0
  ],
  [
   "The weld fails to achieve the required penetration at the root of a joint. Which discontinuity does this describe?",
   [
    "Incomplete root penetration",
    "Toe undercut",
    "Slag inclusion",
    "Crater crack"
   ],
   0
  ],
  [
   "Which NDT method is particularly suitable for detecting internal gas porosity in an aluminium casting?",
   [
    "Radiographic testing",
    "Liquid penetrant testing",
    "Magnetic particle testing",
    "Visual inspection only"
   ],
   0
  ],
  [
   "An aluminium aerospace component is suspected of having a fine surface-breaking crack. Which inspection method is most appropriate?",
   [
    "Liquid penetrant testing",
    "Magnetic particle testing",
    "Hardness testing",
    "Visual inspection alone"
   ],
   0
  ],
  [
   "Which inspection method uses high-frequency sound waves to investigate suitable internal discontinuities in a thick steel weld?",
   [
    "Ultrasonic testing",
    "Radiography",
    "Magnetic particle testing",
    "Liquid penetrant testing"
   ],
   0
  ],
  [
   "Which method is specifically suitable for detecting surface and near-surface cracks in ferromagnetic steel components using magnetic fields?",
   [
    "Magnetic particle testing",
    "Liquid penetrant testing",
    "Radiography",
    "Visual testing"
   ],
   0
  ],
  [
   "A manufacturing company repeatedly detects gas porosity in its aluminium castings. Which action is most appropriate for identifying why the problem occurs?",
   [
    "Investigate melt gas content and process records by batch",
    "Repaint the parts",
    "Sort without investigating",
    "Relax limits without approval"
   ],
   0
  ],
  [
   "A finished component contains a discontinuity that exceeds the applicable acceptance limit. What should the quality engineer do first?",
   [
    "Identify and segregate the part for documented review",
    "Ship immediately",
    "Blend out without approval",
    "Delete the record"
   ],
   0
  ],
  [
   "After modifying welding parameters to eliminate a recurring defect, what is the most appropriate next step?",
   [
    "Verify results by inspection and monitor recurrence",
    "Close without testing",
    "Discard process records",
    "Change the limits"
   ],
   0
  ]
 ],
 [
  [
   "Which mechanical test is used to determine the yield strength, ultimate tensile strength and percentage elongation of a metallic material?",
   [
    "Tensile test",
    "Charpy test",
    "Vickers test",
    "Creep test"
   ],
   0
  ],
  [
   "Which test is most suitable for evaluating the notch toughness of structural steel intended for low-temperature marine applications?",
   [
    "Charpy V-notch impact test at relevant temperatures",
    "Room-temperature tensile test",
    "Hardness survey",
    "Compression test"
   ],
   0
  ],
  [
   "An aircraft component must withstand thousands of repeated loading cycles. Which mechanical test is most appropriate for evaluating its durability?",
   [
    "Fatigue testing under representative cycles",
    "One static overload",
    "Hardness testing",
    "Single impact test"
   ],
   0
  ],
  [
   "What property is primarily measured using a Vickers hardness test?",
   [
    "Resistance to indentation",
    "Fracture toughness",
    "Cyclic endurance",
    "Elastic modulus directly"
   ],
   0
  ],
  [
   "What is the primary objective of non-destructive testing in engineering industries?",
   [
    "Evaluate integrity while preserving usability",
    "Determine breaking load by rupture",
    "Remove all flaws",
    "Guarantee infinite service"
   ],
   0
  ],
  [
   "Which inspection method uses a liquid that enters surface-breaking discontinuities through capillary action?",
   [
    "Liquid penetrant testing",
    "Radiography",
    "Ultrasonic testing",
    "Magnetic particle testing"
   ],
   0
  ],
  [
   "Why is magnetic particle testing generally unsuitable for inspecting aluminium alloy components?",
   [
    "Aluminium is not ferromagnetic",
    "Aluminium is always porous",
    "Aluminium blocks light",
    "Aluminium has no conductivity"
   ],
   0
  ],
  [
   "Which non-destructive testing method uses high-frequency sound waves to detect suitable internal discontinuities?",
   [
    "Ultrasonic testing",
    "Radiography",
    "Visual inspection",
    "Liquid penetrant testing"
   ],
   0
  ],
  [
   "Which inspection method uses penetrating X-rays or gamma rays to reveal internal discontinuities in castings and welds?",
   [
    "Radiography",
    "Ultrasonic testing",
    "Eddy current testing",
    "Penetrant testing"
   ],
   0
  ],
  [
   "Which statement best describes the difference between Quality Assurance (QA) and Quality Control (QC)?",
   [
    "QA builds confidence in processes and QC checks conformity",
    "QA is only final inspection",
    "QC sets all company policy",
    "Both mean destructive testing"
   ],
   0
  ],
  [
   "A manufacturing company receives a batch of steel rods from an external supplier. Which quality control stage should verify the material before production begins?",
   [
    "Incoming inspection",
    "In-process inspection",
    "Final dispatch inspection",
    "Warranty review"
   ],
   0
  ],
  [
   "During manufacturing, a component is found to be outside its specified dimensional tolerance. What is the most appropriate initial quality control action?",
   [
    "Contain the item and document the nonconformity",
    "Pass it to assembly",
    "Alter the drawing informally",
    "Mix it with good items"
   ],
   0
  ],
  [
   "A quality engineer suspects a surface-breaking crack in a non-porous aluminium aircraft component. Which method is most appropriate for confirming the crack without damaging the component?",
   [
    "Liquid penetrant testing",
    "Magnetic particle testing",
    "Tensile testing",
    "Charpy testing"
   ],
   0
  ],
  [
   "An automotive manufacturer suspects internal gas porosity in an aluminium casting. Which inspection method is particularly suitable for revealing this volumetric defect?",
   [
    "Radiography",
    "Surface penetrant inspection",
    "Magnetic particle testing",
    "Surface profilometry"
   ],
   0
  ],
  [
   "A supplier delivers 1,000 metallic components for a safety-critical engineering application. Which approach provides the most appropriate basis for quality verification?",
   [
    "Apply the specified inspection plan and traceability requirements",
    "Check one convenient part",
    "Trust packaging alone",
    "Use a fixed 1% sample regardless of risk"
   ],
   0
  ]
 ],
 [
  [
   "A welded steel structure fractures suddenly during winter operation with very little plastic deformation. Which failure mechanism is most likely?",
   [
    "Brittle fracture",
    "Ductile overload",
    "High-temperature creep",
    "Abrasive wear"
   ],
   0
  ],
  [
   "Steel A has higher tensile strength but lower impact toughness than Steel B at the operating temperature. Both satisfy the minimum design strength. Which is preferable for a ship operating in cold waters?",
   [
    "Steel B for its higher impact toughness",
    "Steel A solely for its strength",
    "Either regardless of toughness",
    "Always the harder steel"
   ],
   0
  ],
  [
   "Why did continuous welded construction contribute to the severity of some Liberty Ship fractures?",
   [
    "Long uninterrupted crack paths",
    "Welding eliminates residual stresses",
    "Welds prevent all yielding",
    "Welding guarantees crack arrest"
   ],
   0
  ],
  [
   "A steel absorbs considerably less impact energy at minus 20 degrees Celsius than at room temperature. What does this indicate?",
   [
    "Reduced low-temperature notch toughness",
    "Higher cold ductility",
    "Improved weldability",
    "Higher corrosion resistance"
   ],
   0
  ],
  [
   "Which qualification procedure is most appropriate when selecting steel plates for a welded offshore structure?",
   [
    "Verify strength and specified notch toughness at relevant temperatures plus weld qualification",
    "Hardness alone",
    "Room-temperature strength alone",
    "Visual inspection only"
   ],
   0
  ],
  [
   "An aircraft component develops a crack after thousands of loading cycles, although the applied stress remains below its ultimate tensile strength. What does this demonstrate?",
   [
    "Fatigue below static failure stress",
    "One-time overload is essential",
    "Fatigue requires melting",
    "Only corrosion causes cracking"
   ],
   0
  ],
  [
   "Why is a successful one-time pressure test insufficient to establish the complete service life of an aircraft fuselage?",
   [
    "It cannot establish resistance to repeated cycles",
    "Pressure never produces stress",
    "A proof test measures fatigue life directly",
    "One load simulates every flight"
   ],
   0
  ],
  [
   "A designer identifies high local stresses around an opening in an aluminium fuselage. Which design modification is most appropriate for reducing the stress concentration?",
   [
    "Increase corner radii and smooth transitions",
    "Sharpen the corners",
    "Cut a notch at the edge",
    "Reduce radius further"
   ],
   0
  ],
  [
   "Why should aircraft fatigue qualification reproduce representative flight-loading conditions?",
   [
    "Load spectrum and sequence influence crack development",
    "Only peak strength matters",
    "To eliminate all inspections",
    "Cycles do not affect cracks"
   ],
   0
  ],
  [
   "An inspection reveals a small crack in an aircraft structural component. Which engineering response is most appropriate?",
   [
    "Report and obtain an approved structural assessment before release",
    "Ignore until visible from outside",
    "Paint over the crack",
    "Repair without engineering review"
   ],
   0
  ],
  [
   "Why is grey cast iron widely used for conventional automotive brake discs?",
   [
    "Good damping and heat transfer at reasonable cost",
    "Highest tensile ductility",
    "Zero thermal expansion",
    "Lowest density of all alloys"
   ],
   0
  ],
  [
   "During braking, different regions of a brake disc experience unequal temperatures and unequal thermal expansion. What is the principal mechanical consequence?",
   [
    "Thermal stress from constrained expansion",
    "Uniform stress-free expansion always",
    "Instant melting",
    "Chemical hardening"
   ],
   0
  ],
  [
   "Compared with flake graphite in grey cast iron, what is a general advantage of spheroidal graphite in nodular cast iron?",
   [
    "Lower local stress concentration and greater ductility",
    "Sharper graphite tips",
    "Complete loss of toughness",
    "No carbon present"
   ],
   0
  ],
  [
   "A component repeatedly fails because of an unfavourable combination of material selection, sharp geometry and manufacturing defects. Which approach is most appropriate?",
   [
    "Joint review of design, metallurgy and manufacturing",
    "Change only the colour",
    "Blame only the supplier",
    "Increase hardness without analysis"
   ],
   0
  ],
  [
   "After identifying the root cause of a metallurgical failure, which action provides the strongest basis for preventing recurrence?",
   [
    "Implement corrective action and verify its effectiveness",
    "File the report alone",
    "Replace only the broken part",
    "Stop recording failures"
   ],
   0
  ]
 ],
 [
  [
   "Which material was primarily associated with the Liberty Ship brittle fracture failures?",
   [
    "Low-carbon steel",
    "Grey cast iron",
    "Aluminium alloy",
    "Titanium alloy"
   ],
   0
  ],
  [
   "Which material property becomes particularly important when a steel structure operates at very low temperatures?",
   [
    "Low-temperature fracture toughness",
    "Electrical conductivity",
    "Polishability",
    "Density alone"
   ],
   0
  ],
  [
   "Which mechanical test is commonly used to investigate the ductile-to-brittle transition behaviour of steel?",
   [
    "Charpy impact tests over a range of temperatures",
    "Vickers test only",
    "Room-temperature compression",
    "Salt spray testing"
   ],
   0
  ],
  [
   "Which alloying element can improve the low-temperature toughness of steel?",
   [
    "Nickel",
    "Sulphur",
    "Phosphorus",
    "Lead"
   ],
   0
  ],
  [
   "What was an important engineering lesson from the Liberty Ship failures?",
   [
    "Specify adequate toughness and control crack paths",
    "Specify only tensile strength",
    "Assume welds arrest all cracks",
    "Ignore service temperature"
   ],
   0
  ],
  [
   "What was the principal failure mechanism associated with the 1954 de Havilland Comet structural failures?",
   [
    "Fatigue cracking during pressurisation cycles",
    "High-temperature creep",
    "Abrasive wear",
    "Single landing overload"
   ],
   0
  ],
  [
   "Why are aluminium alloys widely used in aerospace structural applications?",
   [
    "High strength relative to weight",
    "Higher density than steel",
    "Infinite fatigue life",
    "No corrosion in any environment"
   ],
   0
  ],
  [
   "Which operating condition produces repeated loading in the fuselage of a pressurised commercial aircraft?",
   [
    "Cabin pressurisation and depressurisation",
    "Constant cabin temperature",
    "A single static proof load",
    "Surface painting"
   ],
   0
  ],
  [
   "What is an important advantage of using appropriately rounded structural openings in aircraft design?",
   [
    "Reduced stress concentration",
    "No membrane stress",
    "Higher corner stress",
    "Elimination of all fatigue"
   ],
   0
  ],
  [
   "Which validation approach became particularly important following the Comet fatigue investigations?",
   [
    "Full-scale cyclic pressure testing",
    "Hardness testing alone",
    "A single pressure hold",
    "Visual finish inspection"
   ],
   0
  ],
  [
   "Which type of cast iron is commonly used in conventional automotive brake discs?",
   [
    "Grey cast iron",
    "White cast iron",
    "Malleable cast iron",
    "Chilled white iron only"
   ],
   0
  ],
  [
   "What is the characteristic graphite morphology in grey cast iron?",
   [
    "Flakes",
    "Spheres",
    "Temper carbon clusters",
    "Carbon entirely in cementite"
   ],
   0
  ],
  [
   "Repeated heating during braking and subsequent cooling can contribute to which failure mechanism in brake discs?",
   [
    "Thermal fatigue",
    "Steady-state creep alone",
    "Galvanic corrosion alone",
    "Cold shut"
   ],
   0
  ],
  [
   "Which industrial department primarily investigates the root cause of an unexpected component fracture?",
   [
    "Failure analysis and materials engineering",
    "Dispatch",
    "Sales",
    "Payroll"
   ],
   0
  ],
  [
   "Which statement best represents the common engineering lesson from the three industrial case studies?",
   [
    "Match material, geometry and processing to service loads",
    "Choose highest hardness always",
    "Ignore operating conditions",
    "Rely solely on final appearance"
   ],
   0
  ]
 ],
 [
  [
   "What is the primary focus of metallurgy in engineering?",
   [
    "Designing electronic circuits",
    "Studying metals, their properties, processing and performance",
    "Developing only polymer products",
    "Studying atmospheric pressure"
   ],
   1,
   "Metallurgy connects processing, structure, properties and service performance of metals."
  ],
  [
   "Which industrial department most directly checks whether a manufactured metal component meets specifications?",
   [
    "Quality assurance / quality control",
    "Human resources",
    "Advertising",
    "Customer billing"
   ],
   0,
   "QA/QC evaluates conformity using inspections, tests and standards."
  ],
  [
   "A cracked metal shaft returned from service is most appropriately investigated first through collaboration with which technical activity?",
   [
    "Failure analysis and materials engineering",
    "Packaging design only",
    "Payroll",
    "Sales promotion"
   ],
   0,
   "Failure analysis identifies contributing causes through examination, testing and service history."
  ],
  [
   "Which sequence best represents how metallurgy supports manufacturing?",
   [
    "Material selection → processing → testing → service performance",
    "Marketing → salary → inventory → transport",
    "Painting → packaging → invoicing → advertising",
    "Only machining, without checking properties"
   ],
   0,
   "Materials selection, processing, verification and performance are linked."
  ],
  [
   "Which property is commonly associated with many engineering metals?",
   [
    "Good electrical and thermal conductivity",
    "Complete transparency",
    "Zero thermal expansion",
    "Always brittle at room temperature"
   ],
   0,
   "Many metals conduct heat and electricity well, although properties vary."
  ],
  [
   "Which is a non-metallic engineering material?",
   [
    "Aluminium",
    "Copper",
    "Ceramic",
    "Steel"
   ],
   2,
   "Ceramics are inorganic non-metallic materials."
  ],
  [
   "Why is aluminium widely used in aircraft structures?",
   [
    "High density",
    "Relatively low density and useful strength-to-weight ratio in suitable alloys",
    "It never corrodes",
    "It is harder than all steels"
   ],
   1,
   "Suitable aluminium alloys combine low density with useful mechanical properties."
  ],
  [
   "Which material family is typically selected when electrical insulation is the primary requirement?",
   [
    "Conductive copper alloy",
    "Electrical insulating ceramic or polymer",
    "Pure aluminium wire",
    "Structural steel"
   ],
   1,
   "Many polymers and ceramics resist electrical current."
  ],
  [
   "For an engineering component operating at very high temperatures, material selection should particularly consider:",
   [
    "Only surface colour",
    "High-temperature strength and oxidation resistance",
    "Only initial purchase price",
    "Only decorative finish"
   ],
   1,
   "Temperature-dependent mechanical and chemical stability matter in service."
  ],
  [
   "Steel is principally an alloy of:",
   [
    "Iron and carbon",
    "Copper and zinc",
    "Aluminium and magnesium",
    "Nickel and titanium"
   ],
   0,
   "Steel is principally an iron–carbon alloy, often with additional alloying elements."
  ],
  [
   "What is the main purpose of adding alloying elements to steel?",
   [
    "To adjust properties for the intended application",
    "To ensure all steels have identical properties",
    "To remove all carbon automatically",
    "Only to change the colour"
   ],
   0,
   "Alloying modifies properties such as strength, corrosion resistance and hardenability."
  ],
  [
   "Chromium is especially important in stainless steels because it improves:",
   [
    "Corrosion and oxidation resistance",
    "Electrical insulation",
    "Density reduction to that of magnesium",
    "Transparency"
   ],
   0,
   "Sufficient chromium enables a protective chromium-rich passive film."
  ],
  [
   "Nickel is commonly added to certain steels to improve:",
   [
    "Toughness and austenite stability",
    "Electrical insulation only",
    "Complete elimination of iron",
    "Brittleness in every condition"
   ],
   0,
   "Nickel can enhance toughness and stabilize austenite in selected steel grades."
  ],
  [
   "Tungsten is commonly associated with which application?",
   [
    "High-speed tool steels needing hot hardness",
    "Disposable plastic packaging",
    "Rubber seals",
    "Wooden beams"
   ],
   0,
   "Tungsten-containing tool steels can retain hardness at elevated cutting temperatures."
  ],
  [
   "Vanadium is used in some steels mainly for:",
   [
    "Grain refinement and carbide strengthening",
    "Making the metal transparent",
    "Eliminating all need for heat treatment",
    "Changing iron into copper"
   ],
   0,
   "Vanadium carbides/nitrides can strengthen steel and control grain growth."
  ],
  [
   "Silicon is commonly used during steelmaking as:",
   [
    "A deoxidizer",
    "A plasticizer",
    "A refrigerant",
    "A coating solvent"
   ],
   0,
   "Silicon reacts with oxygen in molten steel and is also an intentional alloying addition in some grades."
  ],
  [
   "Cobalt is a useful addition in some high-performance tool alloys primarily because it can contribute to:",
   [
    "Elevated-temperature performance / hot hardness",
    "Water solubility",
    "Electrical non-conductivity in all steels",
    "Complete resistance to every form of wear"
   ],
   0,
   "Cobalt is used in some heat-resistant and cutting-tool alloys to support hot performance."
  ],
  [
   "The characteristic graphite form in grey cast iron is generally:",
   [
    "Flakes",
    "Spheres only",
    "Continuous polymer fibres",
    "No carbon at all"
   ],
   0,
   "Grey cast iron commonly contains flake graphite."
  ],
  [
   "White cast iron is generally associated with:",
   [
    "A high proportion of carbon bound as carbides/cementite",
    "Large graphite flakes throughout",
    "Only spherical graphite",
    "No iron content"
   ],
   0,
   "White cast iron contains hard carbide-rich microstructures, making it wear resistant but brittle."
  ],
  [
   "Malleable cast iron is typically produced by:",
   [
    "Heat treating suitable white cast iron",
    "Melting rubber into steel",
    "Adding paint to grey cast iron",
    "Cold rolling an aluminium sheet"
   ],
   0,
   "Annealing suitable white iron produces temper-carbon aggregates and improves ductility."
  ],
  [
   "Nodular (ductile) cast iron is distinguished mainly by:",
   [
    "Spheroidal graphite particles",
    "Graphite flakes only",
    "Absence of carbon",
    "Polymer reinforcement"
   ],
   0,
   "Spheroidal graphite reduces stress concentration relative to flakes."
  ],
  [
   "Which material-selection priority is especially critical for a weight-sensitive aircraft component?",
   [
    "Strength-to-weight ratio",
    "Paint colour alone",
    "Maximum density",
    "Minimum melting point"
   ],
   0,
   "Low weight combined with adequate mechanical performance is important in aerospace structures."
  ],
  [
   "A marine component exposed to seawater should primarily be evaluated for:",
   [
    "Corrosion resistance and service loading",
    "Only surface gloss",
    "Only electrical colour code",
    "Only packaging weight"
   ],
   0,
   "Seawater exposure demands corrosion-conscious design alongside mechanical performance."
  ],
  [
   "Why are alloyed steels often selected for automotive gears and shafts?",
   [
    "They can provide suitable strength, toughness and wear resistance after appropriate processing",
    "They are always lighter than aluminium",
    "They never need inspection",
    "They cannot fail under cyclic loading"
   ],
   0,
   "Alloy choice and processing help balance mechanical and wear requirements."
  ],
  [
   "An engineering team must select a material for an automotive exhaust component. Which property combination is most relevant?",
   [
    "Oxidation resistance and strength at operating temperature",
    "Transparency and water absorption",
    "Magnetic colour",
    "Only room-temperature appearance"
   ],
   0,
   "Exhaust service involves high temperatures and reactive environments."
  ]
 ]
]
// Original prompts are from the JJCET training quizzes. No response data is included.
function quizSource(i){
 return i===8
 ? 'Session 04 uses the original Google Forms script questions, choices and feedback.'
 : 'The questions come from the JJCET class quiz. Answer choices and keys were reconstructed for practice.'
}

/** "Your Path to the Cockpit" roadmap (Pilot Training page) — text supplied by the client. */
export type RoadmapStage = {
  title: string;
  intro: string;
  flow: string[];
  points: string[];
  note?: string;
};

export const roadmap: RoadmapStage[] = [
  {
    title: "Medical Assessment",
    intro: "Confirm you are medically fit to fly before you invest in training.",
    flow: ["Class 2 Medical", "Class 1 Medical"],
    points: [
      "Class 2 assessment with a DGCA-empanelled medical examiner",
      "Class 1 assessment at an approved centre or examiner",
      "Covers vision, hearing, heart health and general fitness",
    ],
    note: "Tip: clear your Class 1 early, before paying major flying fees.",
  },
  {
    title: "Documentation & Computer Number",
    intro: "Set up your DGCA identity so you can apply for exams and licences.",
    flow: ["Eligibility check", "DGCA documentation", "Computer Number"],
    points: [
      "Class 12 with Physics and Mathematics from a recognised board",
      "Keep mark sheets, ID and proof of age ready, with matching details",
      "Apply for your DGCA Computer Number, used for your exams and licensing",
    ],
    note: "You must be at least 18 to be issued a CPL.",
  },
  {
    title: "DGCA Ground School",
    intro: "Build the theory every safe and confident pilot relies on.",
    flow: ["Navigation", "Meteorology", "Regulations", "Technical", "RTR"],
    points: [
      "Air Navigation: charts, flight planning and instruments",
      "Aviation Meteorology: weather systems, reports and forecasts",
      "Air Regulations: rules of the air and Indian procedures",
      "Technical General and Specific: airframes, engines, systems and your aircraft type",
      "RTR(A): radio rules, phraseology and practical radio communication",
    ],
  },
  {
    title: "DGCA Examinations",
    intro: "Turn your preparation into cleared papers.",
    flow: ["Preparation", "Subject exams", "Results"],
    points: [
      "Revision, question practice and mock tests",
      "Apply for and sit the DGCA subject papers",
      "Clear the RTR(A) written and practical tests",
      "Check results and plan any re-attempts",
    ],
  },
  {
    title: "Flight School Selection",
    intro: "Choose the Flying Training Organisation (FTO) that suits your goals and budget.",
    flow: ["FTO evaluation", "Admission", "Enrolment"],
    points: [
      "Compare DGCA-approved FTOs in India, or approved schools abroad",
      "Check fleet, instructor availability, weather, waiting time and total cost",
      "Complete admission, fees and joining formalities",
    ],
    note: "Training abroad? A foreign licence must be converted to a DGCA CPL.",
  },
  {
    title: "Practical Flight Training",
    intro: "Take the controls and build your flying hours.",
    flow: ["Dual", "Solo", "Cross-country", "Instrument", "Night flying"],
    points: [
      "Dual flying with an instructor to master the basics",
      "Solo flights to build command and confidence",
      "Cross-country navigation between airfields",
      "Instrument and night flying",
    ],
    note: "A CPL needs at least 200 flying hours, including 100 as Pilot-in-Command.",
  },
  {
    title: "CPL Completion & Licensing",
    intro: "Complete every requirement and receive your Commercial Pilot Licence.",
    flow: ["Flying requirements", "Skill tests", "DGCA licensing"],
    points: [
      "Verify your logbook and mandatory flying hours",
      "Pass the required flight skill tests",
      "Hold a valid Class 1 Medical, RTR(A) and English Language Proficiency",
      "Submit your CPL application to DGCA",
    ],
  },
  {
    title: "Type Rating",
    intro: "Qualify on a specific airliner, such as the Airbus A320 or Boeing 737.",
    flow: ["Ground school", "Simulator", "Assessments", "Endorsement"],
    points: [
      "Study the aircraft's systems and performance",
      "Train in a full flight simulator on normal and emergency procedures",
      "Clear the assessments and checks",
      "Get the type added to your licence",
    ],
    note: "Airline selection is competitive. A type rating alone does not guarantee a job.",
  },
];

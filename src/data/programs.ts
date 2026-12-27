export const bpt = {
  code: "BPT", name: "Bachelor of Physiotherapy", years: "5 years", split: "4 years of study and 1 year of clinical internship",
  eligibility: "10+2 with Biology, Physics and Chemistry (Bi.PC)",
  intro: "The BPT turns students into skilled, ethical physiotherapists. Four years of study are followed by a full year of clinical internship, and work with patients starts early, in the second year.",
  path: [
    { when: "Year 1", what: "Foundations", text: "Anatomy, physiology and the basic sciences, taught in the college labs and lecture halls." },
    { when: "Year 2", what: "First patients", text: "Clinical training begins in hospitals, sports academies and community setups." },
    { when: "Years 3 and 4", what: "Wider practice", text: "Postings and classes across orthopaedic, neurological, sports and cardiopulmonary care." },
    { when: "Year 5", what: "Internship", text: "A full year of supervised clinical internship completes the degree." },
  ],
  postings: [
    { name: "Sports physiotherapy", where: "Sports Authority of Andhra Pradesh (SAAP)" },
    { name: "Transitional care and neuro-rehabilitation", where: "UCHVAS" },
    { name: "Older adults and cancer care", where: "Geriatric and oncology rehabilitation centres" },
    { name: "Community screening", where: "Rural and urban health camps across Guntur district" },
  ],
};
export const mpt = {
  code: "MPT", name: "Master of Physiotherapy", years: "2 years", split: "Full-time postgraduate study",
  eligibility: "BPT with at least 55%",
  intro: "SIMS was the first college in Andhra Pradesh to offer the MPT. It builds advanced clinical skill, deeper theory and independent research for people who want to lead in hospitals, teaching or practice abroad.",
  tracks: [
    { id: "ortho", name: "Orthopaedics", photo: "clinic/leg-raise-exercise", text: "Advanced musculoskeletal assessment, spinal mobilisation, recovery after joint replacement and injury, and evidence-based manual therapy." },
    { id: "neuro", name: "Neurology", photo: "clinic/body-support-treadmill", text: "Neuro-developmental therapy, stroke and coma stimulation, gait training for cerebral palsy, and EMG-guided rehabilitation." },
    { id: "cardio", name: "Cardiovascular & Pulmonary Sciences", photo: "teaching/heart-lecture", text: "Physiotherapy in intensive care, recovery after bypass surgery, airway clearance and building endurance." },
    { id: "sports", name: "Sports Medicine", photo: "clinic/overhead-reach", text: "Injury prevention, movement screening, kinesiotaping and return-to-play plans, with exposure at SAAP sports centres." },
  ],
  emerging: ["Obstetrics and Gynaecology", "Paediatrics", "Oncology", "Community Based Rehabilitation"],
  included: [
    "Clinical training in one of four specialities",
    "Research guidance in lifestyle disorders, stroke, sports and manual therapy",
    "CMEs, paper presentations and seminars in a 150-seat conference hall",
    "Professional development with NOI Group (Australia) and SINE, IIT Bombay",
  ],
};

export const faqs = [
  { q: "When did the college start, and which university is it affiliated to?", a: "SIMS College of Physiotherapy opened in 1996 as the first physiotherapy college in Andhra Pradesh. It is affiliated to Dr. NTR University of Health Sciences and belongs to the SIMS Group of Institutions, founded in 1978." },
  { q: "How long is the BPT, and when do we start working with patients?", a: "Five years: four years of study and one year of internship. Clinical training starts in the second year, at sports facilities, transitional care, geriatric and oncology centres, and community screening camps." },
  { q: "Which MPT specialities can I choose?", a: "Orthopaedics, Neurology, Cardiovascular & Pulmonary Sciences, and Sports Medicine. The MPT takes two years." },
  { q: "What marks or subjects do I need?", a: "For BPT, you need 10+2 with Bi.PC. For MPT, you need a BPT degree with at least 55%. Please confirm the current admission details with the college before you apply." },
  { q: "Where do graduates go?", a: "In the past five years about 150 graduates joined hospitals and clinics in India, and about 100 went on to master's degrees or clinical careers abroad." },
];

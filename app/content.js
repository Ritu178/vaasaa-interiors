// EDIT THIS FILE to change the words, phone number, timings and results.
// Anything left as "" is simply not shown on the site.

export const center = {
  name: "NK Brain Booster",
  tagline: "IELTS, PTE and school tuition",
  slogan: "Marked. Explained. Mastered.",
  city: "", // e.g. "Mohali"
  address: "",
  phone: "", // shown on the page, e.g. "+91 00000 00000"
  whatsapp: "", // digits only with country code, e.g. "910000000000"
  hours: "",
};

export const courses = [
  {
    id: "ielts",
    section: "A",
    name: "IELTS",
    line: "Four papers. One band score from 0 to 9. We train each paper separately.",
    parts: [
      ["Listening", "about 30 min"],
      ["Reading", "60 min"],
      ["Writing", "60 min"],
      ["Speaking", "11 to 14 min"],
    ],
    note: "Speaking is with a real examiner!",
    timings: "",
    fee: "",
  },
  {
    id: "pte",
    section: "B",
    name: "PTE Academic",
    line: "Fully on computer, scored from 10 to 90. Practice must happen on a screen too.",
    parts: [
      ["Speaking & Writing", "read aloud, essay"],
      ["Reading", "blanks, reorder"],
      ["Listening", "summary, dictation"],
      ["Whole test", "about 2 hours"],
    ],
    note: "You speak into a mic.",
    timings: "",
    fee: "",
  },
  {
    id: "tuition",
    section: "C",
    name: "School Tuition",
    line: "Clear concepts first, then written practice the way the school exam asks it.",
    parts: [
      ["Concepts", "explained first"],
      ["Practice", "written answers"],
      ["Doubts", "cleared in class"],
      ["Before exams", "revision"],
    ],
    note: "Bring your school books.",
    timings: "",
    fee: "",
  },
];

// Add REAL results only, with the student's permission.
// Example: { student: "Name", course: "IELTS", score: "7.0", year: "2026" }
export const results = [];

// Official IELTS band names.
export const bands = [
  ["9", "Expert user"],
  ["8", "Very good user"],
  ["7", "Good user"],
  ["6", "Competent user"],
  ["5", "Modest user"],
  ["4", "Limited user"],
];

export const faqs = [
  ["Should I take IELTS or PTE?", "First check what your university, employer or visa office accepts. If both are accepted, choose by comfort: IELTS has a speaking test with an examiner, while PTE is done fully on a computer."],
  ["What is the difference between IELTS Academic and General Training?", "Academic is mainly for university study and professional registration. General Training is mainly for work and migration. Listening and Speaking are the same; Reading and Writing are different."],
  ["How long is my score valid?", "IELTS and PTE Academic scores are generally accepted for two years. Always confirm with the place you are applying to."],
  ["Do I need good English before joining?", "No. Take the red pen test above, then tell us where you find it hard. That is where we begin."],
];

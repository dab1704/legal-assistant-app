const situations = [
    { title: "police stop", steps: ["stay calm", "ask for ID", "call a lawyer"], urgent: true },
    { title: "false complaint", steps: ["collect proof", "note names"], urgent: false },
    { title: "rent dispute", steps: ["keep receipts", "get it in writing", "contact a lawyer"], urgent: true },
];

// A: destructuring
const { title, urgent } = situations[0];
console.log(title, urgent);

// B: spread
const more = [...situations, { title: "bike accident", steps: ["call 112"], urgent: true }];
console.log(more.length, situations.length);

// C: map and filter
const titles = situations.map(function (s) { return s.title; });
const urgentOnes = situations.filter(function (s) { return s.urgent; });
console.log(titles);
console.log(urgentOnes.length);
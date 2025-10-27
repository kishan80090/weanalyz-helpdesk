export const tickets = [
  {
    id: "TCK-1001",
    title: "Account login failing for user",
    status: "Open",
    priority: "High",
    assigned: "Alice",
    created: "2025-10-20",
    messages: [
      {from: "User", text: "I cannot log in since yesterday. Keeps saying 401."},
      {from: "Agent", text: "Can you try resetting your password?"},
    ]
  },
  {
    id: "TCK-1002",
    title: "Billing invoice not showing",
    status: "Pending",
    priority: "Medium",
    assigned: "Bob",
    created: "2025-10-18",
    messages: [
      {from: "User", text: "Invoice for Sep not visible in billing tab."},
      {from: "Agent", text: "We're checking with billing team."},
    ]
  },
  {
    id: "TCK-1003",
    title: "Feature request: export CSV",
    status: "Closed",
    priority: "Low",
    assigned: "Carol",
    created: "2025-09-30",
    messages: [
      {from: "User", text: "Please add CSV export for reports."},
      {from: "Agent", text: "Thanks — added to roadmap."},
    ]
  }
];

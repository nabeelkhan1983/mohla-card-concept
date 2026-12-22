export const cards = [
  {
    name: "Everyday",
    line: "For the daily rhythm of things.",
    rows: [
      [
        "55",
        "Days",
        "Pay later on everyday shopping. Room to breathe between paydays.",
      ],
      [
        "No",
        "Interest",
        "Shariah-compliant by design. You pay the price on the tag.",
      ],
      ["AED 0", "Annual fee", "No membership fee. Not this year, not any year."],
      ["1%", "Cashback", "On groceries, transit and the small things that add up."],
      ["Instant", "", "A virtual Mohla Card, ready moments after approval."],
    ],
  },
  {
    name: "Freedom",
    line: "More time, entirely on your terms.",
    rows: [
      [
        "140",
        "Days",
        "Our signature time to pay. Live at your own pace.",
      ],
      [
        "No",
        "Interest",
        "Shariah-compliant purchases, and no late fees if a date slips.",
      ],
      ["AED 0", "First year", "No annual fee for your first twelve months."],
      [
        "Worldwide",
        "",
        "Pay wherever life takes you, with no foreign transaction fees.",
      ],
      [
        "Full control",
        "",
        "Limits, payments and spending in the Mohla app.",
      ],
    ],
  },
  {
    name: "Infinite",
    line: "For a wider, less hurried life.",
    rows: [
      [
        "200",
        "Days",
        "To pay on purchases over AED 3,500. Think bigger, repay calmly.",
      ],
      ["AED 0", "Abroad", "No extra fees on spending abroad, in any currency."],
      [
        "1,200+",
        "Lounges",
        "Unlimited airport lounge access for you and a guest.",
      ],
      ["3×", "Miles", "On flights, stays and everything in between."],
      ["24/7", "Concierge", "One message away, wherever you happen to be."],
    ],
  },
];
export const stops = [2, 3.4, 4.8];
export function ease(x: number, a = 0, b = 1) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

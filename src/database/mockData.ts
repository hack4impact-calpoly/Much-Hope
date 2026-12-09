import type { Donations_Event, Donations_User } from "@/app/types/donations";

export const mockDonationEvents: Donations_Event[] = [
  {
    donate_event_id: 1,
    title: "Winter clothing drive",
    description: "Collecting warm clothes for the homeless",
    deadline: "2026-12-31",
    objects: [
      { name: "Gloves", quantity: 10 },
      { name: "Hats", quantity: 4 },
    ],
  },
  {
    donate_event_id: 2,
    title: "Community food drive",
    description: "Collecting food for the homeless",
    deadline: "2027-11-03",
    objects: [
      { name: "Bananas", quantity: 100 },
      { name: "Rice bags", quantity: 55 },
      { name: "Tomato cans", quantity: 33 },
    ],
  },
  {
    donate_event_id: 3,
    title: "First aid supplies drive",
    description: "Collecting first aid supplies for the homeless",
    deadline: "2027-02-11",
    objects: [
      { name: "Bandages", quantity: 23 },
      { name: "First aid kits", quantity: 44 },
      { name: "Medical tapes", quantity: 13 },
    ],
  },
  {
    donate_event_id: 4,
    title: "Rainy season support drive",
    description: "Collecting supplies to help homeless stay dry during the rainy weather",
    deadline: "2027-01-10",
    objects: [
      { name: "Raincoats", quantity: 10 },
      { name: "Umbrellas", quantity: 2 },
    ],
  },
  {
    donate_event_id: 5,
    title: "Summer heat relief drive",
    description: "Collecting supplies to help homeless stay cool and hydrated during hot summer",
    deadline: "2027-09-01",
    objects: [
      { name: "Water bottles", quantity: 101 },
      { name: "Sunscreen", quantity: 33 },
      { name: "Caps", quantity: 12 },
    ],
  },
  {
    donate_event_id: 6,
    title: "Footwear donation drive",
    description: "Collecting footwear for the homeless",
    deadline: "2027-05-17",
    objects: [{ name: "Shoes", quantity: 26 }],
  },
  {
    donate_event_id: 7,
    title: "Personal hygiene drive",
    description: "Collecting personal hygiene supplies for the homeless",
    deadline: "2027-05-17",
    objects: [
      { name: "Toothbrushes", quantity: 30 },
      { name: "Toothpaste", quantity: 33 },
      { name: "Shampoo", quantity: 23 },
    ],
  },
  {
    donate_event_id: 8,
    title: "Laundry supplies drive",
    description: "Collecting laundry supplies for the homeless",
    deadline: "2027-03-07",
    objects: [{ name: "Detergent", quantity: 19 }],
  },
  {
    donate_event_id: 9,
    title: "Everyday essentials drive",
    description: "Collecting daily essentials for the homeless",
    deadline: "2027-02-08",
    objects: [{ name: "Backapack", quantity: 10 }],
  },
  {
    donate_event_id: 10,
    title: "Warm bedding drive",
    description: "Collecting bedding supplies for the homeless",
    deadline: "2027-01-08",
    objects: [
      { name: "Blankets", quantity: 30 },
      { name: "Pillows", quantity: 12 },
    ],
  },
];

export const mockDonationsUser: Donations_User[] = [
  {
    donation_id: 1,
    amount_donated: [{ name: "Gloves", quantity: 2 }],
    date_donated: "2027-06-06",
  },
  {
    donation_id: 2,
    amount_donated: [
      { name: "Bananas", quantity: 22 },
      { name: "Rice bags", quantity: 2 },
    ],
    date_donated: "2027-02-01",
  },
  {
    donation_id: 3,
    amount_donated: [
      { name: "First aid kits", quantity: 3 },
      { name: "Medical tapes", quantity: 10 },
    ],
    date_donated: "2027-04-06",
  },
  {
    donation_id: 4,
    amount_donated: [
      { name: "Raincoats", quantity: 1 },
      { name: "Umbrellas", quantity: 4 },
    ],
    date_donated: "2027-09-16",
  },
  {
    donation_id: 5,
    amount_donated: [
      { name: "Water bottles", quantity: 32 },
      { name: "Sunscreen", quantity: 10 },
      { name: "Caps", quantity: 3 },
    ],
    date_donated: "2027-09-10",
  },
  {
    donation_id: 6,
    amount_donated: [{ name: "Shoes", quantity: 5 }],
    date_donated: "2027-10-10",
  },
  {
    donation_id: 7,
    amount_donated: [
      { name: "Toothpaste", quantity: 3 },
      { name: "Shampoo", quantity: 12 },
    ],
    date_donated: "2027-03-02",
  },
  {
    donation_id: 8,
    amount_donated: [{ name: "Detergent", quantity: 1 }],
    date_donated: "2027-03-19",
  },
  {
    donation_id: 9,
    amount_donated: [{ name: "Backapack", quantity: 4 }],
    date_donated: "2027-09-26",
  },
  {
    donation_id: 10,
    amount_donated: [
      { name: "Blankets", quantity: 10 },
      { name: "Pillows", quantity: 10 },
    ],
    date_donated: "2027-10-01",
  },
];

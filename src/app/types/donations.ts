export interface Donation_Object {
  name: string;
  quantity: number;
}

export interface Donations_Event {
  donate_event_id: number;
  title: string;
  description: string;
  deadline: string;
  objects: Donation_Object[];
}
export interface Donations_User {
  donation_id: number;
  amount_donated: Donation_Object[];
  date_donated: string;
}

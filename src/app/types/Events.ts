export interface Admin_Event {
  event_id: string;
  title: string;
  description: string;
  date: string;
  address: string;
  attending: string[];
}

export interface User_Event {
  event_id: string;
  title: string;
  description: string;
  date: string;
  address: string;
  amount_attending: number;
}

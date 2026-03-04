export interface TourEvent {
  id: string;
  date: string;
  displayDate: string;
  venue: string;
  city: string;
  country: string;
  isSoldOut: boolean;
  type: "tournee" | "live";
}

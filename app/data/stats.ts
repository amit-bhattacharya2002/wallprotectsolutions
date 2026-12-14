import { isVisible } from "../lib/visibility";
const stats = [
  {
    "id": "health-regions",
    "display": "5 of 5",
    "label": "BC regional health authority regions",
    "note": "",
    "confirmed": true
  },
  {
    "id": "construction-years",
    "display": "30",
    "label": "Years of commercial construction experience (leadership experience)",
    "note": "",
    "confirmed": true
  },
  {
    "id": "bonding",
    "display": "Bonding Facility Established",
    "label": "",
    "note": "",
    "confirmed": true
  },
  {
    "id": "primary-care",
    "display": "20+",
    "label": "Urgent & primary care projects (UPCC & PCN), including projects in progress",
    "note": "",
    "confirmed": false
  },
  {
    "id": "hospitals",
    "display": "15+",
    "label": "Hospital facilities",
    "note": "",
    "confirmed": false
  },
  {
    "id": "healthcare-share",
    "display": "90%+",
    "label": "Healthcare work",
    "note": "",
    "confirmed": false
  }
] as const;
export type StatId = (typeof stats)[number]["id"];
export function getStats(...ids: StatId[]) {
  return (ids.length ? ids.map(id => stats.find(s => s.id === id)!) : stats).filter(isVisible);
}

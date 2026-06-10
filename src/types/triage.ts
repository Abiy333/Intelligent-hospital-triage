export interface BasePatient {
  id: string;
  name: string;
  age: number;
  admitTime: number;
}

export interface TraumaPatient extends BasePatient {
  conditionType: "TRAUMA";
  injuryLocation: string;
  requiresSurgery: boolean;
}

export interface CardiacPatient extends BasePatient {
  conditionType: "CARDIAC";
  heartRate: number;
  bloodPressureSys: number;
}

export interface PediatricPatient extends BasePatient {
  conditionType: "PEDIATRIC";
  parentGuardianName: string;
  currentFeverCelsius: number;
}

export type Patient = TraumaPatient | CardiacPatient | PediatricPatient;

export function isCardiacPatient(each: Patient): each is CardiacPatient {
  return each.conditionType === "CARDIAC";
}
export function isPediatricPatient(each: Patient): each is PediatricPatient {
  return each.conditionType === "PEDIATRIC";
}
export const mockQueue: Patient[] = [
  {
    id: "PT-2026-084",
    name: "Jonathan Vance",
    age: 34,
    admitTime: 1774881600000,
    conditionType: "TRAUMA",
    injuryLocation: "Right femur and tibia",
    requiresSurgery: true,
  },
  {
    id: "PT-2026-085",
    name: "Eleanor Vance",
    age: 68,
    admitTime: 1774882500000,
    conditionType: "CARDIAC",
    heartRate: 114,
    bloodPressureSys: 165,
  },
  {
    id: "PT-2026-086",
    name: "Leo Kingston",
    age: 5,
    admitTime: 1774883100000,
    conditionType: "PEDIATRIC",
    parentGuardianName: "Marcus Kingston",
    currentFeverCelsius: 39.4,
  },
];

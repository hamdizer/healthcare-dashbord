export interface Link {
  name: string;
  url: string;
  icon: React.ReactNode;
}
export interface ProfileItem {
  icon: React.ReactNode;
  property: string;
  value: string;
  isMessage?: boolean;
}
export interface LabResultItem {
  name: string;
}
export type DiagnosisItem = {
  name: string;
  description: string;
  status: string;
  [key: string]: string;
};
export type DiagnosisDetail = {
  color: string;
  icon: React.ReactNode;
  healthProperty: string;
  value: string;
  levels: string;
};
export type Measurement = {
  value: number;
  levels: string;
};

export type BloodPressure = {
  systolic: Measurement;
  diastolic: Measurement;
};

export type DiagnosisHistoryItem = {
  month: string;
  year: number;
  blood_pressure: BloodPressure;
  heart_rate: Measurement;
  respiratory_rate: Measurement;
  temperature: Measurement;
};

export type DiagnosticItem = {
  name: string;
  description: string;
  status: string;
};

export type UserProfile = {
  name: string;
  gender: string;
  age: number;
  profile_picture: string;
  date_of_birth: string;
  phone_number: string;
  emergency_contact: string;
  insurance_type: string;
  diagnosis_history: DiagnosisHistoryItem[] | [];
  diagnostic_list: DiagnosticItem[] | [];
  lab_results: string[] | [];
};

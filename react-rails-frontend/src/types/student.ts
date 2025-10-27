export interface Student {
  id?: number;
  name: string;
  email: string;
  rollnumber: number;
}

export interface StudentResponse {
  id: number;
  name: string;
  email: string;
  rollnumber: number;
  created_at: string;
  updated_at: string;
}

export interface StudentFormData {
  name: string;
  email: string;
  rollnumber: string | number;
}

export interface ApiResponse {
  message: string;
}

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "doctor" | "nurse" | "receptionist" | "billing";
};

export type LoginRequest = {
  mobile_no: string;
  password: string;
  fcm_token: string;
  device_id: string;
};

export type LoginResponse = {
  status: boolean;
  message: string;
  data: string;
};

export type RegisterRequest = {
  doctor_name: string;
  mobile_no: string;
  email_id: string;
  password: string;
};

export type RegisterResponse = {
  status: boolean;
  message: string;
  data: string;
};

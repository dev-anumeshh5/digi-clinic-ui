import { wait } from "@/lib/api/mock-utils";
import type { LoginRequest, LoginResponse } from "@/features/auth/auth.types";

const demoUsers = [
  {
    mobile_no: "7474525211",
    password: "doctor123",
    user: {
      id: "usr_doctor_001",
      name: "Dr. Aarav Sharma",
      email: "doctor@digiclinic.com",
      role: "doctor",
    },
  },
  {
    mobile_no: "7474525212",
    password: "admin123",
    user: {
      id: "usr_admin_001",
      name: "Digi Clinic Admin",
      email: "admin@digiclinic.com",
      role: "admin",
    },
  },
] satisfies Array<{
  mobile_no: string;
  password: string;
  user: LoginResponse["user"];
}>;

export async function mockLogin(payload: LoginRequest): Promise<LoginResponse> {
  await wait();

  const account = demoUsers.find(
    (user) =>
      user.mobile_no === payload.mobile_no.trim().toLowerCase() &&
      user.password === payload.password,
  );

  if (!account) {
    throw new Error("Invalid demo credentials");
  }

  return {
    data: null,
    message: "Login successful",
    status: true,
    user: account.user,
  };
}

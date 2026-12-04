import Login from "@/admin-pages/Login";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Login | BolteK Enterprise",
  description: "Sign in to the BolteK Enterprise administration portal.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <Login />;
}

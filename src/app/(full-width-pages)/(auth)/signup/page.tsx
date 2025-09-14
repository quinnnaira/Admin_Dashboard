import SignUpForm from "@/components/auth/SignUpForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: " SignUp Page | Quinnnaira Admin Dashboard ",
  description: "This is  SignUp Page Quinnnaira Admin Dashboard ",
  // other metadata
};

export default function SignUp() {
  return <SignUpForm />;
}

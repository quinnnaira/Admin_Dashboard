import SignInForm from "@/components/auth/SignInForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: " SignIn Page | Quinnnaira Admin Dashboard ",
  description: "This is  Signin Page Quinnnaira Admin Dashboard ",
};

export default function SignIn() {
  return <SignInForm />;
}

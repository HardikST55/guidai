import { checkUser } from "@/lib/checkUser";
import { redirect } from "next/navigation";

export default async function CheckUser() {
  const user = await checkUser();

  if (!user) {
    redirect("/sign-in");
  }

  // after creating / verifying user
  redirect("/onboarding");
}
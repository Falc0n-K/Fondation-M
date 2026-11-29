import { notFound } from "next/navigation";
import { betaActive } from "@/lib/flags";

export default function LayoutInvitationBailleur({ children }: { children: React.ReactNode }) {
  if (!betaActive) notFound();
  return children;
}

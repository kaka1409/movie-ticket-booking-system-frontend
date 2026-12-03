import VerifyEmailClient from "./components/VerifyEmailClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify Email",
  robots: { index: false },
};

/**
 * Consumes the single-use `?token=` once on mount — rendered as ONE client
 * tree on purpose: the usual hidden duplicate mount would fire the action a
 * second time and flip a success into "invalid".
 */
export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  return <VerifyEmailClient token={token ?? ""} />;
}

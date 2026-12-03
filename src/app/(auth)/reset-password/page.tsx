import ResetPasswordForm from "./components/ResetPasswordForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password",
  robots: { index: false },
};

/**
 * Password-reset landing page: the emailed link carries `?token=` which the
 * server component reads once and hands to the client form — the token never
 * touches `useSearchParams`, so no Suspense boundary is needed here.
 */
export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  return (
    <>
      <div className="block md:hidden">
        <ResetPasswordForm token={token ?? ""} />
      </div>
      <div className="hidden md:block">
        <ResetPasswordForm token={token ?? ""} />
      </div>
    </>
  );
}

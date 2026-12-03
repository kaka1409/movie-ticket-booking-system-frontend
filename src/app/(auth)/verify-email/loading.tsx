import { Skeleton } from "@/components/ui/Skeleton";

export default function VerifyEmailLoading() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 py-10">
      <Skeleton className="h-14 w-14 rounded-full" />
      <Skeleton className="mt-4 h-8 w-56 rounded" />
      <Skeleton className="mt-2 h-4 w-72 rounded-full" />
      <Skeleton className="mt-6 h-12 w-full max-w-xs rounded-2xl" />
    </div>
  );
}

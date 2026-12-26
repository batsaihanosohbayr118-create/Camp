import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Skeleton className="h-72 w-full rounded-3xl sm:h-96" />
      <Skeleton className="mt-6 h-9 w-1/2" />
      <Skeleton className="mt-3 h-5 w-1/3" />
      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
        <Skeleton className="h-48 w-full rounded-3xl" />
      </div>
    </div>
  );
}

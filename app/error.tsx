"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const t = useTranslations("ErrorPage");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6">
      <EmptyState
        icon={TriangleAlert}
        title={t("title")}
        description={t("description")}
        action={
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            <Button size="lg" onClick={() => retry()}>
              {t("retry")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<Link href="/" />}
            >
              {t("home")}
            </Button>
          </div>
        }
      />
    </div>
  );
}

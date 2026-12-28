import Link from "next/link";
import { useTranslations } from "next-intl";
import { Compass } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export function NotFoundView() {
  const t = useTranslations("NotFoundPage");
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6">
      <EmptyState
        icon={Compass}
        title={t("title")}
        description={t("description")}
        action={
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            <Button size="lg" nativeButton={false} render={<Link href="/" />}>
              {t("home")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<Link href="/search" />}
            >
              {t("search")}
            </Button>
          </div>
        }
      />
    </div>
  );
}

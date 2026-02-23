import { Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { UserMenu } from "@/components/user-menu";
import { createClient } from "@/lib/supabase/server";

export async function Navbar() {
  const t = await getTranslations();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <nav className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12 lg:px-20">
      <Link href="/" className="flex items-center gap-2">
        <Sparkles className="size-7 text-orange-500" />
        <span className="text-xl font-bold tracking-tight text-foreground">
          Work Meteor
        </span>
      </Link>

      <div className="hidden items-center gap-8 md:flex">
        <a
          href="#features"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          {t("nav.features")}
        </a>
        <a
          href="#pricing"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          {t("nav.pricing")}
        </a>
        <a
          href="#docs"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          {t("nav.docs")}
        </a>
      </div>

      <div className="flex items-center gap-3">
        <LanguageSwitcher />

        {user ? (
          <UserMenu email={user.email ?? ""} name={user.user_metadata?.full_name ?? null} />
        ) : (
          <>
            <Link href="/login">
              <Button variant="ghost" size="sm">
                {t("auth.navbar.login")}
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">{t("nav.getStarted")}</Button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

import { SignUpForm } from "@/components/auth/signup-form";
import { Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function SignUpPage() {
  const t = useTranslations("auth.signup");

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-orange-600/8 blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <Sparkles className="size-8 text-orange-500" />
          <span className="text-2xl font-bold tracking-tight text-foreground">
            Work Meteor
          </span>
        </Link>

        {/* Card */}
        <div className="rounded-xl border border-border bg-card p-8 shadow-xl shadow-orange-500/5">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-foreground">{t("title")}</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {t("description")}
            </p>
          </div>

          <SignUpForm />

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {t("hasAccount")}{" "}
            <Link
              href="/login"
              className="font-medium text-orange-500 hover:text-orange-400"
            >
              {t("signInLink")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

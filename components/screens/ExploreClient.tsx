'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SignupView } from '@/components/views/SignupView';
import { cardStyle } from '@/components/screens/SignupClient';
import { useLang } from '@/components/ui/lang';
import { enterExplore } from '@/components/explore/state';
import type { ExploreRole } from '@/lib/auth/explore';

/** Entry to exploring: the sign-up role cards, then straight into the platform with sample data. */
export function ExploreClient({ available }: { available: ExploreRole[] }) {
  const { t } = useLang();
  const router = useRouter();
  const [role, setRole] = useState<ExploreRole>(available[0]);
  const [busy, setBusy] = useState(false);
  const isOwner = role === 'owner';

  const enter = (e?: { preventDefault(): void }) => {
    e?.preventDefault();
    if (busy) return;
    if (!available.includes(role)) { router.push(`/signup?role=${role}`); return; }
    setBusy(true);
    enterExplore(role);
    router.push(isOwner ? '/owner' : '/market');
  };

  const v = {
    kicker: t("استكشف بلا حساب", "Explore without an account"),
    heading: t("كيف تودّ أن تستكشف المنصة؟", "How would you like to explore?"),
    showRoles: true, isOwner, isPartner: !isOwner,
    pickOwner: () => setRole('owner'), pickPartner: () => setRole('partner'),
    ownerStyle: cardStyle(isOwner), partnerStyle: cardStyle(!isOwner),
    showForm: false, showCode: false, isSignup: false, tip: false,
    submit: enter, busy,
    cta: busy ? t("جاري الفتح…", "Opening…") : t("ادخل واستكشف", "Enter and explore"),
    altAlways: true,
    altLabel: t("أنشئ حسابك بدلًا من ذلك", "Create your account instead"),
    toggleMode: (e: { preventDefault(): void }) => { e.preventDefault(); router.push(`/signup?role=${role}`); },
    note: (
      <span>
        {t("ستتصفح المنصة الحقيقية ببيانات تجريبية، ولن يُحفظ شيء مما تفعله. لديك حساب؟", "You'll use the real platform with sample data, and nothing you do is saved. Have an account?")}{' '}
        <Link href="/signup?mode=login">{t("سجّل الدخول", "Sign in")}</Link>
      </span>
    ),
  };
  return <SignupView v={v} />;
}

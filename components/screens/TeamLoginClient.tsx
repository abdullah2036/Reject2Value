'use client';
import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TeamLoginView } from '@/components/views/TeamLoginView';
import { useCodeBoxes } from '@/components/hooks/useCodeBoxes';
import { postJson } from '@/components/ui/api';
import { useLang } from '@/components/ui/lang';

export function TeamLoginClient() {
  const { t } = useLang();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const verify = useCallback(async (code: string) => {
    setBusy(true); setError('');
    const r = await postJson<{ redirect: string }>('/api/auth/verify', { email, purpose: 'team', code });
    if (r.ok) { router.replace(r.redirect); router.refresh(); return; }
    setBusy(false); setError(r.error || t("الرمز غير صحيح", "That code isn't right"));
  }, [email, router]);
  const codes = useCodeBoxes(verify);

  const v = {
    title: t("دخول الفريق", "Team sign-in"), signup: false, done: false, passwordHint: '••••••••',
    note: t("حسابات الفريق تُفعَّل بعد موافقة أحد أعضائه الحاليين", "Team accounts are activated once a current member approves them"), altHref: '/team/signup', altLabel: t("طلب حساب جديد للفريق", "Request a new team account"),
    email, password, codeSent, busy, error, box: codes.box,
    setEmail: (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value),
    setPassword: (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value),
    legend: codeSent ? t("رمز التحقق المرسل إلى بريد العمل (تفقّد Spam إن لم يصل)", "The verification code sent to your work email (check Spam if it hasn't arrived)") : t("رمز التحقق يصلك على بريد العمل بعد كلمة المرور", "A verification code is sent to your work email after your password"),
    cta: busy ? t("لحظة…", "One moment…") : codeSent ? t("دخول", "Sign in") : t("أرسل رمز التحقق", "Send verification code"),
    submit: async (e?: React.SyntheticEvent) => {
      e?.preventDefault();
      if (busy) return;
      if (codeSent) { if (codes.complete) void verify(codes.code); else setError(t("أدخل الأرقام الستة", "Enter all six digits")); return; }
      setBusy(true); setError('');
      const r = await postJson('/api/auth/team', { email, password });
      setBusy(false);
      if (!r.ok) { setError(r.error || t("تعذّر الدخول", "Couldn't sign you in")); return; }
      setCodeSent(true);
      setTimeout(() => codes.focus(), 50);
    },
  };
  return <TeamLoginView v={v} />;
}

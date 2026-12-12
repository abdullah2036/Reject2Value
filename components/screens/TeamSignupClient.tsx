'use client';
/** Team sign-up: details, then the emailed code. The account works only after an existing team member approves it. */
import { useCallback, useState } from 'react';
import { TeamLoginView } from '@/components/views/TeamLoginView';
import { useCodeBoxes } from '@/components/hooks/useCodeBoxes';
import { postJson } from '@/components/ui/api';
import { useLang } from '@/components/ui/lang';

export function TeamSignupClient() {
  const { t } = useLang();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const verify = useCallback(async (code: string) => {
    setBusy(true); setError('');
    const r = await postJson('/api/auth/team/signup', { email, code });
    setBusy(false);
    if (r.ok) { setDone(true); return; }
    setError(r.error || t("الرمز غير صحيح", "That code isn't right"));
  }, [email]);
  const codes = useCodeBoxes(verify);

  const v = {
    title: t("حساب جديد للفريق", "New team account"), signup: true, done, passwordHint: t("١٠ أحرف على الأقل", "At least 10 characters"),
    note: t("يُفعَّل حسابك بعد أن يوافق عليه أحد أعضاء الفريق الحاليين", "Your account is activated once a current team member approves it"), altHref: '/team', altLabel: t("لديك حساب؟ ادخل من هنا", "Already have an account? Sign in here"),
    name, email, password, codeSent, busy, error, box: codes.box,
    setName: (e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value),
    setEmail: (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value),
    setPassword: (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value),
    legend: codeSent ? t("رمز التحقق المرسل إلى بريدك (تفقّد Spam إن لم يصل)", "The verification code sent to your email (check Spam if it hasn't arrived)") : t("رمز التحقق يصلك على بريدك لتأكيده", "We will email you a code to confirm your address"),
    cta: busy ? t("لحظة…", "One moment…") : codeSent ? t("تأكيد وإرسال الطلب", "Confirm and send request") : t("أرسل رمز التحقق", "Send verification code"),
    submit: async (e?: React.SyntheticEvent) => {
      e?.preventDefault();
      if (busy) return;
      if (codeSent) { if (codes.complete) void verify(codes.code); else setError(t("أدخل الأرقام الستة", "Enter all six digits")); return; }
      if (!name.trim()) { setError(t("أدخل اسمك", "Enter your name")); return; }
      if (password.length < 10) { setError(t("كلمة المرور قصيرة: ١٠ أحرف على الأقل", "That password is too short: use at least 10 characters")); return; }
      setBusy(true); setError('');
      const r = await postJson('/api/auth/team/signup', { name, email, password });
      setBusy(false);
      if (!r.ok) { setError(r.error || t("تعذّر إرسال الطلب", "Couldn't send the request")); return; }
      setCodeSent(true);
      setTimeout(() => codes.focus(), 50);
    },
  };
  return <TeamLoginView v={v} />;
}

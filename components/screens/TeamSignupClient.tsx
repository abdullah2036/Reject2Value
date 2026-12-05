'use client';
/** Team sign-up: details, then the emailed code. The account works only after an existing team member approves it. */
import { useCallback, useState } from 'react';
import { TeamLoginView } from '@/components/views/TeamLoginView';
import { useCodeBoxes } from '@/components/hooks/useCodeBoxes';
import { postJson } from '@/components/ui/api';

export function TeamSignupClient() {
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
    setError(r.error || 'الرمز غير صحيح');
  }, [email]);
  const codes = useCodeBoxes(verify);

  const v = {
    title: 'حساب جديد للفريق', signup: true, done, passwordHint: '١٠ أحرف على الأقل',
    note: 'يُفعَّل حسابك بعد أن يوافق عليه أحد أعضاء الفريق الحاليين', altHref: '/team', altLabel: 'لديك حساب؟ ادخل من هنا',
    name, email, password, codeSent, busy, error, box: codes.box,
    setName: (e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value),
    setEmail: (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value),
    setPassword: (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value),
    legend: codeSent ? 'رمز التحقق المرسل إلى بريدك (تفقّد Spam إن لم يصل)' : 'رمز التحقق يصلك على بريدك لتأكيده',
    cta: busy ? 'لحظة…' : codeSent ? 'تأكيد وإرسال الطلب' : 'أرسل رمز التحقق',
    submit: async (e?: React.SyntheticEvent) => {
      e?.preventDefault();
      if (busy) return;
      if (codeSent) { if (codes.complete) void verify(codes.code); else setError('أدخل الأرقام الستة'); return; }
      if (!name.trim()) { setError('أدخل اسمك'); return; }
      if (password.length < 10) { setError('كلمة المرور قصيرة: ١٠ أحرف على الأقل'); return; }
      setBusy(true); setError('');
      const r = await postJson('/api/auth/team/signup', { name, email, password });
      setBusy(false);
      if (!r.ok) { setError(r.error || 'تعذّر إرسال الطلب'); return; }
      setCodeSent(true);
      setTimeout(() => codes.focus(), 50);
    },
  };
  return <TeamLoginView v={v} />;
}

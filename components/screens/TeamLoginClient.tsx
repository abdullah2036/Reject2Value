'use client';
import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TeamLoginView } from '@/components/views/TeamLoginView';
import { useCodeBoxes } from '@/components/hooks/useCodeBoxes';
import { postJson } from '@/components/ui/api';

export function TeamLoginClient() {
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
    setBusy(false); setError(r.error || 'الرمز غير صحيح');
  }, [email, router]);
  const codes = useCodeBoxes(verify);

  const v = {
    title: 'دخول الفريق', signup: false, done: false, passwordHint: '••••••••',
    note: 'حسابات الفريق تُفعَّل بعد موافقة أحد أعضائه الحاليين', altHref: '/team/signup', altLabel: 'طلب حساب جديد للفريق',
    email, password, codeSent, busy, error, box: codes.box,
    setEmail: (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value),
    setPassword: (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value),
    legend: codeSent ? 'رمز التحقق المرسل إلى بريد العمل (تفقّد Spam إن لم يصل)' : 'رمز التحقق يصلك على بريد العمل بعد كلمة المرور',
    cta: busy ? 'لحظة…' : codeSent ? 'دخول' : 'أرسل رمز التحقق',
    submit: async (e?: React.SyntheticEvent) => {
      e?.preventDefault();
      if (busy) return;
      if (codeSent) { if (codes.complete) void verify(codes.code); else setError('أدخل الأرقام الستة'); return; }
      setBusy(true); setError('');
      const r = await postJson('/api/auth/team', { email, password });
      setBusy(false);
      if (!r.ok) { setError(r.error || 'تعذّر الدخول'); return; }
      setCodeSent(true);
      setTimeout(() => codes.focus(), 50);
    },
  };
  return <TeamLoginView v={v} />;
}

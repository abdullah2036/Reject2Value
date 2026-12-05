'use client';
import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SignupView } from '@/components/views/SignupView';
import { useTour } from '@/components/hooks/useTour';
import { useCodeBoxes } from '@/components/hooks/useCodeBoxes';
import { postJson } from '@/components/ui/api';

const base = "font-family: inherit; text-align: right; cursor: pointer; border-radius: 24px; padding: 30px; display: flex; flex-direction: column; gap: 10px; align-items: flex-start; ";
const ON = base + 'background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(7,221,185,0.08)); border: 2px solid #1971E5; box-shadow: 0 16px 34px rgba(25,113,229,0.2);';
const OFF = base + 'background: rgba(255,255,255,0.06); border: 2px solid rgba(122,219,231,0.2); box-shadow: none;';

export function SignupClient({ initialRole, initialMode, next }: { initialRole: 'owner' | 'partner'; initialMode: 'signup' | 'login'; next?: string }) {
  const router = useRouter();
  const tour = useTour();
  const [role, setRole] = useState(initialRole);
  const [mode, setMode] = useState(initialMode);
  const [step, setStep] = useState<'form' | 'code'>('form');
  const [f, setF] = useState({ name: '', org: '', email: '', phone: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [errorCode, setErrorCode] = useState('');

  const verify = useCallback(async (code: string) => {
    setBusy(true); setError('');
    const r = await postJson<{ redirect: string }>('/api/auth/verify', { email: f.email, purpose: mode, code, next });
    if (r.ok) { router.replace(r.redirect); router.refresh(); return; }
    setBusy(false); setError(r.error || 'الرمز غير صحيح');
  }, [f.email, mode, next, router]);
  const codes = useCodeBoxes(verify);

  const send = async () => {
    setBusy(true); setError('');
    const r = mode === 'signup'
      ? await postJson('/api/auth/signup', { role, ...f })
      : await postJson('/api/auth/login', { email: f.email });
    setBusy(false);
    if (!r.ok) { setError(r.error || 'تعذّر الإرسال'); setErrorCode(String((r as { code?: string }).code ?? '')); return false; }
    setErrorCode('');
    setStep('code');
    setTimeout(() => codes.focus(), 50);
    return true;
  };

  const isOwner = role === 'owner';
  const isSignup = mode === 'signup';
  const v = {
    isOwner, isPartner: !isOwner, ownerStyle: isOwner ? ON : OFF, partnerStyle: isOwner ? OFF : ON,
    pickOwner: () => setRole('owner'), pickPartner: () => setRole('partner'),
    ...tour,
    kicker: step === 'code' ? 'تأكيد البريد الإلكتروني' : isSignup ? 'إنشاء حساب' : 'تسجيل الدخول',
    heading: step === 'code' ? 'أدخل رمز التحقق' : isSignup ? 'كيف ستستخدم المنصة؟' : 'أهلًا بعودتك',
    showRoles: isSignup && step === 'form', showForm: step === 'form', showCode: step === 'code', isSignup,
    orgPlaceholder: isOwner ? 'مثال: محطة تحلية · الساحل الغربي' : 'مثال: شركة كيماويات',
    f, set: (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value }),
    box: codes.box, busy, error,
    cta: step === 'code'
      ? (busy ? 'جاري التحقق…' : 'تأكيد الرمز')
      : busy ? 'جاري الإرسال…'
      : isSignup ? (isOwner ? 'أنشئ الحساب وأضف أول عيّنة' : 'أنشئ الحساب وتصفّح الفرص') : 'أرسل رمز الدخول',
    altLabel: isSignup ? 'لديّ حساب، تسجيل الدخول' : 'ليس لديّ حساب، إنشاء حساب',
    submit: (e?: React.SyntheticEvent) => {
      e?.preventDefault();
      if (busy) return;
      if (step === 'code') { if (codes.complete) void verify(codes.code); else setError('أدخل الأرقام الستة'); return; }
      void send();
    },
    toggleMode: (e: React.MouseEvent) => { e.preventDefault(); setError(''); setErrorCode(''); setMode(isSignup ? 'login' : 'signup'); },
    errorAction: errorCode === 'not_found'
      ? { label: 'أنشئ حسابًا بهذا البريد', onClick: (e: React.MouseEvent) => { e.preventDefault(); setError(''); setErrorCode(''); setMode('signup'); } }
      : errorCode === 'exists'
        ? { label: 'سجّل الدخول بدلًا من ذلك', onClick: (e: React.MouseEvent) => { e.preventDefault(); setError(''); setErrorCode(''); setMode('login'); } }
        : errorCode === 'team'
          ? { label: 'بوابة الفريق', onClick: (e: React.MouseEvent) => { e.preventDefault(); router.push('/team'); } }
          : null,
    resend: async (e: React.MouseEvent) => { e.preventDefault(); if (!busy && (await send())) codes.reset(); },
    editEmail: (e: React.MouseEvent) => { e.preventDefault(); setError(''); setStep('form'); codes.reset(); },
  };
  return <SignupView v={v} />;
}

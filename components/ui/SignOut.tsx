'use client';
import { LangToggle, useLang } from '@/components/ui/lang';

/** Sign-out link and language switch under the user's name in every sidebar. */
export function SignOut() {
  const { t } = useLang();
  return (
    <span style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px 12px', marginTop: '4px' }}>
      <form action="/api/auth/logout" method="post" style={{ margin: 0 }}>
        <button type="submit" style={{ fontFamily: 'inherit', fontSize: '14px', color: '#8FA6D0', background: 'transparent', border: 0, padding: 0, cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
          {t('تسجيل الخروج', 'Sign out')}
        </button>
      </form>
      <LangToggle style={{ height: '28px', padding: '0 10px', fontSize: '13px', gap: '5px' }} />
    </span>
  );
}

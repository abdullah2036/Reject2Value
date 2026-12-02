/** Sign-out link under the user's name in every sidebar. */
export function SignOut() {
  return (
    <form action="/api/auth/logout" method="post" style={{ margin: 0 }}>
      <button type="submit" style={{ fontFamily: 'inherit', fontSize: '14px', color: '#8FA6D0', background: 'transparent', border: 0, padding: 0, cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
        تسجيل الخروج
      </button>
    </form>
  );
}

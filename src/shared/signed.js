// Paths Home Assistant signs (auth/sign_path) carry `authSig`, a token HA
// checks against a secret it makes anew at every start, and against the login
// that asked for it. A signature kept from an earlier page load can therefore
// be refused even though it looks valid and has not ended: HA restarted, or the
// login is gone. Each refusal counts as a failed login, and a row of them bans
// the client's address when `ip_ban_enabled` is on (#52). So a signature is
// only ever used on the page that asked for it; markup kept between loads
// loses its signed pictures.

const SIGNED = /[?&]authSig=/;

// Whether `url` carries a signature
export function isSigned(url) {
  return SIGNED.test(String(url || ''));
}

// Markup with every signed picture left without its src
export function dropSigned(html) {
  if (!html || !html.includes('authSig=')) return html;
  return html.replace(/\ssrc="[^"]*authSig=[^"]*"/g, '');
}

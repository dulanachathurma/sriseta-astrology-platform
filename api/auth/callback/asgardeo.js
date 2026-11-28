import { findOrCreateOAuthUser } from '../../lib/userStore.js';

function parseCookies(cookieHeader = '') {
  const cookies = {};
  cookieHeader.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > -1) {
      const key = part.slice(0, idx).trim();
      const val = part.slice(idx + 1).trim();
      cookies[key] = decodeURIComponent(val);
    }
  });
  return cookies;
}

function decodeJwtPayload(token) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(Buffer.from(base64, 'base64').toString('utf8'));
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  // Support both Express (req.query) and raw Node/Vite middleware (req.url)
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const code = req.query?.code || url.searchParams.get('code');
  const state = req.query?.state || url.searchParams.get('state');
  const oauthError = req.query?.error || url.searchParams.get('error');
  const oauthErrorDesc = req.query?.error_description || url.searchParams.get('error_description');

  const cookies = parseCookies(req.headers.cookie || '');
  let pkce = null;
  try {
    if (cookies.choreo_oidc) {
      pkce = JSON.parse(cookies.choreo_oidc);
    }
  } catch {
    pkce = null;
  }

  const proto = req.headers['x-forwarded-proto'] || 'http';
  const fallbackOrigin = `${proto}://${req.headers.host || 'localhost:5173'}`;
  const frontendOrigin = pkce?.origin || process.env.FRONTEND_URL || fallbackOrigin;
  const secureAttr = proto === 'https' ? '; Secure' : '';
  const clearCookieValue = `choreo_oidc=; Path=/; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax${secureAttr}`;

  const redirectWithError = (msg) => {
    res.setHeader('Set-Cookie', clearCookieValue);
    return res.redirect(302, `${frontendOrigin}/#choreo_error=${encodeURIComponent(msg)}`);
  };

  if (oauthError) {
    return redirectWithError(oauthErrorDesc || oauthError);
  }

  if (!code || !pkce?.verifier || !pkce?.state || state !== pkce.state) {
    return redirectWithError('Invalid or expired Choreo Labs authentication session.');
  }

  const clientId =
    process.env.CHOREO_CLIENT_ID ||
    process.env.ASGARDEO_CLIENT_ID ||
    process.env.VITE_CHOREO_CLIENT_ID ||
    process.env.NEXT_PUBLIC_ASGARDEO_CLIENT_ID;
  const clientSecret =
    process.env.CHOREO_CLIENT_SECRET ||
    process.env.ASGARDEO_CLIENT_SECRET ||
    '';
  const issuer = (
    process.env.CHOREO_ISSUER ||
    process.env.ASGARDEO_ISSUER ||
    process.env.ASGARDEO_BASE_URL ||
    process.env.VITE_CHOREO_ISSUER ||
    process.env.NEXT_PUBLIC_ASGARDEO_ISSUER ||
    process.env.NEXT_PUBLIC_ASGARDEO_BASE_URL ||
    ''
  ).replace(/\/+$/, '');
  const redirectUri = pkce.redirectUri || process.env.CHOREO_REDIRECT_URI || `${fallbackOrigin}/api/auth/callback/asgardeo`;

  if (!clientId || !issuer) {
    return redirectWithError('Choreo Labs OIDC environment variables are not configured.');
  }

  try {
    // 1. Exchange authorization code (+ PKCE verifier & optional client_secret) for tokens
    const tokenParams = new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectUri,
      client_id: clientId,
      code_verifier: pkce.verifier,
    });
    if (clientSecret) {
      tokenParams.set('client_secret', clientSecret);
    }

    const tokenRes = await fetch(`${issuer}/oauth2/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: tokenParams,
    });

    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData.access_token) {
      console.error('Choreo Labs token exchange failed:', tokenData);
      return redirectWithError(tokenData.error_description || 'Token exchange failed.');
    }

    // 2. Get user info from OIDC userinfo endpoint (with ID token fallback)
    let profile = {};
    try {
      const userInfoRes = await fetch(`${issuer}/oauth2/userinfo`, {
        headers: { Authorization: `Bearer ${tokenData.access_token}` },
      });
      if (userInfoRes.ok) {
        profile = await userInfoRes.json();
      }
    } catch (err) {
      console.warn('Userinfo fetch fallback to id_token:', err.message);
    }

    const idClaims = tokenData.id_token ? decodeJwtPayload(tokenData.id_token) : {};
    const email =
      profile.email ||
      idClaims?.email ||
      profile.preferred_username ||
      idClaims?.preferred_username ||
      profile.username ||
      idClaims?.sub;
    const name =
      profile.name ||
      idClaims?.name ||
      [profile.given_name || idClaims?.given_name, profile.family_name || idClaims?.family_name]
        .filter(Boolean)
        .join(' ') ||
      email?.split('@')[0];

    // 3. Find or create user in app store and issue app JWT
    const result = await findOrCreateOAuthUser({ email, name });
    if (result.error) {
      return redirectWithError(result.error);
    }

    // 4. Clear PKCE cookie and redirect back to app with session
    res.setHeader('Set-Cookie', clearCookieValue);
    const hash = `choreo_token=${encodeURIComponent(result.token)}&choreo_user=${encodeURIComponent(JSON.stringify(result.user))}`;
    return res.redirect(302, `${frontendOrigin}/#${hash}`);
  } catch (err) {
    console.error('Choreo Labs callback error:', err);
    return redirectWithError('Authentication failed. Please try again.');
  }
}

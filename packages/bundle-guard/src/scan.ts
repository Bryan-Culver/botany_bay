// Finds elevated Supabase credentials in built client output (BB-ARCH-004).

export interface Finding {
  file: string;
  reason: string;
}

const JWT = /eyJ[\w-]{10,}\.(eyJ[\w-]{10,})\.[\w-]{10,}/g;

/** Returns why `text` holds an elevated credential, or an empty list. */
export function scanText(file: string, text: string): Finding[] {
  const found: Finding[] = [];
  for (const m of text.matchAll(JWT)) {
    try {
      const payload = JSON.parse(Buffer.from(m[1] ?? '', 'base64url').toString('utf8')) as { role?: string };
      if (payload.role === 'service_role') found.push({ file, reason: 'JWT with role service_role' });
    } catch {
      // Not a JSON payload, so not a Supabase key.
    }
  }
  if (/\bsb_secret_[A-Za-z0-9_-]{10,}/.test(text)) found.push({ file, reason: 'Supabase secret key (sb_secret_...)' });
  if (/SUPABASE_SERVICE_ROLE_KEY|service_role_key/i.test(text)) {
    found.push({ file, reason: 'reference to the service role key variable' });
  }
  return found;
}

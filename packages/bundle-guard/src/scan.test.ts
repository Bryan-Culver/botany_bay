import { describe, expect, it } from 'vitest';

import { scanText } from './scan.ts';

const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString('base64url');
const jwt = (role: string) => `eyJhbGciOiJIUzI1NiJ9.${b64({ iss: 'supabase', role })}.c2lnbmF0dXJlc2lnbmF0dXJl`;

describe('bundle guard', () => {
  it('BB-ARCH-004 flags a service-role JWT in a bundle', () => {
    expect(scanText('app.js', `const k="${jwt('service_role')}";`)).toEqual([
      { file: 'app.js', reason: 'JWT with role service_role' },
    ]);
  });

  it('BB-ARCH-004 allows the anon key, which is meant for clients', () => {
    expect(scanText('app.js', `const k="${jwt('anon')}";`)).toEqual([]);
  });

  it('BB-ARCH-004 flags a new-style Supabase secret key', () => {
    expect(scanText('app.js', 'x="sb_secret_abcdefghij1234567890"')).toHaveLength(1);
  });

  it('BB-ARCH-004 flags a reference to the service role key variable', () => {
    expect(scanText('app.js', 'process.env.SUPABASE_SERVICE_ROLE_KEY')).toHaveLength(1);
  });

  it('BB-ARCH-004 passes ordinary code', () => {
    expect(scanText('app.js', 'export const hello = () => "world";')).toEqual([]);
  });
});

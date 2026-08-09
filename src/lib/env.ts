import 'server-only';

/*
 * Server-side configuration, read in exactly one place.
 *
 * `server-only` is the important line: if any client component ever imports
 * this file — directly or through a chain — the build fails instead of
 * quietly shipping the module to the browser. A secret cannot leak from a
 * module that will not compile into the client bundle.
 *
 * Values are read lazily rather than at module load, because Next evaluates
 * modules during `next build` where deploy-time variables do not exist yet.
 * Reading eagerly would fail every build on Render.
 */

class MissingEnvError extends Error {
  constructor(name: string, hint: string) {
    super(`${name} is not set. ${hint}`);
    this.name = 'MissingEnvError';
  }
}

function required(name: string, hint: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new MissingEnvError(name, hint);
  return value;
}

export const serverEnv = {
  get resendApiKey(): string {
    return required(
      'RESEND_API_KEY',
      'Create one at https://resend.com/api-keys, then add it to .env.local locally or to the service environment on Render.',
    );
  },

  /** One or more recipients, comma-separated in the variable. */
  get contactTo(): string[] {
    const raw = required('CONTACT_TO', 'Set it to the address that should receive enquiries.');
    const addresses = raw
      .split(',')
      .map((address) => address.trim())
      .filter(Boolean);
    if (addresses.length === 0) {
      throw new MissingEnvError('CONTACT_TO', 'It is set but contains no address.');
    }
    return addresses;
  },

  /*
   * The sender is not secret and has a working default, so it stays optional.
   * Resend's shared address only delivers to the account owner until a domain
   * is verified — see README.
   */
  get contactFrom(): string {
    return process.env.CONTACT_FROM?.trim() || 'مسياد العقارية <onboarding@resend.dev>';
  },
} as const;

/**
 * Whether every required variable is present. Lets a route answer with a clear
 * failure instead of throwing halfway through building an email.
 */
export function serverEnvErrors(): string[] {
  const errors: string[] = [];
  for (const read of [() => serverEnv.resendApiKey, () => serverEnv.contactTo]) {
    try {
      read();
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }
  }
  return errors;
}

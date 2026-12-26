// Secrets have no fallback: a default JWT secret in a public repo would let
// anyone forge a login for any account.
const PLACEHOLDER = 'replace_with_a_long_random_string';

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret === PLACEHOLDER || secret.length < 32) {
    throw new Error('JWT_SECRET must be set to a random string of at least 32 characters. See backend/.env.example.');
  }
  return secret;
}

module.exports = { getJwtSecret };

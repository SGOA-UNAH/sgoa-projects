export const getSuperAdminSeed = () => {
  const name = process.env.SEED_ADMIN_NAME?.trim();
  const code = process.env.SEED_ADMIN_CODE?.trim();
  const password = process.env.SEED_ADMIN_PASSWORD;
  const email = process.env.SEED_ADMIN_EMAIL?.trim() || null;

  const missing = [
    !name && 'SEED_ADMIN_NAME',
    !code && 'SEED_ADMIN_CODE',
    !password && 'SEED_ADMIN_PASSWORD',
  ].filter(Boolean);

  if (missing.length > 0) {
    throw new Error(
      `Faltan variables de entorno del seeder: ${missing.join(', ')}.`,
    );
  }

  return { name: name!, code: code!, password: password!, email };
};

import 'dotenv/config';

const required = (name: string): string => {
  const value = process.env[name];
  if (!value) throw new Error(`Falta la variable de entorno ${name}.`);
  return value;
};

export const createDatabaseUrl = (): string => {
  const host = required('PGHOST');
  const port = process.env.PGPORT ?? '5432';
  const database = required('PGDATABASE');
  const user = required('PGUSER');
  const password = required('PGPASSWORD');
  const schema = process.env.PGSCHEMA ?? 'public';
  const sslMode = process.env.PGSSLMODE;

  const params = new URLSearchParams({ schema });
  if (sslMode) params.set('sslmode', sslMode);

  return `postgresql://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}:${port}/${encodeURIComponent(database)}?${params.toString()}`;
};

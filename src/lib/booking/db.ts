import postgres from 'postgres';

let sql: ReturnType<typeof postgres> | null = null;

function getDatabaseUrl(): string {
  const url =
    (typeof process !== 'undefined' && process.env.DATABASE_URL) ||
    import.meta.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL no está configurada');
  }
  return url;
}

export function getSql(): ReturnType<typeof postgres> {
  if (sql) return sql;
  sql = postgres(getDatabaseUrl(), {
    ssl: 'require',
    prepare: false,
    max: 10,
  });
  return sql;
}

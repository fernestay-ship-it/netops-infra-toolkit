export interface CloudConfig {
  provider: string;
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
}

export function getCloudConfig(): CloudConfig {
  return {
    provider: process.env.CLOUD_PROVIDER ?? 'aws',
    region: process.env.AWS_REGION ?? 'us-east-1',
    accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? '',
  };
}

export function getDatabaseConnectionString(): string {
  const dbUser = process.env.DB_USER ?? 'admin';
  const dbPassword = process.env.DB_PASSWORD;
  const dbHost = process.env.DB_HOST ?? 'db.internal';
  const dbPort = process.env.DB_PORT ?? '5432';
  const dbName = process.env.DB_NAME ?? 'infra';

  if (!dbPassword) {
    throw new Error('La variable de entorno DB_PASSWORD es obligatoria');
  }

  return `postgres://${encodeURIComponent(dbUser)}:${encodeURIComponent(dbPassword)}@${dbHost}:${dbPort}/${dbName}`;
}
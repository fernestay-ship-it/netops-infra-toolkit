import { getCloudConfig, getDatabaseConnectionString } from '../../src/utils/cloud-config';
import { runBackupScript } from '../../src/utils/backup-runner';

describe('Utilidades seguras de nube y respaldo', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it('obtiene credenciales desde variables de entorno sin hardcodear secretos', () => {
    process.env.AWS_ACCESS_KEY_ID = 'TEST_KEY_ID';
    process.env.AWS_SECRET_ACCESS_KEY = 'TEST_SECRET_KEY';
    process.env.DB_PASSWORD = 'TestPasswordSeguro!';

    const config = getCloudConfig();
    expect(config.accessKeyId).toBe('TEST_KEY_ID');
    expect(getDatabaseConnectionString()).toContain('TestPasswordSeguro!');
  });

  it('lanza error si falta DB_PASSWORD en el entorno', () => {
    delete process.env.DB_PASSWORD;
    expect(() => getDatabaseConnectionString()).toThrow('DB_PASSWORD');
  });

  it('bloquea intentos de inyección de comandos en runBackupScript', () => {
    expect(() => runBackupScript('web-01; rm -rf /', '/backups')).toThrow('Nombre de servidor inválido');
    expect(() => runBackupScript('web-01', '/backups; cat /etc/passwd')).toThrow('Ruta de destino inválida');
    expect(() => runBackupScript('web-01', '/backups/../etc')).toThrow('Ruta de destino inválida');
  });
});
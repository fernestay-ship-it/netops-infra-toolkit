import { execFile } from 'child_process';
import * as path from 'path';
import { isValidResourceName } from '../validators/resource-name-validator';

const SAFE_PATH_REGEX = /^\/[a-zA-Z0-9_./-]+$/;

export function runBackupScript(
  serverName: string,
  destinationPath: string,
  onComplete?: (error: Error | null, output?: string) => void
): void {
  if (!isValidResourceName(serverName)) {
    throw new Error(`Nombre de servidor inválido: ${serverName}`);
  }

  if (!SAFE_PATH_REGEX.test(destinationPath) || destinationPath.includes('..')) {
    throw new Error(`Ruta de destino inválida o insegura: ${destinationPath}`);
  }

  const normalizedDest = path.posix.normalize(destinationPath);
  const archivePath = path.posix.join(normalizedDest, `${serverName}-backup.tar.gz`);
  const sourcePath = path.posix.join('/var/data', serverName);

  execFile('tar', ['-czf', archivePath, sourcePath], { shell: false }, (error, stdout) => {
    if (error) {
      console.error(`Error al respaldar ${serverName}: ${error.message}`);
      onComplete?.(error);
      return;
    }
    console.log(stdout);
    onComplete?.(null, stdout);
  });
}
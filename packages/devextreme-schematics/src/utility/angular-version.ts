import { Tree } from '@angular-devkit/schematics';

// Returns the major version from a version or range string, e.g. '^21.2.0' -> 21.
// Takes the first run of digits, as semver.coerce() does.
export function getMajorVersion(version: string = ''): number | null {
  const match = /\d+/.exec(version);
  return match ? Number(match[0]) : null;
}

export function getAngularVersion(host: Tree): number {
  const packageJson = JSON.parse(host.read('package.json')?.toString() || '{}');
  const angularCore = packageJson.dependencies?.['@angular/core'];

  const major = getMajorVersion(angularCore);
  if (major !== null) {
    return major;
  }

  throw new Error('Angular version not found');
}

export function isAngularVersionHigherThan(host: Tree, version: number): boolean {
  return getAngularVersion(host) >= version;
}

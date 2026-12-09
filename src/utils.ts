/**
 * Kurotsuki Sync - Utility functions
 */

export function uint8ArrayToBase64(bytes: Uint8Array): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).toString('base64');
  }
  let binary = '';
  const len = bytes.length;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function base64ToUint8Array(base64: string): Uint8Array {
  if (typeof Buffer !== 'undefined') {
    const buf = Buffer.from(base64, 'base64');
    return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
  }
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export function normalizePath(path: string | null | undefined): string {
  if (!path) return '';
  return path.normalize('NFC').replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
}

/**
 * True when the file on disk is a newer local write than anything received from
 * the relay, so a pending Yjs flush must take the disk content instead of writing
 * its stale doc over it. Used for canvas files, where Obsidian saves directly to
 * disk without going through the CM6 editor binding.
 */
export function shouldPreferDiskContent(
  diskContent: string,
  docContent: string,
  fileMtime: number,
  lastRemoteUpdate: number,
): boolean {
  return diskContent !== docContent && fileMtime >= lastRemoteUpdate;
}

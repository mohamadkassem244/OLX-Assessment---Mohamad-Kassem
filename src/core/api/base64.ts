const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';

export function encode(input: string): string {
  let output = '';
  for (let i = 0; i < input.length; ) {
    const a = input.charCodeAt(i++);
    const b = i < input.length ? input.charCodeAt(i++) : NaN;
    const c = i < input.length ? input.charCodeAt(i++) : NaN;

    const b1 = a >> 2;
    const b2 = ((a & 3) << 4) | (isNaN(b) ? 0 : b >> 4);
    const b3 = isNaN(b) ? 64 : ((b & 15) << 2) | (isNaN(c) ? 0 : c >> 6);
    const b4 = isNaN(c) ? 64 : c & 63;

    output += chars[b1] + chars[b2] + chars[b3] + chars[b4];
  }
  return output;
}

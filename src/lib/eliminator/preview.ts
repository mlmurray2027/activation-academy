export async function previewToken(code: string): Promise<string> {
  const data = new TextEncoder().encode(code);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function previewConfigured(): boolean {
  return Boolean(process.env.OE_PREVIEW_CODE);
}

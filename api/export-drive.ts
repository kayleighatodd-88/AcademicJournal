import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // This endpoint is intentionally a safe placeholder.
  // Direct Google Drive writes require OAuth or a Google service account setup.
  // Add that integration here later, or replace the frontend button with a local text download.
  return res.status(501).json({
    error:
      "Google Drive export is not configured yet. The digest app is Vercel-ready; Drive export needs a separate Google OAuth or service account setup.",
  });
}

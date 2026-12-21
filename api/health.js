export default async function handler(request, response) {
  response.setHeader("Allow", "GET");
  if (request.method !== "GET") return response.status(405).json({ error: "Method not allowed" });
  response.status(200).json({ ok: true, databaseConfigured: Boolean(process.env.DATABASE_URL) });
}

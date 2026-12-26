import { readFile } from "node:fs/promises";
import path from "node:path";
import { isProviderList } from "@/lib/provider";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (new URL(request.url).searchParams.size > 0) {
    return Response.json(
      { error: "This endpoint does not accept query parameters." },
      { status: 400 },
    );
  }

  try {
    const file = path.join(process.cwd(), "data", "providers.json");
    const providers: unknown = JSON.parse(await readFile(file, "utf8"));
    if (!isProviderList(providers)) throw new Error("Invalid provider data");

    return Response.json(providers, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Could not load provider data", error);
    return Response.json({ error: "Unable to load providers." }, { status: 500 });
  }
}

// Next.js supplies HEAD from GET. Only advertise the methods we accept.
const headers = { Allow: "GET, HEAD, OPTIONS" };

export function OPTIONS() {
  return new Response(null, { status: 204, headers });
}

function methodNotAllowed() {
  return Response.json(
    { error: "Use GET to list providers." },
    { status: 405, headers },
  );
}

export {
  methodNotAllowed as POST,
  methodNotAllowed as PUT,
  methodNotAllowed as PATCH,
  methodNotAllowed as DELETE,
};

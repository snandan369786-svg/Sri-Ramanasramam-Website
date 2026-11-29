import { searchIndex } from "@/lib/content";

export const dynamic = "force-static";

/** Static search index, fetched by the search dialog the first time it opens */
export function GET() {
  return Response.json(searchIndex());
}

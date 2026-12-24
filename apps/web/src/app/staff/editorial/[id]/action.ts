"use server";
import { authenticatedFetch } from "@/lib/staff-session";
import { editorialId } from "@propexit/contracts";
export async function submit(id: string, body: unknown) {
  const response = await authenticatedFetch(
    "/editorial/" + editorialId.parse(id),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
  );
  if (!response.ok)
    return String((await response.json()).message || "Change rejected");
  return "";
}

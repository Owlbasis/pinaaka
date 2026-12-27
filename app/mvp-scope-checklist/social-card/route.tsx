import { guideSocialCard } from "../../guideSocialCard";

export const dynamic = "force-static";

export function GET() {
  return guideSocialCard("MVP development checklist", "Includes a free one-page scope template", "#E879C9");
}

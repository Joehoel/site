import { z } from "zod";
import type { CurrentSelection } from "./career.ts";

export const homeSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  rolePrefix: z.string().min(1),
  employerPrefix: z.string().min(1),
  showWorkHistory: z.boolean().default(false),
});

export type HomeIntro = z.infer<typeof homeSchema>;

export function currentRoleSentence(
  selection: CurrentSelection,
  copy: Pick<HomeIntro, "rolePrefix" | "employerPrefix">,
): string {
  switch (selection.kind) {
    case "none":
      return "I don't have a current role listed.";
    case "ambiguous":
      return "More than one current role is listed.";
    case "selected": {
      // Lowercase ordinary words only, so "PHP Developer" becomes "PHP developer".
      const title = selection.role.title.replace(/\b[A-Z][a-z]+\b/g, (word) => word.toLowerCase());
      return `${copy.rolePrefix} ${title} ${copy.employerPrefix} ${selection.role.employer.name}.`;
    }
  }
}

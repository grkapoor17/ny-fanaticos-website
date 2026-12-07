/**
 * Static club content (everything else lives in Supabase, see lib/clubData.ts).
 */

export const INSTAGRAM_URL = "https://instagram.com/nyfanaticos";
export const CONTACT_EMAIL = "info@nyfanaticos.com";

export type Honour = { season: string; competition: string; result: string };

/** Most recent first. */
export const honours: Honour[] = [
  { season: "2026 Summer", competition: "GroupStage D1", result: "Champions" },
];

export const sponsor = {
  name: "Lydia's NYC",
  url: "https://lydiasnyc.com/",
  description:
    "Lydia's supports NY Fanaticos on and off the pitch and is the team's home base after matches.",
};

export const staff = [{ id: "reshma", name: "Reshma Ramesh", role: "Social Media Manager" }];

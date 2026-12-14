// The sites and profiles the footer links to. Edit this list to add, rename or
// remove a project; every site that uses the footer picks up the change on its
// next build.

export interface FooterSite {
    /** Name shown as the link text. Keep it the name people would search for. */
    name: string;
    /** Full https URL of the site's homepage. */
    url: string;
    /** A few words on what the site is, shown under the name. */
    description?: string;
}

export interface FooterSocialLink {
    name: "GitHub" | "Bluesky" | "LinkedIn";
    url: string;
}

export const HOME_URL = "https://ethanmerrill.com";

export const defaultSites: FooterSite[] = [
    {
        name: "Pendula",
        url: "https://pendulamood.com",
        description: "Mood, sleep and steps tracker for iPhone",
    },
    {
        name: "Overboard Parts Co",
        url: "https://overboardparts.com",
        description: "Mounts and adapters for boats, ROVs and dive gear",
    },
    {
        name: "ExtrudeLocally",
        url: "https://extrudelocally.com",
        description: "Find 3D printer filament makers near you",
    },
    {
        name: "RaceWise Sailing",
        url: "https://racewisesailing.com",
        description: "Learn the racing rules of sailing",
    },
    {
        name: "The Recipes Only",
        url: "https://therecipesonly.com",
        description: "Just the recipe, no ads or life stories",
    },
    {
        name: "What Genre Is This",
        url: "https://www.whatgenreisthis.com",
        description: "Find the genres of the songs you love",
    },
    {
        name: "SPCX Exposure Calculator",
        url: "https://howmuchspcx.com",
        description: "How much SpaceX your ETFs hold",
    },
];

export const defaultSocialLinks: FooterSocialLink[] = [
    { name: "GitHub", url: "https://github.com/EthanMerrill" },
    { name: "Bluesky", url: "https://bsky.app/profile/ethanmerrill.bsky.social" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/ethanmerrill/" },
];

/** Reduces a URL or host name to a bare host, without "www.", for matching. */
export function normalizeHost(value: string): string {
    const trimmed = value.trim().toLowerCase();
    if (!trimmed) return "";
    try {
        const url = new URL(trimmed.includes("://") ? trimmed : `https://${trimmed}`);
        return url.hostname.replace(/^www\./, "");
    } catch {
        return trimmed.replace(/^www\./, "");
    }
}

import type { CSSProperties, ReactElement } from "react";
import {
    HOME_URL,
    defaultSites,
    defaultSocialLinks,
    normalizeHost,
    type FooterSite,
    type FooterSocialLink,
} from "./footerData";
import { footerCss } from "./footerStyles";

export type SignatureFooterTheme = "auto" | "light" | "dark" | "inherit";

export interface SignatureFooterProps {
    /**
     * The site the footer is on, as a host name or URL (for example
     * "pendulamood.com"). That site is left out of the list of projects.
     */
    currentSite?: string;
    /**
     * Color scheme. "auto" follows the visitor's light or dark setting;
     * "inherit" uses a transparent background and the page's text color.
     * Defaults to "auto".
     */
    theme?: SignatureFooterTheme;
    /** "full" shows each project with a short description; "compact" is one slim row. */
    variant?: "full" | "compact";
    /** Replaces the built-in list of projects. */
    sites?: FooterSite[];
    /** Added after the built-in list of projects. */
    extraSites?: FooterSite[];
    /** Replaces the built-in profile links. */
    socialLinks?: FooterSocialLink[];
    /** The element to render. Use "div" when the page already wraps the footer in a <footer>. */
    as?: "footer" | "div";
    /** Overrides the background. Same as setting --emf-bg. */
    backgroundColor?: string;
    /** Overrides the text color. Same as setting --emf-fg. */
    fontColor?: string;
    /** Overrides the link hover and focus color. Same as setting --emf-accent. */
    accentColor?: string;
    className?: string;
    style?: CSSProperties;
}

const icons: Record<FooterSocialLink["name"], ReactElement> = {
    GitHub: (
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
    ),
    Bluesky: (
        <svg viewBox="0 0 600 530" aria-hidden="true" focusable="false">
            <path d="m135.72 44.03c66.496 49.921 138.02 151.14 164.28 205.46 26.262-54.316 97.782-155.54 164.28-205.46 47.98-36.021 125.72-63.892 125.72 24.795 0 17.712-10.155 148.79-16.111 170.07-20.703 73.984-96.144 92.854-163.25 81.433 117.3 19.964 147.14 86.092 82.697 152.22-122.39 125.59-175.91-31.511-189.63-71.766-2.514-7.3797-3.6904-10.832-3.7077-7.8964-0.0174-2.9357-1.1937 0.51669-3.7077 7.8964-13.714 40.255-67.233 197.36-189.63 71.766-64.444-66.128-34.605-132.26 82.697-152.22-67.108 11.421-142.55-7.4491-163.25-81.433-5.9562-21.282-16.111-152.36-16.111-170.07 0-88.687 77.742-60.816 125.72-24.795z" />
        </svg>
    ),
    LinkedIn: (
        <svg viewBox="8 8 56 56" aria-hidden="true" focusable="false">
            <path d="M62,62 L51.315625,62 L51.315625,43.8021149 C51.315625,38.8127542 49.4197917,36.0245323 45.4707031,36.0245323 C41.1746094,36.0245323 38.9300781,38.9261103 38.9300781,43.8021149 L38.9300781,62 L28.6333333,62 L28.6333333,27.3333333 L38.9300781,27.3333333 L38.9300781,32.0029283 C38.9300781,32.0029283 42.0260417,26.2742151 49.3825521,26.2742151 C56.7356771,26.2742151 62,30.7644705 62,40.051212 L62,62 Z M16.349349,22.7940133 C12.8420573,22.7940133 10,19.9296567 10,16.3970067 C10,12.8643566 12.8420573,10 16.349349,10 C19.8566406,10 22.6970052,12.8643566 22.6970052,16.3970067 C22.6970052,19.9296567 19.8566406,22.7940133 16.349349,22.7940133 Z M11.0325521,62 L21.769401,62 L21.769401,27.3333333 L11.0325521,27.3333333 L11.0325521,62 Z" />
        </svg>
    ),
};

/**
 * Signs a site as Ethan Merrill's and links to his other projects with plain,
 * crawlable links. It renders to static HTML on the server (Next, Astro) and
 * carries its own scoped styles, so there is no CSS file to import.
 */
const SignatureFooter = ({
    currentSite,
    theme = "auto",
    variant = "full",
    sites = defaultSites,
    extraSites = [],
    socialLinks = defaultSocialLinks,
    as: Element = "footer",
    backgroundColor,
    fontColor,
    accentColor,
    className,
    style,
}: SignatureFooterProps) => {
    const currentHost = currentSite ? normalizeHost(currentSite) : "";
    const projectLinks = [...sites, ...extraSites].filter(
        (site) => !currentHost || normalizeHost(site.url) !== currentHost,
    );

    // Empty strings count as "not set", so older calls such as
    // <SignatureFooter backgroundColor="" fontColor="" /> get the default theme.
    const overrides: Record<string, string> = {};
    if (backgroundColor) overrides["--emf-bg"] = backgroundColor;
    if (fontColor) overrides["--emf-fg"] = fontColor;
    if (accentColor) overrides["--emf-accent"] = accentColor;

    const compact = variant === "compact";

    const social = (
        <ul className="emf-social" aria-label="Ethan Merrill elsewhere">
            {socialLinks.map((link) => (
                <li key={link.name}>
                    <a href={link.url} rel="me noopener" aria-label={`Ethan Merrill on ${link.name}`}>
                        {icons[link.name]}
                    </a>
                </li>
            ))}
        </ul>
    );

    const projects =
        projectLinks.length > 0 ? (
            <nav className="emf-nav" aria-label="More projects by Ethan Merrill">
                {!compact && <p className="emf-heading emf-muted">More from Ethan</p>}
                <ul className="emf-sites">
                    {projectLinks.map((site) => (
                        <li key={site.url}>
                            <a href={site.url}>
                                <span className="emf-site-name">{site.name}</span>
                                {!compact && site.description && (
                                    <span className="emf-site-desc emf-muted">{site.description}</span>
                                )}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        ) : null;

    return (
        <Element
            className={className ? `emf ${className}` : "emf"}
            data-theme={theme}
            data-variant={variant}
            style={{ ...overrides, ...style } as CSSProperties}
        >
            <style dangerouslySetInnerHTML={{ __html: footerCss }} />
            {compact ? (
                <div className="emf-inner">
                    <p>
                        Made with ♡ by <a href={HOME_URL}>Ethan Merrill</a> in Boston
                    </p>
                    {projects}
                    {social}
                </div>
            ) : (
                <div className="emf-inner">
                    <div className="emf-top">
                        <div className="emf-brand">
                            <a className="emf-name" href={HOME_URL}>
                                Ethan Merrill
                            </a>
                            <p className="emf-tagline emf-muted">
                                Full stack developer in Boston, building apps, tools and parts.
                            </p>
                            {social}
                        </div>
                        {projects}
                    </div>
                    <div className="emf-bottom emf-muted">
                        <p>
                            Made with ♡ by <a href={HOME_URL}>Ethan Merrill</a> in Boston, Massachusetts
                        </p>
                    </div>
                </div>
            )}
        </Element>
    );
};

export default SignatureFooter;

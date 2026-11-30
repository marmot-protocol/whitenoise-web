import { contrastRatio, tokenById, tokens } from "#lib/design-system/tokens.js";
import { textRoles, typography } from "#lib/design-system/typography.js";
import type { PageServerLoad } from "./$types";

const contrastPairs = [
    ["color-ink", "color-paper", "Primary text"],
    ["color-muted", "color-paper", "Supporting text"],
    ["color-muted", "color-surface", "Addresses on gray"],
    ["color-muted", "color-paper", "Signed-event links"],
    ["color-hero-muted", "color-paper", "Hero tagline — accepted contrast exception"],
    ["color-inverse-muted", "color-inverse-surface", "Copyright"],
].map(([front, back, use]) => {
    const foreground = tokenById[front];
    const background = tokenById[back];
    return {
        front,
        back,
        use,
        light: contrastRatio(foreground.value, background.value).toFixed(2),
        dark: contrastRatio(
            foreground.darkValue ?? foreground.value,
            background.darkValue ?? background.value
        ).toFixed(2),
    };
});

// Keep reference catalogs out of the client bundle shared by every page.
export const load: PageServerLoad = () => ({ tokens, typography, textRoles, contrastPairs });

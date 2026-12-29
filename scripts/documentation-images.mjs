import { readFile, writeFile } from "node:fs/promises";

// SVG viewports crop authentic screenshots without repainting app content.
// Coordinates are measured artwork geometry, not website layout tokens.
const root = new URL("../", import.meta.url);
/** Moves a capture file into its language folder: /docs/android/de/chats.png. */
export function localizedImageUrl(url, locale) {
    return url.replace(/\/([a-z-]+\.(?:svg|png))$/, `/${locale}/$1`);
}
/**
 * Each localized capture is a full capture record: the English entry with the
 * language's own image, evidence, crop, highlights and alt text layered over it.
 */
export function localizedCaptures(capture) {
    return Object.entries(capture.locales ?? {}).map(([locale, entry]) => ({
        ...capture,
        ...entry,
        locale,
        locales: undefined,
        url: localizedImageUrl(capture.url, locale),
        presentation: {
            ...capture.presentation,
            ...entry.presentation,
            url: localizedImageUrl(capture.presentation.url, locale),
        },
    }));
}

/** Every point an arrow draws: its start, its tip and the two ends of its head. */
export function arrowPoints({ x, y, tipX, tipY }) {
    const length = Math.hypot(tipX - x, tipY - y);
    if (!(length > 0 && Number.isFinite(length)))
        throw new Error("An arrow needs a start and a different tip");
    const [dx, dy] = [(tipX - x) / length, (tipY - y) / length];
    const barb = (side) => [
        Math.round(tipX - 60 * dx - side * 48 * dy),
        Math.round(tipY - 60 * dy + side * 48 * dx),
    ];
    return [[x, y], [tipX, tipY], barb(1), barb(-1)];
}

/** Draws a straight arrow from (x, y) to its tip, outlined in white so it reads on any screen. */
function arrowShape(arrow) {
    const [start, tip, left, right] = arrowPoints(arrow).map((point) => point.join(" "));
    const path = `M${start}L${tip}M${left}L${tip}L${right}`;
    const line = (color, width) =>
        `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
    return line("#fff", 36) + line("#111", 18);
}

export function documentationImage(capture, bytes) {
    const { crop, highlights, arrow, alt } = capture.presentation;
    const escapeXml = (text) =>
        text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
    const box = (rectangle) =>
        `x="${rectangle.x}" y="${rectangle.y}" width="${rectangle.width}" height="${rectangle.height}"`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${crop.width}" height="${crop.height}" viewBox="${crop.x} ${crop.y} ${crop.width} ${crop.height}" role="img" aria-labelledby="title"><title id="title">${escapeXml(alt)}</title><image width="${capture.dimensions.width}" height="${capture.dimensions.height}" href="data:image/png;base64,${bytes.toString("base64")}"/>${highlights.map((highlight) => `<rect ${box(highlight)} fill="none" stroke="#fff" stroke-width="12"/><rect ${box(highlight)} fill="none" stroke="#111" stroke-width="6"/>`).join("")}${arrow ? arrowShape(arrow) : ""}</svg>\n`;
}
if (process.argv.includes("--write")) {
    const captures = JSON.parse(
        await readFile(new URL("src/lib/content/documentation-captures.json", root), "utf8")
    );
    for (const capture of captures) {
        for (const image of [capture, ...localizedCaptures(capture)]) {
            const bytes = await readFile(new URL(`static${image.url}`, root));
            await writeFile(
                new URL(`static${image.presentation.url}`, root),
                documentationImage(image, bytes)
            );
        }
    }
}

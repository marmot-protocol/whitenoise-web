import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { type FaqMessages, faqGroupsFrom, featuredFaqs } from "#lib/content/faqs.js";
import { homepageFeatures, homepageTestimonials } from "#lib/content/homepage.js";
import { lookupMessage, type Messages } from "./index";

const messageDirectory = "src/lib/i18n/messages/en";
const english = Object.fromEntries(
    readdirSync(messageDirectory).map((file) => [
        file.replace(/\.json$/, ""),
        JSON.parse(readFileSync(join(messageDirectory, file), "utf8")) as Messages,
    ])
);

function sourceFiles(directory: string): string[] {
    return readdirSync(directory).flatMap((name) => {
        const path = join(directory, name);
        if (statSync(path).isDirectory())
            return name === "i18n" && directory.endsWith("content") ? [] : sourceFiles(path);
        return /\.(svelte|ts)$/.test(name) && !/\.test\.ts$/.test(name) ? [path] : [];
    });
}

describe("message keys", () => {
    it("resolves every literal key used in components and pages", () => {
        const missing: string[] = [];
        const call = /\b(t|tc|tp|tm)(?:<[^>()]*>)?\(\s*"([^"]+)"/g;
        for (const file of sourceFiles("src")) {
            for (const [, helper, key] of readFileSync(file, "utf8").matchAll(call)) {
                const lookup = helper === "tc" ? `${key}.other` : key;
                const found = Object.values(english).some(
                    (messages) => lookupMessage(messages, lookup) !== undefined
                );
                if (!found) missing.push(`${file}: ${key}`);
            }
        }
        expect(missing).toEqual([]);
    });

    it("has text for every homepage feature and testimonial context", () => {
        for (const feature of homepageFeatures) {
            for (const part of ["title", "description", ...(feature.href ? ["link"] : [])]) {
                expect(
                    lookupMessage(english.home, `features.${feature.key}.${part}`),
                    `${feature.key}.${part}`
                ).toEqual(expect.any(String));
            }
        }
        for (const { contextKey } of homepageTestimonials) {
            if (contextKey)
                expect(lookupMessage(english.home, `testimonials.context.${contextKey}`)).toEqual(
                    expect.any(String)
                );
        }
    });

    it("builds every FAQ entry and link from the messages", () => {
        const groups = faqGroupsFrom(english.faq as FaqMessages);
        expect(groups.map((group) => group.id)).toEqual([
            "getting-started",
            "privacy-and-identity",
            "groups-and-network",
            "agents",
        ]);
        const items = groups.flatMap((group) => group.items);
        expect(items).toHaveLength(19);
        expect(items.filter((item) => item.link).every((item) => item.link?.label)).toBe(true);
        expect(featuredFaqs(groups).map((item) => item.question)).toEqual([
            "Is White Noise free?",
            "Who pays for White Noise?",
            "Which devices can I use?",
            "How do I start or join a chat?",
            "Who can read my messages?",
            "Which agents can I connect?",
        ]);
        const textKeys = Object.values((english.faq as FaqMessages).groups).flatMap((group) =>
            Object.keys(group.items)
        );
        expect(textKeys).toHaveLength(items.length);
    });
});

import agents from "#lib/content/agents.md?raw";
import build from "#lib/content/build.md?raw";
import { type FaqMessages, faqGroupsFrom } from "#lib/content/faqs.js";
import marmot from "#lib/content/marmot.md?raw";
import overview from "#lib/content/overview.md?raw";
import faqMessages from "#lib/i18n/messages/en/faq.json";
import {
    documentationApplicability,
    documentationEvidence,
    documentationPages,
} from "#lib/server/user-documentation.js";

export const prerender = true;
export function GET() {
    // Machine endpoints stay English.
    const faq = faqGroupsFrom(faqMessages as FaqMessages)
        .map(
            (group) =>
                `## ${group.title}\n\n${group.items
                    .map(
                        (item) =>
                            `### ${item.question}\n\n${item.answer}${item.link ? `\n\n[${item.link.label}](${new URL(item.link.href, "https://www.whitenoise.chat").href})` : ""}`
                    )
                    .join("\n\n")}`
        )
        .join("\n\n");
    return new Response(
        [
            overview,
            "# Frequently asked questions",
            faq,
            agents,
            build,
            marmot,
            ...documentationPages.map(
                (page) =>
                    `Source: https://www.whitenoise.chat/docs/${page.slug}\nPlatform: ${page.platform}\nVerification: ${documentationEvidence(page)}; release and device limits at https://www.whitenoise.chat/docs/compatibility\nBaseline: ${JSON.stringify(documentationApplicability(page))}\n\n${page.markdown}`
            ),
        ].join("\n\n"),
        {
            headers: { "Content-Type": "text/plain; charset=utf-8" },
        }
    );
}

/** Group names and repository descriptions are messages under `repositories` in guides. */
export const repositoryGroups = [
    {
        key: "libraries",
        repositories: [
            { key: "mdk", name: "MDK", href: "https://github.com/marmot-protocol/mdk" },
            {
                key: "marmotTs",
                name: "marmot-ts",
                href: "https://github.com/marmot-protocol/marmot-ts",
            },
        ],
    },
    {
        key: "apps",
        repositories: [
            { key: "ios", name: "iOS", href: "https://github.com/marmot-protocol/whitenoise-ios" },
            {
                key: "android",
                name: "Android",
                href: "https://github.com/marmot-protocol/whitenoise-android",
            },
            {
                key: "macos",
                name: "macOS",
                href: "https://github.com/marmot-protocol/whitenoise-mac",
            },
            {
                key: "linux",
                name: "Linux & Windows",
                href: "https://github.com/marmot-protocol/whitenoise-linux",
            },
        ],
    },
];

export const agentRuntimes = [
    "hermes",
    "openclaw",
    "codex",
    "claude",
    "opencode",
    "pi",
    "goose",
] as const;
export type DocsRepo = "mdk" | "marmot";
export type DocSource = { repo: DocsRepo; path: string };

export function docUrl({ repo, path }: DocSource): string {
    if (repo === "mdk" && path === "integrations/README.md") return "/agents";
    const runtime = agentRuntimes.find((name) => path === `integrations/${name}/marmot/README.md`);
    if (repo === "mdk" && runtime) return `/agents/${runtime}`;
    return `/docs/${repo}/${path}`;
}

export function validDocSource(repo: string, path: string): repo is DocsRepo {
    return (
        (repo === "mdk" || repo === "marmot") &&
        path.length <= 240 &&
        /^[a-zA-Z0-9_/-]+\.md$/.test(path) &&
        !path.startsWith("/") &&
        !path.includes("//") &&
        !/(^|\/)(AGENTS|CLAUDE)\.md$/i.test(path)
    );
}

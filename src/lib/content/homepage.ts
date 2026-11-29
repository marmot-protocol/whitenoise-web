import type { ArtworkName } from "#lib/design-system/artwork.js";

type HomepageFeature = {
    title: string[];
    description: string;
    artwork: ArtworkName;
    id?: string;
    link?: { label: string; href: string };
};

export const homepageFeatures: HomepageFeature[] = [
    {
        title: ["Private messages.", "Private groups."],
        description:
            "Share messages, photos, voice messages and files with one person or a whole group. Each one is end-to-end encrypted before it leaves your phone, so only the people in the chat can read it.",
        artwork: "conversation",
        link: {
            label: "Why privacy matters",
            href: "/privacy-matters",
        },
    },
    {
        title: ["Choose how", "people know you."],
        description:
            "Pick a name and start chatting. You can keep one profile for friends and another for work, and switch between them in Settings. Share a profile with a link or QR code. Profiles are public, so a nickname works fine.",
        artwork: "identity-balloon",
    },
    {
        title: ["Message your AI agent."],
        description:
            "Give your agent its next task or check its progress while you’re away from your desk. Connect Hermes, OpenClaw, Codex, Claude Code, OpenCode, Pi or Goose running on your Mac or Linux computer. It appears in your chat list like any other contact.",
        artwork: "agent-contact",
        id: "agents",
        link: {
            label: "Connect your agent",
            href: "/agents",
        },
    },
    {
        title: ["No central server."],
        description:
            "Your chats don’t depend on one company’s servers. Messages travel through independent servers called relays, and a chat can use several, so the others keep delivering if one goes offline. You choose your relays, and your profile and contacts stay yours when you switch. You can even run your own.",
        artwork: "network-flower",
    },
    {
        title: ["We can’t lock you in."],
        description:
            "Your profile isn’t tied to our app. White Noise is built on Marmot, an open messaging protocol any developer can use, so other apps can be built to chat with White Noise.",
        artwork: "band",
        id: "interoperability",
        link: {
            label: "Explore Marmot",
            href: "/docs/marmot/README.md",
        },
    },
    {
        title: ["Open source.", "Open standards."],
        description:
            "You don’t have to take our word for how White Noise protects your chats. The code is public, so anyone can inspect it, help fix problems or build on it. The encryption follows MLS, an open internet standard for group messaging.",
        artwork: "children-plant",
        link: {
            label: "Explore the code",
            href: "/build",
        },
    },
    {
        title: ["Built with", "the community."],
        description:
            "Help shape the app you use. Tell us what feels confusing or what you wish worked better, test new releases, translate, or contribute code and design. You don’t need to be a developer to make a difference.",
        artwork: "smith-chain",
        link: {
            label: "Get involved",
            href: "/contribute",
        },
    },
];

type HomepageTestimonial = {
    name: string;
    context?: string;
    quote: string;
    source: string;
    avatar: string;
};

export const homepageTestimonials: HomepageTestimonial[] = [
    {
        name: "Guy Swann",
        avatar: "guy-swann",
        context: "Host of Bitcoin Audible",
        quote: "Just switched to White Noise for my agent conversation … This is so cool",
        source: "https://x.com/TheGuySwann/status/2103592338451013740",
    },
    {
        name: "GIGAZINE",
        avatar: "gigazine",
        context: "Hands-on review",
        quote: "White Noise is free to use and does not require an email address or phone number to register",
        source: "https://gigazine.net/gsc_news/en/20250714-whitenoise-chat-secure-messaging-nostr/",
    },
    {
        name: "Forever Laura",
        avatar: "forever-laura",
        context: "@Laurastacksats",
        quote: "You’ll be amazed at how much it’s improved in just a few months. Private messaging is here, folks.",
        source: "https://x.com/Laurastacksats/status/2052682296843461109",
    },
    {
        name: "Juraj Bednár",
        avatar: "juraj-bednar",
        context: "Creator of Third Ear",
        quote: "I now use White Noise primarily and SimpleX secondarily, and I talk to my Hermes agent over White Noise too.",
        source: "https://primal.net/e/2efa11b75832b86256eaec439bc9031f4de1ffeffa925e306d06dd78c7b8b0ea",
    },
    {
        name: "GG",
        avatar: "gg",
        context: "@UnruggableGG",
        quote: "it's getting super close to the Signal UX.",
        source: "https://x.com/UnruggableGG/status/2118729627677991058",
    },
    {
        name: "Alien Investor",
        avatar: "alien-investor",
        quote: "I’m an active White Noise Messenger user and I genuinely love it — the app feels solid, clean, and reliable.",
        source: "https://primal.net/e/5db2836f29392ec286ccc860e08f9da85fc4024d4c712ed6223fa2af65d3d9fa",
    },
    {
        name: "FBO Developments Sàrl",
        avatar: "fbo",
        quote: "Very nice. Good candidate to replace some of my Signal groups!",
        source: "https://primal.net/e/00005ab65cd0613068d19bc4bedad09dda00b474d409abd4dab4e70f87adc27c",
    },
    {
        name: "Felipe Fenton",
        avatar: "felipe-fenton",
        quote: "I've been using it to control my Hermes agent, and I absolutely love it so far. Great job, guys!",
        source: "https://primal.net/e/f243f4e8fdd2ce0d4841e6dec4942ec9151e6802ab9badeee0e5eb3064f91633",
    },
    {
        name: "pyYTn9",
        avatar: "pyytn9",
        context: "@tn9_py",
        quote: "@whitenoisechat works so well with my agents - thanks for getting this working so well. UX is brill!",
        source: "https://x.com/tn9_py/status/2119788919327772748",
    },
];

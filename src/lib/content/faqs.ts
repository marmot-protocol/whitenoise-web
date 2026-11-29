import { guideInfo } from "#lib/documentation-navigation.js";

type Faq = {
    featured?: boolean;
    question: string;
    answer: string;
    link?: { label: string; href: string; external?: boolean };
};

// Copy sources and verification requirements are recorded in README.md.
// Keep the visible answers and FAQ structured data on the same source.
export const faqGroups: { id: string; title: string; items: Faq[] }[] = [
    {
        id: "getting-started",
        title: "Getting started",
        items: [
            {
                question: "Is White Noise free?",
                featured: true,
                answer: "Yes, in both senses. The app is completely free to use. It is also free and open-source software, so anyone can read, change and share the code. The White Noise apps use the AGPL-3.0 license, and the Marmot protocol and MDK library that other apps build on use the permissive MIT license.",
            },
            {
                question: "Who pays for White Noise?",
                featured: true,
                answer: "White Noise is supported by the Internet Privacy Foundation, a nonprofit, together with OpenSats, the Human Rights Foundation and And Other Stuff. It also accepts donations. The app shows no ads, and IPF does not sell personal information.",
                link: { label: "Support the project", href: "/contribute" },
            },
            {
                question: "Which devices can I use?",
                featured: true,
                answer: "White Noise is available on the App Store for iPhone and for Android. We recommend Zapstore for Android; Google Play and GitHub downloads are also available.",
                link: { label: "See download options", href: "/download" },
            },
            {
                question: "How do I start or join a chat?",
                featured: true,
                answer: "To start a chat, use the other person’s profile link or QR code. If a friend sent you a download link, set up White Noise and send them your public profile link. Open their invitation in Chats and tap Accept.",
                link: { label: "See how to start a chat", href: "/download#first-message" },
            },
            {
                question: "What if my invitation didn’t arrive?",
                answer: "Open White Noise while online and check Chats. If it’s missing, give the sender your public profile link so they can check they invited the right profile. If you use the same profile on another device or in a compatible app, check there too.",
                link: {
                    label: "Troubleshoot a chat invitation",
                    href: "/docs/troubleshooting/invitations",
                },
            },
            {
                question: "Do I need a Nostr account?",
                answer: "No. You can create a profile directly in White Noise. If you already have a Nostr account, you can sign in with it. Your chats from other apps stay where they are. Share your public profile link with contacts and keep your private sign-in key secret.",
            },
            {
                question: "Can I use the same identity on multiple devices?",
                answer: "You can sign in with the same private key on another phone, and your profile comes with you. Chats and group membership stay on the device where they started, so members need to invite you again on the new one. Linked devices that sync your chats are in development in the Marmot protocol.",
                link: {
                    label: "Read about multi-device development",
                    href: "/docs/marmot/ideas/multi-device.md",
                },
            },
        ],
    },
    {
        id: "privacy-and-identity",
        title: "Privacy and identity",
        items: [
            {
                question: "Who can read my messages?",
                featured: true,
                answer: "Only the people in the chat. Messages, photos and files are end-to-end encrypted on the sender’s device and decrypted on each participant’s device. The relays and media servers that deliver them hold only encrypted copies. People in the chat can still copy or share what they receive, an AI agent in the chat may pass messages to its model provider, and anyone with your unlocked or compromised device may be able to read messages on it.",
            },
            {
                question: "What can other people see about me?",
                answer: "Your profile name, photo and bio are public, so choose what you’re comfortable sharing. A nickname works fine. White Noise never asks for your phone number or email, so it can’t show them to anyone. Relay operators can see network details such as your IP address, and what you share in chats can reveal things about you.",
            },
            {
                question: "Where are my messages and files stored?",
                answer: "Conversation data is stored on your device. Independent relays also store and forward encrypted message events; their retention policies vary. Media shared in encrypted conversations is encrypted before upload to media servers. Public profile information and profile pictures are public, and copies on independent servers may persist.",
                link: { label: "Read the privacy policy", href: "/privacy" },
            },
            {
                question: "What happens if I lose my phone or private key?",
                answer: "Back up your private key (nsec) before you change or lose a phone. It’s how you sign in as yourself again, and only you hold it, so White Noise can’t recover it for you. The key restores your profile, not your chats: message history stays on the old device, so ask group members to invite you again. If a phone or key is stolen, tell your contacts through another channel and stop using that profile.",
            },
            {
                question: "What information does White Noise collect?",
                answer: "Usage and telemetry sharing is off by default. If enabled, product analytics sends predefined events and bucketed values; telemetry includes performance measurements, a resettable installation identifier, app and device information, and relay addresses. Neither includes message content, contacts, or account and group identifiers. Group diagnostic logs are a separate opt-in choice and include group and message identifiers. On iOS and Android, enabling log sharing automatically uploads eligible logs to IPF. Push notifications, public profiles, and connected services have their own data flows, explained in the privacy policy.",
                link: { label: "See what is shared and when", href: "/privacy" },
            },
        ],
    },
    {
        id: "groups-and-network",
        title: "Groups and the network",
        items: [
            {
                question: "What is a relay?",
                answer: "A relay is a server that receives, stores, and forwards messages across the Nostr network. White Noise encrypts conversation content before sending it to relays. A relay operator can still observe connection information, such as your IP address, even though it cannot read the encrypted messages.",
            },
            {
                question: "What happens when a relay goes offline?",
                answer: "Marmot supports delivery through multiple relays so a conversation does not depend on one server. Other reachable relays shared by the conversation can continue carrying messages. Delivery can still be delayed if participants cannot reach a suitable relay or lose their internet connection.",
            },
            {
                question: "Can I choose my relays or run my own?",
                answer: "Yes. White Noise lets you configure relays, and you can run a compatible Nostr relay yourself. People in a conversation need a shared way to exchange messages, so relay choices must work for the group. Operating your own relay gives you control over that server, but does not give you control over copies held elsewhere.",
                link: { label: "Change your relays", href: "/docs/settings/relays" },
            },
            {
                question: "What if I can’t connect?",
                answer: "First check that your phone is online, then follow the connection guide. A chat can use several relays, so one unreachable server doesn’t stop it. White Noise still needs a working internet connection and cannot guarantee connectivity.",
                link: {
                    label: "Troubleshoot your connection",
                    href: "/docs/troubleshooting/connection",
                },
            },
            {
                question: "What can group admins do?",
                answer: "Admins manage group membership, including adding and removing members under the group’s rules. Once a removal takes effect in the group’s encryption state, the removed member cannot decrypt new messages with their old keys. Removal does not erase messages they already received, saved, or shared.",
            },
        ],
    },
    {
        id: "agents",
        title: "Agents",
        items: [
            {
                question: "Which agents can I connect?",
                featured: true,
                answer: "Hermes, OpenClaw, Codex, Claude Code, OpenCode, Pi and Goose. Your agent keeps working on your own Mac or Linux computer, with its usual tools and accounts, and you message it from White Noise on your phone. Paste a setup prompt into your agent, approve the install, then add the agent’s public key in New Message. The setup guide covers which accounts can message it.",
                link: { label: "Connect your agent", href: guideInfo.agents.path },
            },
            {
                question: "What does encryption protect when I message an agent?",
                answer: "It protects the messages exchanged between White Noise and the agent’s connector from being read by the relays carrying them. The agent receives the message so it can respond. Its model provider, tools, and logging settings determine what happens after that; connecting through White Noise does not make a cloud model run locally.",
            },
        ],
    },
];

export const homepageFaqs = faqGroups.flatMap((group) => group.items).filter((faq) => faq.featured);

export function faqSchema(items: Faq[]) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
    };
}

// models/HomePage.js

import mongoose from "mongoose";

const HomePageSchema = new mongoose.Schema(
    {
        slug: {
            type: String,
            default: "home",
            unique: true,
        },

        // ================= HERO =================
        hero: {
            greeting: {
                type: String,
                default: "Hi, I'm",
            },

            typingTexts: {
                type: [String],
                default: [
                    "Dhruvit Harshadbhai Soni",
                    "a Full Stack Developer",
                    "building scalable systems",
                    "creating AI applications",
                ],
            },

            description: {
                type: String,
                default:
                    "Full Stack Developer focused on building production-grade systems using React, Node.js, and scalable backend architecture.",
            },

            primaryButtonText: {
                type: String,
                default: "View Work",
            },

            primaryButtonLink: {
                type: String,
                default: "/projects",
            },

            secondaryButtonText: {
                type: String,
                default: "Contact Me",
            },

            secondaryButtonLink: {
                type: String,
                default: "/contact",
            },

            heroImage: {
                type: String,
                default: "/dhruvit.png",
            },
        },

        // ================= SYSTEMS =================
        systemsSection: {
            title: {
                type: String,
                default: "Systems I Work On",
            },

            items: [
                {
                    title: {
                        type: String,
                        default: "",
                    },

                    desc: {
                        type: String,
                        default: "",
                    },
                },
            ],
        },

        // ================= IMPACT =================
        impactSection: {
            title: {
                type: String,
                default: "Impact & Responsibilities",
            },

            items: [
                {
                    title: {
                        type: String,
                        default: "",
                    },

                    desc: {
                        type: String,
                        default: "",
                    },
                },
            ],
        },

        // ================= APPROACH =================
        approachSection: {
            title: {
                type: String,
                default: "Engineering Approach",
            },

            description: {
                type: String,
                default:
                    "I design and build systems with a strong focus on clarity, scalability, and long-term reliability.",
            },

            items: [
                {
                    title: {
                        type: String,
                        default: "",
                    },

                    desc: {
                        type: String,
                        default: "",
                    },
                },
            ],
        },

        // ================= CTA =================
        ctaSection: {
            title: {
                type: String,
                default:
                    "Open to impactful opportunities",
            },

            description: {
                type: String,
                default:
                    "Looking to contribute to teams building scalable products.",
            },

            buttonText: {
                type: String,
                default: "Get in Touch",
            },

            buttonLink: {
                type: String,
                default: "/contact",
            },
        },

        // ================= SETTINGS =================
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model(
    "HomePage",
    HomePageSchema
);
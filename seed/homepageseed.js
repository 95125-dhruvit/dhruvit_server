// seed/homePageSeed.js

import mongoose from "mongoose";
import dotenv from "dotenv";
import HomePage from "../src/models/HomePage.model.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

await HomePage.create({

    hero: {
        greeting: "Hi, I'm",

        typingTexts: [
            "Dhruvit Harshadbhai Soni",
            "a Full Stack Developer",
            "building scalable systems",
            "creating AI applications",
        ],

        description:
            "Full Stack Developer focused on building production-grade systems using React, Node.js, and scalable backend architecture.",

        primaryButtonText: "View Work",
        primaryButtonLink: "/projects",

        secondaryButtonText: "Contact Me",
        secondaryButtonLink: "/contact",

        heroImage: "/dhruvit.png",
    },

    systemsSection: {
        title: "Systems I Work On",

        items: [
            {
                title: "Full-Stack Applications",
                desc:
                    "End-to-end web applications built for performance, scalability, and real users.",
            },

            {
                title: "API & System Integrations",
                desc:
                    "Connecting third-party services, payments, and external systems seamlessly.",
            },

            {
                title: "Scalable Backend Systems",
                desc:
                    "Robust and efficient backend architectures designed for reliability and growth.",
            },

            {
                title: "Authentication & Security",
                desc:
                    "Secure user authentication, authorization, and data protection across applications.",
            },

            {
                title: "Real-Time Systems",
                desc:
                    "Interactive features like live updates, messaging, and event-driven functionality.",
            },

            {
                title: "Performance Optimization",
                desc:
                    "Improving speed, efficiency, and scalability for better user experience.",
            },
        ],
    },

    impactSection: {
        title: "Impact & Responsibilities",

        items: [
            {
                title: "Building Production Systems",
                desc:
                    "Develop and maintain real-world applications used by active users.",
            },

            {
                title: "Owning Backend Architecture",
                desc:
                    "Design APIs and system structures that scale efficiently.",
            },

            {
                title: "End-to-End Feature Delivery",
                desc:
                    "Take full ownership of frontend and backend features.",
            },

            {
                title: "Integrating External Services",
                desc:
                    "Connect payments, APIs, and third-party systems seamlessly.",
            },

            {
                title: "Performance & Reliability Focus",
                desc:
                    "Optimize speed and ensure stability under real-world load.",
            },
        ],
    },

    approachSection: {
        title: "Engineering Approach",

        description:
            "I design and build systems with a strong focus on clarity, scalability, and long-term reliability.",

        items: [
            {
                title: "Clean Architecture",
                desc:
                    "Structured, modular codebases that scale easily.",
            },

            {
                title: "Scalable Systems",
                desc:
                    "Built to handle growth from small to large production scale.",
            },

            {
                title: "Performance First",
                desc:
                    "Optimized for speed and real-world performance.",
            },
        ],
    },

    ctaSection: {
        title: "Open to impactful opportunities",

        description:
            "Looking to contribute to teams building scalable products.",

        buttonText: "Get in Touch",

        buttonLink: "/contact",
    },
});

console.log("Home page seeded");
process.exit();
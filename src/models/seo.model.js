// models/Seo.js

import mongoose from "mongoose";

const seoSchema = new mongoose.Schema(
  {
    // ================= PAGE IDENTIFIER =================
    // examples:
    // home
    // about
    // contact
    // projects
    // blog-ai-chatbot
    // project-realtor-platform
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },

    // ================= BASIC SEO =================
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 70,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },

    keywords: [
      {
        type: String,
        trim: true,
        lowercase: true,
      },
    ],

    // ================= URL =================
    canonicalUrl: {
      type: String,
      trim: true,
      default: "",
    },

    // ================= OPEN GRAPH =================
    ogTitle: {
      type: String,
      trim: true,
      default: "",
    },

    ogDescription: {
      type: String,
      trim: true,
      default: "",
    },

    ogImage: {
      type: String,
      trim: true,
      default: "",
    },

    ogType: {
      type: String,
      default: "website",
    },

    // ================= TWITTER =================
    twitterTitle: {
      type: String,
      trim: true,
      default: "",
    },

    twitterDescription: {
      type: String,
      trim: true,
      default: "",
    },

    twitterImage: {
      type: String,
      trim: true,
      default: "",
    },

    twitterCard: {
      type: String,
      default: "summary_large_image",
    },

    // ================= INDEX CONTROL =================
    noIndex: {
      type: Boolean,
      default: false,
    },

    noFollow: {
      type: Boolean,
      default: false,
    },

    // ================= STRUCTURED DATA =================
    structuredData: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },

    // ================= EXTRA =================
    author: {
      type: String,
      default: "Dhruvit Harshadbhai Soni",
    },

    language: {
      type: String,
      default: "en",
    },

    themeColor: {
      type: String,
      default: "#000000",
    },

    favicon: {
      type: String,
      default: "/favicon.ico",
    },

    // ================= STATUS =================
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Seo", seoSchema);
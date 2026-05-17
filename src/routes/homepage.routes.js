// routes/homePageRoutes.js

import express from "express";

import {
    getHomePage,
    updateHomePage,
} from "../controllers/homepage.controller.js";

const router = express.Router();

// ================= GET =================
router.get(
    "/",
    getHomePage
);

// ================= UPDATE =================
router.put(
    "/update",
    updateHomePage
);

export default router;
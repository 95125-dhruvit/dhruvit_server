import express from "express";

import {
  createSEO,
  getAllSEO,
  getSEOBySlug,
  updateSEO,
  deleteSEO,
  upsertSEO,
} from "../controllers/seo.controller.js";

const router = express.Router();


// CREATE
router.post("/", createSEO);


// GET ALL
router.get("/", getAllSEO);


// GET SINGLE
router.get("/:slug", getSEOBySlug);


// UPDATE
router.put("/:id", updateSEO);


// DELETE
router.delete("/:id", deleteSEO);


// UPSERT
router.post(
  "/upsert/:slug",
  upsertSEO
);

export default router;
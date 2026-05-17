import {
  createSEOService,
  getAllSEOService,
  getSEOBySlugService,
  updateSEOService,
  deleteSEOService,
  upsertSEOService,
} from "../services/seo.service.js";


// ================= CREATE =================
export const createSEO = async (
  req,
  res
) => {
  try {

    const seo = await createSEOService(
      req.body
    );

    res.status(201).json({
      success: true,
      message: "SEO created successfully",
      seo,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};


// ================= GET ALL =================
export const getAllSEO = async (
  req,
  res
) => {
  try {

    const seo = await getAllSEOService();

    res.json({
      success: true,
      seo,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};


// ================= GET SINGLE =================
export const getSEOBySlug = async (
  req,
  res
) => {
  try {

    const seo =
      await getSEOBySlugService(
        req.params.slug
      );

    if (!seo) {
      return res.status(404).json({
        success: false,
        message: "SEO not found",
      });
    }

    res.json({
      success: true,
      seo,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};


// ================= UPDATE =================
export const updateSEO = async (
  req,
  res
) => {
  try {

    const seo = await updateSEOService(
      req.params.id,
      req.body
    );

    if (!seo) {
      return res.status(404).json({
        success: false,
        message: "SEO not found",
      });
    }

    res.json({
      success: true,
      message: "SEO updated successfully",
      seo,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};


// ================= DELETE =================
export const deleteSEO = async (
  req,
  res
) => {
  try {

    const seo = await deleteSEOService(
      req.params.id
    );

    if (!seo) {
      return res.status(404).json({
        success: false,
        message: "SEO not found",
      });
    }

    res.json({
      success: true,
      message: "SEO deleted successfully",
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};


// ================= UPSERT =================
export const upsertSEO = async (
  req,
  res
) => {
  try {

    const seo =
      await upsertSEOService(
        req.params.slug,
        req.body
      );

    res.json({
      success: true,
      message: "SEO saved successfully",
      seo,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};
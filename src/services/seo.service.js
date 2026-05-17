import Seo from "../models/seo.model.js";


// ================= CREATE =================
export const createSEOService = async (
  data
) => {
  return await Seo.create(data);
};


// ================= GET ALL =================
export const getAllSEOService = async () => {
  return await Seo.find().sort({
    createdAt: -1,
  });
};


// ================= GET SINGLE =================
export const getSEOBySlugService = async (
  slug
) => {
  return await Seo.findOne({
    slug,
    isActive: true,
  });
};


// ================= UPDATE =================
export const updateSEOService = async (
  id,
  data
) => {
  return await Seo.findByIdAndUpdate(
    id,
    data,
    {
      new: true,
      runValidators: true,
    }
  );
};


// ================= DELETE =================
export const deleteSEOService = async (
  id
) => {
  return await Seo.findByIdAndDelete(id);
};


// ================= UPSERT =================
export const upsertSEOService = async (
  slug,
  data
) => {
  return await Seo.findOneAndUpdate(
    { slug },
    data,
    {
      new: true,
      upsert: true,
      runValidators: true,
    }
  );
};
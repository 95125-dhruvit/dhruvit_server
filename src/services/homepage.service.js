// services/homepage.service.js

import HomePage from "../models/HomePage.model.js";

// ================= GET HOME PAGE =================
export const getHomePageService = async () => {

    let homePage = await HomePage.findOne({
        slug: "home",
    });

    return homePage;
};

// ================= UPDATE HOME PAGE =================
export const updateHomePageService = async (
    data
) => {

    const updated =
        await HomePage.findOneAndUpdate(
            {
                slug: "home",
            },
            data,
            {
                new: true,
                upsert: true,
            }
        );

    return updated;
};
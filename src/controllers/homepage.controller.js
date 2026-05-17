// controllers/homePageController.js

import {
    getHomePageService,
    updateHomePageService,
} from "../services/homepage.service.js";

// ================= GET =================
export const getHomePage =
    async (req, res) => {

        try {

            const homePage =
                await getHomePageService();

            res.status(200).json({
                success: true,
                homePage,
            });

        } catch (error) {

            console.log(error);

            res.status(500).json({
                success: false,
                message:
                    "Failed to fetch home page data",
            });
        }
    };

// ================= UPDATE =================
export const updateHomePage =
    async (req, res) => {

        try {

            const updated =
                await updateHomePageService(
                    req.body
                );

            res.status(200).json({
                success: true,
                message:
                    "Home page updated successfully",
                homePage: updated,
            });

        } catch (error) {

            console.log(error);

            res.status(500).json({
                success: false,
                message:
                    "Failed to update home page",
            });
        }
    };
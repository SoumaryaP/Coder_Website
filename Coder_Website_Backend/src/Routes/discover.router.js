import express from "express";
import { getDiscoverSuggestions } from "../Controller/discover.controller.js";

const router = express.Router();

// GET /api/discover/:id
router.get("/:id", getDiscoverSuggestions);

export default router;

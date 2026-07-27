import express from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import { applyapplication, getapplicants, getApplications,updateStatus } from "../controllers/application.controller.js";
const router=express.Router();
router.route("/apply/:id").get(isAuthenticated,applyapplication);
router.route("/get").get(isAuthenticated,getApplications);
router.route("/:id/applicants").get(isAuthenticated,getapplicants);
router.route("/status/:id/update").post(isAuthenticated,updateStatus);
export default router;
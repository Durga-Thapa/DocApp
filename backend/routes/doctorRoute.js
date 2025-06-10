// backend/routes/doctorRoutes.js
import express from "express";
import { changeAvailability, doctorList } from "../controllers/doctorController.js";

const doctorRouter = express.Router();

doctorRouter.post("/change-availability", changeAvailability);
doctorRouter.get("/list", doctorList);

export default doctorRouter;

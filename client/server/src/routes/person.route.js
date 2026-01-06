import express from "express";
import mediaController from "../controllers/media.controller.js";
import personController from "../controllers/person.controller.js";


const router = express.Router({ mergeParams: true});

router.get("/:personId/medias", personController.personMedias);

router.get("/:personId", personController.personDetail);

export default router
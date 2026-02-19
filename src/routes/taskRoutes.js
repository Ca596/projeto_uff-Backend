import { Router } from "express";
import { auth } from "../middlewares/authMiddleware.js";
import * as controller from "../controllers/taskController.js";

const router = Router();

router.use(auth);

router.post("/", controller.create);
router.get("/", controller.list);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

export default router;

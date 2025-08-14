import { Router } from "express";
import { get, post, del, patch } from "../controller/brand.controller.js";

const brandRouter = Router()

brandRouter.get("/", get)
brandRouter.post("/", post)
brandRouter.patch("/:id", patch)
brandRouter.delete("/:id", del)

export default brandRouter
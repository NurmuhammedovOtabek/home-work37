import { Router } from "express";
import { get, post, del, patch } from "../controller/model.controller.js";

const modelRouter = Router()

modelRouter.get("/", get)
modelRouter.post("/", post)
modelRouter.patch("/:id", patch)
modelRouter.delete("/:id", del)

export default modelRouter
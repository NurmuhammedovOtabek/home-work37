import { Router } from "express";
import { get, post, del, patch } from "../controller/phone.controller.js";

const phoneRouter = Router()

phoneRouter.get("/", get)
phoneRouter.post("/", post)
phoneRouter.patch("/:id", patch)
phoneRouter.delete("/:id", del)

export default phoneRouter
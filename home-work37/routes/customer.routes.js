import { Router } from "express";
import { get, post, del, patch } from "../controller/customer.controller.js";

const customerRouter = Router()

customerRouter.get("/", get)
customerRouter.post("/", post)
customerRouter.patch("/:id", patch)
customerRouter.delete("/:id", del)

export default customerRouter
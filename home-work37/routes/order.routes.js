import { Router } from "express";
import { get, post, del, patch } from "../controller/order.controller.js";

const orderRouter = Router()

orderRouter.get("/", get)
orderRouter.post("/", post)
orderRouter.patch("/:id", patch)
orderRouter.delete("/:id", del)

export default orderRouter
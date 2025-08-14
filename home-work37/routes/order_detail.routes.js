import { Router } from "express";
import { get, post, del, patch } from "../controller/order_detail.controller.js";

const order_detailRouter = Router()

order_detailRouter.get("/", get)
order_detailRouter.post("/", post)
order_detailRouter.patch("/:id", patch)
order_detailRouter.delete("/:id", del)

export default order_detailRouter
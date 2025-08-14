import express from "express";
import connectDB from "./database/mongodb.js";
import { PORT } from "./config/dotenv.config.js";
import brandRouter from "./routes/brand.routes.js";
import customerRouter from "./routes/customer.routes.js";
import modelRouter from "./routes/model.routes.js";
import order_detailRouter from "./routes/order_detail.routes.js";
import orderRouter from "./routes/order.routes.js";
import phoneRouter from "./routes/phone.routes.js";

const app = express()

app.use(express.json())
app.use("/brand", brandRouter)
app.use("/customer", customerRouter)
app.use("/model", modelRouter)
app.use("/order_detail", order_detailRouter)
app.use("order", orderRouter)
app.use("/phone", phoneRouter)

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
    connectDB()
})
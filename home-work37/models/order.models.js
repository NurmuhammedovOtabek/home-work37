import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
    customer_id: {type: mongoose.Schema.ObjectId, ref: "Customer", required: true},
    total_price: {type: Number, required: true},
    order_data: {type: Date, required: true},
    order_status: {type: String, required: true}
})

const Order = mongoose.model("Order", OrderSchema)

export default Order
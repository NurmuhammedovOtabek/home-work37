import mongoose from "mongoose";

const Order_deatilSchema = new mongoose.Schema({
    order_id: {type: mongoose.Schema.ObjectId, ref: "Order", required: true},
    phone_id: {type: mongoose.Schema.ObjectId, ref: "Phone", required: true},
    quantity: {type: Number, required: true}
})

const Order_deatil = mongoose.model("Order_deatil", Order_deatilSchema)

export default Order_deatil
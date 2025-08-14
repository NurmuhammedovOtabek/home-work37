import mongoose from "mongoose";

const PhoneSchema = new mongoose.Schema({
    name:{type: String, required: true},
    price:{type: Number, required: true},
    brand_id:{type: mongoose.Schema.ObjectId, ref: "Brand", required: true},
    model_id: {type: mongoose.Schema.ObjectId, ref: "Model", required: true},
    color: {type: String, required: true},
    display: {type: String, required: true},
    ram: {type: String, required: true},
    memory: {type: String, required: true}
})

const Phone = mongoose.model("Phone", PhoneSchema)

export default Phone
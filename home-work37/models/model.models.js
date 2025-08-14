import mongoose from "mongoose";

const ModelSchema = new mongoose.Schema({
    brand_id: {
        type: mongoose.Schema.ObjectId,
        ref: "Brand",
        required: true
    },
    name: {
        type: String,
        required: true
    }
},
{
    timestamps: true
})

const Model = mongoose.model("Model", ModelSchema)
export default Model
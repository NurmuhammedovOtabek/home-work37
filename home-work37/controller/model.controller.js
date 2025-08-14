import Model from "../models/model.models.js"

export const post = async (req,res)=>{
    try{
        const brand = new Model(req.body)
        await brand.save()
        res.status(201).json(brand)
    } catch(e){
        res.json(({ message: e.message }))
    }
}

export const get = async (req,res)=>{
    try{
        const brand = await Model.find()
        res.json(brand)
    } catch(e){
        res.json(({ message: e.message }))
    }
}

export const patch = async (req,res)=>{
    try{
        const {id} = req.params
        const find = await Model.findById(id)
        if (!find) {
            return res.status(404).json({ message: "Brand not found" });
        }
        const newbrand = await Model.findByIdAndUpdate(id, req.body,{new:true})
        res.json(newbrand)
    }catch(e){
        res.json(({ message: e.message }))
    }
}
export const del = async(req,res)=>{
    try{
        const {id} = req.params
        const find = await Model.findById(id)
        if (!find) {
            return res.status(404).json({ message: "Brand not found" });
        }
        const delBrand = await Model.findByIdAndDelete(id)
        res.json(delBrand)
    }catch(e){
        res.json(({ message: e.message }))
    }
}
import Brand from "../models/brand.models.js";

export const post = async (req,res)=>{
    try{
        const brand = new Brand(req.body)
        await brand.save()
        res.status(201).json(brand)
    } catch(e){
        res.json(({ message: e.message }))
    }
}

export const get = async (req,res)=>{
    try{
        const brand = await Brand.find()
        res.json(brand)
    } catch(e){
        res.json(({ message: e.message }))
    }
}

export const patch = async (req,res)=>{
    try{
        const {id} = req.params
        const find = await Brand.findById(id)
        if (!find) {
            return res.status(404).json({ message: "Brand not found" });
        }
        const newbrand = await Brand.findByIdAndUpdate(id, req.body,{new:true})
        res.json(newbrand)
    }catch(e){
        res.json(({ message: e.message }))
    }
}
export const del = async(req,res)=>{
    try{
        const {id} = req.params
        const find = await Brand.findById(id)
        if (!find) {
            return res.status(404).json({ message: "Brand not found" });
        }
        const delBrand = await Brand.findByIdAndDelete(id)
        res.json(delBrand)
    }catch(e){
        res.json(({ message: e.message }))
    }
}
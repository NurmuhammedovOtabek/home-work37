import Phone from "../models/phone.models.js"

export const post = async (req,res)=>{
    try{
        const brand = new Phone(req.body)
        await brand.save()
        res.status(201).json(brand)
    } catch(e){
        res.json(({ message: e.message }))
    }
}

export const get = async (req,res)=>{
    try{
        const brand = await Phone.find()
        res.json(brand)
    } catch(e){
        res.json(({ message: e.message }))
    }
}

export const patch = async (req,res)=>{
    try{
        const {id} = req.params
        const find = await Phone.findById(id)
        if (!find) {
            return res.status(404).json({ message: "Brand not found" });
        }
        const newbrand = await Phone.findByIdAndUpdate(id, req.body,{new:true})
        res.json(newbrand)
    }catch(e){
        res.json(({ message: e.message }))
    }
}
export const del = async(req,res)=>{
    try{
        const {id} = req.params
        const find = await Phone.findById(id)
        if (!find) {
            return res.status(404).json({ message: "Brand not found" });
        }
        const delBrand = await Phone.findByIdAndDelete(id)
        res.json(delBrand)
    }catch(e){
        res.json(({ message: e.message }))
    }
}
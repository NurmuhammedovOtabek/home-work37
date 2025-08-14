import Customer from "../models/customer.models.js";

export const post = async (req,res)=>{
    try{
        const brand = new Customer(req.body)
        await brand.save()
        res.status(201).json(brand)
    } catch(e){
        res.json(({ message: e.message }))
    }
}

export const get = async (req,res)=>{
    try{
        const brand = await Customer.find()
        res.json(brand)
    } catch(e){
        res.json(({ message: e.message }))
    }
}

export const patch = async (req,res)=>{
    try{
        const {id} = req.params
        const find = await Customer.findById(id)
        if (!find) {
            return res.status(404).json({ message: "Brand not found" });
        }
        const newbrand = await Customer.findByIdAndUpdate(id, req.body,{new:true})
        res.json(newbrand)
    }catch(e){
        res.json(({ message: e.message }))
    }
}
export const del = async(req,res)=>{
    try{
        const {id} = req.params
        const find = await Customer.findById(id)
        if (!find) {
            return res.status(404).json({ message: "Brand not found" });
        }
        const delBrand = await Customer.findByIdAndDelete(id)
        res.json(delBrand)
    }catch(e){
        res.json(({ message: e.message }))
    }
}
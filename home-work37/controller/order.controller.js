import Order from "../models/order.models.js"

export const post = async (req,res)=>{
    try{
        const brand = new Order(req.body)
        await brand.save()
        res.status(201).json(brand)
    } catch(e){
        res.json(({ message: e.message }))
    }
}

export const get = async (req,res)=>{
    try{
        const brand = await Order.find()
        res.json(brand)
    } catch(e){
        res.json(({ message: e.message }))
    }
}

export const patch = async (req,res)=>{
    try{
        const {id} = req.params
        const find = await Order.findById(id)
        if (!find) {
            return res.status(404).json({ message: "Brand not found" });
        }
        const newbrand = await Order.findByIdAndUpdate(id, req.body,{new:true})
        res.json(newbrand)
    }catch(e){
        res.json(({ message: e.message }))
    }
}
export const del = async(req,res)=>{
    try{
        const {id} = req.params
        const find = await Order.findById(id)
        if (!find) {
            return res.status(404).json({ message: "Brand not found" });
        }
        const delBrand = await Order.findByIdAndDelete(id)
        res.json(delBrand)
    }catch(e){
        res.json(({ message: e.message }))
    }
}
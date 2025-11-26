import { Product, IProduct } from "../models/product.model"


const getAll = async()=>{
    return await Product.find()
}
const getById = async(id:string)=>{
    return await Product.findById(id)
}
const add = async(newUser:Partial<IProduct>)=>{
    return await Product.create(newUser)
}

const update = async(id:string,data:Partial<IProduct>)=>{
    return await Product.findByIdAndUpdate(id, data,{
        new:true
    })
}

const remove = async(id:string)=>{
    return await Product.findByIdAndDelete(id)
}

export default{
    getAll,
    add,
    getById,
    update,
    remove
}
import { Request, Response } from "express";
import { IProduct } from "../models/product.model";
import prodcutService from "../services/prodcut.service";

//Get all users
const getAllProducts = async(req:Request, res:Response)=>{
    try {
        const products = await prodcutService.getAll()
        if(!products){
            res.status(500).json({message:"Unable to fetch users!"})
            return
        }
        res.status(200).json(products)
    } catch (error) {
        console.error(error)
        res.status(500).json({message:"Server error"})     
    }
}

const getProductById = async(req:Request<{id:string}>, res:Response)=>{
    try {
        const prodcut = await prodcutService.getById(req.params.id)

        if(!prodcut){
            res.status(404).json({message:"User not found"})
            return
        }
        res.status(200).json(prodcut)
    } catch (error) {
        console.error(error)
        res.status(500).json({message:"server error"})
    }
}
//add user
const addProduct = async(req:Request<{},IProduct>,res:Response)=>{
    const {productName, productPrice} = req.body

    try {
        const newProduct = await prodcutService.add({
            productName,
            productPrice
        })
        
        if(!newProduct){
            res.status(500).json({message:"something went wrong"})
            return
        }
        res.status(200).json(newProduct)
    } catch (error) {
        console.error(error)
        res.status(500).json({message:"server error"})
    }
}

const updateProductById = async(req:Request<{id:string}, Partial<IProduct>>, res:Response)=>{
    const { productName, productPrice} = req.body
    try {
        const updatedUser = await prodcutService.update(req.params.id, {
            productName,
            productPrice
        })

        if(!updatedUser){
            res.status(404).json({message:"User not found"})
            return
        }
        res.status(200).json(updatedUser)
        
    } catch (error) {
        console.error(error)
        res.status(500).json({message:"Server erro"})
    }
}

const deleteProductById = async(req:Request<{id:string}>, res:Response)=>{
    try {
        const deletedProduct = await prodcutService.remove(req.params.id)

        if(!deletedProduct){
            res.status(404).json({message:"User not found"})
        }

        res.status(200).json(deletedProduct)
    } catch (error) {
        console.error(error)
        res.status(500).json({message:"server error"})
    }
}
export default{
    getAllProducts,
    addProduct,
    getProductById,
    updateProductById,
    deleteProductById
}
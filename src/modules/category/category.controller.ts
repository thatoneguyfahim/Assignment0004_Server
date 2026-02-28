import { Request, Response } from "express"
import { categoryService } from "./category.service"


const createCategory = async (req: Request,res: Response)=>{
    try {
        
        const result = await categoryService.createCategory(req.body)
        res.status(201).json(result)
    } catch (error) {
        res.status(400).json({
            error: "category creation failed",
            details:error
        })
    }
}

const getAllCategories = async (req: Request,res: Response)=>{
    try {
        
        const result = await categoryService.getAllCategories()
        res.status(200).json(result)
    } catch (error) {
        res.status(400).json({
            error: "category fetching failed",
            details:error
        })
    }
}
const getCategoryById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        if (!id || typeof id !== "string") {
            throw new Error("category id is invalid")
        }
        const result = await categoryService.getCategoryById(id)
        res.status(200).json(result)
    } catch (error) {
        res.status(400).json({
            error: "category fetching failed",
            details: error
        })
    }
}

export const categoryController ={
    createCategory,
    getAllCategories,
    getCategoryById
}
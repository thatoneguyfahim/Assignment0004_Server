
import { prisma } from "../../lib/prisma"


const createCategory = async (data: any) => {
    const result = await prisma.category.create({
        data: {
            ...data
        }
    })
    return result
}

const getAllCategories = async () => {
    const allCategories = await prisma.category.findMany();
    return allCategories;
}

const getCategoryById = async (id: string) => {
    const result = await prisma.category.findUnique({
        where: {
            id: id
        },
        include: {
            medicines: true
        }
    })
    return result
}

export const categoryService = {
    createCategory,
    getAllCategories,
    getCategoryById
}
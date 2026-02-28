import { Request, Response } from "express"
import { medicineService } from "./medicine.service"
import { error } from "node:console";
import { UserRole } from "../../../generated/prisma/enums";

const createMedicine = async (req: Request, res: Response) => {
    try {
        const user = req.user;
        if (!user) {
            return res.status(400).json({
                error: "Unauthorized!",
            })
        }
        const result = await medicineService.createMedicine(req.body, user.id as string)
        res.status(201).json(result)
    } catch (error) {
        res.status(400).json({
            error: "medicine creation failed",
            details: error
        })
    }
}

const getAllMedicine = async (req: Request, res: Response) => {
    try {

        const result = await medicineService.getAllMedicine()
        res.status(200).json(result)
    } catch (error) {
        res.status(400).json({
            error: "medicine fetching failed",
            details: error
        })
    }
}
const getMedicineById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        if (!id || typeof id !== "string") {
            throw new Error("medicine id is invalid")
        }
        const result = await medicineService.getMedicineById(id)
        res.status(200).json(result)
    } catch (error) {
        res.status(400).json({
            error: "medicine fetching failed",
            details: error
        })
    }
}

const updateMedicine = async (req: Request, res: Response) => {
    try {
        const user = req.user;
        if (!user) {
            throw new Error("You are unauthorized!")
        }

        const { medicineId } = req.params;
        const isAdmin = user.role === UserRole.ADMIN
        const result = await medicineService.updateMedicine(medicineId as string, req.body, user.id, isAdmin);
        res.status(200).json(result)
    } catch (e) {
        const errorMessage = (e instanceof Error) ? e.message : "Medicine update failed!"
        res.status(400).json({
            error: errorMessage,
            details: e
        })
    }
}

const deleteMedicine = async (req: Request, res: Response) => {
    try {
        const user = req.user;
        if (!user) {
            throw new Error("You are unauthorized!")
        }

        const { medicineId } = req.params;
        const isAdmin = user.role === UserRole.ADMIN
        const result = await medicineService.deleteMedicine(medicineId as string, user.id, isAdmin);
        res.status(200).json(result)
    } catch (e) {
        const errorMessage = (e instanceof Error) ? e.message : "Medicine delete failed!"
        res.status(400).json({
            error: errorMessage,
            details: e
        })
    }
}

const getMyMedicine = async (req: Request, res: Response) => {
    console.log("first")
    try {
        const user = req.user;
        if (!user) {
            throw new Error("You are unauthorized!")
        }
        console.log("User data: ", user)
        const result = await medicineService.getMyMedicine(user.id);
        res.status(200).json(result)
    } catch (e) {
        console.log(e)
        res.status(400).json({
            error: "Medicine couldnt be fetched ",
            details: e
        })
    }
}

export const medicineController = {
    createMedicine,
    getAllMedicine,
    getMedicineById,
    updateMedicine,
    deleteMedicine,
    getMyMedicine
}
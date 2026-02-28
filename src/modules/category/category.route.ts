import express, { NextFunction, Request, Response } from "express"
import auth, { UserRole } from "../../middlewares/auth"
import { categoryController } from "./category.controller"


const router = express.Router()

router.post("/",auth(UserRole.SELLER), categoryController.createCategory)
router.get("/", categoryController.getAllCategories)
router.get("/:id", categoryController.getCategoryById)

export const categoryRouter = router
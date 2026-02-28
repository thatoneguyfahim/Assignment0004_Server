import express, { NextFunction, Request, Response } from "express"
import auth, { UserRole } from "../../middlewares/auth"
import { adminController } from "./admin.controller"


const router = express.Router()



router.get("/users", auth(UserRole.ADMIN), adminController.getAllUsers)

router.get("/users/:id", auth(UserRole.ADMIN), adminController.getUserById)

export const adminRouter = router
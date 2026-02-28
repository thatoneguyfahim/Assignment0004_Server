import express, { NextFunction, Request, Response } from "express"
import { medicineController } from "./medicine.controller"
import auth, { UserRole } from "../../middlewares/auth"


const router = express.Router()

router.post("/",auth(UserRole.SELLER), medicineController.createMedicine)

router.get("/", medicineController.getAllMedicine)

router.get("/my-medicine",auth(UserRole.SELLER),medicineController.getMyMedicine)

router.get("/:id", medicineController.getMedicineById)



router.patch(
    "/:medicineId",
    auth(UserRole.SELLER, UserRole.ADMIN),
    medicineController.updateMedicine
)

router.delete(
    "/:medicineId",
    auth(UserRole.SELLER, UserRole.ADMIN),
    medicineController.deleteMedicine
)

export const medicineRouter = router
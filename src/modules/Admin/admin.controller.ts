import { Request, Response } from "express";
import { adminService } from "./admin.service";


const getAllUsers = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    if (!user || user.role !== "ADMIN") {
      return res.status(403).json({ error: "Forbidden: Admins only" });
    }

    const users = await adminService.getAllUsers();
    return res.status(200).json(users);
  } catch (error: any) {
    console.error("Get all users error:", error);
    return res.status(500).json({ error: error.message || "Failed to fetch users" });
  }
};

 const getUserById = async (req: Request, res: Response) => {
  try {
    const admin = req.user;
    if (!admin || admin.role !== "ADMIN") {
      return res.status(403).json({ error: "Forbidden: Admins only" });
    }

    const { id } = req.params;
    const user = await adminService.getUserById(id);

    return res.status(200).json(user);
  } catch (error: any) {
    console.error("error:", error);
    return res.status(404).json({ error: error.message || "User not found" });
  }
};

export const adminController ={
    getAllUsers,
    getUserById
}
import { Medicine } from "../../../generated/prisma/client"
import { prisma } from "../../lib/prisma"


const createMedicine = async (data: Omit<Medicine, "id" | "createdAt" | "updatedAt">, userId: string) => {
    const result = await prisma.medicine.create({
        data: {
            ...data,
            sellerId: userId
        }
    })
    return result
}

const getAllMedicine = async () => {
    const getAllMedicine = prisma.medicine.findMany();
    return getAllMedicine;
}

const getMedicineById = async (id: string) => {
    const result = await prisma.medicine.findUnique({
        where: {
            id: id
        }
    })
    return result
}
const updateMedicine = async (id: string, data: Partial<Medicine>, sellerId: string, isAdmin: boolean) => {
    const medicineData = await prisma.medicine.findUniqueOrThrow({
        where: {
            id: id
        },
        select: {
            id: true,
            sellerId: true
        }
    })

    if (!isAdmin && (medicineData.sellerId !== sellerId)) {
        throw new Error("You are not the owner/creator of the medicine!")
    }
    const result = await prisma.medicine.update({
        where: {
            id: medicineData.id
        },
        data
    })

    return result;
}

const deleteMedicine = async (id: string, sellerId: string, isAdmin: boolean) => {
    const medicineData = await prisma.medicine.findUniqueOrThrow({
        where: {
            id: id
        },
        select: {
            id: true,
            sellerId: true
        }
    })

    if (!isAdmin && (medicineData.sellerId !== sellerId)) {
        throw new Error("You are not the owner/creator of the medicine!")
    }

    return await prisma.medicine.delete({
        where: {
            id: id
        }
    })

}

const getMyMedicine = async (sellerId: string) => {
    await prisma.user.findUniqueOrThrow({
        where: {
            id: sellerId           
        },
        select: {
            id: true
        }
    })
    const result = await prisma.medicine.findMany({
        where: {
            sellerId
        },
        orderBy: {
            createdAt: "desc"
        }        
    });
    console.log("Medicines found:", result);
    return result;
}

export const medicineService = {
    createMedicine,
    getAllMedicine,
    getMedicineById,
    updateMedicine,
    deleteMedicine,
    getMyMedicine
}
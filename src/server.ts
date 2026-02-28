import app from "./app";
import { prisma } from "./lib/prisma"

const PORT = process.env.PORT || 5000;
async function main() {
    try {
        await prisma.$connect();
        console.log("connected to prsima succesfully")
        app.listen(PORT, ()=>{
            console.log(`Server is running in port${PORT} `)
        })
    } catch (error) {
        console.error("an error has ocurred",error)
        process.exit(1)
    }
}

main()
export default app;

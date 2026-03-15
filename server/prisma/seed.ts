import { PrismaClient } from "@prisma/client/extension";


const prisma = new PrismaClient();
const main = async () => {
  try {
    //Prioridades - no tiene relaciones
  } catch (error) {
    throw error;
  }
};
main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
  })
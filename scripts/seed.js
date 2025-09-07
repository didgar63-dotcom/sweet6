(async function(){
  if(!process.env.DATABASE_URL){
    console.log('No DATABASE_URL — skipping seed.');
    process.exit(0);
  }
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
    console.log('Seeding sample products...');
    await prisma.product.createMany({
      data: [],
      skipDuplicates: true
    });
    console.log('Seed complete.');
  } catch(e){
    console.error(e);
  } finally {
    await prisma.$disconnect();
  }
})();

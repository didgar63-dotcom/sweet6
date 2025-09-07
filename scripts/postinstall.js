const { execSync } = require('child_process');
if(process.env.DATABASE_URL){
  console.log('DATABASE_URL detected — running prisma generate and db push (if available)...');
  try {
    execSync('npx prisma generate', { stdio: 'inherit' });
    execSync('npx prisma db push', { stdio: 'inherit' });
  } catch(e){
    console.error('prisma commands failed (this is non-fatal for the site).', e.message);
  }
} else {
  console.log('No DATABASE_URL — skipping prisma generate/db push. Site will run using local JSON product data.');
}

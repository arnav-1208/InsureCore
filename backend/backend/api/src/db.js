const {Pool}=require('pg');
const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.PGSSL==='true'?{rejectUnauthorized:false}:undefined});
pool.on('error',e=>console.error('Unexpected PostgreSQL pool error',e.message));
module.exports=pool;

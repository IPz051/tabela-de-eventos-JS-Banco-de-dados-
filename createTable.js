const { query } = require("./Pool");

async function createTable (){
    await query(`
        CREATE TABLE IF NOT EXISTS "public"."events" (
            "id" SERIAL PRIMARY KEY,
            "nome" VARCHAR(255) NOT NULL,
            "data" DATE NOT NULL,
            "total_ingressos" INTEGER NOT NULL,
            "ingressos_vendidos" INTEGER DEFAULT 0
        )
    `);
}
createTable();
const { Pool } = require('pg');

const pool = new Pool({
    connectionString: "postgres://postgres:iggor051@localhost:5432/node_postgres",
});

async function query (queryString, params , callback){
    console.log("Query executada com sucesso !");
    
    return pool.query (queryString, params , callback);
}

module.exports = {query}
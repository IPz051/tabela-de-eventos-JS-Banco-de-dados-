const { query } = require("./Pool");


async function createEvent(nome, data, total_ingressos) {
    if (typeof total_ingressos === "number" && total_ingressos > 0) {
        await query(`
            INSERT INTO "public"."events" ("nome", "data", "total_ingressos") VALUES ($1, $2, $3)
        `, [nome, data, total_ingressos]);
        console.log("Evento criado com sucesso !");

    } else {
        throw new Error('Parâmetros inválidos');
    }
}

async function getAllEvents() {
    const { rows } = await query(`
        SELECT 
        id, nome,
        data as "eventDate",
        total_ingressos as "totalIngressos",
        ingressos_vendidos as "ingressosVendidos"
        FROM "public"."events"
    `);
    return rows;
}

async function getEventByName(nome) {
    const { rows } = await query(`
        SELECT 
        id, nome,
        data as "eventDate",
        total_ingressos as "totalIngressos",
        ingressos_vendidos as "ingressosVendidos"
        FROM "public"."events"
        WHERE nome = $1
    `, [nome]);
    return rows[0];
}

async function getEventByDate(data) {
    const { rows } = await query(`
        SELECT 
        id, nome,
        data as "eventDate",
        total_ingressos as "totalIngressos",
        ingressos_vendidos as "ingressosVendidos"
        FROM "public"."events"
        WHERE data = $1
    `, [data]);
    return rows[0];
}

async function sellTicket(eventId) {
    const { rows } = await query(`
        UPDATE "public"."events"
        SET "ingressos_vendidos" = "ingressos_vendidos" + 1
        WHERE id = $1
          AND "data" > NOW()
          AND "ingressos_vendidos" < "total_ingressos"
        RETURNING 
          id,
          nome,
          data as "eventDate",
          total_ingressos as "totalIngressos",
          ingressos_vendidos as "ingressosVendidos"
    `, [eventId]);

    if (rows.length === 0) {
        throw new Error("Evento não encontrado, já passou ou ingressos esgotados");
    }

    console.log("Ingresso vendido com sucesso!");
    return rows[0];
}


module.exports = {
    createEvent,
    getAllEvents,
    getEventByName,
    getEventByDate,
    sellTicket
}
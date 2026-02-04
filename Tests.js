const { createEvent, getAllEvents, getEventByName, getEventByDate, sellTicket } = require("./Functions");

async function tests (){
    await getAllEvents();
    await createEvent("Evento 2", new Date("2025-12-31"), 200);
    
    const result = await getAllEvents();
    console.table(result);
    
    const result2 = await getEventByName("Evento 1");
    console.table(result2);

    const result3 = await getEventByDate("2025-12-31");
    console.table(result3);

    const result4 = await sellTicket(1);
    console.table(result4);
    
    process.exit(0);
}

tests();
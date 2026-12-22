
import { pool } from "../../config/db";
import type { EUser } from "./events.interface";

const cretateEventIntoDB = async(payLoad: EUser) => {


    const {title, description,category,date ,location, total_seats,available_seats,
      organizer_id, price} = payLoad;

    const result = await pool.query(`INSERT INTO events (
    title, description,category, date,
     location,  total_seats,available_seats,price,organizer_id) VALUES
     ($1,$2,$3,$4,$5, $6,$7,$8,$9)RETURNING *
 
`,[title,
    description,
    category,
    date,
    location,
    total_seats,
    total_seats,
    price,
    organizer_id]);

return result.rows[0];

};


const   getAllEventsIntoDB = async(search?: string) => {

   let result
   if(search){
    result = await pool.query(`SELECT * FROM events 
      WHERE title ILIKE $1 OR
    description ILIKE $1  ORDER BY created_at   DESC 

   
      `,[`%${search}%`]);
      return result;
    } 
    else{
      result =  await pool.query(`SELECT * FROM events  ORDER BY 
         created_at DESC`);

    };
    return result;
    


};

const getSingleEventsIntoDB = async (id:string) => {
    
  const exactNumber = Number(id);
  if(!Number.isInteger(exactNumber) || exactNumber <= 0){
   throw new Error("Invalid ID")
  };

  const result = await pool.query(`
   SELECT * FROM events WHERE id = $1`,[exactNumber]);

   const event = result.rows[0];
   
       if(result.rows.length === 0){
      throw new Error("Event not found");
   };

   const organizerResult = await pool.query(`
      SELECT id,name,email FROM users WHERE id = $1 `,[event.organizer_id]);

      const organizer= organizerResult.rows[0];

      const  mainEvent = {...event,  organizer};
      

      return mainEvent;
   
 
};


const updatedEventsIntoDB = async(id: string, payLoad: Partial<EUser>, 
  organizer_id: number) => {

   const result = await pool.query(`SELECT * FROM events WHERE id = $1`,[id]);

   if(result.rows.length === 0){
      throw new Error("Event not found");
   };

   const event = result.rows[0];
   
   if(event.organizer_id !== organizer_id){
     throw new Error("Not the owner");

   };


     const updatedFields = ["title", "description", "category",
                        "date", "location", "total_seats", "price"];

           if (Object.keys(payLoad).length == 0){
           throw new Error("Request body is empty");

  };

    const invalidFields = Object.keys(payLoad).filter((key) => {
     return !updatedFields.includes(key)

        });

        if(invalidFields.length > 0){
           throw new Error("Invalid fields");
        };

        
        
    

        const fields: string[] = [];
        const values: any[] = [];

        


        Object.entries(payLoad).forEach(([Key, value]) => {
          fields.push(`${Key} = $${fields.length + 1}`);
          values.push(value);

        });


        if(payLoad.total_seats !== undefined){

          const bookingsSeat = await pool.query(`
            SELECT COALESCE (SUM(tickets_booked),0) 
            AS sold FROM  bookings WHERE event_id = $1
            AND status = 'confirmed'`, [id]);


            const totalSold = Number(bookingsSeat.rows[0].sold);
            const avilableSeats = payLoad.total_seats - totalSold;

            if(avilableSeats < 0){
              throw new Error("the new total is can not less than the tickets already sold")
    
            };

            fields.push(`available_seats = $${fields.length + 1}`);
                values.push(avilableSeats);
            
           }

        const updateFields = fields.join(", ");



        const newdata = await pool.query(`UPDATE events SET ${updateFields},
          updated_at = NOW()
          WHERE id = $${values.length + 1}
          RETURNING *
           `,[...values,id]);
           return newdata.rows[0];

         };


         const deleteEventIntoDB = async(id:string,organizer_id: number) => {


          const result = await pool.query(`SELECT * FROM events WHERE id = $1`,[id]);

          if(result.rows.length === 0){
            throw new Error("Event Not found")
          };

          if(result.rows[0].organizer_id !== organizer_id){
            throw new Error("Not the owner")
          };

          const bookingResult = await pool.query(`SELECT * FROM bookings 
            WHERE event_id = $1 AND status = 'confirmed'`,[id]);

            if(bookingResult.rows.length > 0){
              throw new Error("Event has confirmed bookings")
            };



            const deleteEvent = await pool.query(`DELETE FROM events WHERE id = $1
              RETURNING *`,[id]);

              return deleteEvent;


         };

 export const createEventService = {
    cretateEventIntoDB,
    getAllEventsIntoDB,
    getSingleEventsIntoDB,
    updatedEventsIntoDB,
    deleteEventIntoDB
 }
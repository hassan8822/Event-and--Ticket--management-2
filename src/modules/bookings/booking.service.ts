import { pool } from "../../config/db";

const bookingsEventsIntoDB = async(event_id :number,
     tickets_booked:number,user_id:number) => {


        const result = await pool.query(`
            SELECT * FROM events WHERE id = $1`,[event_id]);

            if(result.rowCount === 0){
                throw new Error("Event not found")
            };

            if(result.rows[0].organizer_id === user_id){
                throw new Error("organizers cannot book their own events")
            };

            const event = result.rows[0];

            if(new Date( event.date) < new Date()) {
                throw new Error("Event date has already passed")

            };


            if(event.available_seats >= tickets_booked){


            }
            else{
                throw new Error("Sold out")
            };

             const total_price = Number(event.price * tickets_booked);

             const newAvailableSeat = await pool.query(`UPDATE events SET 
                available_seats = available_seats - $1 
                WHERE id = $2 `, [tickets_booked, event_id]);


                const bookingsRecord = await pool.query(`INSERT INTO bookings (event_id,
                     attendee_id, tickets_booked, total_price) VALUES
                     ($1, $2, $3, $4)RETURNING *`,[event_id,user_id, tickets_booked,total_price ]);

                     return bookingsRecord.rows[0];




              };


          const usersBookingIntoDB = async(user_id: number) => {

            const result = await pool.query(`SELECT 
                events.id AS event_id,
                events.title,
                events.date,
                events.location,

                bookings.id AS booking_id,
                bookings.tickets_booked,
                bookings.total_price,
                 bookings.status,
               bookings.created_at FROM bookings

                JOIN events ON bookings.event_id = events.id
                WHERE bookings.attendee_id = $1 
                ORDER BY bookings.created_at DESC`,[user_id]);


             const newBooking =  result.rows.map((booking) => {
                  return {
                    id:booking.booking_id,

                    event:{
                        id:booking.event_id,
                        title:booking.title,
                        date: booking.date,
                        location:booking.location
                    },


                    tickets_booked: booking.tickets_booked,
                    total_price: booking.total_price,
                     status: booking.status,
                    created_at: booking.created_at
                  }
                });

                return newBooking;



          }   ;



          const cancelBookingIntoDB = async(booking_id:number, user_id: number) => {

            const result = await pool.query(`SELECT * FROM bookings
                WHERE id = $1`,[booking_id]);

                if(result.rowCount === 0){
                    throw new Error("Booking event not found");
                }

                if(result.rows[0].attendee_id != user_id){
                    throw new Error("User not authorized");
                }

                if(result.rows[0].status === "cancelled"){
                    throw new Error("Booking already cancelled");

                }

              const eventDate =  await pool.query(`SELECT events.date,
                    bookings.id,
                     bookings.attendee_id,
                    bookings.status 

                     FROM  bookings 
                    JOIN events ON bookings.event_id = events.id
                    WHERE bookings.id = $1
                   
                  `,[booking_id]);

                  if(new Date(eventDate.rows[0].date) < new Date()){
                    throw new Error("Event date has already passed")

          }

               const updateBookings =    await pool.query(`UPDATE bookings SET 
             status = 'cancelled' WHERE id = $1`,[booking_id]);

              await pool.query(`UPDATE events SET 
                available_seats = available_seats + $1 WHERE 
                id = $2`,[result.rows[0].tickets_booked, 
                result.rows[0].event_id ]);

                return updateBookings.rows[0];
        }


 export const newBookings = {
    bookingsEventsIntoDB,
    usersBookingIntoDB,
    cancelBookingIntoDB
 } 
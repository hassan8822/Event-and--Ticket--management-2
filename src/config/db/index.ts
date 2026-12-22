import {Pool} from "pg";
import config from "./index2";

export const pool = new Pool({
    connectionString: config.databaseUrl,

  
});
 
export  const connectDB = async () => {
    try {
        await pool.query(`CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            role VARCHAR(50) NOT NULL DEFAULT 'attendee',

            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

            `);


            await pool.query(`CREATE TABLE IF NOT EXISTS events(
                  id SERIAL PRIMARY KEY, 
                  title VARCHAR(200) NOT NULL,
                  description TEXT NOT NULL,
                  category VARCHAR(50) NOT NULL,
                   date TIMESTAMP NOT NULL,
                   location TEXT NOT NULL,
                  total_seats INTEGER NOT NULL CHECK (total_seats > 0),

                  available_seats INTEGER NOT NULL   CHECK (
                  available_seats >= 0
                  AND available_seats <= total_seats),
                                                
                 price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
                organizer_id INTEGER NOT NULL REFERENCES users(id),
                
                 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP


                 
                 )`);



                 await pool.query(`
                    CREATE TABLE IF NOT EXISTS bookings (
                   id SERIAL PRIMARY KEY,

                  event_id INTEGER NOT NULL
                   REFERENCES events(id) ON DELETE CASCADE,

                   attendee_id INTEGER NOT NULL
                 REFERENCES users(id),

                tickets_booked INTEGER NOT NULL
                 CHECK (tickets_booked > 0),

                total_price NUMERIC(10, 2) NOT NULL,

              status VARCHAR(50) NOT NULL DEFAULT 'confirmed'
            CHECK (status IN ('confirmed', 'cancelled')),

          created_at TIMESTAMP DEFAULT  CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT  CURRENT_TIMESTAMP
);`)
    
    }
    catch(error){
        console.error("Error connecting to the database:", error);

    }
}

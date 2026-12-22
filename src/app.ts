import express, { type Application, type Request, type Response } from "express";
import { authRouter } from "./modules/auth/auth.route";
import { eventsRouter } from "./modules/events/events.route";
import { bookingsRouter } from "./modules/bookings/booking.route";



const app:Application = express();

const PORT = 8000;

app.use(express.json());


app.use("/api/v1/auth", authRouter);
app.use("/api/v1/events",eventsRouter );
app.use("/api/v1/bookings", bookingsRouter);




app.get("/", (req:Request, res: Response) => {
   res.status(200).json({
    success: true,
    message: "This is root route",
   
  });
});





export default app;
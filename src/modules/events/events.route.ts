import { Router } from "express";
import { eventsControleer } from "./events.controller";
import auth from "../../middleware/authMiddleware";

const router = Router();
 router.post("/",auth("organizer"), eventsControleer.eventsUser);

 router.get("/",  eventsControleer.getAllEvents );

 router.get("/:id", eventsControleer.singleEvents);

 router.patch("/:id", auth("organizer"), eventsControleer.updatedEvents );

 router.delete("/:id", auth("organizer"), eventsControleer.deleteEvents )

 export const eventsRouter = router;


import type { Request, Response } from "express";
import { newBookings } from "./booking.service";
import sendResponse from "../../utils/sendResponse";


const bookingsController = async(req: Request, res: Response) => {
    try {


        const {event_id,tickets_booked} = req.body;
        const user_id = req.user!.id;

        const result = await newBookings.bookingsEventsIntoDB(Number(event_id),
         Number(tickets_booked), user_id
        );

 
     
    
     return  sendResponse(res, {
      statusCode:201,
       success: true,
      message: "Tickets booked successfully",
      data: result

    });
        
    }
     catch (error:any) {
        
        if (error.message === "Event not found") {
      return sendResponse(res, {
        statusCode:404,
        success: false,
        message: error.message

      });
      
    
        }

        
         else if (error.message === "organizers cannot book their own events") {
            return sendResponse(res,{
              statusCode:403,
              success: false,
                message: error.message


            });
          }
            
           

  

      else if (
      error.message === "Event date has already passed" ||
      error.message === "Sold out"
    ) {
      return sendResponse(res, {
        statusCode:400,
        success: false,
        message: error.message

      });
    }
      

      
       else {
        return sendResponse(res, {
          statusCode:500,
          success: false,
        message: "Internal Server Error",
        error: error.message

        })
     }
     }}; 




     const usersBookings = async(req:Request, res: Response) => {

      try {
        const user_id = req.user!.id;

        const result = await newBookings.usersBookingIntoDB(user_id);

       return sendResponse(res, {
      statusCode:200,
      success: true,
      message: "Bookings retrieved successfully",
      data: result

    });
        
        
      } catch (error:any) {
             
   return sendResponse(res, {
    statusCode:500,
     success: false,
      message: error?.message,
      error: error,

   });
  
        
      }
     };


     const cancleBooking = async(req: Request, res: Response) => {
      try {
        const booking_id = Number( req.params.id);
        const user_id = req.user!.id;

        const result = await newBookings.cancelBookingIntoDB(booking_id,user_id);


          return  sendResponse(res, {
              statusCode:200,
              success: true,
           message: "Booking cancelled successfully",
           data: result
            });

      


        
      } 
      catch (error: any) {
        
        if (error.message === "Booking event not found") {
      return sendResponse(res, {
        statusCode:404,
        success: false,
        message: error.message
      });
      

      }
    
      

          if (error.message === "User not authorized") {
        return sendResponse(res,{
          statusCode:403,
           success: false,
            message: error.message

        });
       
    }

       if (error.message === "Booking already cancelled") {
        return sendResponse(res, {
          statusCode:409,
           success: false,
            message: error.message

        });
       
    }      
    
      if (error.message === "Event date has already passed") {
        return sendResponse(res, {
          statusCode:400,
           success: false,
            message: error.message

        });
      
    }  

      return sendResponse(res,{
        statusCode:500,
         success: false,
        message: "Internal server error"

      })
    

        
      }



     }
     
     

export const eventsBooking = {
    bookingsController,
    usersBookings,
    cancleBooking
}
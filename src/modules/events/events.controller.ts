import type { Request, Response } from "express";
import { createEventService } from "./events.service";
import sendResponse from "../../utils/sendResponse";



const eventsUser = async (req: Request, res: Response,) => {

    try {
        const result= await createEventService.cretateEventIntoDB({
          ...req.body,
          organizer_id: req.user!.id
        })

       return sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Event created successfully",
      data: result

    });

    } catch (error:any) {
       return  sendResponse(res, {
      statusCode: 500,
       success: false,
      message: error?.message,
      error: error,
    });   
    }


};


const getAllEvents = async (req: Request, res: Response) => {
  
  try {

    const search = req.query.search as string | undefined;


    const result = await createEventService.getAllEventsIntoDB(search);
    
   return  sendResponse(res, {
    statusCode:200,
     success: true,
      message: "Events retrieved successfully",
      data: result.rows,

   })
   
  } 
  catch (error: any) {
   return  sendResponse(res, {
    statusCode:500,
     success: false,
      message: error?.message,
      error: error,

   })
  }
};

    const singleEvents = async (req: Request, res: Response) => {
       try {
         const {id} = req.params;
    
          const result = await createEventService.getSingleEventsIntoDB(id as string);

        return  sendResponse(res,{
          statusCode:200,
          success: true,
       message: "Event retrieved successfully",
       data: result

        }) ;
    
  } 
  
  
  catch (error:any){
    if(error.message==="Invalid ID"){
      return sendResponse(res,{
        statusCode:400,
         success: false,
        message: error.message

      });
    }

    if (error.message === "Event not found") {
      return sendResponse(res,{
        statusCode:404,
        success: false,
        message: error.message

      });
      
    }

    return  sendResponse(res,{
      statusCode:500,
      success: false,
      message: error?.message,
      error: error,

    });
    
  }

};
 


  const updatedEvents = async(req: Request, res: Response) => {
    try {

      const {id} = req.params;
      const payLoad = req.body;
      const organizer_id = req.user!.id;


      const result = await createEventService.
      updatedEventsIntoDB(id as string, payLoad,organizer_id);

      
    return   sendResponse(res,{
      statusCode:200,
       success: true,
    message: "Event updated successfully",
    data: result

    });
    } 
    

    catch (error:any) {

      

        if (error.message === "Event not found") {
      return sendResponse( res,{
        statusCode:404,
        success: false,
        message: error.message});
      
        }

         else if (error.message === "Not the owner") {
            return sendResponse(res,{
              statusCode:403,
              success: false,
                message: error.message

            })
            
         }

          else if (
               error.message === "Request body is empty" ||
               error.message === "Invalid fields" ||
               error.message === "the new total is can not less than the tickets already sold"
               )

       { return sendResponse(res,{
        statusCode:400,
         success: false,
        message: error.message


       })
         }


         
  return  sendResponse(res,{
    statusCode:500,
     success: false,
      message: error?.message,
      error: error,

  })
  

  };
  
      
    

  };



  const deleteEvents = async(req: Request, res: Response) => {

    try {
      const {id} = req.params;
    const organizer_id = req.user!.id;

     await createEventService.deleteEventIntoDB(id as string, organizer_id);

     return sendResponse(res,{
      statusCode:200,
         success: true,
    message: "Event deleted successfully",
    data: null

     });   
    }
    
    catch (error:any) {
      
        if (error.message === "Event not found") {
      return sendResponse(res,{
        statusCode:404,
          success: false,
        message: error.message

      });
    
        }

        
         else if (error.message === "Not the owner") {
            return sendResponse(res,{
              statusCode:403,
                success: false,
                message: error.message

            });
           
         }

         else if(error.message === "Event has confirmed bookings"){
             return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: error.message
      });
      
    }

         return sendResponse(res, {
      statusCode: 500,
      success: false,
      message: "Internal Server Error",
      error: error.message
    });
      }

    }





export const eventsControleer = {
    eventsUser,
    getAllEvents,
    singleEvents,
    updatedEvents,
    deleteEvents
}
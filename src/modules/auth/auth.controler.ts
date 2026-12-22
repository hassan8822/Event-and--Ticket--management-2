import type { Request, Response } from "express";
import { authService } from "./auth.services";
import sendResponse from "../../utils/sendResponse";

const signUpControl = async (req: Request, res: Response) => {
    try{

        const signupUser = await authService.signupUser(req.body);

        return  sendResponse(res,{
            statusCode:201,
            success: true,
      message: "User registered successfully",
      data: signupUser.rows[0]

        });
       
    }

    catch(error: any){

          if (error.code === "23505") {
            return sendResponse(res,{
                statusCode:409,
                 success: false,
                message: "Email already registered"

            })
          
        };


      return sendResponse(res,{
        statusCode:500,
        success: false,
      message: "Internal server error"

      });
   
    }

};

const loginControler = async (req: Request, res: Response) => {
    try {
       
        const { email, password } = req.body;

        if (!email || !password) {
            return sendResponse(res,{
                statusCode:400,
                 success: false,
                message: "Email and password are required"

            });
    
        }
   const user = await authService.loginUser(req.body);

      return  sendResponse(res,{
        statusCode:200,
         success: true,
            message: "Login successful",
            data: user

      });


    } catch (error: any) {
        
        if (error.message === "Invalid email or password") {
        return sendResponse(res,{
            statusCode:401,
              success: false,
            message: "Invalid email or password"

        })
       
    }

    return sendResponse(res,{
        statusCode:500,
         success: false,
        message: "Internal server error"

    })
   
}
};

export const authController = {
    signUpControl,
    loginControler
}
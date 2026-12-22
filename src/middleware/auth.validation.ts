import type { NextFunction, Request, Response } from "express";


 const validatedSignUp = () => {

    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const {name,email,password,role} = req.body;

            if (!name.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Name is required"
                });
            }

            if ( !email.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Email is required"
                });
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email.trim())) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid email address"
                });
            }

   
            if ( !password.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Password is required"
                });
            }


          if (
            role !== undefined &&
            !["attendee", "organizer"].includes(role)
        ) {
            return res.status(400).json({
                success: false,
                message: "Role must be attendee or organizer"
            });
        };
        next();

        }

        catch(error: any){
        next(error);
            
        }

    }
};

export default validatedSignUp;
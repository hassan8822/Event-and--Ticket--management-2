
import type { NextFunction, Request, Response } from 'express';
import type {Role} from '../modules/auth/auth.interface';
import jwt, { type JwtPayload } from 'jsonwebtoken';
import config from '../config/db/index2';
import { pool } from '../config/db';



const auth = (...roles: Role[]) => {
 return async (req:Request,res:Response ,next:NextFunction) => {

    try{
        const token = req.headers.authorization;

        if(!token){
            return res.status(401).json({
          success: false,
          message: "Unauthorized access!!",
        });
        };

        const decoded = jwt.verify(token as string,
             config.jwtSecret,) as JwtPayload;

                const user = await pool.query(`
        
    SELECT * FROM users WHERE id =$1`,
    
        [decoded.id],
      );
  
      if (user.rowCount === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found!!",
        });
      }
    


           const userRole = user.rows[0].role as Role;

      if (roles.length && !roles.includes(userRole)) {
        return res.status(403).json({
          success: false,
          message: "Unauthorized access"
        });
      }

      req.user = {
        id: decoded.id,
        role: userRole
      };
      next()
    

    
         

    }
    catch(err){
       if (err instanceof jwt.JsonWebTokenError) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
        next(err);

    }

 }
};
export default auth;
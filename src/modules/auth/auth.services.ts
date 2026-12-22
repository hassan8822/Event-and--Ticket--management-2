import { pool } from "../../config/db";
import bcrypt from "bcrypt";
import type { IUser } from "./auth.interface";
import jwt from "jsonwebtoken";
import config from "../../config/db/index2";

;
const signupUser = async (payLoad: IUser) => {
    const {name,email,password,role} = payLoad;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await pool.query(`
        INSERT INTO users(name,email,password,role)
        VALUES($1, $2, $3,COALESCE($4, 'attendee'))
        RETURNING *;
        `,[name, email, hashedPassword, role])
        delete user.rows[0].password;
        return user;
};


const loginUser = async (payLoad: IUser) => {
    const {email,password} = payLoad;

    const user = await pool.query(`
        SELECT * FROM users WHERE email = $1;
    `,[email]);

    if(user.rowCount === 0){
        throw new Error("Invalid email or password");
    }

    const matchPassword = await bcrypt.compare(password,
         user.rows[0].password);

         if(!matchPassword){
            throw new Error("Invalid email or password");
         };

         const {id, name,  role} = user.rows[0];
         const jwtpayLoad = {id,role};

         const token = jwt.sign(jwtpayLoad,config.jwtSecret, {expiresIn:"7d"} );

         return {token, user: {id,name,email, role}};

         


};
export const authService = {
    signupUser,
    loginUser
}
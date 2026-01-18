import jwt from "jsonwebtoken";

const SECRET : string  = process.env.JWT_SECRET ?? "deafult-secret";

export function generateToken(user: any) {
    return jwt.sign(user,SECRET,{expiresIn: "1d" })
}

export function verifyToken(token : string){
    return jwt.verify(token, SECRET);
}
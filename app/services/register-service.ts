import hash from "@adonisjs/core/services/hash";
import User from "../models/user.js";

export class RegisterService {
    async store(payload: { name: string; email: string; password: string }) {
        const user = await User.create({
          name: payload.name,
          email: payload.email,
          password: await hash.make(payload.password), 
        })
    
        return user
      }
}
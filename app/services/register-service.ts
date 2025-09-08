import hash from "@adonisjs/core/services/hash";
import User from "../models/user.js";

export class RegisterService {
    async store(payload: { name: string; email: string; password: string }) {
        payload.email = payload.email.trim().toLowerCase()
        //payload.password = await hash.use('scrypt').make(payload.password)


        //const res = await hash.use('scrypt').verify(payload.password, '@suporte') 

        
        const user = await User.create({
          name: payload.name,
          email: payload.email,
          password: payload.password,
        })
    
        return user
      }
}
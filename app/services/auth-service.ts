import hash from "@adonisjs/core/services/hash";
import User from "../models/user.js"
import { dd } from "@adonisjs/core/services/dumper"
import InvalidCredentialsException from "../exceptions/invalid_credentials_exception.js";
import logger from '@adonisjs/core/services/logger'

export class AuthService {

    async signin({ email, password }: { email: string; password: string }) {
        const user = await User.findBy('email', email)
        if (!user) throw new InvalidCredentialsException('Invalid credentials')
        
            const hashed = String(user.password).trim()

            // (Opcional) log rápido pra diagnosticar e evitar truncamento/sujeira
            logger.debug('hash prefix=%s len=%d', hashed.slice(0, 12), hashed.length)
            if (hashed.length < 90) throw new InvalidCredentialsException('Invalid credentials')
        
            // Use o driver de acordo com o prefixo do hash
            let ok = false
            if (hashed.startsWith('$scrypt$')) ok = await hash.use('scrypt').verify(hashed, password)
            else if (hashed.startsWith('$2')) ok = await hash.use('bcrypt').verify(hashed, password) // $2y/$2b
            else if (hashed.startsWith('$argon2')) ok = await hash.use('argon').verify(hashed, password)
            else ok = await hash.verify(hashed, password) // fallback    


        const valid = await hash.verify(user.password, password)
        if (!valid) throw new InvalidCredentialsException('Invalid credentials')
    
        return user
    }

}
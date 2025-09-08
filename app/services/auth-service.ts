import User from "#models/user";
import { HttpContext } from "@adonisjs/core/http";
import hash from "@adonisjs/core/services/hash";

export type LoginPayload = { email: string; password: string }

export default class AuthService {
    async login(auth: HttpContext['auth'], { email, password }: LoginPayload) {
        const user = await User.verifyCredentials(email.trim().toLowerCase(), password)
        await auth.use('web').login(user)
        return user
    }
   
}

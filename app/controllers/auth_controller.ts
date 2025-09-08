// import type { HttpContext } from '@adonisjs/core/http'

import { HttpContext } from "@adonisjs/core/http";
import { errors as vineErrors } from '@vinejs/vine'
import { authValidator } from "../validators/Auth/auth.js";
import { dd } from '@adonisjs/core/services/dumper'
import { AuthService } from "../services/auth-service.js";


export default class AuthController {


    async signin({ request, response, session }: HttpContext){        
        /*try{*/
        const payload = await request.validateUsing(authValidator)
       
        const result = await new AuthService().signin(payload)
        return result
            
       
        /*}catch(error){           
            if (error instanceof vineErrors.E_VALIDATION_ERROR) {
                // `error.messages` vem como array: [{ field, rule, message }]
                const formatted = error.messages.reduce(
                (acc: Record<string, string[]>, curr: any) => {
                    acc[curr.field] = acc[curr.field] || []
                    acc[curr.field].push(curr.message)
                    return acc
                },
                {}
                )
        
                session.flash({
                error: 'Por favor, corrija os campos destacados.',
                errors: formatted,
                // Flasha valores antigos (exceto senha)
                old: request.only(['name', 'email']),
                })
        
                return response.redirect().back()
            }
        
            // Outras falhas não relacionadas à validação
            session.flash({ error: 'Ocorreu um erro inesperado. Tente novamente.' })
            return response.redirect().back()
        }*/
    }
}
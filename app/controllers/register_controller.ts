// import type { HttpContext } from '@adonisjs/core/http'

import { HttpContext } from "@adonisjs/core/http";
import { registerValidator } from "../validators/Register/register.js";
import { RegisterService } from "../services/register-service.js";
import { errors as vineErrors } from '@vinejs/vine'

export default class RegisterController {

    async index(ctx: HttpContext) {
        return ctx.view.render('pages/auth/register')
    }

    async store({ request, response, session }: HttpContext) {
    
        const registerService = new RegisterService()
        try {
            // Se inválido, lança E_VALIDATION_ERROR
            const payload = await request.validateUsing(registerValidator)            
      
            // Use SEMPRE o payload validado
            await registerService.store(payload)
      
            session.flash({ success: 'Conta criada com sucesso!' })
            return response.redirect().toRoute('login') // ou outra rota
        } catch (error) {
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
        }
        

    }
}
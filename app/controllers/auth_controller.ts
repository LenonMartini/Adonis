// import type { HttpContext } from '@adonisjs/core/http'

import { HttpContext } from "@adonisjs/core/http";

import { authValidator } from "../validators/Auth/auth.js";

import  AuthService  from "../services/auth-service.js";
import User from "#models/user";



export default class AuthController {

    private authService = new AuthService()
    async signin({ request, response, session, auth }: HttpContext) {
        try{
          
          const payload = await request.validateUsing(authValidator)
          await this.authService.login(auth, payload)
          return response.redirect().toRoute('dashboard')
        }catch(error){
            session.flash({ error: 'Credenciais inválidas', old: request.only(['email']) })
            return response.redirect().back()
        }  
         
        
    }
}
// import type { HttpContext } from '@adonisjs/core/http'

import { HttpContext } from "@adonisjs/core/http";

export default class HomeController {

    async index(ctx: HttpContext) {
        return ctx.view.render('pages/auth/login')
    }
}
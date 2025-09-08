import vine from '@vinejs/vine'


export const authValidator = vine.compile(
  vine.object({
    email: vine.string().trim().toLowerCase().email(),
    password: vine.string(), // NÃO transforme a senha
  })
)
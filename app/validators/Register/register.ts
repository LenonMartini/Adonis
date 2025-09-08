import vine from '@vinejs/vine'


export const registerValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(3),
    email: vine.string().trim().toLowerCase().email(),
    password: vine.string().minLength(6), // sem trim/lower aqui também
  })
)
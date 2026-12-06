import z from "zod"

export const registerSchema = z.object({
    name: z.string().min(3,"Name must contain 3 letters"),
    email: z.string().email("Invalid Email"),
    pass: z.string().min(8,"Password must contain 8 char")
})
import { z } from "zod"

export const formSchema = z.object({
    name: z
        .string()
        .min(2, "Name must be at least 2 characters")
        .max(100, "Name must be under 100"),
    email: z
        .string()
        .email("Invalid Email"),

    phone: z
        .string()
        .min(10, "Phone must be at least 10 digits")
})
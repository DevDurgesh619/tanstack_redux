import { STATUS } from "@prisma/client"
import {number, string, z} from "zod"
export const SignupSchema=z.object({
    name: z.string().min(2),
    email:z.string().email(),
    password:z.string().min(6),
    adminKey:z.string()
})
export const TodoSchema= z.object({
    userId:z.number(),
    title:z.string().min(1),
    description:z.string().min(1),
    status:z.nativeEnum(STATUS)

})


import * as z from "zod"


export const logInSchema =z.object({
  email: z.string().nonempty('Email is required').regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"Invalied email"),
 password: z.string().nonempty('Password is required').regex(/^(?=.*[A-Za-z])(?=.*\d).{8,}$/,"Password must be at least 8 characters and include at least one letter and one number"),

})
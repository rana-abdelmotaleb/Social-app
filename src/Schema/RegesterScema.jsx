

import * as z from "zod"


export const schema =z.object({
  name: z.string().nonempty('Name is required').min(3,"Name Must Be 3 Characters Long ").max(12,"Name Must Be 12 Characters Long "),
  email: z.string().nonempty('Email is required').regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"Invalied email"),
 password: z.string().nonempty('Password is required').regex(/^(?=.*[A-Za-z])(?=.*\d).{8,}$/,"Password must be at least 8 characters and include at least one letter and one number"),
  rePassword: z.string().nonempty('Confirm Password is required'),
  dateOfBirth: z.coerce.date().refine((date)=>{
    const birthdate = date.getFullYear()
    const now =new Date().getFullYear()
    const age = now -birthdate
    return age >=18
  },{message:'You Must be at least 18 years old'}),
 gender: z.string().nonempty('Gender is required').regex(/^(male|female)$/,"Enter valid gender"),

}).refine((data)=>data.password=== data.rePassword ,{message :'Confirm password must be matched', path:['rePassword']})


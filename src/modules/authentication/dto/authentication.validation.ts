import { z } from "zod";
import { LanguageEnum } from "../../../common/enum";
import { generalValidationFields, matchFields } from "../../../common/utils/validation";

const loginBodySchema = (lang:LanguageEnum) => {
    return z.strictObject({
        email: generalValidationFields.email(lang),
        password: generalValidationFields.password(lang),
})
    }
    export const login = (lang: LanguageEnum) => {
        return z.object ({
            body: loginBodySchema(lang),
        
        })
    
    }
    export const signup = (lang: LanguageEnum) => {
        return z.object({
             body: loginBodySchema(lang).safeExtend({
            username: generalValidationFields.username(lang),
            phone: generalValidationFields.phone(lang),
            confirmPassword: generalValidationFields.password(lang),
        }).superRefine((data, ctx) => {
            matchFields({ original: "password", copy: "confirmPassword",ctx, data})
        })


    })
}
export const resendConfirmEmail = (lang: LanguageEnum) => {
    return z.object({
        body: z.strictObject({
            email: generalValidationFields.email(lang),
        })
    })
}


export const confirmEmail = (lang: LanguageEnum) => {
    return z.object({
        body: z.strictObject({
            email: generalValidationFields.email(lang),
            otp: generalValidationFields.otp(lang),
        })
    })
}

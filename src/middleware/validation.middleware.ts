import type { NextFunction, Request, Response } from "express";
import { LanguageEnum } from "../common/enum"
import { BadRequestException } from "../common/exception";
import { string, ZodType } from "zod";
import { Query } from "mongoose";
/*
export const login = (lang: LanguageEnum) => {
return z. object((
body: loginBodySchema(lang),
})
}

*/
// schema => signup => va;idationSchema
type ValidationSchemaType = (lang:LanguageEnum)=> ZodType
export const validation = (schema:ValidationSchemaType) => {
    return ( req:Request, res:Response, next: NextFunction): void => {
      
const lang = Number(req.headers['lang']) || LanguageEnum.EN;

const validationResult = schema(lang).safeParse({
    body: req.body,
    query: req.query,
    params: req.params
})
if (!validationResult.success){
    throw new BadRequestException("validation Error", validationResult.error.issues)

}
req.validate = validationResult.data
next()
    }
}
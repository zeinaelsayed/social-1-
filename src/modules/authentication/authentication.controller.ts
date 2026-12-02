import { NextFunction, Request, Router } from "express";
import authService from "./authentication.service"
import { responseFormatter, validation } from "../../middleware";
import { IResponse } from "../../common/interface";
import * as validators from "./dto/authentication.validation";

const router = Router({ strict: true, caseSensitive:true})

router.post("/signup",
    validation(validators.signup),
    responseFormatter (
async (req: Request, res: Response, next: NextFunction): Promise<IResponse<Number>> => {

    const data = await authService.signup(req.validate.body)
    return { status:201 ,data }

    // return res.status(200).send("LOL")
}
)
)
export default router
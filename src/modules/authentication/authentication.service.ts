
import { SignupDto } from "./dto/authentication.dto";


export class AuthenticationService {

    constructor() { 
        console.log("in");
    }


signup= async ({confirmPassword , email , password , phone , username}:SignupDto['body']) => {
console.log({ confirmPassword , email, password, username  });
    return 200
}
}

export default new AuthenticationService()


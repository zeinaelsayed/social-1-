"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthenticationService = void 0;
class AuthenticationService {
    constructor() {
        console.log("in");
    }
    signup = async ({ confirmPassword, email, password, phone, username }) => {
        console.log({ confirmPassword, email, password, username });
        return 200;
    };
}
exports.AuthenticationService = AuthenticationService;
exports.default = new AuthenticationService();

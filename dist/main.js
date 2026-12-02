"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const modules_1 = require("./modules");
const middleware_1 = require("./middleware");
const config_1 = require("./config");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.all("/", (req, res, next) => {
    res.status(200).json({ message: "Done" });
    return;
});
app.use("/auth", modules_1.authenticationcontroller);
app.use(middleware_1.globalErrorHandling);
app.listen(config_1.PORT, () => {
    console.log('Server is running on port 3000');
});

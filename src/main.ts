import express from 'express'
import { authenticationcontroller } from './modules';
import { globalErrorHandling } from './middleware';
import { PORT } from './config';
const app:express.Application = express()

app.use(express.json())
app.all("/" , (req:express.Request,res:express.Response,next:express.NextFunction):void=>{
    res.status(200).json({message:"Done"})
 return;
})
app.use("/auth" , authenticationcontroller)
app.use(globalErrorHandling)
app.listen(PORT , ()=>{
console.log('Server is running on port 3000');

})
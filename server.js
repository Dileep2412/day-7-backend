/* 
  --server ko start karna 
  --server ko database se connect karna
*/
require("dotenv").config()
const connectToDb = require("./src/config/database")
const app = require("./src/app")


connectToDb()

app.listen(3000,()=>{
console.log("server is running on port 3000");
})
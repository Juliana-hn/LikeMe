import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import router from './src/routes/routes.js'

const app = express()
const PORT = process.env.PORT || 5000 
app.use(cors())
app.use(express.json())
app.use('/api', router);

app.get("/", (req, res) => {
    res.send("Servidor Like Me funcionando 🚀");
  });

app.listen(PORT, ()=> console.log(`server: http://localhost:${PORT}`))
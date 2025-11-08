const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const dotenv = require("dotenv");

dotenv.config(); 


//Servidor http
const app = express();


//Configuraciones servidor http
app.use(bodyParser.json());
app.use(cors());


//Conexion a la base de datos
mongoose.connect(process.env.MONGODB_URI,
    {useNewUrlParser: true, useUnifiedTopology: true})
    .then(() => console.log("Conexion a MongoDB exitosa"))
    .catch(err => console.error("Error a conectar a MongoDB: ", err));



//Rutas para autenticación
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

//Rutas para doctores
const doctorRoutes = require('./routes/doctor');
app.use('/api/doctores', doctorRoutes);

//Configurar puerto para back
const port = process.env.PORT || 5000; 
app.listen(port,() => {
    console.log(`Servidor ejecutandose en el puerto ${port}`);
});
const express  = require("express"); //Libreria para conexion con servidor
const cors = require("cors"); // para cuando nos conectamos de una url a otra
const mongoose = require("mongoose"); //crear modelos y estructuras de datos
const axios = require("axios"); //coneciones con el from

const app = express();

app.use(cors()); //utilizar cors
app.use(express.json()); //usar objetos y no objetos planos
app.use(express.urlencoded({extended:true}));

const PORT = 5000;

app.listen(PORT,function(){ // conectarse al servidor 
    console.log("CONECTADO AL PUERTO:" + PORT); 
});

const bbdd = "futuro-app"
const url = "mongodb+srv://SantiGuti2060:Contraseña@cluster0.3fs8ll1.mongodb.net/"+bbdd+"?retryWrites=true&w=majority&appName=Cluster0"

const connection = mongoose.connect(url);

connection.then(function(){
    console.log("CONECTADO A LA BASE DE DATOS");

}).catch(function (error) {
    console.log("Error el la conexión" + error);

})

require("./assets/models/mensajes.js");

const Mensajes = mongoose.model("mensajes");

app.post("/subir",function(req,res){

    const mensaje = req.body.mensaje;

    try{


         Mensajes.create(mensaje);

         res.send({
            status: true,
            message:"Mensaje Enviado"
         })

    }

    catch (error) {
        
        res.send({
            status: false,
             message:"No se logro enviar el mensaje",
            error:error.message
         })
    }

});

app.get("/recibir", async function (req,res){

    try {

        const mensajes =await Mensajes.find({});

        res.send({
            status: true,
            message: "Mensajes recibidos correctamente",
            datos: mensajes
        })

    }

    catch {error} {

        res.send({
            status: false,
            message: "Error al enviar el mensaje",
            datos: mensajes
        })

    }
});
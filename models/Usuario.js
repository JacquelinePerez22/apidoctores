const mongoose = require('mongoose');
const bcrypt = require('bcryptjs'); //para encriptar la contraseña

const UsuarioShema = new mongoose.Schema({
    nombreUsuario: {type: String, required: true, unique: true},
    contraseña: {type: String, required: true},
    rol: {type: String, required: true} 
});

//Middleware para encriptar contraseña antes de guardarla
UsuarioShema.pre('save', async function (next) {
    if (!this.isModified('contraseña')) {
        return next();
    }

    const salt = await bcrypt.genSalt(10)  
    this.contraseña = await bcrypt.hash(this.contraseña, salt);
    next();
});


module.exports = mongoose.model('Usuario', UsuarioShema);

const Doctor = require('../models/Doctor');


//Mostrar
exports.getDoctores = async (req, res) => {
    try {
        const doctores = await Doctor.find();
        res.json(doctores);
    } catch (error) {
        res.status(500).json({ message: error.message });  
    }
};


//Guardar
exports.addDoctor = async (req, res) => {      
    const { nombre, telefono, correo, especialidad} = req.body;
    const doctor = new Doctor({nombre, telefono, correo, especialidad});
    try {
        await doctor.save();
        res.status(201).json(doctor)
    } catch (error) {
        res.status(400).json({message: error.message});  
    }
    
};


//Actualizar
exports.updateDoctor = async (req, res) => {
    const  {id} = req.params;
    const {nombre, telefono, correo, especialidad} = req.body;
    try {
        const doctor = await Doctor.findByIdAndUpdate(id, {nombre, telefono, correo, especialidad}, {new: true});
        if (!doctor){
            return res.status(404).json({ message: 'Doctor no encontrado'});
        } else {
            res.status(200).json(doctor)
        }
    } catch (error) {
        res.status(400).json({message: error.message});  
    }
};

//Eliminar
exports.deleteDoctor = async (req, res) => {
    const {id} = req.params;
    try {
        await Doctor.findByIdAndDelete(id);
        res.status(200).json({message: 'Doctor eliminado'});
    } catch(error) {
        res.status(400).json({message: error.message});
    }
};
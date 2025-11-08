const express = require('express');
const router = express.Router();
const {getDoctores, addDoctor, updateDoctor, deleteDoctor}
    = require('../controllers/doctorController')

//Rutas
router.get('/', getDoctores);
router.post('/', addDoctor);
router.put('/:id', updateDoctor);
router.delete('/:id', deleteDoctor)

module.exports = router;
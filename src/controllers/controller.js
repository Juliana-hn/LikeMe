import { getModel , createModel } from '../models/model.js' 

export const getAllModels = async (req, res) =>{
    try {
        const models = await getModel()
        res.json(models)
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
      }
}

export const createMod = async(req, res) => {
    try{
        const {titulo, img, descripcion, likes} = req.body
        const nuevoModel = await createModel(titulo, img, descripcion, likes)
        res.status(201).json(nuevoModel);
    } catch (error) {
        console.error('Error al crear model:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
      }
}
import { getModel , createModel, likeModel, deleteModel } from '../models/model.js' 

// GET
export const getAllModels = async (req, res) =>{
    try {
        const models = await getModel()
        res.json(models)
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Error' });
      }
}

// POST 
export const createMod = async(req, res) => {
    try{
        const {titulo, img, descripcion, likes} = req.body
        const nuevoModel = await createModel(titulo, img, descripcion, likes)
        res.status(201).json(nuevoModel);
    } catch (error) {
        console.error('Error al crear model:', error);
        res.status(500).json({ error: 'Error' });
      }
}

// PUT 
export const updateLike = async (req, res) =>{
    try{
        const {id} = req.params
        const updated = await likeModel(id);
        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: 'Error' });
    }
};

// DELETE
export const deleteMod = async (req, res) =>{
    try{
        const { id } = req.params;
        const deleted = await deleteModel(id);
        if (deleted === 0) return res.status(404).json({ error: 'Post no encontrado' });
        res.json({ message: 'Post eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor' });
    }
}
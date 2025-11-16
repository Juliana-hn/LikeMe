import pool from '../../DB/config.js'

// GET
export const getModel = async () =>{
    const sqlQuery = 'SELECT * FROM posts'
    const response = await pool.query(sqlQuery)
    return response.rows
}

// POST
export const createModel = async (titulo, img, descripcion, likes = 0 ) =>{
    const sqlQuery ={
        text: 'INSERT INTO posts ( titulo, img, descripcion, likes ) values ( $1, $2, $3, $4) RETURNING *',
        values: [titulo, img, descripcion, likes]
    }
    const result = await pool.query(sqlQuery)
    console.log('añadido', result.rows[0])
    return result.rows[0]
}

// PUT 
export const likeModel = async (id) => {
    const sqlQuery = {
        text: 'UPDATE posts SET likes = likes + 1 WHERE id = $1 RETURNING *',
        values: [id]
    };
    const response = await pool.query(sqlQuery);
    return response.rows[0];
};

// DELETE
export const deleteModel = async (id) => {
    const sqlQuery = {
        text: 'DELETE FROM posts WHERE id = $1',
        values: [id]
    };
    const result = await pool.query(sqlQuery);
    return result.rowCount;
};
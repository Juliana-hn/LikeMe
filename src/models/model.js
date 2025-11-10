import pool from '../../DB/config.js'

export const getModel = async () =>{
    const sqlQuery = 'SELECT * FROM posts'
    const response = await pool.query(sqlQuery)
    return response.rows
}

export const createModel = async (titulo, img, descripcion, likes = 0 ) =>{
    const sqlQuery ={
        text: 'INSERT INTO posts ( titulo, img, descripcion, likes ) values ( $1, $2, $3, $4) RETURNING *',
        values: [titulo, img, descripcion, likes]
    }
    const result = await pool.query(sqlQuery)
    console.log('añadido', result.rows[0])
    return result.rows[0]
}

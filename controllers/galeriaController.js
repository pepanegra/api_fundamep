const db = require('../config/database');

exports.obtenerTodas = async (req, res) => {
  try {
    const { categoria } = req.query;
    let query = 'SELECT * FROM galeria';
    let params = [];
    if (categoria) {
      query += ' WHERE categoria = ?';
      params.push(categoria);
    }
    const [imagenes] = await db.query(query, params);
    res.json(imagenes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener galería' });
  }
};

exports.obtenerPorId = async (req, res) => {
  try {
    const [imagenes] = await db.query('SELECT * FROM galeria WHERE id = ?', [req.params.id]);
    if (imagenes.length === 0) {
      return res.status(404).json({ error: 'Imagen no encontrada' });
    }
    res.json(imagenes[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener la imagen' });
  }
};

exports.crear = async (req, res) => {
  try {
    const { titulo, descripcion, categoria, imagen } = req.body;
    if (!titulo || !imagen) {
      return res.status(400).json({ error: 'Título e imagen son requeridos' });
    }
    const [result] = await db.query(
      'INSERT INTO galeria (titulo, descripcion, categoria, imagen) VALUES (?, ?, ?, ?)',
      [titulo, descripcion, categoria, imagen]
    );
    res.status(201).json({ mensaje: 'Imagen agregada exitosamente', id: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al agregar imagen' });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { titulo, descripcion, categoria, imagen } = req.body;
    const [result] = await db.query(
      'UPDATE galeria SET titulo = ?, descripcion = ?, categoria = ?, imagen = ? WHERE id = ?',
      [titulo, descripcion, categoria, imagen, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Imagen no encontrada' });
    }
    res.json({ mensaje: 'Imagen actualizada exitosamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar imagen' });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM galeria WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Imagen no encontrada' });
    }
    res.json({ mensaje: 'Imagen eliminada exitosamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar imagen' });
  }
};

exports.obtenerCategorias = async (req, res) => {
  try {
    const [categorias] = await db.query(
      'SELECT DISTINCT categoria FROM galeria WHERE categoria IS NOT NULL'
    );
    res.json(categorias.map(c => c.categoria));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener categorías' });
  }
};
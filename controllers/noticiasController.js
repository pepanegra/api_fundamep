const db = require('../config/database');

exports.obtenerTodas = async (req, res) => {
  try {
    const [noticias] = await db.query('SELECT * FROM noticias ORDER BY fecha DESC');
    res.json(noticias);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener noticias' });
  }
};

exports.obtenerPorId = async (req, res) => {
  try {
    const [noticias] = await db.query('SELECT * FROM noticias WHERE id = ?', [req.params.id]);
    if (noticias.length === 0) {
      return res.status(404).json({ error: 'Noticia no encontrada' });
    }
    res.json(noticias[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener la noticia' });
  }
};

exports.crear = async (req, res) => {
  try {
    const { titulo, descripcion, enlace, imagen } = req.body;
    if (!titulo) {
      return res.status(400).json({ error: 'El título es requerido' });
    }
    const [result] = await db.query(
      'INSERT INTO noticias (titulo, descripcion, enlace, imagen) VALUES (?, ?, ?, ?)',
      [titulo, descripcion, enlace, imagen]
    );
    res.status(201).json({ mensaje: 'Noticia creada exitosamente', id: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear noticia' });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { titulo, descripcion, enlace, imagen } = req.body;
    const [result] = await db.query(
      'UPDATE noticias SET titulo = ?, descripcion = ?, enlace = ?, imagen = ? WHERE id = ?',
      [titulo, descripcion, enlace, imagen, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Noticia no encontrada' });
    }
    res.json({ mensaje: 'Noticia actualizada exitosamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar noticia' });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM noticias WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Noticia no encontrada' });
    }
    res.json({ mensaje: 'Noticia eliminada exitosamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar noticia' });
  }
};
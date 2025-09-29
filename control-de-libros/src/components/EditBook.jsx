import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { doc, updateDoc, getDocs, collection } from 'firebase/firestore';

const EditBook = ({ book, onBookUpdated, onCancel }) => {
  const [formData, setFormData] = useState(book);
  const [areas, setAreas] = useState([]);

  const bookTypes = [
    { name: "Póliza de Ingreso", id: "c1H6Hcy6RMp2J39q7zfY" },
    { name: "Póliza de Diario", id: "kJnJNrBBOmFvFhUse0x9" },
    { name: "Póliza de Egreso", id: "r0Fzm6NArMjuieUbzVN0" }
  ];

  useEffect(() => {
    const fetchAreas = async () => {
      const areasCollectionRef = collection(db, 'areasDeAlmacenamiento');
      const data = await getDocs(areasCollectionRef);
      setAreas(data.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    };
    fetchAreas();
  }, []);

  const handleChange = (e, parentKey, childKey) => {
    const { name, value } = e.target;
    if (parentKey) {
      setFormData(prev => ({
        ...prev,
        [parentKey]: {
          ...prev[parentKey],
          [childKey]: value
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const bookDocRef = doc(db, 'libros', book.id);
      await updateDoc(bookDocRef, formData);
      alert('¡Libro actualizado exitosamente!');
      onBookUpdated();
    } catch (error) {
      console.error("Error al actualizar el libro:", error);
      alert('Hubo un error al actualizar el libro.');
    }
  };

  return (
    <div className="bg-dark p-4 rounded mt-4 text-white">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Editar Libro</h3>
        <button className="btn btn-secondary btn-sm" onClick={onCancel}>Cancelar</button>
      </div>
      <form onSubmit={handleUpdate}>
        <div className="row mb-3">
          <div className="col">
            <label className="form-label">Rango - Inicio</label>
            <input type="text" className="form-control" value={formData.rango.inicio} onChange={(e) => handleChange(e, 'rango', 'inicio')} />
          </div>
          <div className="col">
            <label className="form-label">Rango - Fin</label>
            <input type="text" className="form-control" value={formData.rango.fin} onChange={(e) => handleChange(e, 'rango', 'fin')} />
          </div>
        </div>
        <div className="mb-3">
          <label className="form-label">Tipo de Libro</label>
          <select 
            className="form-select" 
            value={formData.tipoLibroId} 
            onChange={(e) => setFormData(prev => ({ ...prev, tipoLibroId: e.target.value }))}
            required
          >
            <option value="">Selecciona un tipo de libro</option>
            {bookTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>
        </div>
        <div className="row mb-3">
          <div className="col">
            <label className="form-label">Mes</label>
            <input type="text" name="mes" className="form-control" value={formData.mes} onChange={handleChange} required />
          </div>
          <div className="col">
            <label className="form-label">Año</label>
            <input type="number" name="año" className="form-control" value={formData.año} onChange={handleChange} required />
          </div>
        </div>
        <hr />
        <h4>Ubicación</h4>
        <div className="row mb-3">
          <div className="col">
            <label className="form-label">Área ID</label>
            <select
              className="form-select"
              value={formData.ubicacion.areaId}
              onChange={(e) => handleChange(e, 'ubicacion', 'areaId')}
              required
            >
              <option value="">Selecciona un área</option>
              {areas.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.nombre}
                </option>
              ))}
            </select>
          </div>
          <div className="col">
            <label className="form-label">Pasillo</label>
            <input type="number" className="form-control" value={formData.ubicacion.pasillo} onChange={(e) => handleChange(e, 'ubicacion', 'pasillo')} />
          </div>
        </div>
        <div className="row mb-3">
          <div className="col">
            <label className="form-label">Fila</label>
            <input type="number" className="form-control" value={formData.ubicacion.fila} onChange={(e) => handleChange(e, 'ubicacion', 'fila')} />
          </div>
          <div className="col">
            <label className="form-label">Columna</label>
            <input type="number" className="form-control" value={formData.ubicacion.Columna} onChange={(e) => handleChange(e, 'ubicacion', 'Columna')} />
          </div>
        </div>
        <div className="mb-3">
          <label className="form-label">Número de Libro</label>
          <input type="number" className="form-control" value={formData.ubicacion.NumeroDeLibro} onChange={(e) => handleChange(e, 'ubicacion', 'NumeroDeLibro')} />
        </div>
        <button type="submit" className="btn btn-primary w-100 mt-3">Actualizar Libro</button>
      </form>
    </div>
  );
};

export default EditBook;
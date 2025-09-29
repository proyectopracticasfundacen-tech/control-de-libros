import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, getDocs } from 'firebase/firestore';

const AddBook = ({ onBookAdded, onCancel }) => {
  const [formData, setFormData] = useState({
    rango: {
      fin: '',
      inicio: ''
    },
    tipoLibroId: '',
    mes: '', // <-- Nuevo campo 'mes'
    año: '',
    ubicacion: {
      Columna: '',
      areaId: '',
      fila: '',
      pasillo: '',
      NumeroDeLibro: ''
    }
  });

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (
        !formData.rango.inicio || !formData.rango.fin || 
        !formData.tipoLibroId || !formData.año ||
        !formData.ubicacion.areaId || !formData.ubicacion.pasillo ||
        !formData.ubicacion.fila || !formData.ubicacion.Columna ||
        !formData.ubicacion.NumeroDeLibro
      ) {
        alert("Por favor, completa todos los campos obligatorios.");
        return;
      }
      
      await addDoc(collection(db, 'libros'), formData);
      alert('¡Libro agregado exitosamente!');
      onBookAdded();
    } catch (error) {
      console.error('Error al agregar el libro:', error);
      alert('Hubo un error al agregar el libro.');
    }
  };

  return (
    <div className="bg-dark p-4 rounded mt-4 text-white">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Formulario para Agregar Nuevo Libro</h3>
        <button className="btn btn-secondary btn-sm" onClick={onCancel}>Cancelar</button>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="row mb-3">
          <div className="col">
            <label className="form-label">Rango - Inicio</label>
            <input type="text" className="form-control" value={formData.rango.inicio} onChange={(e) => handleChange(e, 'rango', 'inicio')} required />
          </div>
          <div className="col">
            <label className="form-label">Rango - Fin</label>
            <input type="text" className="form-control" value={formData.rango.fin} onChange={(e) => handleChange(e, 'rango', 'fin')} required />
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
            <input type="number" className="form-control" value={formData.ubicacion.pasillo} onChange={(e) => handleChange(e, 'ubicacion', 'pasillo')} required />
          </div>
        </div>
        <div className="row mb-3">
          <div className="col">
            <label className="form-label">Fila</label>
            <input type="number" className="form-control" value={formData.ubicacion.fila} onChange={(e) => handleChange(e, 'ubicacion', 'fila')} required />
          </div>
          <div className="col">
            <label className="form-label">Columna</label>
            <input type="number" className="form-control" value={formData.ubicacion.Columna} onChange={(e) => handleChange(e, 'ubicacion', 'Columna')} required />
          </div>
        </div>
        <div className="mb-3">
          <label className="form-label">Número de Libro</label>
          <input type="number" className="form-control" value={formData.ubicacion.NumeroDeLibro} onChange={(e) => handleChange(e, 'ubicacion', 'NumeroDeLibro')} required />
        </div>
        <button type="submit" className="btn btn-primary w-100 mt-3">Guardar Libro</button>
      </form>
    </div>
  );
};

export default AddBook;
import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { doc, updateDoc } from 'firebase/firestore';

const EditArea = ({ area, onAreaUpdated, onCancel }) => {
  const [formData, setFormData] = useState({
    nombre: area.nombre,
    descripcion: area.descripcion
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      // Excluimos el 'id' del objeto que se va a enviar
      const { id, ...dataToUpdate } = formData;
      
      const areaDocRef = doc(db, 'areasDeAlmacenamiento', area.id);
      await updateDoc(areaDocRef, dataToUpdate);
      
      alert('¡Área actualizada exitosamente!');
      onAreaUpdated();
    } catch (error) {
      console.error("Error al actualizar el área:", error);
      alert('Hubo un error al actualizar el área.');
    }
  };

  return (
    <div className="bg-dark p-4 rounded mt-4 text-white">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Editar Área de Almacenamiento</h3>
        <button className="btn btn-secondary btn-sm" onClick={onCancel}>Cancelar</button>
      </div>
      <form onSubmit={handleUpdate}>
        <div className="mb-3">
          <label className="form-label">Nombre del Área</label>
          <input 
            type="text" 
            className="form-control" 
            name="nombre" 
            value={formData.nombre} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Descripción</label>
          <textarea 
            className="form-control" 
            name="descripcion" 
            value={formData.descripcion} 
            onChange={handleChange} 
            required 
          />
        </div>
        <button type="submit" className="btn btn-primary w-100 mt-3">Actualizar Área</button>
      </form>
    </div>
  );
};

export default EditArea;
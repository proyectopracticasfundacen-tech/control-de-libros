import React, { useState } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc } from 'firebase/firestore';

const AddArea = ({ onAreaAdded, onCancel }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Validación para asegurar que los campos no estén vacíos
      if (!formData.nombre || !formData.descripcion) {
        alert("Por favor, completa todos los campos obligatorios.");
        return;
      }
      
      await addDoc(collection(db, 'areasDeAlmacenamiento'), formData);
      alert('¡Área de almacenamiento agregada exitosamente!');
      onAreaAdded();
    } catch (error) {
      console.error('Error al agregar el área:', error);
      alert('Hubo un error al agregar el área.');
    }
  };

  return (
    <div className="bg-dark p-4 rounded mt-4 text-white">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Formulario para Agregar Nueva Área de Almacenamiento</h3>
        <button className="btn btn-secondary btn-sm" onClick={onCancel}>Cancelar</button>
      </div>
      <form onSubmit={handleSubmit}>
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
        <button type="submit" className="btn btn-primary w-100 mt-3">Guardar Área</button>
      </form>
    </div>
  );
};

export default AddArea;
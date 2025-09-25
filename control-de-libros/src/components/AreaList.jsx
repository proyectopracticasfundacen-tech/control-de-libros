import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import useAuth from '../firebase/useAuth';

const AreaList = ({ onReturn, onEdit }) => {
  const { currentUser } = useAuth();
  const [areas, setAreas] = useState([]);

  // Roles permitidos para modificar áreas
  const allowedToModify = [
    "gw0eOxDAfUubvlyOl5J6",
    "1J0wYlkWhYGfJ7guCFnc"
  ];
  const canModify = allowedToModify.includes(currentUser?.roleID);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'areasDeAlmacenamiento'), (snapshot) => {
      const areasList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAreas(areasList);
    });
    return () => unsubscribe();
  }, []);

  const handleDelete = async (areaId) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar esta área?")) {
      try {
        await deleteDoc(doc(db, 'areasDeAlmacenamiento', areaId));
        alert('Área eliminada exitosamente.');
      } catch (error) {
        console.error("Error al eliminar el área:", error);
        alert('Hubo un error al eliminar el área.');
      }
    }
  };

  return (
    <div className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="text-white">Lista de Áreas de Almacenamiento</h3>
        <button className="btn btn-secondary" onClick={onReturn}>Volver</button>
      </div>

      {areas.length === 0 ? (
        <p className="text-white">No hay áreas de almacenamiento registradas.</p>
      ) : (
        <ul className="list-group">
          {areas.map((area) => (
            <li key={area.id} className="list-group-item d-flex justify-content-between align-items-center bg-dark text-white border border-secondary mb-2">
              <div>
                <p className="mb-1"><strong>Nombre:</strong> {area.nombre}</p>
                <p className="mb-1"><strong>Descripción:</strong> {area.descripcion}</p>
              </div>
              {canModify && (
                <div>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => onEdit(area)}>
                    Editar
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(area.id)}>
                    Eliminar
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AreaList;
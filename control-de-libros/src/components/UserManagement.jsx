import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, query, where, onSnapshot, doc, updateDoc } from 'firebase/firestore';

const UserManagement = ({ onReturn }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('solicitudes');

  const roleIDs = {
    solicitudDeIngreso: "Pj1D9SCmvB3JmtJxq60h",
    usuarioNormal: "FpctJcWbBCGDiRII0DQW",
    jefaturaContabilidad: "1J0wYlkWhYGfJ7guCFnc",
    administrador: "gw0eOxDAfUubvlyOl5J6",
  };

  useEffect(() => {
    let q;
    switch (filter) {
      case 'solicitudes':
        q = query(collection(db, "usuarios"), where("roleID", "==", roleIDs.solicitudDeIngreso));
        break;
      case 'jefes':
        q = query(collection(db, "usuarios"), where("roleID", "==", roleIDs.jefaturaContabilidad));
        break;
      case 'usuariosNormal':
        q = query(collection(db, "usuarios"), where("roleID", "==", roleIDs.usuarioNormal));
        break;
      case 'administradores':
        q = query(collection(db, "usuarios"), where("roleID", "==", roleIDs.administrador));
        break;
      default:
        q = collection(db, "usuarios");
        break;
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const usersList = [];
      snapshot.forEach((doc) => {
        usersList.push({ id: doc.id, ...doc.data() });
      });
      setUsers(usersList);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [filter]);

  const handleUpdateRole = async (userId, newRoleId) => {
    const userDocRef = doc(db, "usuarios", userId);
    try {
      await updateDoc(userDocRef, {
        roleID: newRoleId,
      });
      alert('¡Rol de usuario actualizado!');
    } catch (error) {
      console.error("Error al actualizar el rol:", error);
      alert('Hubo un error al actualizar el rol.');
    }
  };

  if (loading) {
    return <p className="text-white text-center">Cargando usuarios...</p>;
  }

  return (
    <div className="mt-4">
      <div className="bg-dark p-4 rounded mt-4 text-white">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>Gestión de Usuarios</h3>
          <button className="btn btn-secondary" onClick={onReturn}>Volver al inicio</button>
        </div>
        <div className="mb-3 d-flex justify-content-around">
          <button className="btn btn-secondary btn-sm me-2" onClick={() => setFilter('solicitudes')}>Solicitudes</button>
          <button className="btn btn-secondary btn-sm me-2" onClick={() => setFilter('jefes')}>Jefes</button>
          <button className="btn btn-secondary btn-sm me-2" onClick={() => setFilter('usuariosNormal')}>Usuarios Normales</button>
          <button className="btn btn-secondary btn-sm" onClick={() => setFilter('administradores')}>Administradores</button>
        </div>
        {users.length === 0 ? (
          <p className="text-white text-center mt-3">No hay usuarios para esta categoría.</p>
        ) : (
          <ul className="list-group">
            {users.map((user) => (
              <li key={user.id} className="list-group-item d-flex justify-content-between align-items-center">
                <span>{user.email}</span>
                <div className="dropdown">
                  <button 
                    className="btn btn-primary btn-sm dropdown-toggle" 
                    type="button" 
                    id={`dropdownMenuButton${user.id}`} 
                    data-bs-toggle="dropdown" 
                    aria-expanded="false">
                    Cambiar Rol
                  </button>
                  <ul className="dropdown-menu" aria-labelledby={`dropdownMenuButton${user.id}`}>
                    <li>
                      <a className="dropdown-item" href="#" onClick={() => handleUpdateRole(user.id, roleIDs.usuarioNormal)}>Usuario Normal</a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#" onClick={() => handleUpdateRole(user.id, roleIDs.jefaturaContabilidad)}>Jefatura Contabilidad</a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="#" onClick={() => handleUpdateRole(user.id, roleIDs.administrador)}>Administrador</a>
                    </li>
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default UserManagement;
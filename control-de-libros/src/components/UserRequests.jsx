import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, query, where, onSnapshot, doc, updateDoc } from 'firebase/firestore';

const UserRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // IDs de los roles
  const roles = {
    solicitud: "Pj1D9SCmvB3JmtJxq60h",
    usuarioNormal: "FpctJcWbBCGDiRII0DQW",
    jefaturaContabilidad: "1J0wYlkWhYGfJ7guCFnc",
  };

  useEffect(() => {
    const q = query(
      collection(db, "usuarios"),
      where("roleID", "==", roles.solicitud)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const requestsList = [];
      snapshot.forEach((doc) => {
        requestsList.push({ id: doc.id, ...doc.data() });
      });
      setRequests(requestsList);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleAccept = async (userId, newRoleId) => {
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
    return <p className="text-white text-center">Cargando solicitudes...</p>;
  }

  return (
    <div className="mt-4">
      <h3 className="text-white">Solicitudes de Usuario</h3>
      {requests.length === 0 ? (
        <p className="text-white">No hay solicitudes pendientes.</p>
      ) : (
        <ul className="list-group">
          {requests.map((user) => (
            <li key={user.id} className="list-group-item d-flex justify-content-between align-items-center">
              <span>{user.email}</span>
              <div>
                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() => handleAccept(user.id, roles.usuarioNormal)}
                >
                  Aceptar (Usuario Normal)
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleAccept(user.id, roles.jefaturaContabilidad)}
                >
                  Aceptar (Jefatura)
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserRequests;
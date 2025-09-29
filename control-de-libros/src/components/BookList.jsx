import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, onSnapshot, doc, deleteDoc, getDocs, query, where } from 'firebase/firestore';
import useAuth from '../firebase/useAuth';

const BookList = ({ onReturn, onEdit }) => {
  const { currentUser } = useAuth();
  const [books, setBooks] = useState([]);
  const [bookTypes, setBookTypes] = useState({}); // Cambiado a objeto para un acceso más rápido
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('');
  const [rangeSearch, setRangeSearch] = useState('');

  const allowedToModify = [
    "gw0eOxDAfUubvlyOl5J6", // administrador
    "1J0wYlkWhYGfJ7guCFnc"  // jefatura contabilidad
  ];
  const canModify = allowedToModify.includes(currentUser?.roleID);

  useEffect(() => {
    const fetchBookTypes = async () => {
      try {
        const typesCollectionRef = collection(db, 'tiposDeLibros');
        const typesSnapshot = await getDocs(typesCollectionRef);
        const typesData = {};
        typesSnapshot.forEach(doc => {
          typesData[doc.id] = doc.data().nombre;
        });
        setBookTypes(typesData);
      } catch (error) {
        console.error("Error al obtener los tipos de libro:", error);
      }
    };

    let q;
    if (filterType) {
      q = query(collection(db, 'libros'), where('tipoLibroId', '==', filterType));
    } else {
      q = collection(db, 'libros');
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      let booksList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      if (rangeSearch) {
        const searchText = parseInt(rangeSearch.replace(/[^0-9]/g, ''));
        if (!isNaN(searchText)) {
          booksList = booksList.filter(book => {
            const inicio = parseInt(book.rango.inicio.replace(/[^0-9]/g, ''));
            const fin = parseInt(book.rango.fin.replace(/[^0-9]/g, ''));
            return searchText >= inicio && searchText <= fin;
          });
        }
      }

      setBooks(booksList);
      setLoading(false);
    });
    
    fetchBookTypes();
    return () => unsubscribe();
  }, [filterType, rangeSearch]);

  const handleDelete = async (bookId) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este libro?")) {
      try {
        await deleteDoc(doc(db, 'libros', bookId));
        alert('Libro eliminado exitosamente.');
      } catch (error) {
        console.error("Error al eliminar el libro:", error);
        alert('Hubo un error al eliminar el libro.');
      }
    }
  };

  const handleEdit = (book) => {
    onEdit(book);
  };

  if (loading) {
    return <p className="text-white text-center mt-4">Cargando libros...</p>;
  }

  return (
    <div className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="text-white">Lista de Libros</h3>
        <button className="btn btn-secondary" onClick={onReturn}>Volver al inicio</button>
      </div>

      <div className="card bg-dark text-white p-3 mb-3">
        <h4>Filtros</h4>
        <div className="row">
          <div className="col">
            <label className="form-label">Tipo de Libro</label>
            <select className="form-select" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="">Todos</option>
              {Object.keys(bookTypes).map((key) => (
                <option key={key} value={key}>{bookTypes[key]}</option>
              ))}
            </select>
          </div>
          <div className="col">
            <label className="form-label">Buscar por Rango</label>
            <input 
              type="number" 
              className="form-control" 
              placeholder="Ingresa un número" 
              value={rangeSearch} 
              onChange={(e) => setRangeSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {books.length === 0 ? (
        <p className="text-white">No hay libros registrados.</p>
      ) : (
        <ul className="list-group">
          {books.map((book) => (
            <li key={book.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <p className="mb-1"><strong>Tipo de Libro:</strong> {bookTypes[book.tipoLibroId]}</p>
                <p className="mb-1"><strong>Rango:</strong> {book.rango.inicio} - {book.rango.fin}</p>
                <p className="mb-1"><strong>Mes:</strong> {book.mes ? book.mes : 'Sin Mes'} </p>
                <p className="mb-1"><strong>Año:</strong> {book.año}</p>
                <p className="mb-1"><strong>Ubicación:</strong> Columna {book.ubicacion.Columna}, Pasillo {book.ubicacion.pasillo}, Fila {book.ubicacion.fila}, Número de libro {book.ubicacion.NumeroDeLibro}</p>
              </div>
              <div>
                <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(book)}>
                  Editar
                </button>
                {canModify && (
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(book.id)}>
                    Eliminar
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BookList;
import React, { useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import useAuth from '../firebase/useAuth';
import UserManagement from './UserManagement';
import AddBook from './AddBook';
import BookList from './BookList';
import EditBook from './EditBook';
import AddArea from './AddArea';
import AreaList from './AreaList';
import EditArea from './EditArea';

const MainApp = () => {
  const { currentUser } = useAuth();
  const [showUserManagement, setShowUserManagement] = useState(false);
  const [showBookList, setShowBookList] = useState(false);
  const [showAddBookForm, setShowAddBookForm] = useState(false);
  const [bookToEdit, setBookToEdit] = useState(null);
  const [showAddAreaForm, setShowAddAreaForm] = useState(false);
  const [showAreaList, setShowAreaList] = useState(false);
  const [areaToEdit, setAreaToEdit] = useState(null);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      console.log('Sesión cerrada con éxito');
    } catch (error) {
      console.error('Error al cerrar la sesión:', error.message);
      alert(`Error al cerrar sesión: ${error.message}`);
    }
  };

  const IDs = {
    solicitudDeIngreso: "Pj1D9SCmvB3JmtJxq60h",
    administrador: "gw0eOxDAfUubvlyOl5J6",
    jefaturaContabilidad: "1J0wYlkWhYGfJ7guCFnc",
    usuarioNormal: "FpctJcWbBCGDiRII0DQW"
  };

  if (currentUser?.roleID === IDs.solicitudDeIngreso) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center vh-100 bg-dark text-white text-center p-4">
        <h2>Solicitud en Proceso</h2>
        <p className="mt-3">
          Espera a que un administrador revise y acepte tu solicitud.
        </p>
        <button className="btn btn-danger mt-4" onClick={handleLogout}>
          Cerrar Sesión</button>
      </div>
    );
  }

  const isAdminOrJefatura = currentUser?.roleID === IDs.administrador || currentUser?.roleID === IDs.jefaturaContabilidad;

  if (isAdminOrJefatura) {
    return (
      <div className="container mt-5 text-white">
        <div className="d-flex justify-content-center mb-5">
          <button className="btn btn-danger" onClick={handleLogout}>
            Cerrar Sesión</button>
        </div>

        {showUserManagement ? (
          <UserManagement onReturn={() => setShowUserManagement(false)} />
        ) : showBookList ? (
          <BookList
            onReturn={() => setShowBookList(false)}
            onEdit={(book) => {
              setBookToEdit(book);
              setShowBookList(false);
            }}
          />
        ) : showAddBookForm ? (
          <AddBook onBookAdded={() => setShowAddBookForm(false)} onCancel={() => setShowAddBookForm(false)} />
        ) : bookToEdit ? (
          <EditBook
            book={bookToEdit}
            onBookUpdated={() => {
              setBookToEdit(null);
              setShowBookList(true);
            }}
            onCancel={() => setBookToEdit(null)}
          />
        ) : showAddAreaForm ? (
          <AddArea onAreaAdded={() => setShowAddAreaForm(false)} onCancel={() => setShowAddAreaForm(false)} />
        ) : showAreaList ? (
          <AreaList 
            onReturn={() => setShowAreaList(false)} 
            onEdit={(area) => {
              setAreaToEdit(area);
              setShowAreaList(false);
            }}
          />
        ) : areaToEdit ? (
          <EditArea 
            area={areaToEdit} 
            onAreaUpdated={() => {
              setAreaToEdit(null);
              setShowAreaList(true);
            }}
            onCancel={() => setAreaToEdit(null)}
          />
        ) : (
          <>
            <div className="bg-dark p-4 rounded mt-4">
              <h3>Gestión de Usuarios</h3>
              <p>Aquí controlaremos los permisos para cada usuario del sistema.</p>
              <button className="btn btn-info w-100 mt-2" onClick={() => setShowUserManagement(true)}>
                Gestionar permisos de usuarios
              </button>
            </div>
            <div className="bg-dark p-4 rounded mt-4">
              <h3>Ver Lista de Libros</h3>
              <p>Aquí puedes ver la lista de libros.</p>
              <button 
                className="btn btn-info w-100 mt-2" 
                onClick={() => setShowBookList(true)}>
                Ver Lista de Libros
              </button>
            </div>
            <div className="bg-dark p-4 rounded mt-4">
              <h3>Agregar Nuevo Libro</h3>
              <p>Aquí irá el formulario para añadir nuevos libros.</p>
              <button 
                className="btn btn-info w-100 mt-2" 
                onClick={() => setShowAddBookForm(true)}>
                Agregar Nuevo Libro
              </button>
            </div>
            <div className="bg-dark p-4 rounded mt-4">
              <h3>Ver Lista de Áreas</h3>
              <p>Aquí podrás ver y gestionar las áreas para los libros.</p>
              <button
                className="btn btn-info w-100 mt-2"
                onClick={() => setShowAreaList(true)}>
                Ver Lista de Áreas
              </button>
            </div>
            <div className="bg-dark p-4 rounded mt-4">
              <h3>Agregar Nueva Área</h3>
              <p>Aquí irá el formulario para añadir nuevas áreas.</p>
              <button
                className="btn btn-info w-100 mt-2"
                onClick={() => setShowAddAreaForm(true)}>
                Agregar Nueva Área
              </button>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="container mt-5 text-white">
      <div className="d-flex justify-content-center mb-5">
        <button className="btn btn-danger" onClick={handleLogout}>
          Cerrar Sesión</button>
      </div>
      
      {showBookList ? (
        <BookList
          onReturn={() => setShowBookList(false)}
          onEdit={(book) => {
            setBookToEdit(book);
            setShowBookList(false);
          }}
        />
      ) : showAddBookForm ? (
        <AddBook onBookAdded={() => setShowAddBookForm(false)} onCancel={() => setShowAddBookForm(false)} />
      ) : bookToEdit ? (
        <EditBook
          book={bookToEdit}
          onBookUpdated={() => {
            setBookToEdit(null);
            setShowBookList(true);
          }}
          onCancel={() => setBookToEdit(null)}
        />
      ) : showAreaList ? (
          <AreaList onReturn={() => setShowAreaList(false)} onEdit={() => {}} />
      ) : (
        <>
          <div className="bg-dark p-4 rounded mt-4">
            <h3>Ver Lista de Libros</h3>
            <p>Aquí se mostrará la lista de libros.</p>
            <button
              className="btn btn-info w-100 mt-2"
              onClick={() => setShowBookList(true)}>
              Ver Lista de Libros
            </button>
          </div>
          <div className="bg-dark p-4 rounded mt-4">
            <h3>Agregar Nuevo Libro</h3>
            <p>Aquí irá el formulario para añadir nuevos libros.</p>
            <button
              className="btn btn-info w-100 mt-2"
              onClick={() => setShowAddBookForm(true)}>
              Agregar Nuevo Libro
            </button>
          </div>
          <div className="bg-dark p-4 rounded mt-4">
            <h3>Gestión de Áreas de Almacenamiento</h3>
            <p>Aquí podrás ver las áreas para los libros.</p>
            <button
              className="btn btn-info w-100 mt-2"
              onClick={() => setShowAreaList(true)}>
              Ver Lista de Áreas
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default MainApp;
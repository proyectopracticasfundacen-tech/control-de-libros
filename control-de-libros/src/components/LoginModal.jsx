import React, { useState } from 'react';
import { Modal } from 'react-bootstrap';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

const LoginModal = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const allowedDomains = ['@hotmail.com', '@gmail.com', '@yahoo.com', '@fundacen.org'];

  const handleRegister = async () => {
    // Validar el dominio del correo electrónico con la lista de permitidos
    const isDomainAllowed = allowedDomains.some(domain => email.endsWith(domain));
    
    if (!isDomainAllowed) {
      alert("Solo se permiten correos de dominios específicos como Gmail, Hotmail, Yahoo o fundacen.org.");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await setDoc(doc(db, "usuarios", user.uid), {
        email: user.email,
        roleID: "Pj1D9SCmvB3JmtJxq60h"
      });

      console.log('Usuario registrado y datos guardados en Firestore!');
      alert('¡Registro exitoso! Por favor, inicia sesión con tu nueva cuenta.');
      
      await signOut(auth);

    } catch (error) {
      console.error('Error al registrar el usuario:', error.message);
      alert(`Error al registrar: ${error.message}`);
    }
  };

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      console.log('Usuario inició sesión con éxito!');
      alert('¡Inicio de sesión exitoso!');
    } catch (error) {
      console.error('Error al iniciar sesión:', error.message);
      alert(`Error al iniciar sesión: ${error.message}`);
    }
  };

  const handlePasswordReset = async () => {
    if (!email) {
      alert("Por favor, ingresa tu correo electrónico para recuperar tu contraseña.");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      alert("Se ha enviado un correo electrónico para restablecer la contraseña. Revisa tu bandeja de entrada.");
    } catch (error) {
      console.error('Error al enviar el correo de recuperación:', error.message);
      alert("Hubo un error al enviar el correo. Por favor, verifica la dirección de correo.");
    }
  };

  return (
    <Modal show={true} centered backdrop="static" keyboard={false}>
      <Modal.Header>
        <Modal.Title>Iniciar Sesión</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="mb-3">
            <label htmlFor="emailInput" className="form-label">Correo electrónico</label>
            <input
              type="email"
              className="form-control"
              id="emailInput"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="passwordInput" className="form-label">Contraseña</label>
            <div className="input-group">
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control"
                id="passwordInput"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                className="btn btn-outline-secondary"
                type="button"
                onMouseDown={() => setShowPassword(true)}
                onMouseUp={() => setShowPassword(false)}
                onMouseLeave={() => setShowPassword(false)}
              >
                <i className={showPassword ? "fa-solid fa-eye" : "fa-solid fa-eye-slash"}></i>
              </button>
            </div>
          </div>
          <a href="#" className="d-block text-end" onClick={handlePasswordReset}>
            ¿Olvidaste tu contraseña?
          </a>
        </form>
      </Modal.Body>
      <Modal.Footer>
        <button type="button" className="btn btn-primary" onClick={handleLogin}>
          Iniciar Sesión
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleRegister}>
          Registrarse
        </button>
      </Modal.Footer>
    </Modal>
  );
};

export default LoginModal;
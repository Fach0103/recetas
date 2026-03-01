import React, { useState } from 'react';
import './App.css';

function App() {
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authForm, setAuthForm] = useState({ user: '', pass: '' });

  
  const [recetas, setRecetas] = useState([]);
  const [editandoId, setEditandoId] = useState(null);
  const [recetaSeleccionada, setRecetaSeleccionada] = useState(null);

  const [formReceta, setFormReceta] = useState({
    titulo: '',
    ingredientes: '',
    cantidades: '',
    pasos: '',
    comentarios: '',
    version: 1
  });

  // --- LÓGICA DE LOGIN ---
  const handleLogin = (e) => {
    e.preventDefault();
    if (authForm.user === "admin" && authForm.pass === "1234") {
      setIsLoggedIn(true);
    } else {
      alert("Credenciales incorrectas");
    }
  };

  // --- FUNCIONES DEL CRUD ---
  const guardarReceta = (e) => {
    e.preventDefault();
    if (editandoId) {
      const actualizadas = recetas.map(r => r.id === editandoId ? { ...formReceta, id: editandoId } : r);
      setRecetas(actualizadas);
      setEditandoId(null);
    } else {
      setRecetas([...recetas, { ...formReceta, id: Date.now() }]);
    }
    setFormReceta({ titulo: '', ingredientes: '', cantidades: '', pasos: '', comentarios: '', version: 1 });
  };

  const eliminarReceta = (id) => {
    if (window.confirm("Desea borrar esta receta?")) {
      setRecetas(recetas.filter(r => r.id !== id));
    }
  };

  const cargarEdicion = (receta) => {
    setEditandoId(receta.id);
    setFormReceta({ ...receta });
  };

  // --- VISTA DE LOGIN ---
  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="bubble decor1"></div>
        <div className="bubble decor2"></div>
        <div className="bubble decor3"></div>
        <form onSubmit={handleLogin} className="login-box">
          <h2 className="login-title">Acceso</h2>
          <div className="input-group">
            <input 
              type="text" 
              placeholder="Usuario" 
              onChange={e => setAuthForm({...authForm, user: e.target.value})} 
              required
            />
          </div>
          <div className="input-group">
            <input 
              type="password" 
              placeholder="Contraseña" 
              onChange={e => setAuthForm({...authForm, pass: e.target.value})} 
              required
            />
          </div>
          <button type="submit" className="btn-login">Entrar</button>
        </form>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="header">
        <h1>Chef Master</h1>
        <button className="btn-logout" onClick={() => setIsLoggedIn(false)}>Cerrar Sesion</button>
      </header>

      <div className="container">
        <section className="form-section">
          <h3>{editandoId ? "Editar Receta" : "Crear Receta"}</h3>
          <form onSubmit={guardarReceta} className="main-form">
            <input 
              type="text" 
              placeholder="Titulo" 
              value={formReceta.titulo} 
              required 
              onChange={e => setFormReceta({...formReceta, titulo: e.target.value})} 
            />
            
            <select value={formReceta.version} onChange={e => setFormReceta({...formReceta, version: Number(e.target.value)})}>
              <option value={1}>Estilo: Clasico</option>
              <option value={2}>Estilo: Cooking Mama</option>
              <option value={3}>Estilo: Wendys</option>
              <option value={4}>Estilo: Modo Oscuro</option>
            </select>

            <textarea placeholder="Ingredientes" value={formReceta.ingredientes} onChange={e => setFormReceta({...formReceta, ingredientes: e.target.value})} />
            <textarea placeholder="Cantidades" value={formReceta.cantidades} onChange={e => setFormReceta({...formReceta, cantidades: e.target.value})} />
            <textarea placeholder="Pasos" value={formReceta.pasos} onChange={e => setFormReceta({...formReceta, pasos: e.target.value})} />
            <textarea placeholder="Comentarios" value={formReceta.comentarios} onChange={e => setFormReceta({...formReceta, comentarios: e.target.value})} />

            <button type="submit" className="btn-save">{editandoId ? "Actualizar" : "Guardar"}</button>
            {editandoId && <button className="btn-cancel" onClick={() => setEditandoId(null)}>Cancelar</button>}
          </form>
        </section>

        <section className="list-section">
          <h3>Mis Recetas</h3>
          <div className="grid">
            {recetas.map(r => (
              <RecetaAdaptable 
                key={r.id} 
                receta={r} 
                onDelete={eliminarReceta} 
                onEdit={cargarEdicion}
                onSelect={setRecetaSeleccionada} 
              />
            ))}
          </div>
        </section>
      </div>

      {/* MODAL DETALLE*/}
      {recetaSeleccionada && (
        <div className="modal-overlay" onClick={() => setRecetaSeleccionada(null)}>
          <div className={`modal-content v-style-${recetaSeleccionada.version}`} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
               <h2>{recetaSeleccionada.titulo}</h2>
               <span className="modal-tag">Version {recetaSeleccionada.version}</span>
            </div>
            <hr />
            <div className="modal-body">
              <p><strong>Ingredientes:</strong> {recetaSeleccionada.ingredientes}</p>
              <p><strong>Cantidades:</strong> {recetaSeleccionada.cantidades}</p>
              <p><strong>Pasos:</strong> {recetaSeleccionada.pasos}</p>
              {recetaSeleccionada.comentarios && (
                <p><strong>Extra:</strong> {recetaSeleccionada.comentarios}</p>
              )}
            </div>
            <button onClick={() => setRecetaSeleccionada(null)} className="btn-close">Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}

const RecetaAdaptable = ({ receta, onDelete, onEdit, onSelect }) => {
  const getVersionClass = () => {
    switch(receta.version) {
      case 2: return 'v-mama';
      case 3: return 'v-wendys';
      case 4: return 'v-dark';
      default: return 'v-classic';
    }
  };

  return (
    <div className={`card ${getVersionClass()}`} onClick={() => onSelect(receta)}>
      {/* El pseudoelemento ::before del CSS hará el brillo glossy aquí */}
      <div className="crop-container">
        <div className="version-tag">
            {receta.version === 2 ? "Mama's Kitchen" : receta.version === 3 ? "Quality Recipe" : "System Classic"}
        </div>
        <h4>{receta.titulo}</h4>
        <div className="text-preview">
            <p><strong>Ingredientes:</strong> {receta.ingredientes}</p>
            <p><strong>Pasos:</strong> {receta.pasos}</p>
        </div>
      </div>
      <div className="card-buttons">
        <button className="btn-card-edit" onClick={(e) => { e.stopPropagation(); onEdit(receta); }}>Editar</button>
        <button className="btn-card-del" onClick={(e) => { e.stopPropagation(); onDelete(receta.id); }}>Borrar</button>
      </div>
    </div>
  );
};

export default App;
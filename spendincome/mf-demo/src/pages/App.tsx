import React, { useState } from 'react';
import './App.css';

const Ejemplos = () => {
  const [activeChip, setActiveChip] = useState(1);

  return (
    <div style={{ padding: '50px', display: 'flex', flexDirection: 'column', gap: '40px', minHeight: '100vh' }}>

      <h1 className="neo-text-title">Guía de Componentes Neomórficos</h1>

      {/* SECCIÓN 1: Contenedores */}
      <section>
        <h2 style={{ color: 'var(--text-muted)' }}>1. Superficies (Layouts)</h2>
        <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>

          <div className="neo-surface" style={{ width: '300px' }}>
            <h3 className="neo-text-title" style={{ fontSize: '20px' }}>.neo-surface</h3>
            <p style={{ color: 'var(--text-muted)', fontWeight: '600' }}>
              Volumen extruido hacia afuera. Úsalo para tarjetas, modales o contenedores principales.
            </p>
          </div>

          <div className="neo-surface-inset" style={{ width: '300px' }}>
            <h3 className="neo-text-title" style={{ fontSize: '20px' }}>.neo-surface-inset</h3>
            <p style={{ color: 'var(--text-muted)', fontWeight: '600' }}>
              Volumen hundido. Ideal para agrupar listas, vacíos, o como fondo para colocar elementos encima.
            </p>
          </div>

        </div>
      </section>

      {/* SECCIÓN 2: Botones Interactivos */}
      <section>
        <h2 style={{ color: 'var(--text-muted)' }}>2. Botones (Prueba hacer clic)</h2>
        <div className="neo-surface" style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>

          {/* Botón Normal */}
          <button className="neo-btn">
            Botón Secundario
          </button>

          {/* Botón Primario */}
          <button className="neo-btn neo-btn-primary">
            Guardar Cambios
          </button>

          {/* Botón de Ícono */}
          <button className="neo-icon-btn" aria-label="Ajustes">
            {/* Ícono de ejemplo SVG */}

          </button>

        </div>
      </section>

      {/* SECCIÓN 3: Entradas de texto */}
      <section>
        <h2 style={{ color: 'var(--text-muted)' }}>3. Entradas de Texto (Inputs)</h2>
        <div className="neo-surface" style={{ width: '400px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Nombre de usuario</label>
          <input
            type="text"
            className="neo-input"
            placeholder="Escribe aquí para ver el foco neón..."
          />
        </div>
      </section>

      {/* SECCIÓN 4: Elementos de Estado */}
      <section>
        <h2 style={{ color: 'var(--text-muted)' }}>4. Chips / Filtros</h2>
        <div style={{ display: 'flex', gap: '15px' }}>
          {[1, 2, 3].map((num) => (
            <div
              key={num}
              className={`neo-chip ${activeChip === num ? 'active' : ''}`}
              onClick={() => setActiveChip(num)}
            >
              Filtro {num}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
export default Ejemplos;
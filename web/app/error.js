'use client'

import { useEffect } from 'react'

export default function Error({ error, reset }) {
  useEffect(() => {
    // Cuando el cliente tiene caché de un deploy viejo, Next.js lanza este error.
    // La solución es recargar la página para que obtenga el nuevo bundle.
    if (error?.message?.includes('Server Action')) {
      window.location.reload()
    }
  }, [error])

  return (
    <div className="error-state">
      <p className="section-kicker">Error inesperado</p>
      <h1 className="serif-title error-state-title">Algo salió mal</h1>
      <p className="error-state-text">Intenta de nuevo en unos segundos.</p>
      <button type="button" onClick={reset} className="cta-btn-primary error-state-btn">
        Reintentar
      </button>
    </div>
  )
}

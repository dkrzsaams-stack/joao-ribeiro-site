import React, { useState, useEffect } from 'react'
import AdminLogin from './AdminLogin.jsx'
import AdminDashboard from './AdminDashboard.jsx'

const AdminPanel = ({ onClose }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(true) // TEMPORARIAMENTE TRUE PARA TESTES
  const [admin, setAdmin] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Verificar se já existe um token válido
    checkExistingAuth()
  }, [])

  const checkExistingAuth = async () => {
    // DESABILITADO TEMPORARIAMENTE PARA TESTES
    setLoading(false);
    return;
    
    const storedToken = localStorage.getItem('admin_token')
    const storedAdmin = localStorage.getItem('admin_data')

    if (storedToken && storedAdmin) {
      try {
        // Verificar se o token ainda é válido
        const response = await fetch('/api/auth/verify-token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ token: storedToken })
        })

        if (response.ok) {
          const data = await response.json()
          setAdmin(data.admin)
          setToken(storedToken)
          setIsAuthenticated(true)
        } else {
          // Token inválido, limpar storage
          localStorage.removeItem('admin_token')
          localStorage.removeItem('admin_data')
        }
      } catch (error) {
        console.error('Erro ao verificar token:', error)
        localStorage.removeItem('admin_token')
        localStorage.removeItem('admin_data')
      }
    }
    
    setLoading(false)
  }

  const handleLoginSuccess = (adminData, authToken) => {
    setAdmin(adminData)
    setToken(authToken)
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_data')
    setAdmin(null)
    setToken(null)
    setIsAuthenticated(false)
    
    // Se foi fornecido um callback de fechamento, chamá-lo
    if (onClose) {
      onClose()
    }
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Verificando autenticação...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50">
      {isAuthenticated ? (
        <AdminDashboard 
          admin={admin} 
          token={token} 
          onLogout={handleLogout}
        />
      ) : (
        <div className="relative">
          <AdminLogin onLoginSuccess={handleLoginSuccess} />
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white hover:text-gray-300 text-2xl font-bold z-10"
              aria-label="Fechar"
            >
              ×
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default AdminPanel


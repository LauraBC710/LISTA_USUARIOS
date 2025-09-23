import { useEffect, useState, useCallback } from 'react'
import { useAuth } from './context/authContext.jsx'
import SearchInput from './components/Searchinput'
import UserCard from './components/UserCard'
import axios from 'axios'
import ReactModal from 'react-modal'
import { ToastContainer } from 'react-toastify'

export default function App() {
  const [usuarios, setUsuarios] = useState([])
  const [filtrados, setFiltrados] = useState([])

  const [modalAbierto, setModalAbierto] = useState(false)
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null)

  const [loading, setLoading] = useState(false)
  const { logout } = useAuth()

  const API_URL = 'http://localhost:4010'

  const obtenerUsuarios = async () => {
    try {
      const response = await axios.get(`${API_URL}/usuarios`)
      setUsuarios(response.data)
      setFiltrados(response.data)
    } catch (error) {
      console.error('Error al obtener usuarios:', error.message)
    }
  }

  useEffect(() => {
    obtenerUsuarios()
  }, [])

  const filtrarUsuarios = useCallback(
    (query) => {
      setLoading(true)
      const q = query.trim().toLowerCase()

      setTimeout(() => {
        const resultados = usuarios.filter((usuario) =>
          [
            usuario.nombre,
            usuario.apellidos,
            usuario.intereses,
            usuario.perfil,
            usuario.correo,
          ].some((campo) => String(campo).toLowerCase().includes(q))
        )
        setFiltrados(resultados)
        setLoading(false)
      }, 600)
    },
    [usuarios]
  )

  const abrirModal = (usuario) => {
    setUsuarioSeleccionado(usuario)
    setModalAbierto(true)
  }

  const cerrarModal = () => {
    setModalAbierto(false)
    setUsuarioSeleccionado(null)
  }

  return (
    <div className="min-h-screen bg-black text-gold-400 p-6">
      <div>
        <div className="flex justify-end mb-4">
          <button
            onClick={logout}
            className="bg-yellow-500 text-black font-bold rounded-lg p-3 mt-4 hover:bg-yellow-400 transition-colors"
          >
            Cerrar sesión
          </button>
        </div>
        <ToastContainer />
        <h1 className="text-3xl font-extrabold mb-6 text-center text-yellow-400 drop-shadow-lg">
          🔎 Buscador interactivo
        </h1>
        <div className="max-w-md mx-auto mb-6">
          <SearchInput onSearch={filtrarUsuarios} />
        </div>
        {/* Loading spinner */}
        {loading ? (
          <div className="flex justify-center items-center mt-10">
            <div className="w-12 h-12 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {Array.isArray(filtrados) &&
              filtrados.map((usuario) => (
                <UserCard
                  onClick={() => abrirModal(usuario)}
                  key={usuario.id}
                  usuario={usuario}
                />
              ))}
          </div>
        )}
        {/* Modal */}
        <ReactModal
          isOpen={modalAbierto}
          onRequestClose={cerrarModal}
          className="bg-neutral-900 p-6 rounded-2xl shadow-2xl max-w-md mx-auto mt-20 relative outline-none border border-yellow-600"
          overlayClassName="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-start z-50"
        >
          <button
            onClick={cerrarModal}
            className="absolute top-2 right-2 text-yellow-500 hover:text-yellow-300 text-xl"
          >
            ✖
          </button>
          {usuarioSeleccionado && (
            <div className="text-center mt-6 text-gray-200">
              <img
                className="w-24 h-24 object-cover rounded-full mx-auto mb-4 ring-4 ring-yellow-600"
                src={usuarioSeleccionado.foto}
                alt={usuarioSeleccionado.nombre}
              />
              <h2 className="text-2xl font-bold mb-3 text-yellow-400">
                {usuarioSeleccionado.nombre} {usuarioSeleccionado.apellidos}
              </h2>
              <p>
                <strong className="text-yellow-500">Ocupación:</strong>{' '}
                {usuarioSeleccionado.ocupacion}
              </p>
              <p>
                <strong className="text-yellow-500">Perfil:</strong>{' '}
                {usuarioSeleccionado.perfil}
              </p>
              <p>
                <strong className="text-yellow-500">Correo:</strong>{' '}
                {usuarioSeleccionado.correo}
              </p>
              <p>
                <strong className="text-yellow-500">Intereses:</strong>{' '}
                {usuarioSeleccionado.intereses}
              </p>
            </div>
          )}
        </ReactModal>
      </div>
    </div>
  )
}

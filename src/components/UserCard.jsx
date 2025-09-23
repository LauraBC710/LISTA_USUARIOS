export default function UserCard({ usuario, onClick }) {
  return (
    <div
      onClick={onClick}
      className="p-4 bg-neutral-900 shadow-md rounded-xl hover:shadow-yellow-400/40 hover:scale-105 transition-transform duration-300 cursor-pointer text-center border border-yellow-600"
    >
      <img
        className="w-24 h-24 object-cover rounded-full mx-auto mb-3 ring-2 ring-yellow-500"
        src={usuario.foto}
        alt={usuario.nombre}
      />
      <h3 className="font-bold mt-2 text-yellow-400">
        {usuario.nombre} {usuario.apellidos}
      </h3>
      <p className="text-yellow-300">{usuario.ocupacion}</p>
      <p className="text-gray-400">{usuario.perfil}</p>
      <p className="text-xs text-yellow-600 mt-2">{usuario.correo}</p>
    </div>
  )
}

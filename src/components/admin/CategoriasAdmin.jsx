import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { CategoriaRepository } from '../../repositories';

export default function CategoriasAdmin() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [categoriaEditar, setCategoriaEditar] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    imagen: '',
    activa: true
  });

  const categoriaRepo = new CategoriaRepository();

  useEffect(() => {
    cargarCategorias();
  }, []);

  const cargarCategorias = async () => {
    try {
      const cats = await categoriaRepo.getAll();
      setCategorias(cats);
    } catch (error) {
      console.error('Error:', error);
      alert('Error al cargar categorías');
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Estás seguro de eliminar esta categoría?')) return;
    
    try {
      await categoriaRepo.delete(id);
      alert('✅ Categoría eliminada correctamente');
      cargarCategorias();
    } catch (error) {
      alert('❌ ' + (error.message || 'Error al eliminar categoría'));
    }
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    
    try {
      if (categoriaEditar) {
        await categoriaRepo.update(categoriaEditar.id, formData);
        alert('✅ Categoría actualizada correctamente');
      } else {
        await categoriaRepo.create(formData);
        alert('✅ Categoría creada correctamente');
      }
      
      setModalAbierto(false);
      resetForm();
      cargarCategorias();
    } catch (error) {
      alert('❌ ' + (error.message || 'Error al guardar categoría'));
    }
  };

  const abrirModal = (categoria = null) => {
    if (categoria) {
      setCategoriaEditar(categoria);
      setFormData({
        nombre: categoria.nombre,
        descripcion: categoria.descripcion || '',
        imagen: categoria.imagen || '',
        activa: categoria.activa
      });
    } else {
      resetForm();
    }
    setModalAbierto(true);
  };

  const resetForm = () => {
    setCategoriaEditar(null);
    setFormData({
      nombre: '',
      descripcion: '',
      imagen: '',
      activa: true
    });
  };

  if (loading) {
    return <div className="text-center py-8">Cargando categorías...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Gestión de Categorías</h2>
          <p className="text-gray-600">{categorias.length} categorías registradas</p>
        </div>
        <Button
          onClick={() => abrirModal()}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Nueva Categoría
        </Button>
      </div>

      {/* Grid de categorías */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categorias.map((categoria) => (
          <div key={categoria.id} className="bg-white rounded-lg shadow overflow-hidden">
            <div className="h-48 overflow-hidden">
              <img
                src={categoria.imagen}
                alt={categoria.nombre}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-gray-800">{categoria.nombre}</h3>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  categoria.activa
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {categoria.activa ? 'Activa' : 'Inactiva'}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-4">{categoria.descripcion}</p>
              
              <div className="flex gap-2">
                <button
                  onClick={() => abrirModal(categoria)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-blue-600 hover:bg-blue-50 rounded"
                >
                  <Edit2 className="w-4 h-4" />
                  Editar
                </button>
                <button
                  onClick={() => handleEliminar(categoria.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalAbierto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-xl font-bold">
                {categoriaEditar ? 'Editar Categoría' : 'Nueva Categoría'}
              </h3>
              <button
                onClick={() => {
                  setModalAbierto(false);
                  resetForm();
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleGuardar} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre *
                </label>
                <Input
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  required
                  placeholder="Nombre de la categoría"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Descripción de la categoría"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL de Imagen *
                </label>
                <Input
                  value={formData.imagen}
                  onChange={(e) => setFormData({ ...formData, imagen: e.target.value })}
                  required
                  placeholder="https://..."
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.activa}
                  onChange={(e) => setFormData({ ...formData, activa: e.target.checked })}
                  className="w-4 h-4 text-purple-600 rounded"
                />
                <label className="ml-2 text-sm text-gray-700">
                  Categoría activa
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setModalAbierto(false);
                    resetForm();
                  }}
                >
                  Cancelar
                </Button>
                <Button type="submit">
                  Guardar
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

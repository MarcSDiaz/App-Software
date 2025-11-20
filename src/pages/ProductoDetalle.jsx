import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Plus, Minus } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { formatCurrency } from '../utils/formatters';
import { ProductoRepository } from '../repositories/ProductoRepository';

export default function ProductoDetalle({ carritoService }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cantidad, setCantidad] = useState(1);
  const [tallaSeleccionada, setTallaSeleccionada] = useState('');
  const [colorSeleccionado, setColorSeleccionado] = useState('');

  const productoRepo = new ProductoRepository();

  useEffect(() => {
    cargarProducto();
  }, [id]);

  const cargarProducto = async () => {
    try {
      setLoading(true);
      const data = await productoRepo.getById(id);
      setProducto(data);
      
      // Seleccionar talla y color por defecto
      if (data.talla) setTallaSeleccionada(data.talla);
      if (data.color) setColorSeleccionado(data.color);
    } catch (error) {
      console.error('Error al cargar producto:', error);
      alert('Error al cargar el producto');
    } finally {
      setLoading(false);
    }
  };

  const handleAgregarCarrito = () => {
    if (!producto) return;

    try {
      carritoService.agregarProducto(
        producto,
        cantidad,
        tallaSeleccionada,
        colorSeleccionado
      );
      alert(`${producto.nombre} agregado al carrito`);
    } catch (error) {
      alert(error.message || 'Error al agregar al carrito');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-12">Cargando producto...</div>
      </div>
    );
  }

  if (!producto) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-xl text-gray-600 mb-4">Producto no encontrado</p>
          <Button onClick={() => navigate('/catalogo')}>
            Volver al catálogo
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Botón volver */}
      <Button
        variant="ghost"
        className="mb-6"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </Button>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Imagen del producto */}
        <div className="space-y-4">
          <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
            <img
              src={producto.imagen || '/placeholder-product.jpg'}
              alt={producto.nombre}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Información del producto */}
        <div className="space-y-6">
          {/* Título y precio */}
          <div>
            <h1 className="text-3xl font-bold mb-2">{producto.nombre}</h1>
            {producto.marca && (
              <p className="text-gray-600 mb-4">Marca: {producto.marca}</p>
            )}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-purple-600">
                {formatCurrency(producto.precio)}
              </span>
              {producto.precioOriginal && producto.precioOriginal > producto.precio && (
                <span className="text-xl text-gray-400 line-through">
                  {formatCurrency(producto.precioOriginal)}
                </span>
              )}
            </div>
          </div>

          {/* Descripción */}
          <div>
            <h3 className="font-semibold text-lg mb-2">Descripción</h3>
            <p className="text-gray-700 leading-relaxed">{producto.descripcion}</p>
          </div>

          {/* Categoría */}
          {producto.categoriaNombre && (
            <div>
              <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                {producto.categoriaNombre}
              </span>
            </div>
          )}

          {/* Talla */}
          {producto.talla && (
            <div>
              <label className="block font-semibold mb-2">Talla</label>
              <div className="flex gap-2">
                <Button
                  variant={tallaSeleccionada === producto.talla ? 'default' : 'outline'}
                  onClick={() => setTallaSeleccionada(producto.talla)}
                >
                  {producto.talla}
                </Button>
              </div>
            </div>
          )}

          {/* Color */}
          {producto.color && (
            <div>
              <label className="block font-semibold mb-2">Color</label>
              <div className="flex gap-2">
                <Button
                  variant={colorSeleccionado === producto.color ? 'default' : 'outline'}
                  onClick={() => setColorSeleccionado(producto.color)}
                >
                  {producto.color}
                </Button>
              </div>
            </div>
          )}

          {/* Stock */}
          <div>
            <p className="text-sm text-gray-600">
              {producto.stock > 0 ? (
                <span className="text-green-600">
                  ✓ En stock ({producto.stock} disponibles)
                </span>
              ) : (
                <span className="text-red-600">✗ Sin stock</span>
              )}
            </p>
          </div>

          {/* Cantidad */}
          <div>
            <label className="block font-semibold mb-2">Cantidad</label>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                disabled={cantidad <= 1}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="text-xl font-semibold w-12 text-center">
                {cantidad}
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCantidad(Math.min(producto.stock, cantidad + 1))}
                disabled={cantidad >= producto.stock}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Botón agregar al carrito */}
          <Button
            className="w-full py-6 text-lg"
            onClick={handleAgregarCarrito}
            disabled={!producto.disponible || producto.stock === 0}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            Agregar al Carrito
          </Button>
        </div>
      </div>
    </div>
  );
}

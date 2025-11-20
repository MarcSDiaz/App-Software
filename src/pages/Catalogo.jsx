import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/ProductCard';
import { CatalogoService } from '../services/CatalogoService';

export default function Catalogo({ carritoService }) {
  const navigate = useNavigate();
  const catalogoService = new CatalogoService();

  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoria, setSelectedCategoria] = useState(null);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const data = await catalogoService.getCatalogoCompleto();
      setCategorias(data.categorias);
      setProductos(await catalogoService.buscarProductos(''));
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    setLoading(true);
    try {
      const resultados = await catalogoService.buscarProductos(searchTerm);
      setProductos(resultados);
    } catch (error) {
      console.error('Error en búsqueda:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoriaFilter = async (categoriaId) => {
    setSelectedCategoria(categoriaId);
    setLoading(true);
    try {
      if (categoriaId) {
        const data = await catalogoService.getProductosPorCategoria(categoriaId);
        setProductos(data.productos);
      } else {
        const resultados = await catalogoService.buscarProductos('');
        setProductos(resultados);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (producto) => {
    try {
      console.log('📦 Agregando producto:', producto);
      carritoService.agregarProducto(producto);
      const carritoActual = carritoService.getCarrito();
      console.log('🛒 Carrito actualizado:', carritoActual);
      console.log('📊 Items en carrito:', carritoActual.items.length);
      alert(`✅ Producto agregado al carrito\nTotal items: ${carritoActual.getCantidadTotal()}`);
    } catch (error) {
      console.error('❌ Error al agregar:', error);
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Catálogo de Productos</h1>

        {/* Search Bar */}
        <div className="mb-8 flex gap-4">
          <div className="flex-1 flex gap-2">
            <Input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1"
            />
            <Button onClick={handleSearch}>
              <Search className="h-4 w-4 mr-2" />
              Buscar
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5" />
            <span className="font-semibold">Categorías:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategoria === null ? "default" : "outline"}
              onClick={() => handleCategoriaFilter(null)}
            >
              Todas
            </Button>
            {categorias.map((categoria) => (
              <Button
                key={categoria.id}
                variant={selectedCategoria === categoria.id ? "default" : "outline"}
                onClick={() => handleCategoriaFilter(categoria.id)}
              >
                {categoria.nombre}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">Cargando productos...</div>
        ) : productos.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            No se encontraron productos
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {productos.map((producto) => (
              <ProductCard
                key={producto.id}
                producto={producto}
                onAddToCart={() => handleAddToCart(producto)}
                onViewDetails={() => navigate(`/producto/${producto.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShoppingBag, TrendingUp, Shield, Truck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/ProductCard';
import { CatalogoService } from '../services/CatalogoService';

export default function Home({ carritoService }) {
  const navigate = useNavigate();
  const catalogoService = new CatalogoService();

  const [categorias, setCategorias] = useState([]);
  const [productosDestacados, setProductosDestacados] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const data = await catalogoService.getCatalogoCompleto();
      setCategorias(data.categorias.slice(0, 4));
      setProductosDestacados(data.productosDestacados.slice(0, 4));
    } catch (error) {
      console.error('Error al cargar datos:', error);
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
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">
              Bienvenido a Ropafy
            </h1>
            <p className="text-xl mb-8 text-slate-200">
              Descubre las últimas tendencias en moda. Compra ropa de calidad con los mejores precios y envío gratis.
            </p>
            <div className="flex gap-4">
              <Link to="/catalogo">
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                  Ver Catálogo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/categorias">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
                  Explorar Categorías
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 text-white rounded-full mb-4">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Envío Gratis</h3>
              <p className="text-slate-600">En compras mayores a $500</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 text-white rounded-full mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Compra Segura</h3>
              <p className="text-slate-600">Protección de datos garantizada</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-900 text-white rounded-full mb-4">
                <TrendingUp className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Mejores Precios</h3>
              <p className="text-slate-600">Ofertas y descuentos exclusivos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categorías */}
      {categorias.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold">Compra por Categoría</h2>
              <Link to="/categorias">
                <Button variant="ghost">Ver todas <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
              {categorias.map((categoria) => (
                <Link 
                  key={categoria.id} 
                  to={`/categoria/${categoria.id}`}
                  className="group"
                >
                  <div className="aspect-square rounded-lg overflow-hidden bg-slate-100 mb-3 shadow-sm hover:shadow-md transition-shadow">
                    <img
                      src={categoria.imagen || '/placeholder-category.jpg'}
                      alt={categoria.nombre}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-semibold text-center group-hover:text-blue-600 transition-colors text-sm md:text-base">
                    {categoria.nombre}
                  </h3>
                  {categoria.descripcion && (
                    <p className="text-xs text-slate-500 text-center mt-1 line-clamp-2">
                      {categoria.descripcion}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Productos Destacados */}
      {productosDestacados.length > 0 && (
        <section className="py-16 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold">Productos Destacados</h2>
              <Link to="/catalogo">
                <Button variant="ghost">Ver todos <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {productosDestacados.map((producto) => (
                <ProductCard
                  key={producto.id}
                  producto={producto}
                  onAddToCart={() => handleAddToCart(producto)}
                  onViewDetails={() => navigate(`/producto/${producto.id}`)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <ShoppingBag className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">¿Listo para renovar tu guardarropa?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Explora nuestra colección completa y encuentra tu estilo perfecto
          </p>
          <Link to="/catalogo">
            <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
              Ir al Catálogo
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

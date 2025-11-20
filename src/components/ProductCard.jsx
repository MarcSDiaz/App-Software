import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardFooter } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { formatCurrency } from '../utils/formatters';

export function ProductCard({ producto, onAddToCart, onViewDetails }) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      <div onClick={onViewDetails}>
        <div className="aspect-square overflow-hidden bg-slate-100">
          <img
            src={producto.imagen || '/placeholder-product.jpg'}
            alt={producto.nombre}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-1 line-clamp-1">{producto.nombre}</h3>
          <p className="text-sm text-slate-500 mb-2">{producto.categoriaNombre}</p>
          
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-slate-900">
                {formatCurrency(producto.precio)}
              </div>
              {producto.tieneDescuento() && (
                <div className="text-sm text-slate-500 line-through">
                  {formatCurrency(producto.precioOriginal)}
                </div>
              )}
            </div>
            {producto.tieneDescuento() && (
              <Badge variant="destructive">
                -{producto.getDescuento()}%
              </Badge>
            )}
          </div>

          {!producto.hayStock() && (
            <Badge variant="secondary" className="mt-2">
              Agotado
            </Badge>
          )}
        </CardContent>
      </div>
      
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full" 
          onClick={onAddToCart}
          disabled={!producto || !producto.id || !producto.hayStock()}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          {!producto || !producto.id ? 'Cargando...' : 'Agregar al Carrito'}
        </Button>
      </CardFooter>
    </Card>
  );
}

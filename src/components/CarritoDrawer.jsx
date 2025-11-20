import React from 'react';
import { X, Trash2, Plus, Minus } from 'lucide-react';
import { Button } from './ui/Button';
import { formatCurrency } from '../utils/formatters';

export function CarritoDrawer({ isOpen, onClose, carrito, onUpdateCantidad, onRemoveItem, onCheckout }) {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-full md:w-96 bg-white shadow-xl z-50 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-xl font-bold">Carrito de Compras</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {carrito.items.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              Tu carrito está vacío
            </div>
          ) : (
            <div className="space-y-4">
              {carrito.items.map((item) => {
                // Validar que el producto existe
                if (!item.producto || !item.producto.id) {
                  return null;
                }
                
                return (
                  <div key={item.key} className="flex gap-4 pb-4 border-b">
                    <img
                      src={item.producto.imagen || '/placeholder-product.jpg'}
                      alt={item.producto.nombre || 'Producto'}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">{item.producto.nombre || 'Producto sin nombre'}</h3>
                      <p className="text-xs text-slate-500">
                        {item.talla && `Talla: ${item.talla} `}
                        {item.color && `Color: ${item.color}`}
                      </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-6 w-6"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onUpdateCantidad(item.producto.id, item.cantidad - 1, item.talla, item.color);
                          }}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-medium">{item.cantidad}</span>
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-6 w-6"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onUpdateCantidad(item.producto.id, item.cantidad + 1, item.talla, item.color);
                          }}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-6 w-6 text-red-500 hover:text-red-700 hover:bg-red-50"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onRemoveItem(item.producto.id, item.talla, item.color);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="font-semibold mt-1">
                      {formatCurrency(item.subtotal)}
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {carrito.items.length > 0 && (
          <div className="border-t p-4 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>{formatCurrency(carrito.subtotal)}</span>
              </div>
              {carrito.descuento > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Descuento:</span>
                  <span>-{formatCurrency(carrito.descuento)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span>{formatCurrency(carrito.getTotal())}</span>
              </div>
            </div>
            <Button className="w-full" onClick={onCheckout}>
              Proceder al Pago
            </Button>
          </div>
        )}
      </div>
    </>
  );
}

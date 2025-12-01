import React from 'react';
import { CartItem } from '../types';
import { X, Trash2, CreditCard, ShoppingBag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onRemove, onCheckout }) => {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className={`fixed inset-0 z-[60] overflow-hidden ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      <div className="absolute inset-0 overflow-hidden">
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`} 
          onClick={onClose}
        />

        <div className={`pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 transform transition-transform duration-500 sm:duration-700 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="pointer-events-auto w-screen max-w-md">
            <div className="flex h-full flex-col overflow-y-scroll bg-slate-800 shadow-xl border-l border-slate-700">
              
              <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                <div className="flex items-start justify-between">
                  <h2 className="text-lg font-medium text-white flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-blue-500" />
                    Your Cart
                  </h2>
                  <div className="ml-3 flex h-7 items-center">
                    <button type="button" className="-m-2 p-2 text-slate-400 hover:text-white" onClick={onClose}>
                      <span className="sr-only">Close panel</span>
                      <X className="h-6 w-6" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="mt-8">
                  {items.length === 0 ? (
                    <div className="text-center py-10">
                      <p className="text-slate-400 mb-4">Your cart is empty.</p>
                      <button onClick={onClose} className="text-blue-400 hover:text-blue-300 font-medium">
                        Continue Browsing
                      </button>
                    </div>
                  ) : (
                    <div className="flow-root">
                      <ul className="-my-6 divide-y divide-slate-700">
                        {items.map((item) => (
                          <li key={item.cartId} className="flex py-6">
                            <div className="h-24 w-16 flex-shrink-0 overflow-hidden rounded-md border border-slate-600">
                              <img src={item.imageUrl} alt={item.title} className="h-full w-full object-cover object-center" />
                            </div>

                            <div className="ml-4 flex flex-1 flex-col">
                              <div>
                                <div className="flex justify-between text-base font-medium text-white">
                                  <h3>{item.title}</h3>
                                  <p className="ml-4">${item.price.toFixed(2)}</p>
                                </div>
                                <p className="mt-1 text-sm text-slate-400">{item.genre}</p>
                              </div>
                              <div className="flex flex-1 items-end justify-between text-sm">
                                <p className="text-slate-500">7 Day Rental</p>

                                <button
                                  type="button"
                                  onClick={() => onRemove(item.cartId)}
                                  className="font-medium text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" /> Remove
                                </button>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {items.length > 0 && (
                <div className="border-t border-slate-700 px-4 py-6 sm:px-6 bg-slate-900/50">
                  <div className="flex justify-between text-base font-medium text-white">
                    <p>Subtotal</p>
                    <p>${total.toFixed(2)}</p>
                  </div>
                  <p className="mt-0.5 text-sm text-slate-400">Taxes and digital fees calculated at checkout.</p>
                  <div className="mt-6">
                    <button
                      onClick={onCheckout}
                      className="flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-blue-700 w-full transition-all hover:shadow-lg hover:shadow-blue-600/30"
                    >
                      <CreditCard className="w-5 h-5 mr-2" />
                      Checkout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Game } from '../types';
import { X, Star, Calendar, ShieldCheck, Gamepad } from 'lucide-react';

interface GameModalProps {
  game: Game | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (game: Game) => void;
}

export const GameModal: React.FC<GameModalProps> = ({ game, isOpen, onClose, onAddToCart }) => {
  if (!isOpen || !game) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div 
          className="fixed inset-0 bg-slate-900/90 transition-opacity backdrop-blur-sm" 
          aria-hidden="true"
          onClick={onClose}
        ></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="relative inline-block align-bottom bg-slate-800 rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full border border-slate-700">
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="h-64 md:h-full bg-slate-900 relative">
               <img 
                 src={game.imageUrl} 
                 alt={game.title} 
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-800 to-transparent md:bg-gradient-to-r"></div>
            </div>

            <div className="p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                   <span className="px-2 py-1 bg-blue-900/50 text-blue-200 text-xs font-semibold rounded uppercase tracking-wider border border-blue-800">
                     {game.genre}
                   </span>
                   <span className="flex items-center text-yellow-400 text-xs font-bold gap-1">
                     <Star className="w-3 h-3 fill-current" /> {game.rating}
                   </span>
                </div>
                
                <h2 className="text-3xl font-extrabold text-white mb-2">{game.title}</h2>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  {game.description}
                </p>

                <div className="space-y-3 mb-6">
                  {game.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-slate-300">
                      <Gamepad className="w-4 h-4 mr-2 text-blue-500" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4 p-4 bg-slate-700/50 rounded-xl border border-slate-700">
                  <div className="flex flex-col">
                    <span className="text-sm text-slate-400">Weekly Rate</span>
                    <span className="text-2xl font-bold text-white">${game.price.toFixed(2)}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-green-400 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Instant Delivery
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> 7 Days Access
                    </span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    onAddToCart(game);
                    onClose();
                  }}
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/25 transition-all transform active:scale-95 flex items-center justify-center gap-2"
                >
                  Rent Digital Copy
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

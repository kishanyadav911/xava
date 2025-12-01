import React from 'react';
import { Game } from '../types';
import { Star, Plus } from 'lucide-react';

interface GameCardProps {
  game: Game;
  onOpen: (game: Game) => void;
  onAdd: (game: Game) => void;
}

export const GameCard: React.FC<GameCardProps> = ({ game, onOpen, onAdd }) => {
  return (
    <div className="group relative bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:shadow-blue-500/20 hover:-translate-y-1">
      {/* Image Container */}
      <div className="aspect-[2/3] w-full overflow-hidden bg-slate-900 cursor-pointer" onClick={() => onOpen(game)}>
        <img
          src={game.imageUrl}
          alt={game.title}
          className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
        <div className="absolute bottom-2 left-2 right-2 flex justify-between items-end">
           <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-900 text-blue-100">
            {game.genre}
          </span>
          <div className="flex items-center bg-black/50 px-2 py-1 rounded backdrop-blur-sm">
            <Star className="w-3 h-3 text-yellow-400 mr-1 fill-yellow-400" />
            <span className="text-xs text-white font-bold">{game.rating}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-1 truncate cursor-pointer hover:text-blue-400" onClick={() => onOpen(game)}>
          {game.title}
        </h3>
        <p className="text-sm text-slate-400 mb-3">{game.releaseYear}</p>
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400">Weekly Rent</span>
            <span className="text-xl font-bold text-white">${game.price.toFixed(2)}</span>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAdd(game);
            }}
            className="p-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 transition-all active:scale-95"
            title="Add to Cart"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

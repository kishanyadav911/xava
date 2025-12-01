import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GameCard } from './components/GameCard';
import { GameModal } from './components/GameModal';
import { CartDrawer } from './components/CartDrawer';
import { AIAssistant } from './components/AIAssistant';
import { GAMES } from './constants';
import { Game, CartItem, View } from './types';
import { CheckCircle } from 'lucide-react';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [currentView, setCurrentView] = useState<View>(View.HOME);

  // Filter games based on search
  const filteredGames = useMemo(() => {
    const lowerSearch = searchTerm.toLowerCase();
    return GAMES.filter(game => 
      game.title.toLowerCase().includes(lowerSearch) || 
      game.genre.toLowerCase().includes(lowerSearch)
    );
  }, [searchTerm]);

  // Cart actions
  const addToCart = (game: Game) => {
    const newItem: CartItem = { ...game, cartId: `${game.id}-${Date.now()}` };
    setCartItems(prev => [...prev, newItem]);
    setIsCartOpen(true);
  };

  const removeFromCart = (cartId: string) => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setCurrentView(View.CHECKOUT);
  };

  const handleReturnHome = () => {
    setCartItems([]); // Clear cart after "payment"
    setCurrentView(View.HOME);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-blue-500 selection:text-white">
      <Navbar 
        cartCount={cartItems.length}
        onCartClick={() => setIsCartOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onLogoClick={() => setCurrentView(View.HOME)}
      />

      {currentView === View.HOME && (
        <>
          <Hero />
          
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="games">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
                Trending Now
              </h2>
              <span className="text-slate-400 text-sm">{filteredGames.length} games available</span>
            </div>
            
            {filteredGames.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredGames.map(game => (
                  <GameCard 
                    key={game.id} 
                    game={game} 
                    onOpen={setSelectedGame}
                    onAdd={addToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-slate-800/50 rounded-2xl border border-dashed border-slate-700">
                <p className="text-xl text-slate-400">No games found matching "{searchTerm}"</p>
                <button 
                  onClick={() => setSearchTerm('')}
                  className="mt-4 text-blue-500 hover:text-blue-400 font-medium"
                >
                  Clear Search
                </button>
              </div>
            )}
          </main>
        </>
      )}

      {currentView === View.CHECKOUT && (
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <div className="bg-slate-800 p-8 rounded-3xl shadow-2xl border border-slate-700">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Rental Confirmed!</h2>
            <p className="text-slate-300 mb-8 text-lg">
              Your digital keys have been sent to your email. You can start downloading your games immediately.
            </p>
            <div className="bg-slate-900 p-6 rounded-xl mb-8 text-left">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Order Summary</h3>
              {cartItems.map(item => (
                <div key={item.cartId} className="flex justify-between py-2 border-b border-slate-800 last:border-0">
                  <span>{item.title}</span>
                  <span className="font-mono">${item.price.toFixed(2)}</span>
                </div>
              ))}
              <div className="flex justify-between mt-4 pt-4 border-t border-slate-700 font-bold text-lg">
                <span>Total Paid</span>
                <span>${cartItems.reduce((acc, item) => acc + item.price, 0).toFixed(2)}</span>
              </div>
            </div>
            <button 
              onClick={handleReturnHome}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all hover:scale-105"
            >
              Rent More Games
            </button>
          </div>
        </div>
      )}

      {/* Overlays */}
      <GameModal 
        game={selectedGame} 
        isOpen={!!selectedGame} 
        onClose={() => setSelectedGame(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      <AIAssistant availableGames={GAMES} />
    </div>
  );
};

export default App;

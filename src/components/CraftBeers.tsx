import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Minus } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { useCart } from '@/contexts/CartContext';
import { craftBeers, BEER_CATEGORY, beerUnitPrice } from '@/data/craftBeers';
import logo from '@/assets/schazttek-logo.jpg';
import img8889 from '@/assets/cerveza-88-89.jpg';
import imgAve from '@/assets/cerveza-ave-paraiso.jpg';
import imgDemvox from '@/assets/cerveza-demvox.jpg';

const images: Record<string, string> = {
  'cerveza-88-89': img8889,
  'cerveza-ave-paraiso': imgAve,
  'cerveza-demvox': imgDemvox,
};

const tiers = [
  { label: '1 a 5', price: 75 },
  { label: '6 a 11', price: 70 },
  { label: '12 o más', price: 65 },
];

const CraftBeers: React.FC = () => {
  const { extrasCart, addExtraToCart, updateExtraQuantity } = useCart();
  const totalBeers = extrasCart.filter(i => i.category === BEER_CATEGORY).reduce((t, i) => t + i.quantity, 0);
  const unit = beerUnitPrice(totalBeers);
  const toNext = totalBeers < 6 ? 6 - totalBeers : totalBeers < 12 ? 12 - totalBeers : 0;

  const add = (id: string, name: string, style: string) => {
    addExtraToCart({ id, name: `Cerveza ${name}`, variantLabel: `${style} · 355 ml`, price: beerUnitPrice(totalBeers + 1), category: BEER_CATEGORY, emoji: '🍺' });
    toast({ title: `¡${name} agregada!`, description: `Ahora pagas $${beerUnitPrice(totalBeers + 1)} por cerveza`, duration: 2000 });
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6">
      <Card className="overflow-hidden shadow-xl border-border">
        <div className="bg-foreground text-background p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
          <img src={logo} alt="Logo de Cervecería Schazttek" width={240} height={240} loading="lazy" decoding="async" className="w-24 h-24 md:w-28 md:h-28 rounded-full shrink-0" />
          <div className="text-center md:text-left flex-1">
            <Badge className="mb-2 bg-primary text-primary-foreground">🇲🇽 100% mexicana</Badge>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Cervezas Artesanales</h2>
            <p className="opacity-80 mt-1">Cervecería Schazttek · Hecha en México desde 2014</p>
          </div>
          <div className="grid grid-cols-3 gap-2 w-full md:w-auto">
            {tiers.map(t => (
              <div key={t.label} className={`rounded-xl px-3 py-2 text-center border transition-colors ${unit === t.price && totalBeers > 0 ? 'bg-primary text-primary-foreground border-primary' : 'border-background/30'}`}>
                <p className="text-xl md:text-2xl font-extrabold">${t.price}</p>
                <p className="text-xs opacity-80">{t.label} pzas</p>
              </div>
            ))}
          </div>
        </div>

        {totalBeers > 0 && (
          <div className="bg-muted px-6 py-3 text-center text-sm font-medium">
            🍺 {totalBeers} en tu carrito a <b>${unit}</b> c/u
            {toNext > 0 && <> · agrega {toNext} más y paga ${beerUnitPrice(totalBeers + toNext)} c/u</>}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-5 md:p-8">
          {craftBeers.map(b => {
            const qty = extrasCart.find(i => i.id === b.id)?.quantity ?? 0;
            return (
              <div key={b.id} className="rounded-2xl border border-border overflow-hidden flex flex-col bg-background hover:shadow-lg transition-shadow">
                <img src={images[b.id]} alt={`Cerveza ${b.name} ${b.style}`} width={700} height={872} loading="lazy" decoding="async" className="w-full aspect-[4/5] object-cover" />
                <div className="p-5 flex flex-col flex-1">
                  <div className="h-1.5 w-12 rounded-full mb-3" style={{ background: `hsl(${b.accent})` }} />
                  <h3 className="text-2xl font-extrabold">{b.name}</h3>
                  <p className="text-muted-foreground font-medium">{b.style} · {b.abv} Alc. vol.</p>
                  <ul className="mt-3 space-y-1 text-sm flex-1">
                    {b.notes.map(n => <li key={n}>• {n}</li>)}
                  </ul>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-2xl font-extrabold text-primary">${qty > 0 ? unit : beerUnitPrice(totalBeers + 1)}</span>
                    {qty === 0 ? (
                      <Button onClick={() => add(b.id, b.name, b.style)} className="rounded-full" aria-label={`Agregar ${b.name}`}>
                        <Plus size={18} className="mr-1" /> Agregar
                      </Button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Button size="icon" variant="outline" className="rounded-full" onClick={() => updateExtraQuantity(b.id, qty - 1)} aria-label={`Quitar una ${b.name}`}><Minus size={16} /></Button>
                        <span className="w-8 text-center font-bold text-lg">{qty}</span>
                        <Button size="icon" className="rounded-full" onClick={() => add(b.id, b.name, b.style)} aria-label={`Agregar otra ${b.name}`}><Plus size={16} /></Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="px-6 pb-5 text-xs text-muted-foreground text-center">Puedes combinar estilos: el precio aplica al total de cervezas. Venta exclusiva a mayores de 18 años.</p>
      </Card>
    </div>
  );
};

export default CraftBeers;

import React from 'react';
import { Clock, Plus } from 'lucide-react';
import { COMBO_OFFERS, type ComboOffer } from '../data/menu';
import { useCart } from '../context/CartContext';
import { HexButton, ScallopDivider, VegBadge } from '../components/DesiPrimitives';

export const CombosPage: React.FC = () => {
  const { addToCart, openCart } = useCart();

  const handleAddCombo = (combo: ComboOffer) => {
    addToCart({
      id: combo.id,
      name: combo.title,
      image: combo.image,
      isVeg: combo.isVeg,
      portionLabel: combo.serves,
      styleLabel: 'Combo Offer',
      unitPrice: combo.price,
      quantity: 1,
      isCombo: true,
    });
    openCart();
  };

  return (
    <div className="bg-[#FFF4DF] text-[#191512]">
      {/* Banner */}
      <section className="bg-[#D92720] text-[#FFF4DF] py-12 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#FFC928] mb-2">
              Curated Combos & Real Value Deals
            </div>
            <h1 className="font-poster uppercase text-4xl sm:text-6xl lg:text-7xl leading-none">
              Deal Aisi, <span className="street-sign-heading">Mood Ban Jaaye!</span>
            </h1>
            <p className="font-hindi text-xl sm:text-2xl text-[#FFC928] mt-3">
              कॉम्बो धमाका — कम दाम में दोगुना बवाल!
            </p>
          </div>
          <p className="font-body text-sm sm:text-base text-[#FFF4DF]/90 max-w-md">
            Verified street-food combinations pairing our signature kathi rolls, bamboo-steamed momos, and high-flame wok classics.
          </p>
        </div>
      </section>

      <ScallopDivider topColor="#D92720" bottomColor="#FFF4DF" />

      {/* 4 Combos Grid */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {COMBO_OFFERS.map((combo) => {
            const savings = combo.originalPrice - combo.price;
            return (
              <article
                key={combo.id}
                className="bg-[#FFF9EE] desi-editorial-card overflow-hidden flex flex-col sm:flex-row"
              >
                <div className="relative sm:w-56 aspect-[4/3] sm:aspect-auto shrink-0 border-b-2 sm:border-b-0 sm:border-r-2 border-[#191512] bg-[#191512]">
                  <img
                    src={combo.image}
                    alt={combo.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#FFC928] text-[#191512] border border-[#191512] font-display font-extrabold text-[11px] uppercase">
                    Save ₹{savings}
                  </span>
                  <div className="absolute bottom-3 left-3">
                    <VegBadge isVeg={combo.isVeg} size="md" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-display font-extrabold uppercase tracking-wider text-[#164B35]">
                      <span>{combo.badge}</span>
                      <span>•</span>
                      <span>{combo.serves}</span>
                    </div>

                    <h2 className="font-poster uppercase text-2xl leading-snug mt-1.5">
                      {combo.title}
                    </h2>

                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D92720] mt-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{combo.scheduleTag}</span>
                    </div>

                    <p className="font-body text-sm text-[#191512]/80 mt-2.5 leading-relaxed">
                      {combo.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#191512]/15">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-poster text-3xl text-[#D92720]">₹{combo.price}</span>
                      <span className="text-base line-through text-[#191512]/50 font-semibold">
                        ₹{combo.originalPrice}
                      </span>
                    </div>

                    <HexButton
                      variant="yellow"
                      size="sm"
                      onClick={() => handleAddCombo(combo)}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Grab Deal
                    </HexButton>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

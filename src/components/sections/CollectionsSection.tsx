import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';

export default function CollectionsSection() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const collections = [
    {
      id: 1,
      titleAr: "مجموعة العطور الشرقية",
      titleEn: "Oriental Collection",
      image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop",
      colSpan: "col-span-1 md:col-span-2 lg:col-span-2",
      rowSpan: "row-span-2"
    },
    {
      id: 2,
      titleAr: "الروائح الزهرية",
      titleEn: "Floral Scents",
      image: "https://images.unsplash.com/photo-1519669011783-4eaa95fa1b7d?q=80&w=800&auto=format&fit=crop",
      colSpan: "col-span-1",
      rowSpan: "row-span-1"
    },
    {
      id: 3,
      titleAr: "هدايا فاخرة",
      titleEn: "Luxury Gifts",
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
      colSpan: "col-span-1 md:col-span-1 lg:col-span-2",
      rowSpan: "row-span-1"
    },
    {
      id: 4,
      titleAr: "عطور الأخشاب",
      titleEn: "Woody Fragrances",
      image: "https://images.unsplash.com/photo-1629198728070-5b5840d238cb?q=80&w=800&auto=format&fit=crop",
      colSpan: "col-span-1 md:col-span-2 lg:col-span-1",
      rowSpan: "row-span-1"
    }
  ];

  return (
    <section id="collections" className="py-24 bg-luxury-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end border-b border-luxury-gold/20 pb-6 mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif text-luxury-white mb-2">{t('nav.collections')}</h2>
          </div>
          <button className="text-luxury-gold hover:text-luxury-white transition-colors text-sm uppercase tracking-wider font-bold">
            عرض الكل
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[300px]">
          {collections.map((collection, index) => (
            <motion.div 
              key={collection.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative group overflow-hidden rounded-2xl border border-luxury-gold/10 ${collection.colSpan} ${collection.rowSpan}`}
            >
              <img 
                src={collection.image} 
                alt={isRTL ? collection.titleAr : collection.titleEn} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-luxury-black/20 to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-serif text-luxury-white group-hover:text-luxury-gold transition-colors">
                  {isRTL ? collection.titleAr : collection.titleEn}
                </h3>
                <div className="h-0.5 w-0 bg-luxury-gold mt-4 transition-all duration-500 group-hover:w-16"></div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

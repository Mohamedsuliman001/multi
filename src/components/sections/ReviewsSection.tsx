import React from 'react';
import { useTranslation } from 'react-i18next';
import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

export default function ReviewsSection() {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const reviews = [
    {
      id: 1,
      nameAr: "أحمد محمد",
      nameEn: "Ahmed Mohammed",
      commentAr: "عطر العود الملكي أحدث فارقًا كبيرًا في إطلالتي، رائحة تدوم طويلاً وتجذب الانتباه.",
      commentEn: "Royal Oud made a huge difference in my presence. A long-lasting, attention-grabbing scent.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop"
    },
    {
      id: 2,
      nameAr: "سارة خالد",
      nameEn: "Sarah Khalid",
      commentAr: "تغليف فاخر جداً وخدمة عملاء ممتازة. عطر زنبق الوادي أصبح عطري المفضل للمناسبات.",
      commentEn: "Very luxurious packaging and excellent customer service. Lily of the Valley is my favorite for events.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop"
    },
    {
      id: 3,
      nameAr: "فيصل العمر",
      nameEn: "Faisal Al Omar",
      commentAr: "تجربة التسوق عبر الموقع كانت سلسة وممتعة. أهديت زوجتي عطر ورد الصحراء وأعجبها جداً.",
      commentEn: "The shopping experience on the site was smooth and enjoyable. I gifted my wife Desert Rose and she loved it.",
      rating: 4,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-luxury-gray-dark/20 border-t border-luxury-gray-dark relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-luxury-white mb-4">آراء عملائنا</h2>
          <div className="w-16 h-1 bg-luxury-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 border border-luxury-gold/10 p-8 rounded-2xl relative"
            >
              <Quote size={40} className="text-luxury-gold/20 absolute top-4 right-4" />
              
              <div className="flex gap-1 text-luxury-gold mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} />
                ))}
              </div>

              <p className="text-luxury-gray leading-relaxed mb-8 italic">
                "{isRTL ? review.commentAr : review.commentEn}"
              </p>

              <div className="flex items-center gap-4 mt-auto border-t border-luxury-gray-dark/50 pt-6">
                <img src={review.avatar} alt="Avatar" className="w-12 h-12 rounded-full object-cover border border-luxury-gold" />
                <div>
                  <h4 className="font-serif text-luxury-white">{isRTL ? review.nameAr : review.nameEn}</h4>
                  <span className="text-xs text-luxury-gold uppercase tracking-wider">Verified Buyer</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

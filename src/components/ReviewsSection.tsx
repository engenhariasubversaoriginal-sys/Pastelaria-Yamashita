import React, { useState } from 'react';
import { Star, Quote, Plus, Check } from 'lucide-react';
import { REVIEWS_DATA } from '../data/businessData';
import { Review } from '../types';

export const ReviewsSection: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS_DATA);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [newReview, setNewReview] = useState({ author: '', text: '', rating: 5 });
  const [submitted, setSubmitted] = useState(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.author || !newReview.text) return;

    const created: Review = {
      id: `rev-user-${Date.now()}`,
      author: newReview.author,
      rating: newReview.rating,
      text: newReview.text,
      date: 'Agora mesmo',
      avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 1000)}?auto=format&fit=crop&q=80&w=200`,
      tag: 'Cliente Lençóis SP',
    };

    setReviewsList([created, ...reviewsList]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowReviewModal(false);
      setNewReview({ author: '', text: '', rating: 5 });
    }, 1500);
  };

  return (
    <section id="avaliacoes" className="py-16 md:py-24 bg-[#0F0F0F] text-white relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-500 px-4 py-1.5 rounded-full border border-amber-500/20 text-xs font-bold uppercase tracking-[0.2em]">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <span>Nota 4.9 no Google</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-white tracking-tight">
            O que dizem os <span className="italic font-bold text-amber-500">clientes</span> Yamachita
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto font-sans">
            Reputação construída com massa leve, recheios caprichados e o carinho da família Yamachita.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {reviewsList.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#141414] border border-white/10 p-6 rounded-2xl relative flex flex-col justify-between hover:border-amber-500/40 hover:shadow-2xl transition-all duration-300 group"
            >
              <div>
                <Quote className="w-8 h-8 text-amber-500/20 absolute top-5 right-5 group-hover:text-amber-500/40 transition-colors" />

                {/* Stars */}
                <div className="flex text-amber-400 gap-1 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-zinc-300 text-sm font-sans italic leading-relaxed mb-6">
                  "{rev.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <img
                  src={rev.avatar}
                  alt={rev.author}
                  className="w-10 h-10 rounded-full object-cover border-2 border-amber-500/40"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-sm text-white">{rev.author}</h4>
                  <div className="flex items-center gap-2 text-[11px] text-zinc-500">
                    <span>{rev.tag || 'Lençóis Paulista'}</span>
                    <span>•</span>
                    <span>{rev.date}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Call to leave review */}
        <div className="text-center">
          <button
            onClick={() => setShowReviewModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#141414] hover:bg-white/5 text-amber-400 border border-white/15 font-bold text-xs uppercase tracking-wider transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Deixar Sua Avaliação</span>
          </button>
        </div>

        {/* Add Review Modal */}
        {showReviewModal && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md p-4 flex items-center justify-center">
            <div className="bg-[#141414] border border-white/15 p-6 sm:p-8 rounded-3xl max-w-md w-full text-left space-y-4 relative shadow-2xl">
              <h3 className="text-xl font-serif font-bold text-white">Avaliar Pastelaria Yamachita</h3>
              <p className="text-zinc-400 text-xs">Sua opinião é fundamental para mantermos nossa qualidade.</p>

              {submitted ? (
                <div className="py-8 text-center text-emerald-400 font-bold space-y-2">
                  <Check className="w-10 h-10 mx-auto" />
                  <p>Obrigado! Sua avaliação foi enviada com sucesso.</p>
                </div>
              ) : (
                <form onSubmit={handleAddReview} className="space-y-4">
                  <div>
                    <label className="block text-zinc-300 text-xs font-bold mb-1">Seu Nome</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Ana Maria"
                      value={newReview.author}
                      onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                      className="w-full bg-black border border-white/15 rounded-xl px-3.5 py-2 text-white text-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-300 text-xs font-bold mb-1">Nota (1 a 5 estrelas)</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview({ ...newReview, rating: star })}
                          className={`p-2 rounded-lg border ${
                            newReview.rating >= star
                              ? 'bg-amber-500/20 text-amber-400 border-amber-500'
                              : 'bg-black text-zinc-500 border-white/10'
                          }`}
                        >
                          ★ {star}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-zinc-300 text-xs font-bold mb-1">Sua Avaliação</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Conte sua experiência com os pastéis, atendimento e entrega..."
                      value={newReview.text}
                      onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                      className="w-full bg-black border border-white/15 rounded-xl px-3.5 py-2 text-white text-sm focus:outline-none focus:border-amber-500"
                    ></textarea>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowReviewModal(false)}
                      className="flex-1 py-2.5 bg-black hover:bg-white/5 text-zinc-300 font-bold rounded-xl text-xs"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl text-xs uppercase tracking-wider"
                    >
                      Publicar Avaliação
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

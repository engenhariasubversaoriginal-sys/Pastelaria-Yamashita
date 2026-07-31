import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, MessageCircle, ShoppingBag, MapPin, CreditCard, User, AlertCircle, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem, OrderDetails, BusinessInfo, PaymentMethod, OrderType } from '../types';
import { formatCurrency, generateFullOrderWhatsappLink } from '../utils/whatsapp';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  businessInfo: BusinessInfo;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  businessInfo,
  onUpdateQuantity,
  onRemoveItem,
  onUpdateNotes,
  onClearCart,
}) => {
  const [step, setStep] = useState<'items' | 'checkout'>('items');
  const [orderDetails, setOrderDetails] = useState<OrderDetails>({
    customerName: '',
    phone: '',
    orderType: 'delivery',
    address: '',
    neighborhood: '',
    complement: '',
    paymentMethod: 'pix',
    changeFor: '',
    generalNotes: '',
  });

  const [formError, setFormError] = useState<string | null>(null);

  if (!isOpen) return null;

  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.item.price * item.quantity, 0);
  const deliveryFee = orderDetails.orderType === 'delivery' ? 5.00 : 0.00; // Standard local delivery fee
  const grandTotal = subtotal + deliveryFee;

  const handleSendOrder = () => {
    // Validation
    if (!orderDetails.customerName.trim()) {
      setFormError('Por favor, informe seu nome.');
      return;
    }
    if (!orderDetails.phone.trim()) {
      setFormError('Por favor, informe seu número de telefone.');
      return;
    }
    if (orderDetails.orderType === 'delivery' && !orderDetails.address.trim()) {
      setFormError('Por favor, informe o endereço de entrega em Lençóis Paulista.');
      return;
    }

    setFormError(null);

    // Trigger confetti burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    // Generate link & trigger redirection
    const waUrl = generateFullOrderWhatsappLink(
      businessInfo.whatsappNumber,
      cart,
      orderDetails,
      grandTotal
    );

    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/70 backdrop-blur-sm flex justify-end animate-fadeIn">
      <div className="w-full max-w-md bg-stone-900 text-stone-100 h-full shadow-2xl border-l border-stone-800 flex flex-col justify-between overflow-hidden">

        {/* Header */}
        <div className="p-4 sm:p-5 bg-stone-850 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-white">Seu Pedido Yamachita</h2>
              <p className="text-xs text-stone-400">
                {totalItemsCount === 0 ? 'Carrinho vazio' : `${totalItemsCount} item(ns) selecionado(s)`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white hover:bg-stone-800 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 scrollbar-thin scrollbar-thumb-stone-700">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-full bg-stone-800 flex items-center justify-center mx-auto text-stone-500">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <p className="text-stone-300 font-semibold text-base">Seu carrinho está vazio.</p>
                <p className="text-stone-500 text-xs mt-1">
                  Navegue pelo cardápio e escolha seus pastéis artesanais e bebidas preferidas!
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-xl text-xs transition-colors"
              >
                Ver Cardápio
              </button>
            </div>
          ) : step === 'items' ? (
            /* Items List View */
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs text-stone-400 pb-2 border-b border-stone-800">
                <span>Itens Selecionados</span>
                <button
                  onClick={onClearCart}
                  className="text-stone-400 hover:text-red-400 flex items-center gap-1 text-xs"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Esvaziar
                </button>
              </div>

              {cart.map((cartItem) => (
                <div
                  key={cartItem.item.id}
                  className="bg-stone-850 p-3.5 rounded-xl border border-stone-800 space-y-3"
                >
                  <div className="flex gap-3">
                    <img
                      src={cartItem.item.image}
                      alt={cartItem.item.name}
                      className="w-14 h-14 rounded-lg object-cover bg-stone-950"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-sm text-white truncate">{cartItem.item.name}</h4>
                        <span className="text-amber-400 font-bold text-xs ml-2">
                          {formatCurrency(cartItem.item.price * cartItem.quantity)}
                        </span>
                      </div>
                      <p className="text-stone-400 text-[11px] line-clamp-1">{cartItem.item.description}</p>
                    </div>
                  </div>

                  {/* Quantity & Notes Controls */}
                  <div className="flex items-center justify-between pt-2 border-t border-stone-800/80">
                    <input
                      type="text"
                      placeholder="Obs (ex: massa bem frita, sem cebola)"
                      value={cartItem.customNotes || ''}
                      onChange={(e) => onUpdateNotes(cartItem.item.id, e.target.value)}
                      className="bg-stone-900 text-xs px-2.5 py-1.5 rounded-lg border border-stone-750 text-stone-200 placeholder-stone-500 w-full mr-3 focus:outline-none focus:border-amber-500"
                    />

                    <div className="flex items-center gap-1 bg-stone-900 border border-stone-750 rounded-lg p-1 shrink-0">
                      <button
                        onClick={() => onUpdateQuantity(cartItem.item.id, -1)}
                        className="p-1 hover:bg-stone-800 text-stone-300 rounded"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center font-bold text-xs text-white">
                        {cartItem.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(cartItem.item.id, 1)}
                        className="p-1 hover:bg-stone-800 text-amber-400 rounded"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(cartItem.item.id)}
                      className="p-1.5 text-stone-500 hover:text-red-400 ml-1"
                      title="Remover item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Checkout Form View */
            <div className="space-y-4 text-xs">
              <button
                onClick={() => setStep('items')}
                className="text-amber-400 font-semibold hover:underline flex items-center gap-1 mb-2"
              >
                ← Voltar para revisão de itens
              </button>

              {formError && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Order Type Selector */}
              <div className="space-y-1.5">
                <label className="font-bold text-stone-300 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" /> Como deseja receber?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setOrderDetails({ ...orderDetails, orderType: 'delivery' })}
                    className={`py-2.5 px-3 rounded-xl font-bold border flex flex-col items-center justify-center text-center transition-all ${
                      orderDetails.orderType === 'delivery'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500'
                        : 'bg-stone-800 text-stone-400 border-stone-750'
                    }`}
                  >
                    <span>🛵 Delivery</span>
                    <span className="text-[10px] font-normal text-stone-400 mt-0.5">Lençóis Paulista (+R$ 5,00)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrderDetails({ ...orderDetails, orderType: 'retirada' })}
                    className={`py-2.5 px-3 rounded-xl font-bold border flex flex-col items-center justify-center text-center transition-all ${
                      orderDetails.orderType === 'retirada'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500'
                        : 'bg-stone-800 text-stone-400 border-stone-750'
                    }`}
                  >
                    <span>🏪 Retirada</span>
                    <span className="text-[10px] font-normal text-stone-400 mt-0.5">No Balcão Yamachita</span>
                  </button>
                </div>
              </div>

              {/* Customer Info */}
              <div className="space-y-2 pt-2">
                <div>
                  <label className="block text-stone-300 font-semibold mb-1">Seu Nome Completo *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Maria Silva"
                    value={orderDetails.customerName}
                    onChange={(e) => setOrderDetails({ ...orderDetails, customerName: e.target.value })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 font-semibold mb-1">Telefone WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="Ex: (14) 99876-5432"
                    value={orderDetails.phone}
                    onChange={(e) => setOrderDetails({ ...orderDetails, phone: e.target.value })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                  />
                </div>

                {orderDetails.orderType === 'delivery' && (
                  <>
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Endereço e Número *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Rua Ignácio Anselmo, 120"
                        value={orderDetails.address}
                        onChange={(e) => setOrderDetails({ ...orderDetails, address: e.target.value })}
                        className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Bairro em Lençóis Paulista *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Centro"
                        value={orderDetails.neighborhood}
                        onChange={(e) => setOrderDetails({ ...orderDetails, neighborhood: e.target.value })}
                        className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 font-semibold mb-1">Complemento / Ponto de Referência</label>
                      <input
                        type="text"
                        placeholder="Ex: Ap 42 / Próximo à praça"
                        value={orderDetails.complement || ''}
                        onChange={(e) => setOrderDetails({ ...orderDetails, complement: e.target.value })}
                        className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </>
                )}

                {/* Payment Selection */}
                <div>
                  <label className="block text-stone-300 font-semibold mb-1.5 flex items-center gap-1">
                    <CreditCard className="w-3.5 h-3.5 text-amber-400" /> Forma de Pagamento
                  </label>
                  <select
                    value={orderDetails.paymentMethod}
                    onChange={(e) => setOrderDetails({ ...orderDetails, paymentMethod: e.target.value as PaymentMethod })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                  >
                    <option value="pix">PIX (Chave enviada no WhatsApp)</option>
                    <option value="cartao_credito">Cartão de Crédito</option>
                    <option value="cartao_debito">Cartão de Débito</option>
                    <option value="dinheiro">Dinheiro na entrega</option>
                  </select>
                </div>

                {orderDetails.paymentMethod === 'dinheiro' && (
                  <div>
                    <label className="block text-stone-300 font-semibold mb-1">Precisa de troco para quanto?</label>
                    <input
                      type="text"
                      placeholder="Ex: Troco para R$ 50,00"
                      value={orderDetails.changeFor || ''}
                      onChange={(e) => setOrderDetails({ ...orderDetails, changeFor: e.target.value })}
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Summary & Main Action */}
        <div className="p-4 sm:p-5 bg-stone-850 border-t border-stone-800 space-y-3">
          <div className="space-y-1 text-xs">
            <div className="flex justify-between text-stone-400">
              <span>Subtotal dos itens:</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            {orderDetails.orderType === 'delivery' && (
              <div className="flex justify-between text-stone-400">
                <span>Taxa de Entrega (Lençóis SP):</span>
                <span>{formatCurrency(deliveryFee)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-extrabold text-white pt-1 border-t border-stone-700/60">
              <span>Total Final:</span>
              <span className="text-amber-400">{formatCurrency(grandTotal)}</span>
            </div>
          </div>

          {step === 'items' ? (
            <button
              onClick={() => setStep('checkout')}
              disabled={cart.length === 0}
              className="w-full py-3.5 px-4 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-stone-950 font-black rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
            >
              <span>Continuar para Dados de Entrega</span>
              <span>→</span>
            </button>
          ) : (
            <button
              onClick={handleSendOrder}
              className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-xl text-sm flex items-center justify-center gap-2.5 shadow-xl shadow-emerald-600/30 transition-all active:scale-95"
            >
              <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
              <span>Enviar Pedido pelo WhatsApp</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

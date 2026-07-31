import React, { useState } from 'react';
import { X, Save, Settings, DollarSign, Phone, MapPin, Clock } from 'lucide-react';
import { BusinessInfo, MenuItem } from '../types';
import { formatCurrency } from '../utils/whatsapp';

interface OwnerEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  businessInfo: BusinessInfo;
  onSaveBusinessInfo: (updated: BusinessInfo) => void;
  menuItems: MenuItem[];
  onUpdateMenuItemPrice: (id: string, newPrice: number) => void;
}

export const OwnerEditModal: React.FC<OwnerEditModalProps> = ({
  isOpen,
  onClose,
  businessInfo,
  onSaveBusinessInfo,
  menuItems,
  onUpdateMenuItemPrice,
}) => {
  const [activeTab, setActiveTab] = useState<'info' | 'prices'>('info');
  const [formData, setFormData] = useState<BusinessInfo>({ ...businessInfo });
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSaveInfo = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveBusinessInfo(formData);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm p-4 flex items-center justify-center animate-fadeIn">
      <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col justify-between shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="p-5 bg-stone-850 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-amber-400" />
            <h3 className="font-serif font-bold text-lg text-white">Painel de Edição Yamachita</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-xl hover:bg-stone-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-stone-800 bg-stone-900 text-xs font-bold">
          <button
            onClick={() => setActiveTab('info')}
            className={`flex-1 py-3 text-center border-b-2 transition-all ${
              activeTab === 'info'
                ? 'border-amber-500 text-amber-400 bg-amber-500/10'
                : 'border-transparent text-stone-400 hover:text-white'
            }`}
          >
            Dados da Empresa e Contato
          </button>
          <button
            onClick={() => setActiveTab('prices')}
            className={`flex-1 py-3 text-center border-b-2 transition-all ${
              activeTab === 'prices'
                ? 'border-amber-500 text-amber-400 bg-amber-500/10'
                : 'border-transparent text-stone-400 hover:text-white'
            }`}
          >
            Editar Preços do Cardápio
          </button>
        </div>

        {/* Body Content */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4 text-xs text-stone-200">
          {savedSuccess && (
            <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-emerald-400 text-center font-bold">
              ✓ Alterações salvas com sucesso!
            </div>
          )}

          {activeTab === 'info' ? (
            <form onSubmit={handleSaveInfo} className="space-y-4">
              <div>
                <label className="block text-stone-300 font-semibold mb-1">Número do WhatsApp (apenas números com DDD)</label>
                <input
                  type="text"
                  value={formData.whatsappNumber}
                  onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-white font-mono focus:outline-none focus:border-amber-500"
                />
                <span className="text-[11px] text-stone-500">Ex: 5514996548205</span>
              </div>

              <div>
                <label className="block text-stone-300 font-semibold mb-1">Telefone de Exibição</label>
                <input
                  type="text"
                  value={formData.phoneDisplay}
                  onChange={(e) => setFormData({ ...formData, phoneDisplay: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-stone-300 font-semibold mb-1">Endereço e Número</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 font-semibold mb-1">Bairro</label>
                  <input
                    type="text"
                    value={formData.neighborhood}
                    onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 font-semibold mb-1">Cidade / UF</label>
                  <input
                    type="text"
                    value={`${formData.city} - ${formData.state}`}
                    onChange={(e) => {
                      const parts = e.target.value.split('-');
                      setFormData({
                        ...formData,
                        city: parts[0]?.trim() || formData.city,
                        state: parts[1]?.trim() || formData.state,
                      });
                    }}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-300 font-semibold mb-1">Horário Semanal</label>
                <input
                  type="text"
                  value={formData.hours.weekdays}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      hours: { ...formData.hours, weekdays: e.target.value },
                    })
                  }
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg"
                >
                  <Save className="w-4 h-4" />
                  <span>Salvar Dados da Empresa</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-3">
              <p className="text-stone-400 text-xs">
                Altere os preços dos pastéis, porções e bebidas em tempo real:
              </p>
              <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-1">
                {menuItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-stone-850 p-3 rounded-xl border border-stone-800 flex items-center justify-between gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-white text-xs truncate">{item.name}</p>
                      <p className="text-[10px] text-amber-400 uppercase tracking-wider">{item.category}</p>
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="text-stone-400 font-bold">R$</span>
                      <input
                        type="number"
                        step="0.50"
                        min="0"
                        value={item.price}
                        onChange={(e) => onUpdateMenuItemPrice(item.id, parseFloat(e.target.value) || 0)}
                        className="w-20 bg-stone-800 border border-stone-700 rounded-lg p-1.5 text-amber-400 font-bold text-xs text-right focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

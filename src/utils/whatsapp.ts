import { CartItem, OrderDetails } from '../types';

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function generateGeneralWhatsappLink(phone: string, text?: string): string {
  const cleanPhone = phone.replace(/\D/g, '');
  const defaultText = text || 'Olá! Gostaria de fazer um pedido na Pastelaria Yamachita.';
  const encodedText = encodeURIComponent(defaultText);
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}

export function generateItemWhatsappLink(phone: string, itemName: string, price: number): string {
  const cleanPhone = phone.replace(/\D/g, '');
  const message = `Olá! Gostaria de fazer o pedido de:\n- *1x ${itemName}* (${formatCurrency(price)})\n\nComo posso prosseguir?`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function generateFullOrderWhatsappLink(
  phone: string,
  cart: CartItem[],
  orderDetails: OrderDetails,
  totalPrice: number
): string {
  const cleanPhone = phone.replace(/\D/g, '');

  let message = `*🥟 NOVO PEDIDO - PASTELARIA YAMACHITA 🥟*\n`;
  message += `------------------------------------\n`;
  message += `👤 *Cliente:* ${orderDetails.customerName}\n`;
  message += `📞 *Telefone:* ${orderDetails.phone}\n`;
  message += `🛵 *Tipo:* ${orderDetails.orderType === 'delivery' ? 'ENTREGA (Delivery em Lençóis Paulista)' : 'RETIRADA NO BALCÃO'}\n`;

  if (orderDetails.orderType === 'delivery') {
    message += `📍 *Endereço:* ${orderDetails.address}, Bairro: ${orderDetails.neighborhood}\n`;
    if (orderDetails.complement) {
      message += `🏢 *Compl.:* ${orderDetails.complement}\n`;
    }
  }

  message += `\n📋 *ITENS DO PEDIDO:*\n`;

  cart.forEach((cartItem, index) => {
    const itemTotal = cartItem.item.price * cartItem.quantity;
    message += `${index + 1}. *${cartItem.quantity}x ${cartItem.item.name}* - ${formatCurrency(itemTotal)}\n`;
    if (cartItem.customNotes) {
      message += `   └ 📝 _Obs: ${cartItem.customNotes}_\n`;
    }
  });

  message += `\n------------------------------------\n`;
  message += `💰 *TOTAL:* *${formatCurrency(totalPrice)}*\n`;

  const paymentLabels: Record<string, string> = {
    pix: 'PIX (Chave enviada na resposta)',
    cartao_credito: 'Cartão de Crédito (Máquina na entrega/balcão)',
    cartao_debito: 'Cartão de Débito (Máquina na entrega/balcão)',
    dinheiro: `Dinheiro ${orderDetails.changeFor ? `(Troco para ${orderDetails.changeFor})` : '(Sem troco)'}`,
  };

  message += `💳 *Forma de Pagamento:* ${paymentLabels[orderDetails.paymentMethod] || orderDetails.paymentMethod}\n`;

  if (orderDetails.generalNotes) {
    message += `💬 *Obs. Geral:* ${orderDetails.generalNotes}\n`;
  }

  message += `------------------------------------\n`;
  message += `Aguardando confirmação do pedido! Obrigado!`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

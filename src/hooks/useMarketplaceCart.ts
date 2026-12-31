import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@geeksman/core-ui';
import { placeMarketplaceOrder } from '@geeksman/rfq';

export interface MarketplaceCartItem {
  product_id: number;
  product_name: string;
  variant_id: number;
  variant_name: string;
  sku_code: string;
  price: number;
  quantity: number;
  packings: Array<{ unit: string; quantity: number }>;
}

export function useMarketplaceCart() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [items, setItems] = useState<MarketplaceCartItem[]>([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('marketplace_cart') || '[]');
    setItems(cart);
  }, []);

  const handleRemove = (idx: number) => {
    const updated = items.filter((_, i) => i !== idx);
    setItems(updated);
    localStorage.setItem('marketplace_cart', JSON.stringify(updated));
    showToast('Item removed from cart', 'success');
  };

  const handleCheckout = async () => {
    if (items.length === 0) return;

    const orderPayload = {
      items: items.map((item) => ({
        vendor_product_id: item.product_id,
        vendor_variant_id: item.variant_id,
        quantity: item.quantity,
        price: item.price,
      })),
    };

    try {
      await placeMarketplaceOrder(orderPayload);
      showToast('Order placed successfully!', 'success');
      localStorage.removeItem('marketplace_cart');
      setItems([]);
      navigate('/');
    } catch (err: any) {
      console.error(err);
      showToast(err.response?.data?.message || 'Failed to checkout', 'error');
    }
  };

  const totalAmount = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return {
    items,
    totalAmount,
    handleRemove,
    handleCheckout,
    onContinueShopping: () => navigate('/'),
  };
}

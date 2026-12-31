import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useToast } from '@geeksman/core-ui';
import { fetchVendorProductById } from '@geeksman/rfq';

export interface MarketplaceVariant {
  id: number;
  name: string;
  sku_code: string;
  price: number;
  min_order_qty: number;
  packings: Array<{ unit: string; quantity: number }>;
}

export interface MarketplaceProductDetail {
  id: number;
  name: string;
  brand_name: string;
  category: string;
  description: string;
  variants: MarketplaceVariant[];
}

export function useMarketplaceListingDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState<MarketplaceProductDetail | null>(null);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchVendorProductById(id)
      .then((res: any) => {
        if (res.data && res.data.data) {
          setProduct(res.data.data);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  const selectedVariant = product?.variants?.[selectedVariantIdx];

  const handleVariantChange = (val: string) => {
    if (!product) return;
    const idx = Number(val);
    setSelectedVariantIdx(idx);
    const newVar = product.variants[idx];
    if (newVar) {
      setQty(newVar.min_order_qty);
    }
  };

  const handleAddToCart = () => {
    if (!product || !selectedVariant) return;
    if (qty < selectedVariant.min_order_qty) {
      showToast(
        `Minimum order quantity for this variant is ${selectedVariant.min_order_qty}`,
        'warning'
      );
      return;
    }

    const cartItem = {
      product_id: product.id,
      product_name: product.name,
      variant_id: selectedVariant.id,
      variant_name: selectedVariant.name,
      sku_code: selectedVariant.sku_code,
      price: selectedVariant.price,
      quantity: qty,
      packings: selectedVariant.packings,
    };

    const currentCart = JSON.parse(localStorage.getItem('marketplace_cart') || '[]');
    currentCart.push(cartItem);
    localStorage.setItem('marketplace_cart', JSON.stringify(currentCart));

    showToast('Product added to cart!', 'success');
    navigate('/cart');
  };

  return {
    loading,
    product,
    selectedVariantIdx,
    selectedVariant,
    qty,
    setQty,
    handleVariantChange,
    handleAddToCart,
    onBack: () => navigate('/'),
  };
}

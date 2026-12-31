import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchVendorProducts } from '@geeksman/rfq';

export interface MarketplaceProduct {
  id: number;
  name: string;
  brand_name: string;
  category: string;
  description: string;
  is_active: boolean;
  variants?: Array<{
    id: number;
    price: number;
  }>;
}

export function useMarketplaceHome() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<MarketplaceProduct[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    setLoading(true);
    fetchVendorProducts({ limit: 100 })
      .then((res: any) => {
        if (res.data && res.data.data) {
          setProducts(res.data.data.filter((p: any) => p.is_active));
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(products.map((p) => p.category).filter(Boolean))];

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.brand_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return {
    loading,
    categories,
    filteredProducts,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    onSelectProduct: (id: number) => navigate(`/product/${id}`),
  };
}

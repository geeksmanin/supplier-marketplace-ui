import { useMarketplaceListingDetails } from '../hooks/useMarketplaceListingDetails';
import { MarketplaceListingDetailsView } from '../components/MarketplaceListingDetailsView';

export function ProductDetails() {
  const props = useMarketplaceListingDetails();
  return <MarketplaceListingDetailsView {...props} />;
}

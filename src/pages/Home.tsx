import { useMarketplaceHome } from '../hooks/useMarketplaceHome';
import { MarketplaceHomeView } from '../components/MarketplaceHomeView';

export function Home() {
  const props = useMarketplaceHome();
  return <MarketplaceHomeView {...props} />;
}

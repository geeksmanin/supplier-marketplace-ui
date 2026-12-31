import { Button } from '@geeksman/core-ui';
import { useMarketplaceCart } from '../hooks/useMarketplaceCart';

export function Cart() {
  const { items, totalAmount, handleRemove, handleCheckout, onContinueShopping } = useMarketplaceCart();

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 p-6">
      <div className="max-w-[800px] mx-auto bg-slate-800 border border-slate-700 rounded-2xl p-8 space-y-6">
        <div className="flex justify-between items-center border-b border-slate-700/50 pb-4">
          <h1 className="text-2xl font-bold text-slate-100">Shopping Cart</h1>
          <Button onClick={onContinueShopping} variant="secondary">
            Continue Shopping
          </Button>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            <p className="text-lg">Your cart is empty.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="divide-y divide-slate-700/50">
              {items.map((item, idx) => (
                <div key={idx} className="py-4 flex justify-between items-center first:pt-0">
                  <div>
                    <h3 className="font-bold text-slate-200">{item.product_name}</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {item.variant_name} ({item.sku_code})
                    </p>
                    <div className="text-xs text-slate-500 mt-1">
                      Qty: {item.quantity} × ${item.price.toFixed(2)}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-emerald-400 text-sm">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <button
                      onClick={() => handleRemove(idx)}
                      className="text-red-400 hover:text-red-300 text-xs transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-700/50 pt-4 flex justify-between items-center">
              <div>
                <span className="text-slate-400 text-sm block">Total Amount</span>
                <span className="text-2xl font-bold text-emerald-400">
                  ${totalAmount.toFixed(2)}
                </span>
              </div>
              <Button onClick={handleCheckout} variant="primary">
                Place Order
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

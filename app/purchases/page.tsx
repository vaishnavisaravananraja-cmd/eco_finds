'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Product, Purchase } from '@/lib/types';
import { StorageManager } from '@/lib/storage';
import Navigation from '@/components/Navigation';
import { History, Package } from 'lucide-react';

export default function Purchases() {
  const [purchases, setPurchases] = useState<(Purchase & { product: Product })[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      const state = StorageManager.getAppState();
      const userPurchases = state.purchases
        .filter(purchase => purchase.buyerId === user.id)
        .map(purchase => {
          const product = state.products.find(p => p.id === purchase.productId);
          return {
            ...purchase,
            product: product!
          };
        })
        .filter(purchase => purchase.product); // Filter out purchases with missing products
        .sort((a, b) => new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime());
      
      setPurchases(userPurchases);
    }
    setLoading(false);
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Please log in to view your purchases</h2>
          <button
            onClick={() => router.push('/')}
            className="btn-primary mt-4"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center space-x-3">
            <History className="h-8 w-8 text-primary-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Purchase History</h1>
              <p className="text-gray-600">Your previous purchases</p>
            </div>
          </div>

          {purchases.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="text-gray-400 text-6xl mb-4">📦</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No purchases yet</h3>
              <p className="text-gray-500 mb-6">Start shopping to see your purchase history here</p>
              <button
                onClick={() => router.push('/dashboard')}
                className="btn-primary"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {purchases.map((purchase) => (
                <div key={purchase.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex space-x-4">
                    {/* Product Image */}
                    <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      {purchase.product.imageUrl ? (
                        <img
                          src={purchase.product.imageUrl}
                          alt={purchase.product.title}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        <div className="text-gray-400 text-2xl">📷</div>
                      )}
                    </div>

                    {/* Purchase Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-gray-900 truncate">{purchase.product.title}</h3>
                        <div className="text-right">
                          <p className="text-lg font-bold text-primary-600">${purchase.price}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(purchase.purchaseDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-600 truncate mb-2">{purchase.product.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>Category: {purchase.product.category}</span>
                        <span>•</span>
                        <span>Order #: {purchase.id.slice(-8)}</span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="flex items-center">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <Package className="h-3 w-3 mr-1" />
                        Delivered
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

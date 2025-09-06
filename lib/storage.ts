import { User, Product, CartItem, Purchase, AppState } from './types';

const STORAGE_KEYS = {
  APP_STATE: 'ecofinds_app_state',
  USERS: 'ecofinds_users',
  PRODUCTS: 'ecofinds_products',
  CART: 'ecofinds_cart',
  PURCHASES: 'ecofinds_purchases',
  CURRENT_USER: 'ecofinds_current_user'
} as const;

export class StorageManager {
  private static getDefaultState(): AppState {
    return {
      currentUser: null,
      products: [],
      cart: [],
      purchases: []
    };
  }

  static getAppState(): AppState {
    if (typeof window === 'undefined') return this.getDefaultState();
    
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.APP_STATE);
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          ...parsed,
          currentUser: parsed.currentUser ? {
            ...parsed.currentUser,
            createdAt: new Date(parsed.currentUser.createdAt)
          } : null,
          products: parsed.products?.map((p: any) => ({
            ...p,
            createdAt: new Date(p.createdAt),
            updatedAt: new Date(p.updatedAt)
          })) || [],
          cart: parsed.cart?.map((c: any) => ({
            ...c,
            addedAt: new Date(c.addedAt)
          })) || [],
          purchases: parsed.purchases?.map((p: any) => ({
            ...p,
            purchaseDate: new Date(p.purchaseDate)
          })) || []
        };
      }
    } catch (error) {
      console.error('Error loading app state:', error);
    }
    
    return this.getDefaultState();
  }

  static saveAppState(state: AppState): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(STORAGE_KEYS.APP_STATE, JSON.stringify(state));
    } catch (error) {
      console.error('Error saving app state:', error);
    }
  }

  static addUser(user: User): void {
    const state = this.getAppState();
    const existingUser = state.products.find(p => p.sellerId === user.id);
    if (!existingUser) {
      state.products = state.products.filter(p => p.sellerId !== user.id);
    }
    this.saveAppState(state);
  }

  static addProduct(product: Product): void {
    const state = this.getAppState();
    state.products.push(product);
    this.saveAppState(state);
  }

  static updateProduct(productId: string, updates: Partial<Product>): void {
    const state = this.getAppState();
    const index = state.products.findIndex(p => p.id === productId);
    if (index !== -1) {
      state.products[index] = { ...state.products[index], ...updates, updatedAt: new Date() };
      this.saveAppState(state);
    }
  }

  static deleteProduct(productId: string): void {
    const state = this.getAppState();
    state.products = state.products.filter(p => p.id !== productId);
    state.cart = state.cart.filter(c => c.productId !== productId);
    this.saveAppState(state);
  }

  static addToCart(productId: string): void {
    const state = this.getAppState();
    const existingItem = state.cart.find(c => c.productId === productId);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      state.cart.push({
        productId,
        quantity: 1,
        addedAt: new Date()
      });
    }
    
    this.saveAppState(state);
  }

  static removeFromCart(productId: string): void {
    const state = this.getAppState();
    state.cart = state.cart.filter(c => c.productId !== productId);
    this.saveAppState(state);
  }

  static updateCartQuantity(productId: string, quantity: number): void {
    const state = this.getAppState();
    const item = state.cart.find(c => c.productId === productId);
    
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        this.saveAppState(state);
      }
    }
  }

  static addPurchase(purchase: Purchase): void {
    const state = this.getAppState();
    state.purchases.push(purchase);
    this.saveAppState(state);
  }

  static clearCart(): void {
    const state = this.getAppState();
    state.cart = [];
    this.saveAppState(state);
  }

  static setCurrentUser(user: User | null): void {
    const state = this.getAppState();
    state.currentUser = user;
    this.saveAppState(state);
  }
}

// Utility to clear cart data from localStorage
// Use this if you're experiencing issues with old cart data

export function clearCartStorage() {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem('qahwa-cart');
      console.log('✅ Cart storage cleared successfully');
      return true;
    } catch (error) {
      console.error('❌ Error clearing cart storage:', error);
      return false;
    }
  }
  return false;
}

// Clear all Qahwa+ related storage
export function clearAllStorage() {
  if (typeof window !== 'undefined') {
    try {
      const keys = Object.keys(localStorage);
      const qahwaKeys = keys.filter(key => key.startsWith('qahwa'));

      qahwaKeys.forEach(key => {
        localStorage.removeItem(key);
      });

      console.log(`✅ Cleared ${qahwaKeys.length} Qahwa+ storage items`);
      return true;
    } catch (error) {
      console.error('❌ Error clearing storage:', error);
      return false;
    }
  }
  return false;
}

// Usage: Open browser console and run:
// import { clearCartStorage } from './utils/clearCart';
// clearCartStorage();

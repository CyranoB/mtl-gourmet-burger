'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { handleCheckoutProcess } from '@/helpers/checkout';

interface CheckoutButtonProps {
  priceId: string;
  disabled?: boolean;
}

const CheckoutButton: React.FC<CheckoutButtonProps> = ({ priceId, disabled = false }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user, loading: authLoading } = useAuth();

  const handleCheckout = async () => {
    if (!user) {
      setError("Please sign in to proceed with checkout");
      return;
    }

    await handleCheckoutProcess(priceId, setLoading, setError);
  };

  if (authLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <button
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
        onClick={handleCheckout}
        disabled={loading || !user || disabled}
      >
        {loading ? 'Processing...' : user ? 'Proceed to Checkout' : 'Sign in to Checkout'}
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
};

export default CheckoutButton;

import { useState, useEffect } from 'react';

export const useMiniPay = () => {
  const [isMiniPay, setIsMiniPay] = useState(false);
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).ethereum && (window as any).ethereum.isMiniPay) {
      setIsMiniPay(true);
      (window as any).ethereum.request({ method: 'eth_requestAccounts' })
        .then((accounts: string[]) => setAddress(accounts[0]))
        .catch((err: any) => console.error(err));
    }
  }, []);

  return { isMiniPay, address };
};

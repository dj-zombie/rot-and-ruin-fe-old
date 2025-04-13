'use client';

import { useEffect, useState } from 'react';
import SubscribeForm from '~/components/subscribe-form';
import { CustomDialog } from '~/components/ui/dialog';

const STORAGE_KEY = 'newsletter_subscription_status';
const DISPLAY_DELAY = 3000; // 3 seconds

export const SubscribeDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);

  useEffect(() => {
    // Wait for component to mount to avoid hydration issues
    setHasInitialized(true);
  }, []);

  useEffect(() => {
    if (!hasInitialized) return;

    const checkAndShowDialog = () => {
      const subscriptionStatus = localStorage.getItem(STORAGE_KEY);

      if (!subscriptionStatus) {
        const timer = setTimeout(() => {
          setIsOpen(true);
          localStorage.setItem(STORAGE_KEY, 'shown');
        }, DISPLAY_DELAY);

        return () => clearTimeout(timer);
      }
    };

    checkAndShowDialog();
  }, [hasInitialized]);

  const handleSubscribe = () => {
    localStorage.setItem(STORAGE_KEY, 'subscribed');
    setIsOpen(false);
  };

  const handleClose = () => {
    localStorage.setItem(STORAGE_KEY, 'dismissed');
    setIsOpen(false);
  };

  if (!hasInitialized) return null;

  return (
    <CustomDialog
      overlayClassName="z-20"
      contentClassName="z-30"
      open={isOpen}
      onOpenChange={setIsOpen}
      onClose={handleClose}
      title=""
      description=""
    >
      <SubscribeForm onSuccess={handleSubscribe} />
    </CustomDialog>
  );
};

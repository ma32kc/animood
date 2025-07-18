import { useEffect } from 'react';
import { useTour } from '@reactour/tour';
import { useAuthStore } from '@/store/auth';

export function GlobalTourTrigger() {
  const { isOnboardingPending } = useAuthStore();
  const { setIsOpen } = useTour();

  useEffect(() => {
    if (isOnboardingPending) {
      setTimeout(() => {
        setIsOpen(true);
      }, 500);
    }
  }, [isOnboardingPending]);

  return null;
}

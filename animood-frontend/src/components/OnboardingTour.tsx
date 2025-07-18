import { TourProvider, useTour } from '@reactour/tour';
import type { ReactNode } from 'react';
import { onboardingSteps } from '@/constants/onboardingSteps';
import { useAuthStore } from '@/store/auth';

export function OnboardingTourProvider({ children }: { children: ReactNode }) {

    return (
        <TourProvider
            steps={onboardingSteps}
            showNavigation
            showCloseButton
            styles={{
                popover: (base) => ({
                    ...base,
                    borderRadius: '12px',
                    padding: '20px',
                    backgroundColor: '#ffffff',
                    maxWidth: 400,
                }),
            }}
            onClickClose={({ currentStep, steps, setIsOpen }) => {
                if (steps) {
                    if (currentStep === steps.length - 1) {
                        setIsOpen(false)
                        useAuthStore.getState().setOnboardingPending(false);
                    }
                }
            }}>
            {children}
        </TourProvider>
    );
}

export function OnboardingStartButton() {
    const { setIsOpen } = useTour();

    return (
        <button
            onClick={() => setIsOpen(true)}
            className="text-sm text-blue-600 underline mt-4"
        >
            Повторить обучение
        </button>
    );
}

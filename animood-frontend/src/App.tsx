import { GlobalTourTrigger } from "./components/GlobalTourTrigger";
import { OnboardingTourProvider } from "./components/OnboardingTour";
import AppRouter from "./router";

function App() {
  return (
    <OnboardingTourProvider>
      <GlobalTourTrigger />
      <AppRouter />
    </OnboardingTourProvider>
  );
}

export default App;

import React from 'react';
interface StepperProps {
  steps: string[];
  currentStep: number;
}

export const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li key={step} className="flex-1">
            <div className="relative flex items-center">
              {index < currentStep ? (
                <span className="relative z-10 w-8 h-8 flex items-center justify-center bg-indigo-600 rounded-full">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-3-3a1 1 0 011.414-1.414L9 11.586l6.293-6.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
              ) : (
                <span className={index === currentStep ? "relative z-10 w-8 h-8 flex items-center justify-center border-2 border-indigo-600 rounded-full" : "relative z-10 w-8 h-8 flex items-center justify-center border-2 border-gray-300 rounded-full"}>
                  <span className={index === currentStep ? "h-2.5 w-2.5 bg-indigo-600 rounded-full" : "h-2.5 w-2.5 bg-transparent rounded-full"} aria-hidden="true" />
                </span>
              )}
              <span className="ml-4 text-sm font-medium text-gray-900">{step}</span>
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};
export default Stepper;
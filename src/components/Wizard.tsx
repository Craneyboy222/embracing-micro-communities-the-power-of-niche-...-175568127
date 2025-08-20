import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: string[];
  children: React.ReactNode[];
}

export const Wizard: React.FC<WizardProps> = ({ steps, children }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  return (
    <div>
      <Stepper steps={steps} currentStep={currentStep} />
      <div className="mt-5">
        {children[currentStep]}
      </div>
      <div className="flex justify-between mt-5">
        <button
          className="bg-gray-300 text-gray-800 px-4 py-2 rounded"
          onClick={prevStep}
          disabled={currentStep === 0}
        >
          Previous
        </button>
        <button
          className="bg-indigo-600 text-white px-4 py-2 rounded"
          onClick={nextStep}
          disabled={currentStep === steps.length - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
};
export default Wizard;
import React from 'react';
import { View, Text } from 'react-native';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

export const Stepper: React.FC<StepperProps> = ({
  steps,
  currentStep
}) => {
  return (
    <View className="w-full flex-row items-center justify-between py-4 px-2">
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isCompleted = index < currentStep;

        return (
          <React.Fragment key={index}>
            {/* Step Node */}
            <View className="items-center flex-1">
              <View 
                className={`w-8 h-8 rounded-full items-center justify-center border font-bold
                  ${isCompleted 
                    ? 'bg-primary-500 border-primary-500' 
                    : isActive 
                      ? 'bg-white dark:bg-dark-card border-primary-500 border-2' 
                      : 'bg-white dark:bg-dark-card border-slate-300 dark:border-slate-700'}`}
              >
                {isCompleted ? (
                  <Text className="text-white text-xs font-bold">✓</Text>
                ) : (
                  <Text className={`text-xs font-bold ${isActive ? 'text-primary-600' : 'text-slate-500'}`}>
                    {index + 1}
                  </Text>
                )}
              </View>
              <Text 
                className={`text-[10px] mt-1 text-center font-semibold max-w-[80px]
                  ${isActive ? 'text-primary-600 dark:text-primary-400 font-bold' : 'text-slate-500'}`}
                numberOfLines={1}
              >
                {step}
              </Text>
            </View>

            {/* Connector Line */}
            {index < steps.length - 1 ? (
              <View 
                className={`h-0.5 flex-1 max-w-[40px]
                  ${isCompleted ? 'bg-primary-500' : 'bg-slate-200 dark:bg-slate-800'}`}
              />
            ) : null}
          </React.Fragment>
        );
      })}
    </View>
  );
};

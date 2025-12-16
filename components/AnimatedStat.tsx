
import React, { useState, useEffect, useRef } from 'react';

interface AnimatedStatProps {
  value: number;
}

export const AnimatedStat: React.FC<AnimatedStatProps> = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const animationRef = useRef<number | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    // Only animate on the first render or when the value changes.
    // The very first character will just appear, subsequent ones will animate.
    if (hasAnimated.current) {
        if (animationRef.current) {
            clearInterval(animationRef.current);
        }

        const animationDuration = 500; // ms
        const updateInterval = 25; // ms
        const totalUpdates = animationDuration / updateInterval;

        const randomUpdates = Math.floor(totalUpdates * 0.8);

        let updateCount = 0;

        animationRef.current = window.setInterval(() => {
            if (updateCount < randomUpdates) {
                // Phase 1: Rapidly show random numbers near the target
                const randomOffset = Math.floor((Math.random() - 0.5) * 20);
                const randomVal = Math.max(1, value + randomOffset);
                setDisplayValue(randomVal);
            } else {
                // Phase 2: Settle on the final value
                setDisplayValue(value);
                if (animationRef.current) {
                    clearInterval(animationRef.current);
                }
            }
            updateCount++;
        }, updateInterval);
    } else {
        setDisplayValue(value);
        hasAnimated.current = true;
    }

    return () => {
      if (animationRef.current) {
        clearInterval(animationRef.current);
      }
    };
  }, [value]);

  return <span className="text-lg font-bold w-8 text-left">{displayValue}</span>;
};

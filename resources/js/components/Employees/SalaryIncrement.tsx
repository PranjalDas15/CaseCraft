
import React, { useState } from 'react';
import Input from '../ui/FormComponents/Input';
import Date from '../ui/FormComponents/Date';

type IncrementType = 'percentage' | 'amount';

function Button({
    name,
    value,
    incrementStep,
    handleChangeStep,
}: {
    name: string;
    value: IncrementType;
    incrementStep: IncrementType;
    handleChangeStep: (step: IncrementType) => void;
}) {
    return (
        <button
            type="button"
            onClick={() => handleChangeStep(value)}
            className={`w-1/2 h-full transition-all transition-setting-1 ${incrementStep === value ? 'bg-secondary' : ''
                }`}
        >
            {name}
        </button>
    );
}

function SalaryIncrement() {
    const [incrementStep, setIncrementStep] =
        useState<IncrementType>('amount');

    const handleChangeStep = (step: IncrementType) => {
        setIncrementStep(step);
    };

    return (
        <div className='space-y-4'>

        </div>
    );
}

export default SalaryIncrement;

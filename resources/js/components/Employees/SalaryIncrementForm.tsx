
import { useEmployee } from '@/context/EmployeeContext';
import PopUpLayout from '@/layouts/PopUpLayout';
import React, { useEffect, useState } from 'react';
import Input from '../ui/FormComponents/Input';
import Date from '../ui/FormComponents/Date';
import { useForm } from '@inertiajs/react';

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
            className={`w-1/2 h-full transition-all ${incrementStep === value ? 'bg-secondary' : 'bg-primary'
                }`}
        >
            {name}
        </button>
    );
}

function SalaryIncrementForm() {
    const { setButtonState, employee, salaries } = useEmployee();

    const closePopUp = () => setButtonState(null);

    const empSalary = salaries?.find(
        (sal) => sal.emp_id === employee?.emp_id
    );

    const [incrementStep, setIncrementStep] =
        useState<IncrementType>('amount');

    const { data, setData, post, processing, errors, clearErrors } = useForm({
        inc_amount: '',
        inc_perc: '',
        misc_amount: '',
        effective_from: '',
    });

    const [updatedSalary, setUpdatedSalary] = useState({
        new_salary: 0,
        epf_amount: 0,
        insurance_amount: 0,
    });


    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        const currentSalary = Number(empSalary?.final_salary ?? 0);

        setData((previousData) => {
            const nextData = {
                ...previousData,
                [name]: value,
            };

            if (name === 'inc_amount') {
                const amount = Number(value);

                nextData.inc_perc =
                    currentSalary > 0 && value !== ''
                        ? String((amount / currentSalary) * 100)
                        : '';
            }

            if (name === 'inc_perc') {
                const percentage = Number(value);

                nextData.inc_amount =
                    currentSalary > 0 && value !== ''
                        ? String((currentSalary * percentage) / 100)
                        : '';
            }

            return nextData;
        });

        clearErrors(name as keyof typeof data);
    };


    const handleChangeStep = (step: IncrementType) => {
        setIncrementStep(step);
    };

    useEffect(() => {
        const currentSalary = Number(empSalary?.final_salary ?? 0);
        const amount = Number(data.inc_amount) || 0;
        const percentage = Number(data.inc_perc) || 0;
        const miscAmount = Number(data.misc_amount) || 0;

        const increment =
            incrementStep === 'amount'
                ? amount
                : currentSalary * (percentage / 100);

        const newSalary = currentSalary + increment + miscAmount;

        setUpdatedSalary({
            new_salary: newSalary,
            epf_amount: newSalary * 0.10,
            insurance_amount: newSalary * 0.05,
        });

    }, [
        empSalary?.final_salary,
        data.inc_amount,
        data.inc_perc,
        data.misc_amount,
        incrementStep,
    ]);

    return (
        <PopUpLayout closePopUp={closePopUp}>
            <h1 className="text-[30px] font-bold border-b">
                Salary Increment
            </h1>

            <form
                onSubmit={(e) => e.preventDefault()}
                className="space-y-2 border-b pb-4"
            >
                <div className="flex w-full items-center justify-center py-5">
                    <div className="flex w-1/2 h-[40px] overflow-hidden rounded-xl border border-secondary">
                        <Button
                            name="Amount"
                            value="amount"
                            incrementStep={incrementStep}
                            handleChangeStep={handleChangeStep}
                        />

                        <Button
                            name="Percentage"
                            value="percentage"
                            incrementStep={incrementStep}
                            handleChangeStep={handleChangeStep}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    {incrementStep === 'amount' ? (
                        <Input
                            id="inc_amount"
                            label="Increment Amount"
                            name="inc_amount"
                            placeholder="e.g. 5000"
                            value={data.inc_amount}
                            onChange={handleChange}
                        />
                    ) : (
                        <Input
                            id="inc_perc"
                            label="Increment Percentage"
                            name="inc_perc"
                            placeholder="e.g. 10"
                            value={data.inc_perc}
                            onChange={handleChange}
                        />
                    )}

                    <Input
                        id="misc_amount"
                        label="Misc Amount"
                        name="misc_amount"
                        placeholder="e.g. 1000"
                        value={data.misc_amount}
                        onChange={handleChange}
                    />

                    <Date
                        id="effective_from"
                        name="effective_from"
                        label="Effective From"
                        value={data.effective_from}
                        onChange={handleChange}
                    />
                </div>

                <div className="grid grid-cols-3 gap-4 py-4">
                    <div className="rounded-xl bg-secondary p-3">
                        <p className="text-sm">New Salary</p>
                        <p className="font-bold">
                            {updatedSalary.new_salary.toFixed(2)}
                        </p>
                    </div>

                    <div className="rounded-xl bg-secondary p-3">
                        <p className="text-sm">EPF (10%)</p>
                        <p className="font-bold">
                            {updatedSalary.epf_amount.toFixed(2)}
                        </p>
                    </div>

                    <div className="rounded-xl bg-secondary p-3">
                        <p className="text-sm">Insurance (5%)</p>
                        <p className="font-bold">
                            {updatedSalary.insurance_amount.toFixed(2)}
                        </p>
                    </div>
                </div>
            </form>
        </PopUpLayout>
    );
}

export default SalaryIncrementForm;

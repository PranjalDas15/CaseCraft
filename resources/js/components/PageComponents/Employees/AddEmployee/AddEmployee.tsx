import { BaseSalary, Department, EmploymentStatus, EmploymentType, JobTitle, Salary } from '@/types/tables'
import { toast } from 'react-toastify'
import Button from '@/components/ui/Button'
import { ArrowLeft, ArrowRight, BadgeIndianRupee, ShieldCheck, Umbrella, User, Wallet } from 'lucide-react'
import PersonalDetails from './PersonalDetails'
import EmploymentDetails from './EmploymentDetails'
import BankAndDocuments from './BankAndDocuments'
import { useForm } from '@inertiajs/react'
import React, { useState } from 'react'
import { EmployeeFormProvider } from '@/context/EmployeeFormContext'
import { AddEmployeeProps } from '@/types/types'


const AddEmployee = (props: AddEmployeeProps) => {
    return (
        <EmployeeFormProvider
            initialBaseSalaries={props.base_salaries}
            initialJobTitles={props.jobTitles}
            initialDept={props.dept}
            initialStatus={props.status}
            initialEmpType={props.empType}
        >
            <AddEmployeeForm />
        </EmployeeFormProvider>
    )
}

const AddEmployeeForm = () => {

    const { data, errors, processing, clearErrors, setData, post, reset } = useForm({
        // personal details
        emp_image: null as File | null,
        first_name: "",
        last_name: "",
        gender: "",
        email: "",
        phone: "",
        date_of_birth: "",
        address: "",
        state: "",
        country: "",
        zip_code: "",
        marital_status: "",
        blood_group: "",

        //employment details
        department_id: "",
        job_title_id: "",
        reporting_manager: "",
        emp_type_id: "",
        emp_start_date: "",
        emp_end_date: "",
        probation_start_date: "",
        probation_end_date: "",
        work_location: "",
        emp_status_id: "EMST01",

        //salary details
        bs_id: "",
        ctc_amount: "",
        effective_from: "",

        // documents
        identification_proof_type: "",
        identification_proof_file: null as File | null,
        address_proof_type: "",
        address_proof_file: null as File | null,
        pan_number: "",
        pan_card_file: null as File | null,

        //bank details
        bank_name: "",
        account_holder_name: "",
        branch_name: "",
        ifsc_code: "",
        account_number: "",
    }
    );
    const STEPS = ['Personal Details', 'Employment Details', 'Bank and Documents'] as const
    const [image, setImage] = useState<string | null>(null);
    const [fileName, setFileName] = useState<{ identity: string | null, address: string | null, pan: string | null }>({
        identity: null,
        address: null,
        pan: null
    });
    const onChangeFunction = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        // Handle file inputs
        if (e.target instanceof HTMLInputElement && e.target.type === 'file') {
            const file = e.target.files?.[0] ?? null;

            if (name === 'emp_image') {
                if (image) URL.revokeObjectURL(image);

                setImage(file ? URL.createObjectURL(file) : null);
                setData('emp_image', file);
                clearErrors('emp_image');
                return;
            }

            if (name === 'identification_proof_file') {
                setData('identification_proof_file', file);
                setFileName(prev => ({ ...prev, identity: file?.name ?? null }));
            }

            if (name === 'address_proof_file') {
                setData('address_proof_file', file);
                setFileName(prev => ({ ...prev, address: file?.name ?? null }));
            }

            if (name === 'pan_card_file') {
                setData('pan_card_file', file);
                setFileName(prev => ({ ...prev, pan: file?.name ?? null }));
            }

            clearErrors(name as keyof typeof data);
            return;
        }

        // Handle identity proof type changes
        if (name === 'identification_proof_type') {
            setData(prev => ({
                ...prev,
                identification_proof_type: value,
                identification_proof_file: null,
            }));

            setFileName(prev => ({ ...prev, identity: null }));

            clearErrors('identification_proof_type', 'identification_proof_file');
            return;
        }

        // Handle address proof type changes
        if (name === 'address_proof_type') {
            setData(prev => ({
                ...prev,
                address_proof_type: value,
                address_proof_file: null,
            }));

            setFileName(prev => ({ ...prev, address: null }));

            clearErrors('address_proof_type', 'address_proof_file');
            return;
        }

        // Handle other inputs
        setData(name as keyof typeof data, value);
        clearErrors(name as keyof typeof data);
    };


    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        post('/employees', {
            forceFormData: true,
            onSuccess: () => {
                toast.success("Employee Added Successfully.")
                if (image) {
                    URL.revokeObjectURL(image);
                }
                setImage(null);
                setFormStep(0);
                reset();
            },
            onError: () => {
                toast.error("Form validation error occured.")
            }
        });
    };


    const [formStep, setFormStep] = useState(0);
    const handleNext = () => {
        setFormStep(prev => Math.min(prev + 1, STEPS.length - 1));
    };

    const handlePrevious = () => {
        setFormStep(prev => Math.max(prev - 1, 0));
    };

    return (
        <form
            onSubmit={handleSubmit}
            className='w-full h-full flex flex-col justify-between gap-3 overflow-y-auto'
        >
            <div className='card flex items-center gap-3'>
                {STEPS.map((step, index) => (
                    <div key={step} className='flex flex-col flex-1 gap-2'>
                        <p className='text-[12px] text-text-secondary'>{step}</p>
                        <div
                            className={`w-full h-[6px] rounded-full transition-all transition-setting-1 bg-white border ${index <= formStep ? 'border-normal' : 'border-border'}`}
                        >
                            <div
                                className={`w-full h-full rounded-full bg-normal origin-left transition-all transition-setting-2 ${index <= formStep ? 'scale-x-100' : 'scale-x-0'
                                    }`}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
            {formStep === 0 && <PersonalDetails image={image} setImage={setImage} data={data} setData={setData} errors={errors} clearErrors={clearErrors} processing={processing} onChange={onChangeFunction} />}
            {formStep === 1 && <EmploymentDetails data={data} errors={errors} processing={processing} clearErrors={clearErrors} setData={setData} onChange={onChangeFunction} />}
            {formStep === 2 && <BankAndDocuments fileName={fileName} setFileName={setFileName} data={data} errors={errors} processing={processing} clearErrors={clearErrors} setData={setData} onChange={onChangeFunction} />}


            <div className='card flex justify-between'>
                <Button label='Previous' color='text-white' key='prev-btn' icon={ArrowLeft} onClickFunc={handlePrevious} type='button' disabled={formStep === 0} />

                {formStep < STEPS.length - 1 ? (
                    <Button label='Next' color='text-white' key='next-btn' icon={ArrowRight} onClickFunc={handleNext} type='button' />
                ) : (
                    <Button label='Add Employee' color='text-white' key='submit-btn' icon={User} type='submit' />
                )}
            </div>
        </form >
    );

}



export default AddEmployee
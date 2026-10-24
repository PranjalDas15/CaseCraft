import PopUpLayout from '@/layouts/PopUpLayout';
import Input from '../ui/FormComponents/Input';
import { useEmployee } from '@/context/EmployeeContext';
import Select from '../ui/FormComponents/Select';
import Date from '../ui/FormComponents/Date';
import Button from '../ui/FormComponents/Button';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import IncrementStep from './SalaryIncrement';

function UpdateForm() {
    const { jobTitles, employee, setButtonState } = useEmployee();
    const [incrementStep, setIncrementStep] = useState<'perc' | 'amount'>('perc')
    const options = jobTitles.map((job) => ({
        value: job.job_title_id,
        name: job.job_title
    }))

    const { data, setData, post, reset, clearErrors, processing, errors } = useForm({
        first_name: employee?.first_name ?? '',
        last_name: employee?.last_name ?? '',
        email: employee?.email ?? '',
        phone: employee?.phone ?? '',
        date_of_birth: employee?.date_of_birth ?? '',
        job_title_id: employee?.job_title_id ?? '',
        joining_date: employee?.joining_date ?? '',
    });

    console.log(data)

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setData(name as keyof typeof data, value);
        clearErrors(name as keyof typeof data);
    };


    const closePopUp = () => {
        setButtonState(null);
    }

    return (
        <PopUpLayout closePopUp={closePopUp}>
            <h1 className='text-[30px] font-bold border-b'>Update {employee?.emp_id}</h1>
            <form className='space-y-4 py-4 overflow-y-auto overflow-x-hidden custom-scrollbar'>
                {/* Personal Details */}
                <div className='space-y-2 border-b pb-4'>
                    <h2 className='font-semibold pb-2'>Personal Details</h2>
                    <div className='grid grid-cols-2 gap-2'>
                        <Input name='first_name' id='first_name' placeholder='Enter First Name' label='First Name' value={data?.first_name} onChange={handleChange} />
                        <Input name='last_name' id='last_name' placeholder='Enter last Name' label='Last Name' value={data?.last_name} onChange={handleChange} />
                        <Input name='email' id='email' placeholder='Enter Email' label='Email' value={data?.email} onChange={handleChange} />
                        <Input name='phone' id='phone' placeholder='Enter Phone' label='Phone Number' value={data?.phone} onChange={handleChange} />
                        <Date id='date_of_birth' name='date_of_birth' label='Date of Birth' value={data?.date_of_birth} onChange={handleChange} />
                    </div>
                </div>
                {/* Employment Details */}
                <div className='space-y-2 border-b pb-4'>
                    <h2 className='font-semibold pb-2'>Employement Details</h2>
                    <div className='grid grid-cols-2 gap-2'>
                        <Select id='job_title_id' name='job_title_id' label='Job Title' options={options} value={data?.job_title_id} onChange={handleChange} />
                        <Date id='joining_date' name='joining_date' label='Joining Date' value={data?.joining_date} onChange={handleChange} />
                        <Date id='termination_date' name='termination_date' label='Termination Date' value={data?.joining_date} onChange={handleChange} />
                    </div>
                </div>


                {/* Buttons */}
                <div>
                    <Button display={<Check />} />
                </div>
            </form>
        </PopUpLayout>
    )
}

export default UpdateForm
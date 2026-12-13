import FormHeading from '@/components/ui/FormComponents/FormHeading'
import Input from '@/components/ui/FormComponents/Input'
import { useEmployee } from '@/context/EmployeeContext'
import { useForm } from '@inertiajs/react'
import { User, UserPen } from 'lucide-react'
import { useState } from 'react'



const UpdateEmployee = () => {

    const { employee, salary } = useEmployee();
    const [updateLabel, setUpdateLabel] = useState<'status' | 'personal' | 'document'>('status')
    const { data, errors, processing, clearErrors, setData, post, reset } = useForm({
        // personal details
        emp_image: employee?.emp_image,
        first_name: employee?.first_name ?? "",
        last_name: employee?.last_name,
        gender: employee?.gender,
        email: employee?.email,
        phone: employee?.phone,
        date_of_birth: employee?.date_of_birth,
        address: employee?.address,
        state: employee?.state,
        country: employee?.country,
        zip_code: employee?.zip_code,
        marital_status: employee?.marital_status,
        blood_group: employee?.blood_group,

        //employment details
        department_id: employee?.employment?.job_title?.department?.dept_name,
        job_title_id: employee?.employment?.job_title_id,
        reporting_manager: employee?.employment?.reporting_manager,
        emp_type_id: employee?.employment?.emp_type_id,
        emp_start_date: employee?.employment?.emp_start_date,
        emp_end_date: employee?.employment?.emp_end_date,
        probation_start_date: employee?.employment?.probation_start_date,
        probation_end_date: employee?.employment?.probation_end_date,
        notice_start_date: employee?.employment?.notice_start_date,
        notice_end_date: employee?.employment?.notice_end_date,
        leave_start_date: employee?.employment?.leave_start_date,
        leave_end_date: employee?.employment?.leave_end_date,
        work_location: employee?.employment?.work_location,
        emp_status_id: employee?.employment?.emp_status_id,

        // documents
        identification_proof_type: employee?.documents?.identification_proof_type,
        identification_proof_file: employee?.documents?.identification_proof_file,
        address_proof_type: employee?.documents?.address_proof_type,
        address_proof_file: employee?.documents?.address_proof_file,
        pan_number: employee?.documents?.pan_number,
        pan_card_file: employee?.documents?.pan_card_file,

        //bank details
        bank_name: employee?.banking?.bank_name,
        account_holder_name: employee?.banking?.account_holder_name,
        branch_name: employee?.banking?.branch_name,
        ifsc_code: employee?.banking?.ifsc_code,
        account_number: employee?.banking?.account_number,
    }
    );

    const onChangeFunction = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {

        const { name, value } = e.target;
        setData(name as keyof typeof data, value);

        clearErrors(name as keyof typeof data);
    };
    return (
        <div className='card'>
            <form>
                <FormHeading head='Update Employee Details' icon={UserPen} classname='border-b border-border' />
                <div>
                    <Input icon={User} label='First Name' name='first_name' value={data?.first_name} onChange={onChangeFunction} />
                </div>
            </form>
        </div>
    )
}

export default UpdateEmployee
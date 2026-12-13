import { EMP_DETAILS } from '@/assets/assets';
import FormHeading from '@/components/ui/FormComponents/FormHeading';
import { formatDate, formatDateAndTime, formatedValue, getAge, getFullName } from '@/lib/actions/utils';
import { Employees, Salary } from '@/types/tables';
import DisplayData from './DisplayData';
import { useEmployee } from '@/context/EmployeeContext';

const Overview = () => {
    const { employee } = useEmployee();
    const INFO_PANEL = [
        {
            head: EMP_DETAILS.sub_head1.head, icon: EMP_DETAILS.sub_head1.icon,
            items: [
                { head: "Full Name", data: getFullName(employee.first_name, employee.last_name) },
                { head: "Date of Birth", data: formatDate(employee?.date_of_birth) },
                { head: "Age", data: getAge(employee?.date_of_birth) },
                { head: "Gender", data: formatedValue(employee?.gender) },
                { head: "Marital Status", data: formatedValue(employee?.marital_status) },
                { head: "Blood Group", data: formatedValue(employee?.blood_group) },
            ]
        },
        {
            head: EMP_DETAILS.sub_head2.head, icon: EMP_DETAILS.sub_head2.icon,
            items: [
                { head: "Email Address", data: employee?.email },
                { head: "Phone", data: employee?.phone },
                { head: "Address", data: employee?.address },
                { head: "Zip Code", data: employee?.zip_code },
                { head: "State/Province", data: employee?.state },
                { head: "Country", data: employee?.country }
            ]
        },
        {
            head: EMP_DETAILS.sub_head3.head, icon: EMP_DETAILS.sub_head3.icon,
            items: [
                { head: "Identification Proof Type", data: formatedValue(employee?.documents?.identification_proof_type) },
                { head: "Address Proof Type", data: formatedValue(employee?.documents?.address_proof_type) }
            ]
        },
        {
            head: EMP_DETAILS.sub_head4.head, icon: EMP_DETAILS.sub_head4.icon,
            items: [
                { head: "Department", data: employee?.employment?.job_title?.department?.dept_name },
                { head: "Designation", data: employee?.employment?.job_title?.job_title },
                { head: "Employee Status", data: employee?.employment?.emp_status?.emp_status }
            ]
        }
    ]
    return (
        <div className='col-span-4 rounded-xl w-full h-full flex flex-col gap-3'>

            <div className='w-full h-full grid grid-cols-1 2xl:grid-cols-2 gap-3'>
                {INFO_PANEL.map((info, index) => (
                    <div key={index} className={`w-full p-3 bg-secondary border border-border rounded-xl space-y-1`}>
                        <FormHeading head={info.head} icon={info.icon} />
                        <DisplayData display={info.items} />
                    </div>
                ))}
            </div>
            <div className='h-fit bg-secondary p-3 border border-border rounded-xl'>
                <FormHeading classname='border-b border-border' head={EMP_DETAILS.sub_head5.head} icon={EMP_DETAILS.sub_head5.icon} />
                <div className='grid grid-cols-2 py-2'>
                    <div className='flex gap-3'>
                        <h3 className='text-nowrap font-bold text-[14px]'>Created At</h3>
                        <p className='text-text-secondary text-[14px]'>{formatDateAndTime(employee?.created_at)}</p>
                    </div>
                    <div className='flex gap-3'>
                        <h3 className='text-nowrap font-bold text-[14px]'>Updated At</h3>
                        <p className='text-text-secondary text-[14px]'>{formatDateAndTime(employee?.updated_at)}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Overview
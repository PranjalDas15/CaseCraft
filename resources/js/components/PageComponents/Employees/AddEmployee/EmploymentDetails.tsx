import { EPF_PERC, FIN_SAL_PERC, INS_PERC, WORK_LOCATION_OPTIONS } from '@/assets/assets'
import Date from '@/components/ui/FormComponents/Date'
import FormHeading from '@/components/ui/FormComponents/FormHeading'
import Input from '@/components/ui/FormComponents/Input'
import Select from '@/components/ui/FormComponents/Select'
import { useEmployeeForm } from '@/context/EmployeeFormContext'
import { EmployeeFormProps } from '@/types/types'
import { InertiaFormProps } from '@inertiajs/react'
import { Activity, BadgeIndianRupee, BriefcaseBusiness, Building2, Calendar, Calendar1, CalendarCheck, CalendarDays, CalendarX, Heart, Hourglass, Layers, LucideIcon, Map, MapPin, ShieldCheck, Umbrella, User, UserRoundCheck, Wallet, Workflow } from 'lucide-react'
import React from 'react'
import SalaryStructure, { SalaryBGColor, SalaryIconColor } from './SalaryStructure'
interface PersonalDetailsProps {
    data: EmployeeFormProps
    errors: Partial<Record<
        keyof EmployeeFormProps, string>>
    processing: boolean
    setData: InertiaFormProps<EmployeeFormProps>['setData'];
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void
    clearErrors: InertiaFormProps<EmployeeFormProps>['clearErrors'];
}

const EmploymentDetails = ({ data, setData, errors, processing, onChange, clearErrors }: PersonalDetailsProps) => {
    const { dept, jobTitles, base_salaries, status, empType } = useEmployeeForm();
    const DEPT_OPTIONS = dept.map((d) => ({
        value: d.dept_id,
        name: d.dept_name
    }));

    const JOBTITLES_OPTIONS = jobTitles.filter((j) => j.dept_id === data.department_id).map((option) => ({
        value: option.job_title_id,
        name: option.job_title
    }));

    const EMPLOYMENT_STATUS_OPTIONS = status.filter((s) => s?.emp_status === 'Active' || s?.emp_status === 'On Probation').map((option) => ({
        value: option?.emp_status_id,
        name: option?.emp_status
    }));

    const EMPLOYMENT_TYPE_OPTIONS = empType.map((option) => ({
        value: option?.emp_type_id,
        name: option?.emp_type
    }));

    const BASE_SALARY = Number(base_salaries.find((bs) => bs.job_title_id === data.job_title_id)?.base_salary);

    const SALARY_STRUCTURE = [
        {
            label: 'CTC Amount',
            value: BASE_SALARY ? BASE_SALARY : 0,
            icon: Layers,
            text_color: 'normal',
            bg_color: 'normal'
        },
        {
            label: 'EPF Amount',
            value: Number(BASE_SALARY * EPF_PERC) || 0,
            icon: ShieldCheck,
            text_color: 'success',
            bg_color: 'success'
        },
        {
            label: 'Insurance Amount',
            value: Number(BASE_SALARY * INS_PERC) || 0,
            icon: Umbrella,
            text_color: 'violet',
            bg_color: 'violet'
        },
        {
            label: 'In-hand Salary',
            value: Number(BASE_SALARY * FIN_SAL_PERC) || 0,
            icon: Wallet,
            text_color: 'warn',
            bg_color: 'warn'
        },
    ] satisfies {
        label: string;
        value: number;
        icon: LucideIcon;
        text_color: SalaryBGColor;
        bg_color: SalaryIconColor;
    }[];


    const CURRENT_EMP_TYPE = EMPLOYMENT_TYPE_OPTIONS.find((type) => type.value === data?.emp_type_id)?.name;
    return (
        <div className='w-full h-full grid grid-cols-3 gap-3 overflow-y-auto'>
            <div className='col-span-2 flex flex-col gap-3 card'>
                <div className='flex flex-col gap-2'>
                    <FormHeading head='Employment Information' icon={BriefcaseBusiness} />
                    <div className=' grid grid-cols-3 gap-3 w-full'>
                        <Select<EmployeeFormProps>
                            label='Department'
                            icon={Building2}
                            processing={processing}
                            required
                            defaultValue='Select Department'
                            value={data?.department_id}
                            customFunc
                            setCustomFunc={(value) => {
                                setData((prev) => ({
                                    ...prev,
                                    department_id: value,
                                    job_title_id: "",
                                    bs_id: "",
                                    ctc_amount: "",
                                }));

                                clearErrors('department_id');
                                clearErrors('job_title_id');
                            }}
                            options={DEPT_OPTIONS}
                            error={errors.job_title_id && 'The department is required.'}
                            clearError={() => clearErrors('job_title_id')}
                        />
                        <Select<EmployeeFormProps>
                            label='Job Title'
                            icon={BriefcaseBusiness}
                            processing={processing || !data?.department_id}
                            required
                            defaultValue='Select Job Title'
                            value={data.job_title_id}
                            customFunc
                            setCustomFunc={(value) => {
                                const selectedSalary = base_salaries.find(
                                    (bs) => bs.job_title_id === value
                                );

                                const baseSalary = Number(selectedSalary?.base_salary ?? 0);

                                setData((prev) => ({
                                    ...prev,
                                    job_title_id: value,
                                    bs_id: selectedSalary?.bs_id ?? '',
                                    ctc_amount: String(baseSalary),
                                }));

                                clearErrors('job_title_id');
                            }}
                            name='job_title_id'
                            options={JOBTITLES_OPTIONS}
                            error={errors.job_title_id}
                            clearError={() => clearErrors('job_title_id')}
                        />
                        <Input icon={UserRoundCheck} label='Reporting Manager' value={data.reporting_manager} placeholder='Enter Reporting Manager' name='reporting_manager' id='reporting_manager' error={errors.reporting_manager} processing={processing} onChange={onChange} />
                        <Select<EmployeeFormProps>
                            label='Work Location'
                            icon={MapPin}
                            processing={processing}
                            required
                            defaultValue='Select Work Location'
                            value={data.work_location}
                            name='work_location'
                            setData={setData}
                            options={WORK_LOCATION_OPTIONS}
                            error={errors.work_location}
                            clearError={() => clearErrors('work_location')}
                        />

                    </div>
                </div>

                <div className='flex flex-col gap-2'>
                    <FormHeading head='Employment Timeline & Dates' icon={CalendarDays} />

                    <div className='grid grid-cols-3 gap-3 w-full'>

                        <Select<EmployeeFormProps>
                            label='Employment Type'
                            icon={Workflow}
                            processing={processing}
                            required
                            defaultValue='Select Employment Type'
                            value={data.emp_type_id}
                            customFunc
                            setCustomFunc={(value) => {
                                setData(prev => ({
                                    ...prev,
                                    emp_type_id: value,
                                    emp_status_id: value !== 'EMPT01'
                                        ? 'EMST01'
                                        : prev.emp_status_id,
                                }));

                                clearErrors('emp_type_id', 'emp_status_id');
                            }}
                            options={EMPLOYMENT_TYPE_OPTIONS}
                            error={errors.emp_type_id}
                            clearError={() => clearErrors('emp_type_id')}
                        />
                        <Date icon={CalendarCheck} label={`${CURRENT_EMP_TYPE === 'Permanent' || !CURRENT_EMP_TYPE ? 'Employment' : CURRENT_EMP_TYPE} Start Date`} value={data.emp_start_date} name='emp_start_date' id='emp_start_date' error={errors.emp_start_date} processing={processing} onChange={onChange} />
                        {data?.emp_type_id !== 'EMPT01' && data?.emp_type_id !== "" && <Date icon={CalendarX} label={`${CURRENT_EMP_TYPE} End Date`} value={data.emp_end_date} name='emp_end_date' id='emp_end_date' error={errors.emp_end_date} processing={processing} onChange={onChange} />}
                        <Select<EmployeeFormProps>
                            className='col-start-1'
                            label='Employment Status'
                            icon={Activity}
                            processing={processing || data?.emp_type_id !== 'EMPT01'}
                            required
                            defaultValue='Select Employment Status'
                            value={data.emp_status_id}
                            name='emp_status_id'
                            setData={setData}
                            options={EMPLOYMENT_STATUS_OPTIONS}
                            error={errors.emp_status_id}
                            clearError={() => clearErrors('emp_status_id')}
                        />
                        {data?.emp_status_id === 'EMST06' && data?.emp_type_id === 'EMPT01' && <>
                            <Date icon={CalendarX} label='Probation Start Date' value={data.probation_start_date} name='probation_start_date' id='probation_start_date' error={errors.probation_start_date} processing={processing} onChange={onChange} />
                            <Date icon={CalendarX} label='Probation End Date' value={data.probation_end_date} name='probation_end_date' id='probation_end_date' error={errors.probation_end_date} processing={processing} onChange={onChange} />

                        </>}
                    </div>
                </div>
            </div>
            <div className='card flex flex-col h-full gap-3'>
                <FormHeading classname='h-fit' head='Salary Structure' icon={BadgeIndianRupee} />
                <div className='flex flex-col gap-3 h-full'>
                    <Date icon={CalendarDays} label='Salary Effective from' value={data.effective_from} name='effective_from' id='effective_from' error={errors.effective_from} processing={processing} onChange={onChange} />
                    <SalaryStructure salStructure={SALARY_STRUCTURE} />
                </div>
            </div>
        </div>
    )
}

export default EmploymentDetails
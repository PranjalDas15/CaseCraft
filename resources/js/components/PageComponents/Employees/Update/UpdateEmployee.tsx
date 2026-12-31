import FormHeading from '@/components/ui/FormComponents/FormHeading'
import Input from '@/components/ui/FormComponents/Input'
import { useEmployee } from '@/context/EmployeeContext'
import { Employees, EmploymentStatus, EmploymentType, JobTitle, Role, Salary } from '@/types/tables'
import { useForm, usePage } from '@inertiajs/react'
import { PageProps, router } from '@inertiajs/core';
import { ArrowLeft, AtSignIcon, Cake, CalendarRange, Check, FilePen, Hash, Heart, Image, Map, MapPin, Pen, Pin, RotateCw, User, UserPen, VenusAndMars } from 'lucide-react'
import { useState } from 'react'
import Button from '@/components/ui/Button'
import Select from '@/components/ui/FormComponents/Select'
import Date from '@/components/ui/FormComponents/Date'
import TextArea from '@/components/ui/FormComponents/TextArea'
import { formatedValue, getFullName } from '@/lib/actions/utils'
import { assets, EMP_ADD_IMAGE, GENDER_OPTIONS, MARITAL_STATUS_OPTIONS, STATES_OPTIONS, WORK_LOCATION_OPTIONS } from '@/assets/assets'
import { toast } from 'react-toastify'
import { InertiaProps } from '@/types/types'


const UpdateEmployee = () => {

    const { employee, salary } = useEmployee();
    const [image, setImage] = useState<string | null>(null);
    const [showConfirmation, setShowConfirmation] = useState<boolean>(false);
    const { appData } = usePage<InertiaProps>().props;
    const { data, errors, processing, clearErrors, setData, patch, reset } = useForm({
        // personal details
        emp_image: null as File | null,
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
        reporting_manager: employee?.employment?.reporting_manager ?? "",
        emp_type_id: employee?.employment?.emp_type_id ?? "",
        emp_start_date: employee?.employment?.emp_start_date,
        emp_end_date: employee?.employment?.emp_end_date ?? "",
        probation_start_date: employee?.employment?.probation_start_date ?? "",
        probation_end_date: employee?.employment?.probation_end_date ?? "",
        notice_start_date: employee?.employment?.notice_start_date ?? "",
        notice_end_date: employee?.employment?.notice_end_date ?? "",
        suspension_start_date: employee?.employment?.suspension_start_date ?? "",
        suspension_end_date: employee?.employment?.suspension_end_date ?? "",
        leave_start_date: employee?.employment?.leave_start_date ?? "",
        leave_end_date: employee?.employment?.leave_end_date ?? "",
        work_location: employee?.employment?.work_location ?? "",
        emp_status_id: employee?.employment?.emp_status_id ?? "",
        status_effective_from: "",
        status_remarks: "",

        // documents
        identification_proof_type: employee?.documents?.identification_proof_type,
        identification_proof_file: null,
        address_proof_type: employee?.documents?.address_proof_type,
        address_proof_file: null,
        pan_number: employee?.documents?.pan_number,
        pan_card_file: null,

        //bank details
        bank_name: employee?.banking?.bank_name,
        account_holder_name: employee?.banking?.account_holder_name,
        branch_name: employee?.banking?.branch_name,
        ifsc_code: employee?.banking?.ifsc_code,
        account_number: employee?.banking?.account_number,
    }
    );

    const CURRENT_EMP_STATUS = appData?.employeeStatuses.find(
        (status) => status.emp_status_id === employee?.employment?.emp_status_id
    )?.emp_status;

    const ALLOWED_NEXT_STATUSES: Record<string, string[]> = {
        Active: ['On Probation', 'On Leave', 'Suspended', 'Notice Period', 'Resigned', 'Terminated', 'Retired'],
        'On Probation': ['Active'],
        'On Leave': ['Active'],
        Suspended: ['Active'],
        'Notice Period': ['Resigned'],
        Resigned: [],
        Terminated: [],
        Retired: [],
    };

    const allowedStatusNames = ALLOWED_NEXT_STATUSES[CURRENT_EMP_STATUS ?? ''] ?? [];

    const EMP_STATUS_OPTIONS = appData?.employeeStatuses
        .filter((status) =>
            status.emp_status_id === employee?.employment?.emp_status_id ||
            allowedStatusNames.includes(status.emp_status)
        )
        .map((status) => ({
            name: status.emp_status,
            value: status.emp_status_id,
        }));

    const EMP_TYPE_OPTIONS = appData?.employementTypes.map((status) => ({
        name: status.emp_type,
        value: status.emp_type_id
    }));

    const GENERAL_MANAGER_TITLE = 'JT025';

    const IS_DEPARTMENT_MANAGER = appData?.jobTitles.some(
        (j) =>
            j.job_title_id === employee.employment.job_title_id &&
            j.reporting_manager
    );

    const REPORTING_MANAGER_TITLE = IS_DEPARTMENT_MANAGER
        ? GENERAL_MANAGER_TITLE
        : (
            appData?.jobTitles.find(
                (j) =>
                    j.dept_id === employee.employment.job_title?.dept_id &&
                    j.reporting_manager
            )
        )?.job_title_id ?? "";

    const REPORTING_MANAGER_OPTIONS = appData?.employees
        ?.filter((e) =>
            e.emp_id !== employee.emp_id &&
            e.employment?.job_title_id === REPORTING_MANAGER_TITLE
        )
        .map((option) => ({
            name: getFullName(option.first_name, option.last_name),
            value: option.emp_id
        })) ?? [];

    const SELECTED_EMP_STATUS = appData?.employeeStatuses.find(
        (status) => status.emp_status_id === data.emp_status_id
    )?.emp_status;

    const DATE_FIELDS_STATUS = CURRENT_EMP_STATUS === 'Active'
        ? SELECTED_EMP_STATUS
        : CURRENT_EMP_STATUS;


    const onChangeFunction = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {

        const { name, value } = e.target;
        if (e.target instanceof HTMLInputElement && e.target.type === 'file') {
            const file = e.target.files?.[0] ?? null;

            if (name === 'emp_image') {
                if (image) URL.revokeObjectURL(image);

                setImage(file ? URL.createObjectURL(file) : null);
                setData('emp_image', file);
                clearErrors('emp_image');
                return;
            }

            clearErrors(name as keyof typeof data);
            return;
        }

        setData(name as keyof typeof data, value);

        clearErrors(name as keyof typeof data);
    };

    const handleUpdate = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        setShowConfirmation(false);
        patch(`/employees/${employee?.emp_id}/update`, {
            forceFormData: true,
            onSuccess: () => {
                toast.success("Employee Added Successfully.");
                router.reload();
            },
            onError: () => {
                console.log(errors)
                toast.error("Form validation error occured.")
            }
        });
    };

    const handleConfirmUpdate = () => {
        setShowConfirmation(!showConfirmation)
    }

    return (
        <div className='w-full h-full min-h-0 flex flex-col'>
            <form onSubmit={handleUpdate} className={`relative w-full xl:h-full flex flex-col gap-3`}>
                <div className={`${showConfirmation && 'pointer-events-none'} flex flex-col xl:flex-row gap-3 w-full h-full min-h-0`}>

                    {/* Employee Update */}
                    <div className='card w-full flex flex-col xl:overflow-y-auto custom-scrollbar'>
                        {/* Employee Personal Picture Update */}
                        <div className='flex flex-col pb-3'>
                            <FormHeading head='Update Profile Picture' body="Update the employee' s basic personal and demographic information" icon={Image} />
                            <div className='w-full card flex gap-5 items-center'>
                                <div className='size-[100px] rounded-full p-1 border-2 border-normal overflow-hidden'>
                                    <img className='size-full rounded-full' src={employee.emp_image_url ? employee.emp_image_url : assets.default_profile} />
                                </div>
                                <div className='flex flex-col gap-1'>
                                    <FormHeading head='Employee Picture' />
                                    <div className='text-[10px] font-light'>
                                        {EMP_ADD_IMAGE.instructions.map((i, index) => (
                                            <p key={index}>{i}</p>
                                        ))}
                                    </div>
                                    <label className='w-fit'>
                                        <input type="file" accept="image/*" name='emp_image' id='emp_image' alt="" className='sr-only' onChange={onChangeFunction} />
                                        <label htmlFor="emp_image" className='text-[12px] text-normal font-medium cursor-pointer'>Add profile picture</label>
                                    </label>
                                </div>
                            </div>
                        </div>
                        {/* Employee Personal Information Update */}
                        <div className='flex flex-col'>
                            <FormHeading head='Update Personal Information' body="Update the employee' s basic personal and demographic information" icon={UserPen} />
                            <div className='grid grid-cols-2 gap-2'>
                                <Input
                                    icon={User}
                                    label='First Name'
                                    name='first_name'
                                    value={data.first_name}
                                    onChange={onChangeFunction}
                                    processing={processing}
                                    error={errors.first_name}
                                />
                                <Input
                                    icon={User}
                                    label='Last Name'
                                    name='last_name'
                                    value={data.last_name}
                                    onChange={onChangeFunction}
                                    processing={processing}
                                    error={errors.last_name}
                                />

                                <Select
                                    icon={VenusAndMars}
                                    label='Gender'
                                    options={GENDER_OPTIONS}
                                    defaultValue='Select Gender'
                                    name='gender'
                                    value={data.gender}
                                    setData={setData}
                                    error={errors.gender}
                                    processing={processing}
                                />

                                <Date
                                    label='Date of Birth'
                                    icon={Cake}
                                    name='date_of_birth'
                                    value={data.date_of_birth}
                                    onChange={onChangeFunction}
                                    error={errors.date_of_birth}
                                    processing={processing}
                                />

                                <Select
                                    icon={Heart}
                                    label='Marital Status'
                                    options={MARITAL_STATUS_OPTIONS}
                                    defaultValue='Select Marital Status'
                                    name='marital_status'
                                    value={data.marital_status}
                                    setData={setData}
                                    error={errors.marital_status}
                                    processing={processing}
                                />
                                <Input
                                    icon={User}
                                    label='Blood Group'
                                    name='blood_group'
                                    value={data.blood_group}
                                    onChange={onChangeFunction}
                                    processing={processing}
                                    error={errors.blood_group}
                                />
                            </div>
                        </div>
                        {/* Employee Contact Information Update */}

                        <div className='flex flex-col'>
                            <FormHeading head='Update Contact Details' body="Manage employee communication and residential details." icon={UserPen} />
                            <div className='grid grid-cols-2 gap-2'>
                                <Input
                                    icon={User}
                                    label='Email Address'
                                    name='email'
                                    value={data.email}
                                    onChange={onChangeFunction}
                                    processing={processing}
                                    error={errors.email}
                                />
                                <Input
                                    icon={User}
                                    label='Phone Number'
                                    type='number'
                                    name='phone'
                                    value={data.phone}
                                    onChange={onChangeFunction}
                                    processing={processing}
                                    error={errors.phone}
                                />
                                <TextArea
                                    className='col-span-2'
                                    rows={2}
                                    label='Address'
                                    name='address'
                                    value={data.address}
                                    onChange={onChangeFunction}
                                    processing={processing}
                                    error={errors.address}
                                />

                                <Input

                                    icon={Hash}
                                    label='Zip Code'
                                    name='zip_code'
                                    value={data.zip_code}
                                    onChange={onChangeFunction}
                                    processing={processing}
                                    error={errors.zip_code}
                                />

                                <Select
                                    icon={MapPin}
                                    label='State'
                                    options={STATES_OPTIONS}
                                    defaultValue='Select State'
                                    name='state'
                                    value={data.state}
                                    setData={setData}
                                    error={errors.state}
                                    processing={processing}
                                />

                                <Input

                                    icon={Map}
                                    label='Country'
                                    name='country'
                                    value={data.country}
                                    onChange={onChangeFunction}
                                    processing={processing}
                                    error={errors.country}
                                />
                            </div>
                        </div>
                    </div>

                    <div className='w-full h-full flex flex-col gap-3'>
                        {/* Employee Status Update */}
                        <div className='card h-full flex flex-col overflow-y-auto  custom-scrollbar'>
                            <FormHeading head='Update Employment Status' body='Manage employment status, work location, employment type, and reporting manager.' icon={FilePen} />
                            <div className='grid grid-cols-2 gap-2'>
                                <Select
                                    icon={User}
                                    label='Status'
                                    options={EMP_STATUS_OPTIONS}
                                    defaultValue='Select Status'
                                    name='emp_status_id'
                                    value={data.emp_status_id}
                                    setData={setData}
                                    processing={processing}
                                />
                                {SELECTED_EMP_STATUS === 'Active' && CURRENT_EMP_STATUS !== 'Active' && (
                                    <Date
                                        icon={CalendarRange}
                                        label='Active Effective From'
                                        value={data.status_effective_from}
                                        name='status_effective_from'
                                        onChange={onChangeFunction}
                                        processing={processing}
                                    />
                                )}
                                <Date
                                    icon={CalendarRange}
                                    label={DATE_FIELDS_STATUS === 'On Probation'
                                        ? 'Probation Start Date'
                                        : DATE_FIELDS_STATUS === 'On Leave'
                                            ? 'Leave Start Date'
                                            : DATE_FIELDS_STATUS === 'Notice Period'
                                                ? 'Notice Start Date'
                                                : DATE_FIELDS_STATUS === 'Suspended'
                                                    ? 'Suspention Start Date'
                                                    : 'Employment Start Date'}
                                    value={(DATE_FIELDS_STATUS === 'On Probation'
                                        ? data.probation_start_date
                                        : DATE_FIELDS_STATUS === 'On Leave'
                                            ? data.leave_start_date
                                            : DATE_FIELDS_STATUS === 'Notice Period'
                                                ? data.notice_start_date
                                                : DATE_FIELDS_STATUS === 'Suspended'
                                                    ? data.suspension_start_date
                                                    : data.emp_start_date)
                                        ?? undefined}
                                    name={DATE_FIELDS_STATUS === 'On Probation'
                                        ? 'probation_start_date'
                                        : DATE_FIELDS_STATUS === 'On Leave'
                                            ? 'leave_start_date'
                                            : DATE_FIELDS_STATUS === 'Notice Period'
                                                ? 'notice_start_date'
                                                : DATE_FIELDS_STATUS === 'Suspended'
                                                    ? 'suspension_start_date'
                                                    : 'emp_start_date'}
                                    onChange={onChangeFunction}
                                    processing={processing || !(['On Probation', 'On Leave', 'Notice Period', 'Suspended'] as string[]).includes(DATE_FIELDS_STATUS ?? '')}
                                />
                                <Date
                                    icon={CalendarRange}
                                    label={DATE_FIELDS_STATUS === 'On Probation'
                                        ? 'Probation End Date'
                                        : DATE_FIELDS_STATUS === 'On Leave'
                                            ? 'Leave End Date'
                                            : DATE_FIELDS_STATUS === 'Notice Period'
                                                ? 'Notice End Date'
                                                : DATE_FIELDS_STATUS === 'Suspended'
                                                    ? 'Suspention End Date'
                                                    : 'Employment End Date'}
                                    value={(DATE_FIELDS_STATUS === 'On Probation'
                                        ? data.probation_end_date
                                        : DATE_FIELDS_STATUS === 'On Leave'
                                            ? data.leave_end_date
                                            : DATE_FIELDS_STATUS === 'Notice Period'
                                                ? data.notice_end_date
                                                : DATE_FIELDS_STATUS === 'Suspended'
                                                    ? data.suspension_end_date
                                                    : data.emp_end_date) ?? undefined}
                                    name={DATE_FIELDS_STATUS === 'On Probation'
                                        ? 'probation_end_date'
                                        : DATE_FIELDS_STATUS === 'On Leave'
                                            ? 'leave_end_date'
                                            : DATE_FIELDS_STATUS === 'Notice Period'
                                                ? 'notice_end_date'
                                                : DATE_FIELDS_STATUS === 'Suspended'
                                                    ? 'suspension_end_date'
                                                    : 'emp_end_date'}
                                    onChange={onChangeFunction}
                                    processing={processing}
                                />
                                <TextArea rows={2} className='col-span-2' label='Remarks' value={data.status_remarks} onChange={onChangeFunction} name='status_remarks' />
                            </div>
                        </div>
                        {/* Employment Update */}
                        <div className='card h-fit flex flex-col'>
                            <FormHeading head='Update Employment Details' body='Update employment status, work location, employment type, and reporting manager.' icon={FilePen} />
                            <div className='grid grid-cols-2 gap-3'>
                                <Select
                                    label='Reporting Manager'
                                    icon={User}
                                    processing={processing}
                                    options={REPORTING_MANAGER_OPTIONS}
                                    defaultValue='Select Reporting Manager'
                                    name='reporting_manager'
                                    value={data.reporting_manager}
                                    setData={setData}
                                />
                                <Select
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

                                <Select
                                    label='Employment Type'
                                    icon={MapPin}
                                    processing={processing}
                                    required
                                    defaultValue='Select Work Location'
                                    value={data.emp_type_id}
                                    name='emp_type_id'
                                    setData={setData}
                                    options={EMP_TYPE_OPTIONS}
                                    error={errors.emp_type_id}
                                    clearError={() => clearErrors('emp_type_id')}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className={`${showConfirmation && 'pointer-events-none'}  card flex justify-between gap-2 w-full py-3`}>
                    <Button processing={processing} icon={ArrowLeft} label='Back' type='button' color='default' onClickFunc={() => router.visit(`/employees/${employee?.emp_id}`)} />
                    <div className='flex w-fit gap-2'>
                        <Button processing={processing} icon={RotateCw} label='Reset' type='button' color='default' onClickFunc={() => { reset() }} />
                        <Button processing={processing} loading={processing} icon={Check} label='Update' type='button' onClickFunc={() => setShowConfirmation(true)} color='normal' />
                    </div>
                </div>

                <div className={`${showConfirmation ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'} card absolute bottom-3 left-1/2 -translate-x-1/2 w-[500px] flex flex-col gap-3 shadow-xl transition-all transition-setting-1 z-999`}>
                    <FormHeading head='Confirm Employee Update' body={`Employee: ${employee.emp_id}`} />
                    <h3>Are you sure you want to save the changes?</h3>
                    <div className='flex items-center gap-3'>
                        <Button processing={processing} label='Confirm' color='normal' type='submit' />
                        <Button processing={processing} label='Decline' color='danger' onClickFunc={() => setShowConfirmation(false)} />
                    </div>
                </div>
            </form>
        </div>
    )
}

export default UpdateEmployee
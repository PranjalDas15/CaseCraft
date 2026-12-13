import { EMP_ADD_IMAGE, GENDER_OPTIONS, MARITAL_STATUS_OPTIONS, STATES_OPTIONS } from '@/assets/assets'
import Date from '@/components/ui/FormComponents/Date'
import FormHeading from '@/components/ui/FormComponents/FormHeading'
import Input from '@/components/ui/FormComponents/Input'
import InputImage from '@/components/ui/FormComponents/InputImage'
import Select from '@/components/ui/FormComponents/Select'
import TextArea from '@/components/ui/FormComponents/TextArea'
import { EmployeeFormProps } from '@/types/types'
import { InertiaFormProps } from '@inertiajs/react'
import { AtSign, Calendar, Droplet, Hash, Heart, MapPin, MapPinned, Smartphone, User, User2, VenusAndMars } from 'lucide-react'

interface PersonalDetailsProps {
    image: string | null
    setImage: React.Dispatch<React.SetStateAction<string | null>>
    data: EmployeeFormProps
    errors: Partial<Record<
        keyof EmployeeFormProps, string>>
    processing: boolean
    setData: InertiaFormProps<EmployeeFormProps>['setData'];
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void
    clearErrors: InertiaFormProps<EmployeeFormProps>['clearErrors'];
}

const PersonalDetails = ({ image, setImage, data, setData, errors, processing, onChange, clearErrors }: PersonalDetailsProps) => {

    const handleRemoveImage = (
        e: React.MouseEvent<HTMLButtonElement>
    ) => {
        e.preventDefault();

        if (image) {
            URL.revokeObjectURL(image);
        }

        setImage(null);
        setData('emp_image', null);
        clearErrors('emp_image');
    };



    return (
        <div className='card w-full h-full flex flex-col gap-2 overflow-y-auto'>
            <FormHeading head='Personal Details' icon={User2} classname='border-b border-border' />
            <div className='flex gap-6 px-4'>
                <div className='flex w-[400px]'>
                    <InputImage
                        className='w-[200px] h-[200px]'
                        label={EMP_ADD_IMAGE.label}
                        id='emp_image'
                        name='emp_image'
                        value={image ?? undefined}
                        onChange={onChange}
                        onRemoveImage={handleRemoveImage}
                        error={errors.emp_image}
                        required
                        instructions={EMP_ADD_IMAGE.instructions}
                    />
                </div>
                <div className='grid grid-cols-3 gap-3 w-full col-span-2'>
                    {/* Name */}
                    <Input icon={User} label='First Name' value={data.first_name} placeholder='Enter First Name' name='first_name' id='first_name' error={errors.first_name} processing={processing} onChange={onChange} />
                    <Input icon={User} label='Last Name' value={data.last_name} placeholder='Enter Last Name' name='last_name' id='last_name' error={errors.last_name} processing={processing} onChange={onChange} />
                    <Select<EmployeeFormProps>
                        className='col-start-1 col-span-1'
                        label='Gender'
                        icon={VenusAndMars}
                        processing={processing}
                        required
                        defaultValue='Select Gender'
                        value={data.gender}
                        name='gender'
                        setData={setData}
                        options={GENDER_OPTIONS}
                        error={errors.gender}
                        clearError={() => clearErrors('gender')}
                    />
                    <Date icon={Calendar} label='Date of Birth' value={data.date_of_birth} name='date_of_birth' id='date_of_birth' error={errors.date_of_birth} processing={processing} onChange={onChange} />
                    <Input icon={AtSign} label='Email Address' value={data.email} placeholder='Email Address' name='email' id='email' error={errors.email} processing={processing} onChange={onChange} />
                    <Input icon={Smartphone} label='Phone Number' value={data.phone} placeholder='Phone Number' name='phone' id='phone' error={errors.phone} processing={processing} onChange={onChange} />
                    <Select<EmployeeFormProps>
                        className='col-span-6 sm:col-span-1'
                        label='Marital Status'
                        icon={Heart}
                        processing={processing}
                        required
                        defaultValue='Select Matital Status'
                        value={data.marital_status}
                        name='marital_status'
                        setData={setData}
                        options={MARITAL_STATUS_OPTIONS}
                        error={errors.marital_status}
                        clearError={() => clearErrors('marital_status')}
                    />
                    <Input icon={Droplet} label='Blood Group' value={data.blood_group} placeholder='Enter Blood Group' name='blood_group' id='blood_group' error={errors.blood_group} processing={processing} onChange={onChange} />

                    <TextArea
                        className='col-start-1 col-span-3'
                        label='Address'
                        processing={processing}
                        required
                        rows={3}
                        placeholder='Enter Address'
                        name='address'
                        id='address'
                        value={data.address}
                        onChange={onChange}
                        error={errors.address}
                    />
                    <Input icon={Hash} label='Zip Code' value={data.zip_code} placeholder='Enter Zip Code' name='zip_code' id='zip_code' error={errors.zip_code} processing={processing} onChange={onChange} />
                    <Select<EmployeeFormProps>
                        className='col-span-1 '
                        label='State'
                        icon={MapPin}
                        processing={processing}
                        required
                        defaultValue='Select State'
                        value={data.state}
                        name='state'
                        setData={setData}
                        options={STATES_OPTIONS}
                        error={errors.state}
                        clearError={() => clearErrors('state')}
                    />
                    <Input icon={MapPinned} label='Country' value={data.country} placeholder='Enter Country' name='country' id='country' error={errors.country} processing={processing} onChange={onChange} />
                </div>
            </div>
        </div>
    )
}

export default PersonalDetails
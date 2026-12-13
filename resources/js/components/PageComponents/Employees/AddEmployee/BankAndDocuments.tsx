import { ADDRESS_TYPE_OPTIONS, IDENTIFICATION_TYPE_OPTIONS } from "@/assets/assets";
import FormHeading from "@/components/ui/FormComponents/FormHeading";
import Input from "@/components/ui/FormComponents/Input";
import InputFile from "@/components/ui/FormComponents/InputFile";
import Select from "@/components/ui/FormComponents/Select";
import { formatedValue } from "@/lib/actions/utils";
import { EmployeeFormProps } from "@/types/types"
import { InertiaFormProps } from "@inertiajs/react";
import { CreditCard, FileCheck, FileCheck2, FileCog, FilePlus, FilePlus2, FileText, FileType, FileUser, Fingerprint, Hourglass, Landmark, MapPin } from "lucide-react";
import { useState } from "react";

type DocumentType = 'identity' | 'address' | 'pan';
interface PersonalDetailsProps {
    fileName: {
        identity: string | null;
        address: string | null;
        pan: string | null;
    }
    setFileName: React.Dispatch<React.SetStateAction<{
        identity: string | null;
        address: string | null;
        pan: string | null;
    }>>
    data: EmployeeFormProps
    errors: Partial<Record<
        keyof EmployeeFormProps, string>>
    processing: boolean
    setData: InertiaFormProps<EmployeeFormProps>['setData'];
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void
    clearErrors: InertiaFormProps<EmployeeFormProps>['clearErrors'];
}


const BankAndDocuments = ({ fileName, setFileName, data, setData, errors, processing, onChange, clearErrors }: PersonalDetailsProps) => {
    const IDENTIFICATION_PROOF_OPTIONS = IDENTIFICATION_TYPE_OPTIONS.filter((option) => option.value !== data.address_proof_type);
    const ADDRESS_PROOF_OPTIONS = ADDRESS_TYPE_OPTIONS.filter((option) => option.value !== data.identification_proof_type);

    const removeFile = (type: DocumentType) => {
        const fieldMap = {
            identity: 'identification_proof_type',
            address: 'address_proof_file',
            pan: 'pan_card_file',
        } as const;

        setData(fieldMap[type], null);

        setFileName(prev => ({
            ...prev,
            [type]: null,
        }));
        clearErrors(fieldMap[type]);
    }

    return (
        <div className="w-full h-full flex gap-3">

            {/* Documents */}
            <div className="card w-full h-full flex flex-col gap-2 overflow-y-auto">
                <FormHeading head="Document Verification" icon={FileCheck} classname="border-b border-border" />
                <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-3 card" >
                        <Select<EmployeeFormProps>
                            label='Identification Type'
                            icon={Fingerprint}
                            processing={processing}
                            required
                            name='identification_proof_type'
                            defaultValue='Select Identification Type'
                            value={data.identification_proof_type}
                            customFunc
                            setCustomFunc={(value) => {
                                setData('identification_proof_type', value);
                                setData('identification_proof_file', null);

                                setFileName(prev => ({
                                    ...prev,
                                    identity: null
                                }));

                                clearErrors(
                                    'identification_proof_type',
                                    'identification_proof_file'
                                );
                            }}
                            options={IDENTIFICATION_PROOF_OPTIONS}
                            error={errors.identification_proof_type}
                            clearError={() => clearErrors('identification_proof_type')}
                        />
                        <InputFile
                            type="file"
                            label='Upload Identity Proof (PDF)'
                            icon={FileText}
                            processing={processing || !data.identification_proof_type}
                            file={fileName.identity}
                            onRemove={() => removeFile('identity')}
                            required
                            name="identification_proof_file"
                            id="identification_proof_file"
                            onChange={onChange}
                            error={errors.identification_proof_file}
                        />
                    </div>
                    <div className="flex flex-col gap-3 card">
                        <Select<EmployeeFormProps>
                            label='Address Proof Type'
                            icon={MapPin}
                            processing={processing}
                            required
                            name='address_proof_type'
                            defaultValue='Select Address Proof Type'
                            value={data.address_proof_type}
                            customFunc
                            setCustomFunc={(value) => {
                                setData('address_proof_type', value);
                                setData('address_proof_file', null);

                                setFileName(prev => ({
                                    ...prev,
                                    address: null
                                }));

                                clearErrors(
                                    'address_proof_type',
                                    'address_proof_file'
                                );
                            }}
                            options={ADDRESS_PROOF_OPTIONS}
                            error={errors.address_proof_type}
                            clearError={() => clearErrors('address_proof_type')}
                        />
                        <InputFile
                            type="file"
                            label='Upload Address Proof (PDF)'
                            icon={FileText}
                            processing={processing || !data.address_proof_type}
                            file={fileName.address}
                            onRemove={() => removeFile('address')}
                            required
                            name="address_proof_file"
                            id="address_proof_file"
                            onChange={onChange}
                            error={errors.address_proof_file}
                        />
                    </div>
                    <div className="flex flex-col gap-3 card">
                        <Input icon={CreditCard} label='PAN Card Number' value={data.pan_number} placeholder='Enter PAN Card Number' name='pan_number' id='pan_number' error={errors.pan_number} processing={processing} onChange={onChange} />
                        <InputFile
                            type="file"
                            label='Upload PAN Card'
                            icon={FileText}
                            processing={processing}
                            file={fileName.pan}
                            onRemove={() => removeFile('pan')}
                            required
                            name="pan_card_file"
                            id="pan_card_file"
                            onChange={onChange}
                            error={errors.pan_card_file}
                        />
                    </div>
                </div>
            </div>

            {/* Bank Details */}
            <div className="card w-full h-full flex flex-col gap-2 overflow-y-auto">
                <FormHeading head="Bank Details" icon={Landmark} classname="border-b border-border" />
                <div className="flex flex-col gap-3 justify-between h-full">
                    <div className="flex items-center justify-center p-3">
                        <div className="size-[220px] border border-normal/50 rounded-xl bg-normal/10 flex flex-col items-center justify-center">
                            <Landmark className="text-normal" size={70} />
                            <h1 className="font-bold text-[20px] pt-3">{data?.bank_name ? data.bank_name : 'Not selected yet.'}</h1>
                            <h3 className="font-semibold text-text-secondary">{data?.branch_name ? data.branch_name : 'Not selected yet.'}</h3>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <Input icon={Hourglass} label='Bank Name' value={data.bank_name} placeholder='Enter Bank Name' name='bank_name' id='bank_name' error={errors.bank_name} processing={processing} onChange={onChange} />
                        <Input icon={Hourglass} label='Account Holder Name' value={data.account_holder_name} placeholder='Enter Account Holder Name' name='account_holder_name' id='account_holder_name' error={errors.account_holder_name} processing={processing} onChange={onChange} />
                        <Input icon={Hourglass} label='Account Number' value={data.account_number} placeholder='Enter Account Number' name='account_number' id='account_number' error={errors.account_number} processing={processing} onChange={onChange} />
                        <Input icon={Hourglass} label='Branch Name' value={data.branch_name} placeholder='Enter Branch Name' name='branch_name' id='branch_name' error={errors.branch_name} processing={processing} onChange={onChange} />
                        <Input icon={Hourglass} label='IFSC Code' value={data.ifsc_code} placeholder='Enter IFSC Code' name='ifsc_code' id='ifsc_code' error={errors.ifsc_code} processing={processing} onChange={onChange} />
                    </div>
                </div>

            </div>

        </div>
    )
}

export default BankAndDocuments
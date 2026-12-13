import BlankData from '@/components/ui/BlankData'
import FormHeading from '@/components/ui/FormComponents/FormHeading'
import { formatDateAndTime, formatedValue } from '@/lib/actions/utils'
import { Download, Eye, FileText, FileUser, X } from 'lucide-react'
import { useState } from 'react'
import StatusCrumb from './StatusCrumb'
import { useEmployee } from '@/context/EmployeeContext'

const Documents = () => {
    const { employee } = useEmployee();
    const [viewDoc, setViewDoc] = useState<string | null>(null);

    const onCLickViewDocClose = () => {
        if (viewDoc) {
            setViewDoc(null)
        }
    };

    const TABLE_HEAD = [
        { head: "Document Name", },
        { head: "Type", },
        { head: "File", },
        { head: "Uploaded On", },
        { head: "Actions", },
    ]

    const TABLE_CONTENT = [
        {
            doc_name: formatedValue(employee?.documents?.identification_proof_type),
            type: "Identity Proof",
            file: employee?.identity_proof_file_url,
            size: employee?.identity_proof_file_size,
            extention: employee?.identity_proof_file_extension,
            upload_on: employee?.identity_proof_uploaded_at
        },
        {
            doc_name: formatedValue(employee?.documents?.address_proof_type),
            type: "Address Proof",
            file: employee?.address_proof_file_url,
            size: employee?.address_proof_file_size,
            extention: employee?.address_proof_file_extension,
            upload_on: employee?.address_proof_uploaded_at
        },
        {
            doc_name: "Pan Card",
            type: "Pan Card",
            file: employee?.pan_card_file_url,
            size: employee?.pan_card_file_size,
            extention: employee?.pan_card_file_extension,
            upload_on: employee?.pan_card_uploaded_at
        },
    ].filter(doc => !!doc.file);
    return (
        <div className='w-full h-full card flex flex-col gap-3'>
            <div className={`absolute w-full h-full top-0 left-0 flex items-center justify-center ${viewDoc ? 'opacity-100' : 'opacity-0 pointer-events-none'} bg-black/20 transition-all transition-setting-1 z-50`}>
                <div className={`h-fit card shadow-lg ${viewDoc ? 'opacity-100' : 'opacity-0 pointer-events-none'} transition-all transition-setting-1`}>
                    <div className='w-full flex justify-end py-2'>
                        <button onClick={onCLickViewDocClose} className='hover:text-normal transition-all transition-setting-1 cursor-pointer'><X /></button>
                    </div>
                    <iframe src={viewDoc ? `${viewDoc}#toolbar=0&navpanes=0&scrollbar=0` : undefined} title='Identity File' className='w-[350px] h-[300px] sm:w-[500px] h-[650px] rounded-lg border border-border'></iframe>
                </div>
            </div>
            <FormHeading head='Employee Documents' icon={FileUser} body='View, download and manage documents.' />

            {TABLE_CONTENT.length > 0 ? (
                <div className='w-full min-w-0 overflow-auto'>
                    <table className='w-full rounded-xl overflow-hidden'>
                        <thead className='bg-primary'>
                            <tr>
                                {
                                    TABLE_HEAD.map((h, index) => (
                                        <th key={index} className='w-fit py-2'>
                                            {h?.head}
                                        </th>
                                    ))
                                }
                            </tr>
                        </thead>
                        <tbody>
                            {
                                TABLE_CONTENT.map((c, index) => (
                                    <tr key={index} className={`text-center ${index === TABLE_CONTENT.length - 1 ? '' : 'border-b border-border'} bg-primary/20`}>
                                        <td className='font-semibold'>{c?.doc_name}</td>
                                        <td className='text-[14px] place-items-center z-0'>
                                            <StatusCrumb status={c?.type} />
                                        </td>
                                        <td className='flex justify-center py-2'>
                                            {c?.file ? (
                                                <div className='flex items-center gap-2 w-full'>
                                                    <div className='w-full flex justify-end'>
                                                        <div className='bg-danger/10 border-danger rounded-xl p-2 w-fit'>
                                                            <FileText className='text-danger' />
                                                        </div>
                                                    </div>
                                                    <div className='text-start w-full'>
                                                        <p className='font-semibold'>{c?.doc_name}.{c?.extention?.toLowerCase()}</p>
                                                        <p className='text-[12px] font-semibold text-text-secondary'>{c.size}</p>
                                                    </div>
                                                </div>
                                            ) : (
                                                <BlankData text='File' />
                                            )}
                                        </td>
                                        <td>{c?.upload_on ? formatDateAndTime(c.upload_on) : '-'}</td>
                                        <td className='flex items-center justify-evenly gap-2'>
                                            <button onClick={() => setViewDoc(c?.file ?? "")} className='hover:bg-normal rounded-full p-2 hover:text-white transition-all transition-setting-1 cursor-pointer'>
                                                <Eye size={18} />
                                            </button>
                                            <a href={c.file ?? ""} target="_blank" rel="noopener noreferrer" className='hover:bg-normal rounded-full p-2 hover:text-white transition-all transition-setting-1'>
                                                <Download size={18} />
                                            </a>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className='flex flex-col items-center justify-center py-12 gap-2'>
                    <FileText className='size-10 text-text-secondary' />
                    <p className='font-semibold'>No Documents Found</p>
                    <p className='text-sm text-text-secondary'>
                        No documents have been uploaded for this employee.
                    </p>
                </div>
            )}
        </div>
    )
}

export default Documents
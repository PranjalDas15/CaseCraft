import { Employees, EmploymentStatus } from '@/types/tables'
import { router } from '@inertiajs/react'
import { useState } from 'react'
import { toast } from 'react-toastify'

const UpdateStatus = ({ emp_status, employee }: { emp_status: EmploymentStatus[], employee: Employees }) => {
    const [processing, setProcessing] = useState(false)

    const currentStatusId = employee.employment?.emp_status_id

    const handleStatusUpdate = (status: EmploymentStatus) => {
        if (status.emp_status_id === currentStatusId || processing) {
            return
        }

        const confirmed = window.confirm(
            `Are you sure you want to change ${employee.first_name} ${employee.last_name}'s status to "${status.emp_status}"?`
        )

        if (!confirmed) return

        setProcessing(true)

        router.patch(
            `/employees/${employee?.emp_id}/status`,
            {
                emp_status_id: status?.emp_status_id,
            },
            {
                preserveScroll: true,

                onSuccess: () => {
                    toast.success('Employee status updated successfully.')
                },

                onError: () => {
                    toast.error('Failed to update employee status.')
                },

                onFinish: () => {
                    setProcessing(false)
                },
            }
        )
    }
    return (
        <div className='w-full h-[30%] bg-secondary border border-border rounded-xl p-3 flex flex-col items-center justify-center gap-4'>
            <div className='w-full text-center'>
                <h1 className='text-[25px] font-bold'>Update Status</h1>
            </div>
            <div className='w-full flex flex-wrap items-center justify-center gap-3'>
                {emp_status.map((status) => {
                    const isCurrent = status.emp_status_id === currentStatusId
                    return (
                        <button
                            disabled={processing || isCurrent}
                            key={status.emp_status_id}
                            onClick={() => handleStatusUpdate(status)}
                            className={`w-[100px] grow-0 ${isCurrent ? 'bg-normal text-white' : 'bg-normal/20 hover:bg-normal/60'} flex items-center justify-center py-2.5 px-3 rounded-xl cursor-pointer`}>
                            <p>{status.emp_status}</p>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export default UpdateStatus
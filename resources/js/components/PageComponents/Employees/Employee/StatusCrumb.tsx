import { Dot } from 'lucide-react'
interface StatusCrumbProps {
    status: string | number
    dot?: boolean
}
const StatusCrumb = ({ status, dot }: StatusCrumbProps) => {

    const statusText = String(status);

    const statusSuccess = ['Active', 'Identity Proof'].includes(statusText);
    const statusWarn = ['On Probation', 'On Leave', 'Notice Period', 'Pan Card'].includes(statusText);
    const statusDanger = ['Resigned', 'Terminated', 'Retired', 'Suspended', '', 'Not Provided'].includes(statusText);
    const statusPurple = ['Address Proof'].includes(statusText);

    const statusColor = statusSuccess
        ? 'border-success bg-success/20 text-success'
        : statusWarn
            ? 'border-warn bg-warn/20 text-warn'
            : statusDanger
                ? 'border-danger bg-danger/20 text-danger'
                : statusPurple
                    ? 'border-violet-500 bg-violet-500/20 text-violet-500'
                    : 'border-border bg-secondary text-text-secondary';

    return (
        <span className={`border flex w-fit items-center text-[12px] rounded-full px-2 py-1 font-semibold ${dot && 'pl-5'} relative ${statusColor}`}>
            {dot && <Dot className='size-12 absolute top-1/2 -translate-y-1/2 -left-3' />}
            {statusText}
        </span>
    )
}

export default StatusCrumb
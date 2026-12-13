import { AlertTriangle } from 'lucide-react'

function Error({ error }: { error: string }) {
    return (
        <div>
            {error && <span className='text-red-500 text-[12px] py-1 flex gap-1 items-start'><AlertTriangle size={12} /><p className='leading-[12px]'>{error}</p></span>}
        </div>
    )
}

export default Error
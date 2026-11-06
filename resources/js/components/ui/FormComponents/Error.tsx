import { AlertTriangle } from 'lucide-react'

function Error({ error }: { error: string }) {
    return (
        <div>
            {error && <span className='text-red-500 text-[12px] py-1 flex gap-1 items-center'><AlertTriangle size={12} /><p>{error}</p></span>}
        </div>
    )
}

export default Error
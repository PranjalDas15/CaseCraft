import { AlertCircle } from 'lucide-react'

function Error({ error }: { error: string }) {
    return (
        <div>
            {error && <span className='text-red-500 text-[10px] py-1 flex gap-1 items-center'><AlertCircle size={10} /><p>{error}</p></span>}
        </div>
    )
}

export default Error
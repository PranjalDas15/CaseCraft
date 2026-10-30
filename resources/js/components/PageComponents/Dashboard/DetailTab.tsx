interface Detail {
    data: string;
    head: string;
}

interface DetailProps {
    detail: Detail;
}

function DetailTab({ detail }: DetailProps) {
    return (
        <div className='col-span-1 row-span-1'>
            <div className='w-full h-full bg-secondary rounded-xl place-items-center place-content-center'>
                <p className='text-[50px] font-bold'>{detail.data}</p>
                <p className='text-[18px] font-light'>{detail.head}</p>
            </div>
        </div>
    )
}

export default DetailTab

const LoginHelp = () => {
    return (
        <div className='w-full min-h-[100px] bg-secondary rounded-xl p-3'>
            <h2 className='text-[16px] font-semibold'>Usefull Tips</h2>
            <ul className='text-[12px] font-light text-text-secondary list-disc list-outside pl-5 py-2 space-y-1'>
                <li>Default username is your Employee ID.</li>
                <li>Default password is your 'YYYYMMDDFirstName'. Kindly update your password immediately after your first login.</li>
                <li>Contact the Admin if you forget your password or encounter login issues.</li>
                <li>Always log out after completing your work, especially on shared computers.</li>
            </ul>
        </div>
    )
}

export default LoginHelp
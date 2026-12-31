import { assets } from "@/assets/assets"

interface ProfilePictureProps {
    img_url: string | null | undefined
}

const ProfilePicture = ({ img_url }: ProfilePictureProps) => {
    return (
        <div className='size-[150px] rounded-full border-2 border-normal p-1 overflow-hidden'>
            {img_url
                ? <img src={img_url || undefined} alt="Employee Image" className='object-cover size-full rounded-full' />
                : <img src={assets.default_profile} alt="Employee Null Image" className='object-cover size-full rounded-full' />
            }
        </div>
    )
}

export default ProfilePicture
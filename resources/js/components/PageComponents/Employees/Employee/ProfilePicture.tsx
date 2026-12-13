import { assets } from "@/assets/assets"

interface ProfilePictureProps {
    img_url: string | null | undefined
}

const ProfilePicture = ({ img_url }: ProfilePictureProps) => {
    return (
        <div className='size-[150px] rounded-full border-2 border-normal p-1'>
            <div className='size-full flex items-center justify-center rounded-full overflow-hidden'>
                {img_url
                    ? <img src={img_url || undefined} alt="Employee Image" className='object-cover size-full' />
                    : <img src={assets.default_profile} alt="Employee Image" className='object-cover size-full' />
                }
            </div>
        </div>
    )
}

export default ProfilePicture
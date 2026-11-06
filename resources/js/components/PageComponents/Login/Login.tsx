import LoginHelp from './LoginHelp';
import LoginForm from './LoginForm';
import { assets } from '@/assets/assets';

const Login = () => {


    return (
        <div className="w-screen h-screen flex items-center justify-center bg-primary text-text-primary">
            <div className='w-[500px] bord flex flex-col items-center justify-center gap-3'>
                <div className='w-full h-fit'>
                    <img src={assets.logo} alt="" className='object-contain dark:hidden' />
                    <img src={assets.logo_dark} alt="" className='object-contain hidden dark:block' />
                </div>
                <LoginForm />
                <LoginHelp />
            </div>
        </div>
    );
};

export default Login;
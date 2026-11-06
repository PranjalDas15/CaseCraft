import { useForm } from '@inertiajs/react';
import { Eye, EyeOff, LockKeyhole, LogIn, UserRound } from 'lucide-react';
import { FormEvent, useState } from 'react'
import Input from '@/components/ui/FormComponents/Input';
import Button from '@/components/ui/Button';

const LoginForm = () => {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        username: '',
        password: '',
    });

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post('/login');
    };
    return (
        <div className='w-[500px] h-fit bg-secondary border border-border rounded-xl p-3 flex flex-col gap-4'>
            <form
                className="space-y-3"
                onSubmit={handleSubmit}
            >
                <h1 className="text-2xl font-bold text-text-primary pt-3 pb-6">
                    Login
                </h1>

                <Input
                    value={data.username}
                    type='text'
                    onChange={(e) => setData('username', e.target.value)}
                    placeholder="Enter Username"
                    error={errors.username}
                    label="Username"
                    icon={UserRound}
                    processing={processing}
                />

                {/* Password */}
                <div className="relative">
                    <Input
                        value={data.password}
                        type={showPassword ? 'text' : 'password'}
                        onChange={(e) => setData('password', e.target.value)}
                        placeholder="Enter password"
                        error={errors.password}
                        label="Password"
                        icon={LockKeyhole}
                        processing={processing}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                        {showPassword ? (
                            <EyeOff size={19} />
                        ) : (
                            <Eye size={19} />
                        )}
                    </button>
                </div>

                {/* Submit */}

                <Button label='Login' processing={processing} color='text-white' width='w-full' type='submit' icon={LogIn} />
            </form>

            <div>
                <button>
                    <p>Forget password?</p>
                </button>
            </div>
        </div>
    )
}

export default LoginForm
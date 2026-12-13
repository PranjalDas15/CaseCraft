
import { Asterisk, Plus, X } from 'lucide-react';
import React from 'react';
import Error from './Error';

interface InputImageProps {
    name?: string;
    id?: string;
    label?: string;
    required?: boolean;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onRemoveImage?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    error?: string;
    processing?: boolean;
    className?: string;
    instructions?: string[]
}

const InputImage = ({
    name,
    id,
    required,
    label,
    value,
    error,
    processing,
    onChange,
    onRemoveImage,
    className,
    instructions
}: InputImageProps) => {

    return (
        <div className={`flex flex-col gap-1`}>
            <label htmlFor={id} className="text-[14px] font-semibold flex items-center gap-1">
                <p>{label}</p>
                {required && <Asterisk size={14} className="text-danger" />}
            </label>

            <div className="relative w-full">

                <input
                    type="file"
                    name={name}
                    id={id}
                    accept="image/*"
                    className="hidden"
                    onChange={onChange}
                    disabled={processing}
                />

                <label htmlFor={id} className={`${className ?? ''} block cursor-pointer size-full`}>
                    <div className={`size-full border border-dashed ${error ? 'border-danger bg-danger/10 hover:bg-danger/20' : 'border-normal bg-normal/10 hover:bg-normal/20'} rounded-xl transition-all transition-setting-1 overflow-hidden flex items-center justify-center`}>
                        {value ? (
                            <img
                                src={value}
                                alt="Profile preview"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <span className={`${error ? 'text-danger' : 'text-normal'}`}>
                                <Plus />
                            </span>
                        )}
                    </div>
                </label>

                {value && (
                    <button
                        type="button"
                        onClick={onRemoveImage}
                        disabled={processing}
                        className="absolute top-2 right-2 bg-normal/50 hover:bg-normal rounded-full transition-all p-1  cursor-pointer"
                    >
                        <X size={18} className='text-white' />
                    </button>
                )}
            </div>
            <div className='flex flex-col gap-1 py-1.5'>
                {instructions?.map((i, idx) => (
                    <p key={idx} className='text-[10px] text-wrap font-semibold text-text-secondary'>{idx + 1 + "." + " "}{i}</p>
                ))}
            </div>
            <div className='min-h-[20px]'>
                {error && <Error error={error} />}
            </div>


        </div>
    );
};

export default InputImage;

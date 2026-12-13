import React, { useEffect, useRef, useState } from 'react'
import Error from './Error'
import { Asterisk, ChevronDown, LucideIcon } from 'lucide-react'
import { InertiaFormProps } from '@inertiajs/react';

type SetDataProps<T> = {
    (key: keyof T, value: T[keyof T]): void;
    (data: T): void;
    (callback: (previousData: T) => T): void;
};

interface SelectProps<T extends Record<string, any>> {
    name?: keyof T;
    defaultValue?: string;
    value?: string;
    setData?: InertiaFormProps<T>['setData'];
    customFunc?: boolean;
    setCustomFunc?: (value: string) => void;
    options: {
        value: string;
        name: string;
    }[];
    required?: boolean;
    label?: string;
    icon: LucideIcon;
    error?: string;
    clearError?: () => void;
    processing?: boolean;
    className?: string;
}

const Select = <T extends Record<string, any>,>({ name, options, defaultValue, label, icon: Icon, required, error, processing, className, value, setData, customFunc, setCustomFunc, clearError }: SelectProps<T>) => {
    const [opened, setOpened] = useState<boolean>(false);
    const [openAbove, setOpenAbove] = useState(false);
    const selectRef = useRef<HTMLDivElement>(null);
    const handleOpenOptions = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        if (!opened && selectRef.current) {
            const rect = selectRef.current.getBoundingClientRect();

            const spaceBelow = window.innerHeight - rect.bottom;
            const spaceAbove = rect.top;

            setOpenAbove(spaceBelow < 500 && spaceAbove > spaceBelow);
        }

        setOpened(!opened);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                selectRef.current &&
                !selectRef.current.contains(event.target as Node)
            ) {
                setOpened(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const setValue = (e: React.MouseEvent<HTMLButtonElement>, val: string) => {
        e.preventDefault();

        if (customFunc) {
            setCustomFunc?.(val)
        } else if (setData) {
            if (name === undefined) return;
            setData((prev) => (
                {
                    ...prev,
                    [name]: val,
                }
            ))
        }

        clearError?.();
        setOpened(false)
    }
    return (
        <div ref={selectRef} className={`${className} relative flex flex-col gap-1 w-full h-fit`}>
            <label className='text-[14px] font-semibold flex items-center gap-1'>
                <p>{label}</p>
                {required && <Asterisk size={14} className='text-danger' />}
            </label>
            <button onClick={handleOpenOptions} className={`relative ${error ? 'bg-danger/20 border-danger/20' : 'bg-input-bg border-border'} 
                ${processing && 'opacity-60 cursor-not-allowed'}
                    pl-12 px-2 py-1 flex items-center justify-between
                    text-[16px] rounded-xl 
                    h-[50px] min-w-[200px] 
                    border-2 outline-none overflow-hidden text-nowrap
                    ${!processing && 'focus:border-normal'}
                    ${value ? 'text-text-primary' : 'text-text-secondary'}`}>
                {options.find((option) => option.value === value)?.name ?? defaultValue} <ChevronDown size={20} className={`absolute top-1/2 -translate-y-1/2 right-2 z-1 text-text-primary ${!processing && opened ? 'rotate-180' : 'rotate-0'} transition-all transition-setting-1`} />
            </button>
            <div className={`${!processing && opened
                ? 'flex translate-y-0'
                : `hidden h-1 ${openAbove ? 'translate-y-2' : '-translate-y-2'} pointer-events-none`} 
                                origin-top w-full max-h-[300px] overflow-y-auto absolute ${openAbove ? 'bottom-[calc(100%-20px)]' : 'top-[calc(100%-20px)]'}
                                left-0  flex-col justify-start items-start p-3 bg-secondary border border-border rounded-xl drop-shadow-xl 
                                transition-all transition-setting-1 custom-scrollbar z-999`
            }>
                {options.map((o, index) => (
                    <button
                        value={o.value}
                        onClick={(e: React.MouseEvent<HTMLButtonElement>) => setValue(e, o.value)}
                        key={index} className='py-2 hover:bg-normal/10 border  border-secondary rounded-xl text-nowrap hover:border-normal/50 min-h-[50px] overflow-x-hidden w-full text-start xl:pl-12'>
                        {o.name}
                    </button>
                ))}
            </div>
            <div className='absolute top-1/2 -translate-y-1/2 left-4'>
                <Icon size={20} className={`${processing && 'opacity-60 pointer-events-none'} ${value ? 'text-normal' : error ? 'text-danger' : 'text-text-primary'}`} />
            </div>
            <div className='min-h-[20px]'>
                {error && <Error error={error} />}
            </div>
        </div>
    )
}

export default Select
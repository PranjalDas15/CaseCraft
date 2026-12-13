import FormHeading from '@/components/ui/FormComponents/FormHeading';
import Input from '@/components/ui/FormComponents/Input';
import Select from '@/components/ui/FormComponents/Select';
import TextArea from '@/components/ui/FormComponents/TextArea';
import { Material, Phone, Product } from '@/types/tables'
import { ClipboardList, CloudLightning, CloudOff, Image, ImagePlus, Images, IndianRupee, Layers, Package, PackagePlus, Palette, Percent, PhoneIcon, PiIcon, Plus, ReceiptIndianRupee, Shapes, Smartphone, X } from 'lucide-react';
import React from 'react'
import PriceDetails from './PriceDetails';
import { CURRENCY } from '@/lib/assets';
import Button from '@/components/ui/Button';
import { router, useForm } from '@inertiajs/react';

interface AddProductProps {
    materials: Material[];
    phones: Phone[];
}

const AddProduct = ({ materials, phones }: AddProductProps) => {
    const { data, errors, processing, clearErrors, setData, setError, post, reset } = useForm({
        product_name: "",
        product_desc: "",
        color: "",
        material_id: "",
        phone_id: "",
        cost_price: "",
        mrp: "",
        discount_perc: "0",
        selling_price: "0",
    }
    );

    const onChangeFunction = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        if (name === 'discount_perc' && value !== '') {
            const discountValue = Number(value);

            if (discountValue < 0 || discountValue > 100) {
                setError(
                    'discount_perc',
                    'Discount must be between 0 and 100%.'
                );
                return;
            }
        }

        const updatedData = {
            ...data,
            [name]: value,
        };

        // Automatically calculate selling price
        if (name === 'mrp' || name === 'discount_perc') {
            const mrp = Math.max(0, Number(updatedData.mrp) || 0);
            const discount = Number(updatedData.discount_perc) || 0;

            const sellingPrice = Math.max(
                0,
                mrp - (mrp * discount / 100)
            );

            updatedData.selling_price = sellingPrice.toFixed(2);
        }

        setData(updatedData);
        clearErrors(name as keyof typeof data);
    };

    const colorsOptions = [
        { name: "Transparent", value: "transparent" },
        { name: "White", value: 'white' },
        { name: "Black", value: "black" },
        { name: "Red", value: "red" },
        { name: "Blue", value: "blue" },
        { name: "Green", value: "green" },
    ]

    const materialOptions = materials.map((mat) => ({
        name: mat.material_name,
        value: mat.material_id
    }))

    const phoneOptions = phones.map((phone) => ({
        name: phone.phone_brand + " " + phone.model_name,
        value: phone.phone_id
    }));

    const costPrice = Number(data.cost_price) || 0;
    const mrp = Math.max(0, Number(data.mrp) || 0);
    const discount = Number(data.discount_perc) || 0;
    const sellingPrice = Math.max(0, Number(data.selling_price) || 0);

    const discountAmount = mrp * (discount / 100);

    const profit = sellingPrice - costPrice;

    // Profit margin = Profit / Selling Price * 100
    const profitMargin = sellingPrice > 0
        ? (profit / sellingPrice) * 100
        : 0;


    return (
        <form className='w-full h-full flex flex-col gap-3 overflow-y-auto'>
            <div className='w-full h-fit xl:h-full relative grid grid-cols-3 gap-3'>
                <div className='w-full h-full col-span-3 xl:col-span-2 p-4 rounded-xl bg-secondary border border-border flex flex-col gap-3'>
                    <FormHeading head='Product Details' icon={ClipboardList} body='Add the product name, description and compatibility details.' />
                    <div className='grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3 gap-3'>
                        <Input className='sm:col-span-2 lg:col-span-3 xl:col-span-2 2xl:col-span-3' icon={Package} label='Product Name' placeholder='Enter Product Name' name='product_name' id='product_name' value={data?.product_name} onChange={onChangeFunction} error={errors?.product_name} required />
                        <TextArea className='sm:col-span-2 lg:col-span-3 xl:col-span-2 2xl:col-span-3' label='Product Description' name='product_desc' id='product_desc' value={data?.product_desc} onChange={onChangeFunction} error={errors?.product_desc} rows={6} placeholder='Enter Product Description' required />
                        <Select icon={Palette} options={colorsOptions} label='Color' defaultValue='Select Color' name='color' id='color' value={data?.color} onChange={onChangeFunction} error={errors?.color} required />
                        <Select icon={Shapes} options={materialOptions} label='Material' defaultValue='Select Material' name='material_id' id='material_id' value={data?.material_id} onChange={onChangeFunction} error={errors?.material_id} required />
                        <Select icon={Smartphone} options={phoneOptions} label='Phone' defaultValue='Select Phone' name='phone_id' id='phone_id' value={data?.phone_id} onChange={onChangeFunction} error={errors?.phone_id} required />
                    </div>
                    <FormHeading head='Product Pricing' icon={IndianRupee} body='Set the product cost, retail price and applicable discount.' />
                    <div className='grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3 gap-3'>
                        <Input icon={IndianRupee} label='Product Cost' placeholder='Enter Product Cost' type='number' name='cost_price' id='cost_price' value={data?.cost_price} onChange={onChangeFunction} error={errors?.cost_price} required />
                        <Input icon={IndianRupee} label='Maximum Retail Price' placeholder='Enter Maximum Retail Price' type='number' name='mrp' id='mrp' value={data?.mrp} onChange={onChangeFunction} error={errors?.mrp} required />
                        <Input icon={Percent} label='Discount Percentage' placeholder='Enter Discount' type='number' name='discount_perc' id='discount_perc' value={data?.discount_perc} onChange={onChangeFunction} error={errors?.discount_perc} />
                    </div>
                </div>
                <div className='w-full col-span-3 xl:col-span-1 h-full flex flex-col gap-3'>
                    <div className='w-full flex flex-col p-4 rounded-xl bg-secondary border border-border'>
                        <FormHeading head='Product Images' icon={ImagePlus} body='Upload clear product images.' />
                        <div className='w-full h-full flex flex-col items-center justify-center py-1.5'>
                            <div className='border border-dashed border-normal bg-normal/10 hover:bg-normal/30 size-[180px] rounded-xl justify-items-center place-content-center transition-all transition-setting-1 cursor-pointer'>
                                <Plus className='text-normal' />
                            </div>

                            <p className='text-[10px] py-1 opacity-60'>Maximum 5 images per product.</p>

                            <div className='flex items-center justify-center gap-3 w-full pt-3 overflow-x-auto'>
                                <div className='relative size-[50px] border border-normal bg-normal/10 rounded-xl justify-items-center place-content-center group'>
                                    <button className='absolute top-1 right-1 rounded-full text-normal border opacity-0 group-hover:opacity-100 cursor-pointer'>
                                        <X size={10} />
                                    </button>
                                    <Images className='text-normal' size={15} />
                                </div>
                                <div className='relative size-[50px] border border-normal bg-normal/10 rounded-xl justify-items-center place-content-center group'>
                                    <button className='absolute top-1 right-1 rounded-full text-normal border opacity-0 group-hover:opacity-100 cursor-pointer'>
                                        <X size={10} />
                                    </button>
                                    <Images className='text-normal' size={15} />
                                </div>
                                <div className='relative size-[50px] border border-normal bg-normal/10 rounded-xl justify-items-center place-content-center group'>
                                    <button className='absolute top-1 right-1 rounded-full text-normal border opacity-0 group-hover:opacity-100 cursor-pointer'>
                                        <X size={10} />
                                    </button>
                                    <Images className='text-normal' size={15} />
                                </div>
                                <div className='relative size-[50px] border border-normal bg-normal/10 rounded-xl justify-items-center place-content-center group'>
                                    <button className='absolute top-1 right-1 rounded-full text-normal border opacity-0 group-hover:opacity-100 cursor-pointer'>
                                        <X size={10} />
                                    </button>
                                    <Images className='text-normal' size={15} />
                                </div>
                                <div className='relative size-[50px] border border-normal bg-normal/10 rounded-xl justify-items-center place-content-center group'>
                                    <button className='absolute top-1 right-1 rounded-full text-normal border opacity-0 group-hover:opacity-100 cursor-pointer'>
                                        <X size={10} />
                                    </button>
                                    <Images className='text-normal' size={15} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='w-full h-full p-4 rounded-xl bg-secondary border border-border'>
                        <FormHeading head='Pricing Summary' icon={ReceiptIndianRupee} body='Review the selling price and expected profit.' />
                        <div className='flex flex-col gap-1 text-[14px] py-2'>

                            <div className='flex justify-between'>
                                <p className='opacity-60'>Cost Price</p>
                                <p className='font-bold'>
                                    {CURRENCY}{costPrice.toFixed(2)}
                                </p>
                            </div>

                            <div className='flex justify-between'>
                                <p className='opacity-60'>Maximum Retail Price</p>
                                <p className='font-bold'>
                                    {CURRENCY}{mrp.toFixed(2)}
                                </p>
                            </div>

                            <div className='flex justify-between'>
                                <p className='opacity-60'>
                                    Discount ({discount}%)
                                </p>
                                <p className='text-success font-bold'>
                                    - {CURRENCY}{discountAmount.toFixed(2)}
                                </p>
                            </div>

                            <div className='py-5'>
                                <div className='flex justify-between'>
                                    <p className='uppercase font-semibold'>
                                        Final Selling Price
                                    </p>

                                    <p className='text-[12px] text-success border rounded-full px-2 bg-success/10'>
                                        {discount}% OFF
                                    </p>
                                </div>

                                <p className='text-[25px] text-normal font-semibold'>
                                    {CURRENCY}{sellingPrice.toFixed(2)}
                                </p>

                                <p className='text-[12px] opacity-60'>
                                    Customer-facing product price
                                </p>
                            </div>

                            <div className='flex justify-between'>
                                <p className='opacity-60'>Profit per unit</p>

                                <p className={`font-bold ${profit < 0 ? 'text-danger' : 'text-success'}`}>
                                    {profit < 0 ? '- ' : '+ '}
                                    {CURRENCY}{Math.abs(profit).toFixed(2)}
                                </p>
                            </div>

                            <div className='flex justify-between'>
                                <p className='opacity-60'>Profit Margin</p>

                                <p className={`font-bold ${profit < 0 ? 'text-danger' : 'text-success'}`}>
                                    {profitMargin.toFixed(2)}%
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
            <div className='col-span-3 bg-secondary p-4 rounded-xl border border-border flex justify-center md:justify-end items-center gap-3'>
                <Button label='Add Product' color='text-white' icon={PackagePlus} type='submit' />
                <Button label='Cancel' color='bg-transparent hover:text-white' icon={X} onClickFunc={() => router.visit('/products')} />
            </div>
        </form>
    )
}

export default AddProduct
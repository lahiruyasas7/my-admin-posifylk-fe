import React from 'react'
import { checkoutActions, TSelectedItem } from '../redux/checkoutSlice'
import { useDispatch } from 'react-redux'

type Props = {
    product: TSelectedItem
}

export default function CheckoutSelectedProduct({ product }: Props) {
    const dispatch = useDispatch();

    const handleSelectedProductQtyUpdate = (id: string, isIncrement: boolean) => {
        dispatch(checkoutActions.updateQuantity({ id, isIncrement }));
    };

    return (
        <div className='grid grid-cols-12 p-3 even:bg-gray-100 rounded-md text-sm xl:text-base'>
            <span className='col-span-6'>
                <div className='font-bold text-gray-700'>{product.name}</div>
                <div className='text-sm text-gray-400 truncate'>Stock: {product.stock}</div>
            </span>
            <span className='font-bold col-span-2 text-center'>
                <div className='flex items-center justify-center gap-1 lg:gap-2 xl:gap-3'>
                    <button
                        className='text-dark xl:text-2xl select-none disabled:text-gray-400'
                        onClick={() => handleSelectedProductQtyUpdate(product.invetoryId, false)}
                        disabled={product.qty <= 1}
                    >-</button>
                    <span className='text-gray-500'>{product.qty}</span>
                    <button
                        className='text-dark xl:text-2xl select-none disabled:text-gray-400'
                        onClick={() => handleSelectedProductQtyUpdate(product.invetoryId, true)}
                        disabled={product.qty >= product.stock}
                    >+</button>
                </div>
            </span>
            <span className='font-bold col-span-4 text-right text-gray-700 '>
                <div className=' flex items-center justify-end gap-3 xl:mt-1'>
                    Rs. {(product.price * product.qty).toFixed(2)}
                    <button
                        type='button'
                        className='text-[10px] text-gray-500'
                        onClick={() => dispatch(checkoutActions.removeSelectedProduct(product.invetoryId))}
                    >╳</button>
                </div>
            </span>
        </div>
    )
}

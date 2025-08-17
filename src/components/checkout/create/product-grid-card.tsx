import { Inventory } from '@/types'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { checkoutActions } from '../redux/checkoutSlice';
import { RootState } from '@/redux/store';

type Props = {
    inventory: Inventory;
}

export default function CheckoutProductGridCard({ inventory }: Props) {
    const { selectedProducts } = useSelector((state: RootState) => state.checkout);
    const [isSelected, setSelected] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {
        setSelected(selectedProducts.some(p => p.invetoryId === inventory.inventoryId));
    },[selectedProducts])

    return (
        <div
            onClick={() => dispatch(checkoutActions.selectProduct(inventory))}
            className={`py-2 px-4 bg-white shadow rounded-md flex flex-col items-center cursor-pointer hover:scale-105 hover:shadow-lg transition-transform duration-150 
                ${isSelected? 'border-2 border-accent' : ''}
            `}
        >
            {/* Product Name */}
            <h3
                className="h-[52px] w-full text-lg font-semibold text-gray-700 mb-8 overflow-hidden break-words line-clamp-2"
                title={inventory.product.name}
            >
                {inventory.product.name}
            </h3>
            <span className='flex-grow'></span>

            {/* Product Price */}
            <h3 className="text-left text-lg w-full font-bold  text-gray-600">
                Rs. {inventory.productPrice}
            </h3>

            {/* Product stock */}
            <h6 className="text-sm w-full text-gray-500">
                Stock: {inventory.quantityInStock}
            </h6>
        </div>
    )
}

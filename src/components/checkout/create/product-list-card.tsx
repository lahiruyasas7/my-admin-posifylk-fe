import { Inventory } from '@/types'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { checkoutActions } from '../redux/checkoutSlice';
import { RootState } from '@/redux/store';

type Props = {
    inventory: Inventory;
}

export default function CheckoutProductListCard({ inventory }: Props) {
    const { selectedProducts } = useSelector((state: RootState) => state.checkout);
    const [isSelected, setSelected] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {
        setSelected(selectedProducts.some(p => p.invetoryId === inventory.inventoryId));
    }, [selectedProducts])

    return (
        <div
            onClick={() => dispatch(checkoutActions.selectProduct(inventory))}
            className={`py-1 px-4 w-full bg-white shadow rounded-md grid grid-cols-5 cursor-pointer hover:scale-[1.02] hover:shadow-lg transition-transform duration-150 first-letter first-letter first-letter 
                ${isSelected ? 'border-2 border-accent' : ''}
                `}
        >
            <div className='col-span-4'>
                {/* Product name */}
                <h3
                    className="text-lg font-semibold text-gray-700 mb-1"
                    title={inventory.product.name}
                >
                    {inventory.product.name}
                </h3>

                {/* Product stock */}
                <h6 className="text-sm w-full text-gray-500">
                    Stock: {inventory.quantityInStock}
                </h6>
            </div>

            {/* Product price */}
            <h3 className="text-right text-xl font-bold text-gray-600">
                Rs. {inventory.productPrice}
            </h3>
        </div>
    )
}

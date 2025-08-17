import ShopLayout from '@/components/layouts/shop';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { Routes } from '@/config/routes';
import { useShopQuery } from '@/data/shop';
import { useMeQuery } from '@/data/user';
import { useRouter } from 'next/router';
import {
    adminOwnerAndStaffOnly,
    adminOnly,
    getAuthCredentials,
    hasAccess,
} from '@/utils/auth-utils';
import Card from '@/components/common/card';
import Search from '@/components/common/search';
import Button from '@/components/ui/button';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { Category, Inventory, Product } from '@/types';
import { useEffect } from 'react';
import { checkoutActions } from '@/components/checkout/redux/checkoutSlice';
import { FaTh, FaList } from 'react-icons/fa';
import CheckoutViewButton from '@/components/checkout/create/view-button';
import CheckoutSelectedProduct from '@/components/checkout/create/selected-product';
import CheckoutProductGridCard from '@/components/checkout/create/product-grid-card';
import CheckoutProductListCard from '@/components/checkout/create/product-list-card';
import { useWebSocket } from '@/contexts/websocket.context';

export default function Checkout() {
    const { t } = useTranslation();
    const router = useRouter();
    const {
        query: { shop },
    } = useRouter();
    const { permissions } = getAuthCredentials();
    const { data: me } = useMeQuery();
    const { data: shopData } = useShopQuery({
        slug: shop as string,
    });
    const shopId = shopData?.storeId!;
    if (
        !hasAccess(adminOnly, permissions) &&
        !me?.shops?.map((shop: any) => shop.id).includes(shopId) &&
        me?.managed_shop?.id != shopId
    ) {
        router.replace(Routes.dashboard);
    }

    const { categorylizedProducts, isGridView, categories, selectedProducts, subTotal, paymentAmount, tax, selectedCategory } = useSelector((root: RootState) => root.checkout);
    const dispatch = useDispatch();
    const { socket, isConnected } = useWebSocket();

    const handleSearch = (data: any) => {
        dispatch(checkoutActions.searchProducts(data.searchText));
    };

    const handleSelectCategory = (id: string) => {
        dispatch(checkoutActions.selectCategory(id));
    }

    const handleCancel = () => {
        dispatch(checkoutActions.clearCheckout());
    }

    const handleCheckout = () => {
        const orderDetails = selectedProducts.map(p => ({
            inventoryId: p.invetoryId,
            quantity: p.qty,
            price: p.price,
            discount: 0,
            tax: 0
        }))

        const order = {
            totalAmount: paymentAmount,
            status: "pending",
            paymentStatus: "unpaid",
            discount: 0,
            tax: tax,
            orderDetails
        }

        dispatch(checkoutActions.createOrderReq({ data: order, storeId: shopData?.storeId! }));
    }

    useEffect(() => {
        dispatch(checkoutActions.clearCheckout());
        dispatch(checkoutActions.fetchAllInventory());
        dispatch(checkoutActions.fetchAllCategory());
    }, [])

    useEffect(() => {
        if (socket) {
            socket.on('product_scanned', (data: {
                inventoryId: string,
                quantity: number,
                scannedBy: string,
                scannedAt: any
            }) => {
                // console.log(data);
                dispatch(checkoutActions.productScanned(data))
            })
        }
    }, [isConnected, socket])

    return (
        <>
            <div className='grid grid-cols-5 2xl:grid-cols-8 gap-5'>
                <div className='col-span-3 2xl:col-span-5 flex flex-col items-center gap-3'>
                    <Card className='w-full'>
                        <div className='flex gap-2 items-center'>
                            <Search placeholderText='Search products' onSearch={handleSearch} className='' />
                            {/* Toggle Button */}
                            <CheckoutViewButton
                                active={isGridView ? true : false}
                                onClick={() => dispatch(checkoutActions.toggleView(true))}
                                title='Switch to Grid View'
                            >
                                <FaTh size={20} />
                            </CheckoutViewButton>
                            <CheckoutViewButton
                                active={isGridView ? false : true}
                                onClick={() => dispatch(checkoutActions.toggleView(false))}
                                title='Switch to Grid View'
                            >
                                <FaList size={20} />
                            </CheckoutViewButton>
                        </div>


                        {/* categories */}
                        <div className='flex gap-3 w-full mt-3 pb-1 overflow-x-auto 
                                        [&::-webkit-scrollbar]:h-2
                                        [&::-webkit-scrollbar-track]:bg-gray-100
                                        [&::-webkit-scrollbar-thumb]:bg-gray-300
                                        dark:[&::-webkit-scrollbar-track]:bg-neutral-300
                                        dark:[&::-webkit-scrollbar-thumb]:bg-accent/50'
                        >
                            {
                                categories.map((category: Category) => (
                                    <button
                                        key={category.categoryId}
                                        className={`py-2 px-3 text-sm hover:bg-gray-200 rounded-md duration-75 ${selectedCategory === category.categoryId
                                            ? 'bg-accent/10 border-2 border-accent text-accent font-bold'
                                            : ' border-2 border-gray-200'
                                            }`}
                                        onClick={() => handleSelectCategory(category.categoryId)}
                                    >
                                        {category.name}
                                    </button>
                                ))
                            }
                        </div>
                    </Card>

                    {

                        <div className={
                            isGridView
                                ? `w-full grid grid-cols-3 xl:grid-cols-4 gap-3`
                                : `w-full flex flex-col gap-3`
                        }>
                            {
                                isGridView
                                    ? categorylizedProducts.map(i => <CheckoutProductGridCard inventory={i} />)
                                    : categorylizedProducts.map(i => <CheckoutProductListCard inventory={i} />)
                            }
                        </div>
                    }
                </div>

                {/* Checkout pane */}
                <div className='col-span-2 2xl:col-span-3 gap-3 border'>
                    <div className='bg-light p-2 h-[85vh] flex flex-col justify-between sticky top-10'>
                        <div className='flex-grow overflow-auto'>
                            {/* Selected Products */}
                            <div className=''>
                                {
                                    selectedProducts.map((product, i) => <CheckoutSelectedProduct product={product} />)
                                }
                            </div>
                        </div>

                        {/* Payment amounts */}
                        <div className='space-y-3  text-gray-800 border-t border-gray-300 pt-3'>
                            <div className='flex justify-between text-lg'>
                                <span className=''>Subtotal:</span>
                                <span className='font-bold'>Rs.{subTotal.toFixed(2)}</span>
                            </div>

                            <div className='flex justify-between'>
                                <span className=''>Tax:</span>
                                <span className='font-bold'>Rs.{tax.toFixed(2)}</span>
                            </div>

                            <div className='flex justify-between text-lg font-bold'>
                                <span className=''>Payment Amount:</span>
                                <span className=''>Rs.{paymentAmount.toFixed(2)}</span>
                            </div>

                            <div className='flex gap-6'>
                                <Button
                                    onClick={handleCancel}
                                    variant='outline'
                                    className='flex-1'
                                >Cancel</Button>
                                <Button
                                    onClick={handleCheckout}
                                    className='flex-1'
                                >Checkout</Button>
                            </div>
                        </div>


                    </div>
                </div>
            </div>
        </>
    );
}
Checkout.authenticate = {
    permissions: adminOwnerAndStaffOnly,
};
Checkout.Layout = ShopLayout;

export const getServerSideProps = async ({ locale }: any) => ({
    props: {
        ...(await serverSideTranslations(locale, ['form', 'common'])),
    },
});

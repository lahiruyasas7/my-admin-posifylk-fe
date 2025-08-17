import { Category, Inventory, Product } from '@/types';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

export type TSelectedItem = {
    invetoryId: string;
    name: string;
    price: number;
    qty: number;
    stock: number;
    category: string;
}

interface CheckoutState {
    allOrders: any[]
    allProducts: Inventory[];
    categorylizedProducts: Inventory[];
    selectedProducts: TSelectedItem[];
    categories: Category[];
    selectedCategory: string;
    subTotal: number;
    tax: number;
    paymentAmount: number;
    isGridView: boolean;
}

const allCategory = { name: 'All', categoryId: '1', created_at: '', updated_at: '' }

const initialState: CheckoutState = {
    allOrders: [],
    allProducts: [],
    categorylizedProducts: [],
    selectedProducts: [],
    categories: [allCategory],
    selectedCategory: allCategory.categoryId,
    subTotal: 0,
    tax: 0,
    paymentAmount: 0,
    isGridView: true,
};

const checkoutSlice = createSlice({
    name: 'checkout',
    initialState,
    reducers: {
        createOrderReq: (state, action) => { },
        createOrderSuccess: (state, action) => {
            // TODO: Save checkout data to database
            console.log('Checkout saved successfully');
        },
        createOrderFailure: (state, action) => {
            // TODO: Handle checkout failure
            console.error('Error saving checkout data:', action.payload);
        },

        fetchAllInventory: () => { },
        setProducts: (state, action: PayloadAction<Inventory[]>) => {
            state.allProducts = action.payload;
            state.categorylizedProducts = action.payload;
            console.log(state.allProducts);
        },
        fetchAllCategory: () => { },
        setCategories: (state, action: PayloadAction<Category[]>) => {
            state.categories = [
                allCategory,
                ...action.payload
            ];
        },
        selectProduct: (state, action: PayloadAction<Inventory>) => {
            const inventory = action.payload;
            const existingProductIndex = state.selectedProducts.findIndex(p => p.invetoryId === inventory.inventoryId);
            if (existingProductIndex === -1) {
                state.selectedProducts.push({
                    invetoryId: inventory.inventoryId,
                    name: inventory.product.name,
                    price: parseFloat(inventory.productPrice),
                    qty: 1, stock: parseInt(inventory.quantityInStock),
                    category: inventory.product.category.name,
                });
            } else {
                state.selectedProducts.splice(existingProductIndex, 1);
            }
            let tax, subTotal = 0;
            state.selectedProducts.map(prod => {
                subTotal += prod.price * prod.qty;
                tax = subTotal * 0.0;
            })
            state.subTotal = subTotal;
            state.tax = state.subTotal * 0.0;
            state.paymentAmount = state.subTotal + state.tax;
        },

        productScanned: (state, action: PayloadAction<{ inventoryId: string, quantity: number}>) => {
            const inventory = state.allProducts.find(p => p.inventoryId === action.payload.inventoryId);
            if (inventory) {
                const existingProductIndex = state.selectedProducts.findIndex(p => p.invetoryId === inventory.inventoryId);
                if (existingProductIndex === -1) {
                    const index = state.allProducts.findIndex(p => p.inventoryId === inventory.inventoryId);
                    if(parseInt(state.allProducts[index].quantityInStock) < action.payload.quantity) return
                    state.selectedProducts.push({
                        invetoryId: inventory.inventoryId,
                        name: inventory.product.name,
                        price: parseFloat(inventory.productPrice),
                        qty: action.payload.quantity, 
                        stock: parseInt(inventory.quantityInStock),
                        category: inventory.product.category.name,
                    });
                } else {
                    // state.selectedProducts.splice(existingProductIndex, 1);
                    // toast.warn("Product already selected");
                }
                let tax, subTotal = 0;
                state.selectedProducts.map(prod => {
                    subTotal += prod.price * prod.qty;
                    tax = subTotal * 0.0;
                })
                state.subTotal = subTotal;
                state.tax = state.subTotal * 0.0;
                state.paymentAmount = state.subTotal + state.tax;
            }
        },

        searchProducts: (state, action: PayloadAction<string>) => {
            if (state.selectedCategory === allCategory.categoryId) {
                state.categorylizedProducts = state.allProducts.filter(p => p.product.name.includes(action.payload));
            } else {
                const categorized = state.allProducts.filter(p => p.product.category.categoryId === state.selectedCategory);
                state.categorylizedProducts = categorized.filter(p => p.product.name.includes(action.payload));
            }
        },

        updateQuantity: (state, action: PayloadAction<{ id: string, isIncrement: boolean }>) => {
            const { id, isIncrement } = action.payload;
            const product = state.selectedProducts.find(p => p.invetoryId === id);
            if (product) {
                if (isIncrement && product.qty < product.stock) {
                    product.qty++;
                } else if (product.qty > 1) {
                    product.qty--;
                }
                state.subTotal = state.selectedProducts.reduce((total, product) => total + (product.price * product.qty), 0);
                state.tax = state.subTotal * 0.05;
                state.paymentAmount = state.subTotal + state.tax;
            }
        },

        removeSelectedProduct: (state, action: PayloadAction<string>) => {
            const productId = action.payload;
            state.selectedProducts = state.selectedProducts.filter(p => p.invetoryId !== productId);
            state.subTotal = state.selectedProducts.reduce((total, product) => total + (product.price * product.qty), 0);
            state.tax = state.subTotal * 0.05;
            state.paymentAmount = state.subTotal + state.tax;
        },

        selectCategory: (state, action: PayloadAction<string>) => {
            state.selectedCategory = action.payload;
            if (state.selectedCategory === allCategory.categoryId) {
                state.categorylizedProducts = [...state.allProducts];
            } else {
                state.categorylizedProducts = state.allProducts.filter(p => p.product.category.categoryId === state.selectedCategory);
            }
        },

        toggleView: (state, action: PayloadAction<boolean>) => {
            state.isGridView = action.payload;
        },

        clearCheckout: (state) => {
            state.subTotal = 0;
            state.tax = 0;
            state.paymentAmount = 0;
            state.selectedProducts = [];
            state.selectedCategory = allCategory.categoryId;
        },
    }
});

export const checkoutActions = checkoutSlice.actions;
export default checkoutSlice.reducer;
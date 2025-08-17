import SelectInput from '@/components/ui/select-input';
import Label from '@/components/ui/label';
import { Control, useFormState, useWatch } from 'react-hook-form';
import { useEffect } from 'react';
import { useTranslation } from 'next-i18next';
import { useCategoriesQuery } from '@/data/category';
import { useRouter } from 'next/router';
import { AppDispatch, RootState } from '@/redux/store';
import { useDispatch, useSelector } from 'react-redux';
import { getAllCategory } from '../category/redux/categoryActions';
import { getAllProduct } from '../product/redux/productActions';

interface Props {
  control: Control<any>;
  setValue: any;
  selected?: string
  error: string
}

const ProductInput = ({ control, setValue , selected, error}: Props) => {
  const { t } = useTranslation('common');
  const type = useWatch({
    control,
    name: 'type',
  });
  const { dirtyFields } = useFormState({
    control,
  });
  useEffect(() => {
    if (type?.slug && dirtyFields?.type) {
      setValue('product', []);
    }
  }, [type?.slug]);
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    dispatch(getAllProduct());
  }, [dispatch]);
  
  
    const { products, loading} = useSelector((state: RootState) => state.products);
  const selectedProduct = products.find((product: any) => product.productId === selected) || null;
  return (
    <div className="mb-5">
      <Label>{t('form:input-label-products')}</Label>
      <SelectInput
        name="product"
        isMulti={false}
        control={control}
        getOptionLabel={(option: any) => option.name}
        getOptionValue={(option: any) => option.id}
        // @ts-ignore
        options={products}
        isLoading={loading}
        defaultValue={selectedProduct}
        error={error}
        
      />
    </div>
  );
};

export default ProductInput;

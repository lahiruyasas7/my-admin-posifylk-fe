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

interface Props {
  control: Control<any>;
  setValue: any;
  selected?: string
}

const ProductCategoryInput = ({ control, setValue , selected}: Props) => {
  const { locale } = useRouter();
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
      setValue('categories', []);
    }
  }, [type?.slug]);
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    dispatch(getAllCategory());
  }, [dispatch]);
  
  const { categories, paginatorInfo, loading, error } = useSelector(
    (state: RootState) => state.categoryReducer 
  );
  const selectedCategory = categories.find((category: any) => category.categoryId === selected) || null;
  return (
    <div className="mb-5">
      <Label>{t('form:input-label-categories')}</Label>
      <SelectInput
        name="categories"
        isMulti={false}
        control={control}
        getOptionLabel={(option: any) => option.name}
        getOptionValue={(option: any) => option.id}
        // @ts-ignore
        options={categories}
        isLoading={loading}
        defaultValue={selectedCategory}
        
      />
    </div>
  );
};

export default ProductCategoryInput;

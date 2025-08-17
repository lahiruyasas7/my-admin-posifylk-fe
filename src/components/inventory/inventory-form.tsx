import Input from '@/components/ui/input';
import TextArea from '@/components/ui/text-area';
import {
  useForm,
  useFieldArray,
  FormProvider,
  Controller,
} from 'react-hook-form';
import Button from '@/components/ui/button';
import Description from '@/components/ui/description';
import Card from '@/components/common/card';
import Label from '@/components/ui/label';
import Radio from '@/components/ui/radio/radio';
import { useRouter } from 'next/router';
import { yupResolver } from '@hookform/resolvers/yup';
import FileInput from '@/components/ui/file-input';
import { productValidationSchema } from '@/components/product/product-validation-schema';
import ProductVariableForm from '@/components/product/product-variable-form';
import ProductSimpleForm from '@/components/product/product-simple-form';
import ProductGroupInput from '@/components/product/product-group-input';
import ProductCategoryInput from '@/components/product/product-category-input';
import ProductTypeInput from '@/components/product/product-type-input';
import { ProductType, Product, ProductStatus, Inventory } from '@/types';
import { useTranslation } from 'next-i18next';
import { useShopQuery } from '@/data/shop';
import cn from 'classnames';
import ProductTagInput from '@/components/product/product-tag-input';
import { Config } from '@/config';
import Alert from '@/components/ui/alert';
import { useEffect, useMemo, useRef, useState, lazy } from 'react';
import ProductAuthorInput from '@/components/product/product-author-input';
import ProductManufacturerInput from '@/components/product/product-manufacturer-input';
import { EditIcon } from '@/components/icons/edit';
import {
  getProductDefaultValues,
  getProductInputValues,
  InventoryFormValues,
  ProductFormValues,
} from '@/components/product/form-utils';
import { getErrorMessage } from '@/utils/form-error';
import {
  useCreateProductMutation,
  useUpdateProductMutation,
} from '@/data/product';
import { isEmpty } from 'lodash';
import { adminOnly, getAuthCredentials, hasAccess } from '@/utils/auth-utils';
import { useSettingsQuery } from '@/data/settings';
import { useModalAction } from '@/components/ui/modal/modal.context';
import { useCallback } from 'react';
import OpenAIButton from '@/components/openAI/openAI.button';
import { ItemProps } from '@/types';
import { EyeIcon } from '@/components/icons/category/eyes-icon';
import { LongArrowPrev } from '@/components/icons/long-arrow-prev';
import Link from 'next/link';
import { formatSlug } from '@/utils/use-slug';
import ProductFlashSaleBox from '@/components/product/product-flash-sale-box';
import { UpdateIcon } from '@/components/icons/update';
import StickyFooterPanel from '@/components/ui/sticky-footer-panel';
import { ProductDescriptionSuggestion } from '@/components/product/product-ai-prompt';
import RichTextEditor from '@/components/ui/wysiwyg-editor/editor';
import TooltipLabel from '@/components/ui/tooltip-label';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { addProduct, updateProduct } from '../product/redux/productActions';
import ProductInput from './product-input';
import * as yup from 'yup';
import {
  addInventory,
  updateInventory,
} from '../product/redux/inventoryActions';
const inventoryValidationSchema = yup.object().shape({
  product: yup.object().required('form:error-product-required'),
  productPrice: yup
    .number()
    .required('form:error-price-required')
    .typeError('form:error-price-must-number')
    .positive('form:error-price-must-positive'),
  quantityInStock: yup
    .number()
    .typeError('form:error-quantity-must-number')
    .positive('form:error-quantity-must-positive')
    .integer('form:error-quantity-must-integer')
    .required('form:error-quantity-required'),
  sku: yup.number().required('form:error-sku-required'),
  qrCode: yup.string().required('form:error-qrCode-required'),
});
type InventoryFormProps = {
  initialValues?: Inventory | null;
};

export default function CreateOrUpdateInventoryForm({
  initialValues,
}: InventoryFormProps) {
  const router = useRouter();
  const { query, locale } = router;
  const {
    // @ts-ignore
    settings: { options },
  } = useSettingsQuery({
    language: locale!,
  });
  const [isSlugDisable, setIsSlugDisable] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { t } = useTranslation();
  const { openModal } = useModalAction();
  const { permissions } = getAuthCredentials();
  let permission = hasAccess(adminOnly, permissions);


  const { data: shopData } = useShopQuery(
    { slug: router.query.shop as string },
    {
      enabled: !!router.query.shop,
    },
  );
  const storeId = shopData?.storeId!;
  const isNewTranslation = router?.query?.action === 'translate';
  const showPreviewButton =
    router?.query?.action === 'edit' && Boolean(initialValues?.productId);
  const isSlugEditable = router?.query?.action === 'edit';
  // && router?.locale === Config.defaultLanguage;
  const methods = useForm<InventoryFormValues>({
    //@ts-ignore
    resolver: yupResolver(inventoryValidationSchema),
    shouldUnregister: true,
    // @ts-ignore
    defaultValues: getProductDefaultValues(initialValues!, isNewTranslation),
  });
  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    watch,
    formState: { errors },
  } = methods;

  const upload_max_filesize = options?.server_info?.upload_max_filesize / 1024;

  const { loading } = useSelector((state: RootState) => state.categoryReducer);

  const dispatch = useDispatch();

  const onSubmit = async (values: InventoryFormValues) => {
    // const inputValues = {
    // language: router.locale,
    // ...getProductInputValues(values, initialValues),
    // };

    try {

      console.log(22, initialValues);
      if (
        !initialValues
        // ||
        // !initialValues.translated_languages.includes(router.locale!)
      ) {
        const payload = {
          productId: values.product?.productId,
          productPrice: parseFloat(values.productPrice),
          quantityInStock: values.quantityInStock,
          sku: values.sku,
          qrCode: values.qrCode,
        };
        dispatch(addInventory({ data: payload, storeId }));
      } else {
        dispatch(
          updateInventory({
            inventoryId: initialValues.inventoryId,
            storeId,
            payload: {
              inventoryId: initialValues.inventoryId,
              productId: values.product?.productId,
              productPrice: parseFloat(values.productPrice),
              quantityInStock: values.quantityInStock,
              sku: values.sku,
              qrCode: values.qrCode,
            },
          }),
        );
      }
    } catch (error) {
      console.log(error);
      const serverErrors = getErrorMessage(error);
      Object.keys(serverErrors?.validation).forEach((field: any) => {
        setError(field.split('.')[1], {
          type: 'manual',
          message: serverErrors?.validation[field][0],
        });
      });
    }
  };

  return (
    <>
      {errorMessage ? (
        <Alert
          message={t(`common:${errorMessage}`)}
          variant="error"
          closeable={true}
          className="mt-5"
          onClose={() => setErrorMessage(null)}
        />
      ) : null}
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="flex flex-wrap pb-8 my-5 border-b border-dashed border-border-base sm:my-8">
            <Description
              title={t('form:form-title-simple-product-info')}
              details={`${
                initialValues
                  ? t('form:item-description-edit')
                  : t('form:item-description-add')
              } ${t('form:form-description-simple-product-info')}`}
              className="w-full px-0 pb-5 sm:w-4/12 sm:py-8 sm:pe-4 md:w-1/3 md:pe-5"
            />

            <Card className="w-full sm:w-8/12 md:w-2/3">
              <ProductInput
                control={control}
                setValue={setValue}
                error={t(errors.product?.message!)}
              />

              <Input
                label={`${t('form:input-label-price')}*`}
                {...register('productPrice')}
                type="number"
                error={t(errors.productPrice?.message!)}
                variant="outline"
                required
                className="mb-5"
              />
              <Input
                label={`${t('form:input-label-quantity')}`}
                type="number"
                {...register('quantityInStock')}
                error={t(errors.quantityInStock?.message!)}
                variant="outline"
                className="mb-5"
                required
              />
              <Input
                label={`${t('form:input-label-sku')}`}
                type="number"
                {...register('sku')}
                error={t(errors.sku?.message!)}
                variant="outline"
                className="mb-5"
                required
              />
              <Input
                label={`${t('form:input-label-qrcode')}`}
                {...register('qrCode')}
                error={t(errors.qrCode?.message!)}
                variant="outline"
                className="mb-5"
                required
                disabled={showPreviewButton}
              />
            </Card>
          </div>
          <StickyFooterPanel className="z-0">
            <div
              className={cn(
                'flex items-center',
                initialValues ? 'justify-between' : 'justify-end',
              )}
            >
              {initialValues && (
                <Button
                  variant="custom"
                  onClick={router.back}
                  className="!px-0 text-sm !text-body me-4 hover:!text-accent focus:ring-0 md:text-base"
                  type="button"
                  size="medium"
                >
                  <LongArrowPrev className="w-4 h-5 me-2" />
                  {t('form:button-label-back')}
                </Button>
              )}
              <div className="flex items-center">
                {showPreviewButton && (
                  <Link
                    href={`${process.env.NEXT_PUBLIC_SHOP_URL}/inventory/preview/${query.productId}`}
                    target="_blank"
                    className="inline-flex h-12 flex-shrink-0 items-center justify-center rounded border !border-accent bg-transparent px-5 py-0 text-sm font-semibold leading-none !text-accent outline-none transition duration-300 ease-in-out me-4 hover:border-accent hover:bg-accent hover:!text-white focus:shadow focus:outline-none focus:ring-1 focus:ring-accent-700 md:text-base"
                  >
                    <EyeIcon className="w-4 h-4 me-2" />
                    {t('form:button-label-preview-product-on-shop')}
                  </Link>
                )}
                <Button
                  loading={loading}
                  disabled={loading}
                  size="medium"
                  className="text-sm md:text-base"
                >
                  {initialValues ? (
                    <>
                      <UpdateIcon className="w-5 h-5 shrink-0 ltr:mr-2 rtl:pl-2" />
                      <span className="sm:hidden">
                        {t('form:button-label-update')}
                      </span>
                      <span className="hidden sm:block">
                        {t('form:button-label-update-product')}
                      </span>
                    </>
                  ) : (
                    t('form:button-label-add-product')
                  )}
                </Button>
              </div>
            </div>
          </StickyFooterPanel>
        </form>
      </FormProvider>
    </>
  );
}

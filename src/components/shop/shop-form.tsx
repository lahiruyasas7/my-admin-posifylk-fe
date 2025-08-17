import Card from '@/components/common/card';
import GooglePlacesAutocomplete from '@/components/form/google-places-autocomplete';
import { EditIcon } from '@/components/icons/edit';
import * as socialIcons from '@/components/icons/social';
import Button from '@/components/ui/button';
import Description from '@/components/ui/description';
import FileInput from '@/components/ui/file-input';
import Input from '@/components/ui/input';
import Label from '@/components/ui/label';
import SelectInput from '@/components/ui/select-input';
import SwitchInput from '@/components/ui/switch-input';
import TextArea from '@/components/ui/text-area';
import { Config } from '@/config';
import { useSettingsQuery } from '@/data/settings';
import { useCreateShopMutation, useUpdateShopMutation } from '@/data/shop';
import {
  BalanceInput,
  IImage,
  ItemProps,
  Shop,
  ShopSettings,
  ShopSocialInput,
  UserAddressInput,
  Attachment,
} from '@/types';
import { getAuthCredentials } from '@/utils/auth-utils';
import { STAFF, STORE_OWNER, SUPER_ADMIN } from '@/utils/constants';
import { getFormattedImage } from '@/utils/get-formatted-image';
import { getIcon } from '@/utils/get-icon';
import { yupResolver } from '@hookform/resolvers/yup';
import { join, split } from 'lodash';
import omit from 'lodash/omit';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Controller, useFieldArray, useForm, useWatch } from 'react-hook-form';
import OpenAIButton from '../openAI/openAI.button';
import { useAtom } from 'jotai';
import { locationAtom } from '@/utils/use-location';
import { useModalAction } from '../ui/modal/modal.context';
import { shopValidationSchema } from './shop-validation-schema';
import { formatSlug } from '@/utils/use-slug';
import StickyFooterPanel from '@/components/ui/sticky-footer-panel';
import { socialIcon } from '@/settings/site.settings';
import { ShopDescriptionSuggestion } from '@/components/shop/shop-ai-prompt';
import PhoneNumberInput from '@/components/ui/phone-input';
import DatePicker from '@/components/ui/date-picker';
import { addDays, addMinutes, isSameDay, isToday } from 'date-fns';
import { useDispatch, useSelector } from 'react-redux';
import { addShop, updateShop } from './redux/shopActions';
import { RootState } from '@/redux/store';
import { initialState } from '@/contexts/quick-cart/cart.reducer';

// const socialIcon = [
//   {
//     value: 'FacebookIcon',
//     label: 'Facebook',
//   },
//   {
//     value: 'InstagramIcon',
//     label: 'Instagram',
//   },
//   {
//     value: 'TwitterIcon',
//     label: 'Twitter',
//   },
//   {
//     value: 'YouTubeIcon',
//     label: 'Youtube',
//   },
// ];

export const updatedIcons = socialIcon.map((item: any) => {
  item.label = (
    <div className="flex items-center text-body space-s-4">
      <span className="flex items-center justify-center w-4 h-4">
        {getIcon({
          iconList: socialIcons,
          iconName: item.value,
          className: 'w-4 h-4',
        })}
      </span>
      <span>{item.label}</span>
    </div>
  );
  return item;
});

type FormValues = {
  name: string;
  // slug: string;
  // description: string;
  // cover_image: any;
  // logo: any;
  // balance: BalanceInput;
  // address: UserAddressInput;
  address: string;
  contactNumber: string;
  status: any
  // settings: ShopSettings;
  // isShopUnderMaintenance?: boolean;
};
const ShopForm = ({ initialValues }: { initialValues?: Shop }) => {
  const [location] = useAtom(locationAtom);
  // const { mutate: createShop, isLoading: creating } = useCreateShopMutation();
  // const { mutate: updateShop, isLoading: updating } = useUpdateShopMutation();
  // const { permissions } = getAuthCredentials();
  // let permission = hasAccess(adminAndOwnerOnly, permissions);
  const { permissions } = getAuthCredentials();
  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    watch,
    setValue,
    control,
  } = useForm<FormValues>({
    shouldUnregister: true,
    ...(initialValues
      ? {
          defaultValues: {
            ...initialValues,
            // logo: getFormattedImage(initialValues?.logo as IImage),
            // cover_image: getFormattedImage(
            //   initialValues?.cover_image as IImage,
            // ),
            // settings: {
            //   ...initialValues?.settings,
            //   socials: initialValues?.settings?.socials
            //     ? initialValues?.settings?.socials.map((social: any) => ({
            //         icon: updatedIcons?.find(
            //           (icon) => icon?.value === social?.icon,
            //         ),
            //         url: social?.url,
            //       }))
            //     : [],
            // },
          },
        }
      : {}),
    // @ts-ignore
    resolver: yupResolver(shopValidationSchema),
  });
  const router = useRouter();

  const { openModal } = useModalAction();
  const { locale } = router;
  const {
    // @ts-ignore
    settings: { options },
  } = useSettingsQuery({
    language: locale!,
  });
  const dispatch = useDispatch()
  const { loading} = useSelector((state: RootState) => state.shops);
  // const generateName = watch('name');
  // const shopDescriptionSuggestionLists = useMemo(() => {
  //   return ShopDescriptionSuggestion({ name: generateName ?? '' });
  // }, [generateName]);

  // const handleGenerateDescription = useCallback(() => {
  //   openModal('GENERATE_DESCRIPTION', {
  //     control,
  //     name: generateName,
  //     set_value: setValue,
  //     key: 'description',
  //     suggestion: shopDescriptionSuggestionLists as ItemProps[],
  //   });
  // }, [generateName]);

  // const slugAutoSuggest = formatSlug(watch('name'));

  // const startDate = useWatch({
  //   name: 'settings.shopMaintenance.start',
  //   control,
  // });
  // const untilDate = useWatch({
  //   name: 'settings.shopMaintenance.until',
  //   control,
  // });
  // console.log({ startDate });
  // const isMaintenanceMode = watch('settings.isShopUnderMaintenance');

  const today = new Date();

  const { t } = useTranslation();
  // const { fields, append, remove } = useFieldArray({
  //   control,
  //   name: 'settings.socials',
  // });

  const [isSlugDisable, setIsSlugDisable] = useState<boolean>(true);
  const isSlugEditable =
    (router?.query?.action === 'edit' || router?.pathname === '/[shop]/edit') &&
    router?.locale === Config.defaultLanguage;

  function onSubmit(values: FormValues) {
    // const settings = {
    //   ...values?.settings,
    //   location: { ...omit(values?.settings?.location, '__typename') },
    //   socials: values?.settings?.socials
    //     ? values?.settings?.socials?.map((social: any) => ({
    //         icon: social?.icon?.value,
    //         url: social?.url,
    //       }))
    //     : [],
    //   shopMaintenance: values?.settings?.shopMaintenance,
    // };
    console.log(initialValues)
    const status = values.status.value
    if (initialValues) {
      // const { ...restAddress } = values.address;
      dispatch(updateShop
      ({
        storeId: initialValues?.storeId as string,
        payload: {
          ...values,
          status
        }
      }))
    } else {
      dispatch(addShop({
        ...values,
        status
      }))
    }
  }

  // const isGoogleMapActive = options?.useGoogleMap;
  // const askForAQuote = watch('settings.askForAQuote.enable');

  // const coverImageInformation = (
  //   <span>
  //     {t('form:shop-cover-image-help-text')} <br />
  //     {t('form:cover-image-dimension-help-text')} &nbsp;
  //     <span className="font-bold">1170 x 435{t('common:text-px')}</span>
  //   </span>
  // );

  // let sameDay = useMemo(() => {
  //   return isSameDay(new Date(untilDate), new Date(startDate));
  // }, [untilDate, startDate]);

  // const filterUntilTime = (date: Date) => {
  //   if (sameDay) {
  //     const isPastTime =
  //       addMinutes(new Date(startDate), 15).getTime() > date.getTime();
  //     return !isPastTime;
  //   }

  //   return true;
  // };

  // const filterStartTime = (date: Date) => {
  //   let today = isToday(new Date(startDate));
  //   if (today) {
  //     const isPastTime = new Date(startDate).getTime() > date.getTime();
  //     return !isPastTime;
  //   }

  //   return true;
  // };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="flex flex-wrap pb-8 my-5 border-b border-dashed border-border-base sm:my-8">
          <Description
            title={t('form:shop-basic-info')}
            details={t('form:shop-basic-info-help-text')}
            className="w-full px-0 pb-5 sm:w-4/12 sm:py-8 sm:pe-4 md:w-1/3 md:pe-5"
          />
          <Card className="w-full sm:w-8/12 md:w-2/3">
            <Input
              label={t('form:input-label-name')}
              {...register('name')}
              variant="outline"
              className="mb-5"
              error={t(errors.name?.message!)}
              required
            />
            <Input
              label={t('form:input-label-address')}
              {...register('address')}
              variant="outline"
              className="mb-5"
              error={t(errors.address?.message!)}
              required
            />
            <Input
              label={t('form:input-label-contact')}
              {...register('contactNumber')}
              variant="outline"
              className="mb-5"
              error={t(errors.contactNumber?.message!)}
              required
            />
            <SelectInput
              label={t('form:input-label-status')}
              name={`status`}
              control={control}
              options={[{label: "ACTIVE", value: "active"}, {label: "INACTIVE", value: "inactive"}]}
              isClearable={true}
              defaultValue={{label: "ACTIVE", value: "active"}}
              required
              isSearchable={false}
              error={t(errors.status?.message!)}
            />
          </Card>
        </div>

        <StickyFooterPanel className="z-0">
          <div className="mb-5 text-end">
            <Button
              loading={loading}
              disabled={loading}
            >
              {initialValues
                ? t('form:button-label-update')
                : t('form:button-label-save')}
            </Button>
          </div>
        </StickyFooterPanel>
      </form>
    </>
  );
};

export default ShopForm;

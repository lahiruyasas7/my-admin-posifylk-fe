import ReviewList from '@/components/reviews/review-list';
import Card from '@/components/common/card';
import Layout from '@/components/layouts/admin';
import { useEffect, useState } from 'react';
import ErrorMessage from '@/components/ui/error-message';
import Loader from '@/components/ui/loader/loader';
import { SortOrder } from '@/types';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useReviewsQuery } from '@/data/review';
import { adminOnly } from '@/utils/auth-utils';
import PageHeading from '@/components/common/page-heading';
import { useDispatch, useSelector } from 'react-redux';
import {
  createSubscription,
  getUserDetails,
} from '@/components/subscripption/redux/subscriptionActions';
import { RootState } from '@/redux/store';
import Input from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import Button from '@/components/ui/button';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import Cookies from 'js-cookie';

export const subscriptionValidationSchema = yup.object().shape({
  lastName: yup.string().required('Last Name is  required'),
  city: yup.string().required('city is  required'),
});

export default function Subscription() {
  const [loggedUser, setLoggedUser] = useState<any>(null);

  const { userDetails } = useSelector(
    (state: RootState) => state.subscriptionReducer,
  );

  const dispatch = useDispatch();

  const { t } = useTranslation();
  useEffect(() => {
    const data = localStorage.getItem('tenentCode');
    console.log('tenantData', data);
    setLoggedUser(data);
    if (data) {
      dispatch(getUserDetails(data));
    }
  }, []);
  console.log('userDetails', userDetails);

  const defaultValues = {
    items: 'Basic Subscription Plan',
    totalAmount: '1000.00',
    user: {
      tenant_id: userDetails?.tenant_id,
      firstName: userDetails?.name,
      lastName: '',
      email: userDetails?.email,
      phone: userDetails?.contactNumber,
      address: userDetails?.address,
      city: '',
    },
  };
  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,

    formState: { errors },
  } = useForm<any>({
    //@ts-ignore
    defaultValues,
    resolver: yupResolver(subscriptionValidationSchema),
  });

  const onSubmit = async (values: any) => {
    const payload = {
      items: values?.items,
      totalAmount: values?.totalAmount,
      user: {
        tenant_id: userDetails?.tenant_id,
        firstName: userDetails?.name,
        lastName: values?.lastName,
        email: userDetails?.email,
        phone: userDetails?.contactNumber,
        address: userDetails?.address,
        city: values?.city,
      },
    };
    const AUTH_TOKEN_KEY =
      process.env.NEXT_PUBLIC_AUTH_TOKEN_KEY ?? 'authToken';
    const cookies = Cookies.get(AUTH_TOKEN_KEY);
    let token = '';

    if (cookies) {
      token = JSON.parse(cookies)['token'];
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_ENDPOINT}/api/payments/subscribe`,
      //"https://api-dev.posifylk.com/api/payments/subscribe",
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      },
    );
    const data = await response.json();
    console.log('data', data);
    if (response.status === 201) {
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = 'https://sandbox.payhere.lk/pay/preapprove';

      for (const [key, value] of Object.entries(data.data)) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value ? value.toString() : '';
        form.appendChild(input);
      }
      document.body.appendChild(form);
      form.submit();
    }
  };

  return (
    <>
      <Card className="mb-8 flex flex-col">
        <div className="mb-4 md:mb-0 md:w-1/4">
          <PageHeading title={t('Subscription')} />
        </div>

        <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6 text-center">
          <h2 className="text-2xl font-bold text-gray-800">
            Subscription Details
          </h2>
          <p className="text-gray-600 mt-4">
            Get started with our{' '}
            <span className="font-semibold text-gray-800">
              Basic Subscription
            </span>{' '}
            for only
          </p>
          <p className="text-3xl font-bold text-blue-600 mt-2">Rs. 1000</p>
          <p className="text-gray-600">per month</p>
        </div>
        {userDetails?.payment_eligibility ? (
          <form onSubmit={handleSubmit(onSubmit)}>
            <Card className="w-full sm:w-8/12 md:w-2/3 mt-3">
              <Input
                label={t('Last Name')}
                {...register('lastName')}
                error={t(errors.lastName?.message!)}
                variant="outline"
                className="mb-5"
              />
              <Input
                label={t('City')}
                {...register('city')}
                error={t(errors.city?.message!)}
                variant="outline"
                className="mb-5"
              />
              <Button
                // loading={loading}
                disabled={userDetails?.Subscription?.status === 'ACTIVE'}
                className="text-sm md:text-base"
              >
                {userDetails?.Subscription?.status === 'ACTIVE'
                  ? `Subscribed`
                  : `Subscribe`}
              </Button>
            </Card>
          </form>
        ) : (
          <div className="max-w-md mx-auto bg-yellow-100 text-yellow-800 shadow-md rounded-lg p-6 mt-6 text-center">
            <h3 className="text-xl font-semibold">
              Your account is still on free trial
            </h3>
            <p className="mt-2 text-gray-700">
              Please enjoy your free trial period. Account must be 3 months old
              to subscribe!
            </p>
          </div>
        )}
      </Card>
    </>
  );
}
Subscription.authenticate = {
  permissions: adminOnly,
};
Subscription.Layout = Layout;

export const getStaticProps = async ({ locale }: any) => ({
  props: {
    ...(await serverSideTranslations(locale, ['form', 'common', 'table'])),
  },
});

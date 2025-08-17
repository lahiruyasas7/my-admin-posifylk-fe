import Alert from '@/components/ui/alert';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import PasswordInput from '@/components/ui/password-input';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Routes } from '@/config/routes';
import { useTranslation } from 'next-i18next';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Link from '@/components/ui/link';
import {
  allowedRoles,
  hasAccess,
  setAuthCredentials,
} from '@/utils/auth-utils';
import { Permission } from '@/types';
import { useEmailVerifyMutation, useRegisterMutation } from '@/data/user';
import Loader from '../ui/loader/loader';

type FormValues = {
  name: string;
  email: string;
  contactNumber: string;
  shopName: string;
  address: string;
  password: string;
  permission: Permission;
};
const registrationFormSchema = yup.object().shape({
  name: yup.string().required('form:error-name-required'),
  email: yup
    .string()
    .email('form:error-email-format')
    .required('form:error-email-required'),
  contactNumber: yup
    .string()
    .matches(/^(\+94|0)(7[0-9]{8})$/, 'form:error-contact-number-invalid')
    .required('form:error-contact-required'),
  shopName: yup.string().required('form:error-shop-name-required'),
  address: yup.string().required('form:error-address-required'),
  password: yup
    .string()
    .min(8, 'form:error-password-min-length')
    .max(50, 'form:error-password-max-length')
    .matches(/[a-z]/, 'form:error-password-lowercase-letter')
    .matches(/[A-Z]/, 'form:error-password-uppercase-letter')
    .matches(/[0-9]/, 'form:error-password-number-contain')
    .matches(/[@$!%*?&#]/, 'form:error-password-special-character')
    .required('form:error-password-required'),
  permission: yup.string().default('store_owner').oneOf(['store_owner']),
});
const RegistrationForm = () => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { mutate: registerUser, isLoading: loading } = useRegisterMutation();
  const { mutate: verifyUserEmail, isLoading: loadingVerify } = useEmailVerifyMutation();
  const [isConfirm, setIsConfirm] = useState(false);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [count, setCount] = useState(60);

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [count]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm({
    resolver: yupResolver(registrationFormSchema),
    defaultValues: {
      permission: Permission.StoreOwner,
    },
  });
  const router = useRouter();
  const { t } = useTranslation();

  async function onSubmit({
    name,
    email,
    contactNumber,
    shopName,
    address,
    password,
  }: FormValues) {
    setEmail(email);
    registerUser(
      {
        name,
        email,
        contactNumber,
        shopName,
        address,
        password,
      },

      {
        onSuccess: (data) => {
          setErrorMessage(null);
          setIsConfirm(true);
          setCount(60);
          // router.push({
          //   pathname: Routes.login,
          // });
          // if (data?.token) {
          //   if (hasAccess(allowedRoles, data?.permissions)) {
          //     setAuthCredentials(data?.token, data?.permissions, data?.role);
          //     router.push(Routes.dashboard);
          //     return;
          //   }
          //   setErrorMessage('form:error-enough-permission');
          // } else {
          //   setErrorMessage('form:error-credential-wrong');
          // }
        },
        onError: (error: any) => {
          if (error?.response?.status === 500) {
            setErrorMessage('form:error-internal-server-error');
          }else {
            setErrorMessage('form:error-something-went-wrong');
          }
          Object.keys(error?.response?.data).forEach((field: any) => {
            setError(field, {
              type: 'manual',
              message: error?.response?.data[field],
            });
          });
        },
      },
    );
  }

  function verifyEmail() {
    verifyUserEmail(
      {
        email,
        otp
      },

      {
        onSuccess: (data) => {
          router.push({
            pathname: Routes.login,
          });
          // if (data?.token) {
          //   if (hasAccess(allowedRoles, data?.permissions)) {
          //     setAuthCredentials(data?.token, data?.permissions, data?.role);
          //     router.push(Routes.dashboard);
          //     return;
          //   }
          //   setErrorMessage('form:error-enough-permission');
          // } else {
          //   setErrorMessage('form:error-credential-wrong');
          // }
        },
        onError: (error: any) => {
          if (error?.response?.status === 500) {
            setErrorMessage('form:error-internal-server-error');
          }else {
            setErrorMessage('form:error-something-went-wrong');
          }
          Object.keys(error?.response?.data).forEach((field: any) => {
            setError(field, {
              type: 'manual',
              message: error?.response?.data[field],
            });
          });
        },
      },
    );
  }

  async function resendVerifyCode() {
    setCount(60);
  }

  return !isConfirm ? (
    !loading ? (
      <>
        <h3 className="mb-6 mt-4 text-center text-base italic text-gray-500">
          {t('admin-register-title')}
        </h3>
        <form
          onSubmit={handleSubmit(
            //@ts-ignore
            onSubmit,
          )}
          noValidate={true}
          className="w-[600px] grid grid-cols-2 gap-x-6"
        >
          <Input
            label={t('form:input-label-name')}
            {...register('name')}
            variant="outline"
            className="mb-4"
            error={t(errors?.name?.message!)}
          />
          <Input
            label={t('form:input-label-email')}
            {...register('email')}
            type="email"
            variant="outline"
            className="mb-4"
            error={t(errors?.email?.message!)}
          />
          <Input
            label={t('form:input-label-contact')}
            {...register('contactNumber')}
            type="contactNumber"
            variant="outline"
            className="mb-4"
            error={t(errors?.contactNumber?.message!)}
          />
          <Input
            label={t('form:input-label-shop-name')}
            {...register('shopName')}
            type="shopName"
            variant="outline"
            className="mb-4"
            error={t(errors?.shopName?.message!)}
          />
          <Input
            label={t('form:input-label-address')}
            {...register('address')}
            type="address"
            variant="outline"
            className="mb-4"
            error={t(errors?.address?.message!)}
          />
          <PasswordInput
            label={t('form:input-label-password')}
            {...register('password')}
            error={t(errors?.password?.message!)}
            variant="outline"
            className="mb-4"
          />

          <div className="col-span-2 flex justify-center">
            <Button
              className="w-full max-w-[300px]" /* Set max width to match inputs */
              loading={loading}
              disabled={loading}
            >
              {t('form:text-register')}
            </Button>
          </div>

          {errorMessage ? (
            <div className="col-span-2 flex justify-center">
              <Alert
                message={t(errorMessage)}
                variant="error"
                closeable={true}
                className="mt-5 w-full max-w-[300px]"
                onClose={() => setErrorMessage(null)}
              />
            </div>
          ) : null}
        </form>
        <div className="relative flex flex-col items-center justify-center mt-8 mb-6 text-sm text-heading sm:mt-11 sm:mb-8">
          <hr className="w-full" />
          <span className="start-2/4 -ms-4 absolute -top-2.5 bg-light px-2">
            {t('common:text-or')}
          </span>
        </div>
        <div className="text-sm text-center text-body sm:text-base">
          {t('form:text-already-account')}{' '}
          <Link
            href={Routes.login}
            className="font-semibold underline transition-colors duration-200 ms-1 text-accent hover:text-accent-hover hover:no-underline focus:text-accent-700 focus:no-underline focus:outline-none"
          >
            {t('form:button-label-login')}
          </Link>
        </div>
      </>
    ) : (
      <Loader showText={false} />
    )
  ) : (
    <>
      <h1 className="font-semibold text-center text-3xl text-accent my-5">
        {t('form:lable-verify-email')}
      </h1>
      <div className="text-sm justify-center text-body sm:text-base flex">
      {t('form:lable-verify-enter-email')}
        <div className="ms-2 text-base italic ">{email}</div>
      </div>

      <div className="flex justify-center">
        <Input
          name='otp'
          value={otp}
          onChange={(v) => setOtp(v.target.value)}
          variant="outline"
          className="my-6 max-w-[150px] text-2xl"
          type="number"
          inputClassName="flex gap-2 space-x-2 text-2xl tracking-[8px] text-center text-body font-bold"
          // error={t(errors?.otp?.message!)}
        />
      </div>
      <div className="text-sm justify-center text-body sm:text-base flex items-center">
        {t('form:lable-verify-email-not-receive-code')}{' '}
        <div
          onClick={resendVerifyCode}
          className={`ms-2 text-accent font-bold italic text-sm cursor-pointer ${
            count > 0 && 'text-body'
          }`}
        >
          {t('form:lable-verify-email-resend-code')}
        </div>
        <div className="text-sm ms-2">{`: ${String(count).padStart(
          2,
          '0',
        )}`}</div>
      </div>
      <div className="flex justify-center mt-4">
        <Button
          className="w-full max-w-[300px]"
          loading={loadingVerify}
          disabled={loadingVerify}
          onClick={verifyEmail}
        >
          {t('form:lable-verify-email-verify-btn')}
        </Button>
      </div>
      <div className="text-sm text-center text-body sm:text-base mt-4">
        {t('form:text-already-account')}{' '}
        <Link
          href={Routes.login}
          className="font-semibold underline transition-colors duration-200 ms-1 text-accent hover:text-accent-hover hover:no-underline focus:text-accent-700 focus:no-underline focus:outline-none"
        >
          {t('form:button-label-login')}
        </Link>
      </div>
    </>
  );
};

export default RegistrationForm;

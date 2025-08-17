'use client';
import Input from '@/components/ui/input';
import PasswordInput from '@/components/ui/password-input';
import React from 'react';
import { useTranslation } from 'react-i18next';
import Button from '@/components/ui/button';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  changePassWordByOtp,
  ChangePasswordByOtpTypes,
} from '../redux/authActions';
import { useDispatch } from 'react-redux';
import Link from '@/components/ui/link';
import { Routes } from '@/config/routes';

const schema = yup.object().shape({
  token: yup.string().required('form:error-token-required'),
  email: yup
    .string()
    .email('form:error-email-format')
    .required('form:error-email-required'),
  password: yup.string().required('form:error-password-required'),
});

const ChangePassword = ({ changePasswordLoader }: any) => {
  const { t } = useTranslation();

  const dispatch = useDispatch();
 
  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm<{ email: string; token: string; password: string }>({
    resolver: yupResolver(schema),
  });

  interface submitValuesTypes {
    email: string;
    password: string;
    token: string;
  }

  const onSubmit = (values: submitValuesTypes) => {
    const payload = {
      email: values?.email,
      otp: values?.token,
      newPassword: values?.password,
    };
    if (payload) {
      console.log('change password', payload);
      dispatch(changePassWordByOtp(payload));
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label={t('Email')}
          {...register('email')}
          type="email"
          variant="outline"
          className="mb-5"
          placeholder="demo@demo.com"
          error={t(errors.email?.message!)}
        />
        <Input
          label={t('Token')}
          {...register('token')}
          variant="outline"
          className="mb-5"
          error={t(errors.token?.message!)}
        />
        <PasswordInput
          label={t('Password')}
          {...register('password')}
          error={t(errors.password?.message!)}
          variant="outline"
          className="mb-5"
        />
        <Button
          className="h-11 w-[200px]"
          loading={changePasswordLoader}
          disabled={changePasswordLoader}
        >
          {t('Change Password')}
        </Button>
      </form>
      <div className="text-left text-sm text-body sm:text-base mt-2">
        <Link
          href={Routes.login}
          className="font-semibold text-accent underline transition-colors duration-200 ms-1 hover:text-accent-hover hover:no-underline focus:text-accent-700 focus:no-underline focus:outline-none"
        >
          {t('Go back to login page')}
        </Link>
      </div>
    </div>
  );
};

export default ChangePassword;

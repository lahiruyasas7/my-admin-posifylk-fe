import { adminOnly } from '@/utils/auth-utils';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Layout from '@/components/layouts/admin';
import React from 'react';
import Image from 'next/image';

export default function PaymentFail() {
  return (
    <div className="w-full flex flex-col items-center lg:sticky lg:top-6 p-6 gap-6 border rounded-lg bg-opacity-5 bg-gradient-to-b from-[#fff6f6] to-transparent">
      {/* Topic & Description */}
      <div className="w-full text-center">
        <h1 className="font-black text-[#A72828] text-2xl">Please Retry!</h1>
        <p className="text-xs text-slate-500 mt-1">
          Payment Unsuccessful.{' '}
          <span className="underline font-bold text-slate-500 text-sm">
            Subscription Failed.
          </span>
        </p>
      </div>

      {/* Payment Image */}
      <Image
        src={'/image/custom-images/payment_failure_img.webp'}
        width={270}
        height={270}
        alt={'payment_failure_img.webp'}
      />

      {/* Description */}
      <p className="text-xs text-slate-500  w-full text-center">
        We are sorry, your payment was unsuccessful. Please check your payment
        details or try again. If you need assistance, contact our support team.
        We are here to help!
      </p>
    </div>
  );
}
PaymentFail.authenticate = {
  permissions: adminOnly,
};
PaymentFail.Layout = Layout;

export const getStaticProps = async ({ locale }: any) => ({
  props: {
    ...(await serverSideTranslations(locale, ['form', 'common', 'table'])),
  },
});

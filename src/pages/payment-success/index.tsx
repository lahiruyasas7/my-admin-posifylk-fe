import { adminOnly } from '@/utils/auth-utils';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Layout from '@/components/layouts/admin';
import React from 'react';
import Image from 'next/image';

export default function PaymentSuccess  () {
  return <div><div className="w-full flex flex-col items-center lg:sticky lg:top-6 p-6 gap-6 border rounded-lg bg-opacity-5 bg-gradient-to-b from-[#f8fff6] to-transparent">
  {/* Topic & Description */}
  <div className="w-full text-center">
    <h1 className="font-black text-[#28A745] text-2xl">THANK YOU!</h1>
    <p className="text-xs text-slate-500 mt-1">
      Payment Successful.{" "}
    </p>
  </div>

  {/* Payment Image */}
  <Image
    src={"/image/custom-images/payment_success_img.webp"}
    width={270}
    height={270}
    alt={"payment_success_img.webp"}
  />

  {/* Description */}
  <p className="text-xs text-slate-500  w-full text-center">
    Thank you for your purchase! Your payment was successful, and a confirmation email has been
    sent. We look forward to serving you again!
  </p></div></div>;
}
PaymentSuccess.authenticate = {
    permissions: adminOnly,
  };
  PaymentSuccess.Layout = Layout;
  
  export const getStaticProps = async ({ locale }: any) => ({
    props: {
      ...(await serverSideTranslations(locale, ['form', 'common', 'table'])),
    },
  });
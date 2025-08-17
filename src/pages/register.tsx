import { useTranslation } from 'next-i18next';
import { GetStaticProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import RegistrationForm from '@/components/auth/registration-form';
import { useRouter } from 'next/router';
import { getAuthCredentials, isAuthenticated } from '@/utils/auth-utils';
import { Routes } from '@/config/routes';
import AuthPageLayout from '@/components/layouts/auth-layout';
import Logo from '@/components/ui/logo';

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale!, ['common', 'form'])),
  },
});

export default function RegisterPage() {
  const router = useRouter();
  // const { token, permissions } = getAuthCredentials();
  // if (isAuthenticated({ token, permissions })) {
  //   router.replace(Routes.dashboard);
  // }
  const { t } = useTranslation('common');
  return (
    <AuthPageLayout>
      <div className="m-auto w-full max-w-[660px] rounded bg-light p-5 sm:p-8 sm:shadow">
      <div className="mb-2 flex justify-center">
        <Logo />
      </div>
      
      <RegistrationForm />
      </div>
    </AuthPageLayout>
  );
}

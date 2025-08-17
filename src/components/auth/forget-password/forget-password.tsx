import { useState } from 'react';
import Alert from '@/components/ui/alert';
import {
  useForgetPasswordMutation,
  useVerifyForgetPasswordTokenMutation,
  useResetPasswordMutation,
} from '@/data/user';
import dynamic from 'next/dynamic';
import Router from 'next/router';
import { useTranslation } from 'next-i18next';
import ChangePassword from './change-password';
import { useDispatch, useSelector } from 'react-redux';
import { forgotPassword } from '../redux/authActions';
import { RootState } from '@/redux/store';

const EnterEmailView = dynamic(() => import('./enter-email-view'));
const EnterTokenView = dynamic(() => import('./enter-token-view'));
const EnterNewPasswordView = dynamic(() => import('./enter-new-password-view'));

const ForgotPassword = () => {
  const { t } = useTranslation();
  const { mutate: forgetPassword, isLoading } = useForgetPasswordMutation();
  const { mutate: verifyToken, isLoading: verifying } =
    useVerifyForgetPasswordTokenMutation();
  const { mutate: resetPassword, isLoading: resetting } =
    useResetPasswordMutation();
  const [errorMsg, setErrorMsg] = useState<string | null | undefined>('');
  const [verifiedEmail, setVerifiedEmail] = useState('');
  const [verifiedToken, setVerifiedToken] = useState('');

  const dispatch = useDispatch();

  const { emailSubmitLoader, changePasswordLoader } = useSelector((state: RootState) => state.auth);
  
  function handleEmailSubmit({ email }: { email: string }) {
    // forgetPassword(
    //   {
    //     email,
    //   },
    //   {
    //     onSuccess: (data) => {
    //       if (data?.success) {
    //         setVerifiedEmail(email);
    //       } else {
    //         setErrorMsg(data?.message);
    //       }
    //     },
    //   },
    // );
    if (email) {
      const payload = {
        email,
      };
      dispatch(forgotPassword(payload));
    }
  }

  function handleTokenSubmit({ token }: { token: string }) {
    verifyToken(
      {
        email: verifiedEmail,
        token,
      },
      {
        onSuccess: (data) => {
          if (data?.success) {
            setVerifiedToken(token);
          } else {
            setErrorMsg(data?.message);
          }
        },
      },
    );
  }

  function handleResetPassword({ password }: { password: string }) {
    resetPassword(
      {
        email: verifiedEmail,
        token: verifiedToken,
        password,
      },
      {
        onSuccess: (data) => {
          if (data?.success) {
            Router.push('/');
          } else {
            setErrorMsg(data?.message);
          }
        },
      },
    );
  }

  return (
    <>
      {errorMsg && (
        <Alert
          variant="error"
          message={t(`common:${errorMsg}`)}
          className="mb-6"
          closeable={true}
          onClose={() => setErrorMsg('')}
        />
      )}
      <div className="m-auto w-full max-w-[600px] rounded bg-light p-5 sm:p-8 sm:shadow">
        <h3 className="mb-6 mt-4 text-center text-base italic text-body">
          {t('form:form-title-forgot-password')}
        </h3>
        {/* {!verifiedEmail && ( */}
        <div className="max-w">
          <EnterEmailView
            loading={emailSubmitLoader}
            onSubmit={handleEmailSubmit}
          />
        </div>
        {/* )} */}
        {/* {verifiedEmail && !verifiedToken && (
        <EnterTokenView loading={verifying} onSubmit={handleTokenSubmit} />
      )}
      {verifiedEmail && verifiedToken && (
        <EnterNewPasswordView
          loading={resetting}
          onSubmit={handleResetPassword}
        />
      )} */}
        <hr className="my-4 h-2" />
        <div className="mb-2">
          *After submit email, check email and get OTP then add OTP below and
          change the Password.
        </div>
        <div className="mt-4">
          <ChangePassword changePasswordLoader={changePasswordLoader}/>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;

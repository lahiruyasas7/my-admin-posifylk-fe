import * as yup from 'yup';

export const categoryValidationSchema = yup.object().shape({
  name: yup.string().required('form:error-name-required'),
  // type: yup.object().nullable().required('form:error-type-required'),
  description: yup
    .string()
    .max(255, 'form:error-max-255')
    .nullable()
    .required('form:error-descritpion-required'),
});

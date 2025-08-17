import ConfirmationCard from '@/components/common/confirmation-card';
import {
  useModalAction,
  useModalState,
} from '@/components/ui/modal/modal.context';
import { useDeleteCategoryMutation } from '@/data/category';
import { AppDispatch, RootState } from '@/redux/store';
import { useDispatch, useSelector } from 'react-redux';
import { deleteCategory } from '@/components/category/redux/categoryActions';

const CategoryDeleteView = () => {
  // const { mutate: deleteCategory, isLoading: loading } =
  //   useDeleteCategoryMutation();

  const { data } = useModalState();
  const { closeModal } = useModalAction();
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.categoryReducer);
  function handleDelete() {
    // deleteCategory({
    //   id: data,
    // });
    console.log(data);
    dispatch(deleteCategory(data));

    closeModal();
  }

  return (
    <ConfirmationCard
      onCancel={closeModal}
      onDelete={handleDelete}
      deleteBtnLoading={loading}
    />
  );
};

export default CategoryDeleteView;

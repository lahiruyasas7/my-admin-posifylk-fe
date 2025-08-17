import ConfirmationCard from '@/components/common/confirmation-card';
import {
  useModalAction,
  useModalState,
} from '@/components/ui/modal/modal.context';
import { useDeleteProductMutation } from '@/data/product';
import { getErrorMessage } from '@/utils/form-error';
import { useDispatch } from 'react-redux';
import { deleteProduct } from './redux/productActions';
import { deleteInventory } from './redux/inventoryActions';

const InventoryDeleteView = () => {
  // const { mutate: deleteProduct, isLoading: loading } =
  //   useDeleteProductMutation();
  const { data } = useModalState();
  const { closeModal } = useModalAction();
  const dispatch = useDispatch()

  async function handleDelete() {
    try {
      dispatch(deleteInventory(data))
      closeModal();
    } catch (error) {
      closeModal();
      getErrorMessage(error);
    }
  }

  return (
    <ConfirmationCard
      onCancel={closeModal}
      onDelete={handleDelete}
      // deleteBtnLoading={loading}
    />
  );
};

export default InventoryDeleteView;

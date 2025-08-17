export const categoryActionTypes = {
  GET_CATEGORY_DATA: 'GET_CATEGORY_DATA',
  GET_CATEGORY_DATA_SUCCESS: 'GET_CATEGORY_DATA_SUCCESS',
  GET_CATEGORY_DATA_FAIL: 'GET_CATEGORY_DATA_FAIL',
  ADD_CATEGORY: 'ADD_CATEGORY',
  DELETE_CATEGORY: 'DELETE_CATEGORY',
  SET_IS_CATEGORY_ADDING: 'SET_IS_CATEGORY_ADDING',
  SET_IS_CATEGORY_DELETING: 'SET_IS_CATEGORY_DELETING',
  UPDATE_CATEGORY: 'UPDATE_CATEGORY',
};

export interface AddCategory {
  categoryId?: string;
  name: string;
  description: string;
}

export function getAllCategory(page=1) {
  return { type: categoryActionTypes.GET_CATEGORY_DATA, page };
}

export function addCategory(payload: AddCategory) {
  console.log(1111, payload);
  return {
    type: categoryActionTypes.ADD_CATEGORY,
    payload,
  };
}
export interface UpdateCategoryProps {
  payload: AddCategory;
  categoryId: string;
}
export function updateCategory({ categoryId, payload }: UpdateCategoryProps) {
  console.log(3333, payload);
  return {
    type: categoryActionTypes.UPDATE_CATEGORY,
    categoryId,
    payload,
  };
}

export function deleteCategory(categoryId: string) {
  return {
    type: categoryActionTypes.DELETE_CATEGORY,
    categoryId,
  };
}

export function setIsAddLoader(data: boolean) {
  return {
    type: categoryActionTypes.SET_IS_CATEGORY_ADDING,
    data,
  };
}

export function setDeleteLoader(data: boolean) {
  return {
    type: categoryActionTypes.SET_IS_CATEGORY_DELETING,
    data,
  };
}

import Pagination from '@/components/ui/pagination';
import Image from 'next/image';
import { Table } from '@/components/ui/table';
import { siteSettings } from '@/settings/site.settings';
import usePrice from '@/utils/use-price';
import Badge from '@/components/ui/badge/badge';
import { Router, useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { NoDataFound } from '@/components/icons/no-data-found';
import {
  Product,
  MappedPaginatorInfo,
  ProductType,
  Shop,
  SortOrder,
  Inventory,
} from '@/types';
import { useIsRTL } from '@/utils/locals';
import { useState } from 'react';
import TitleWithSort from '@/components/ui/title-with-sort';
import { Routes } from '@/config/routes';
import LanguageSwitcher from '@/components/ui/lang-action/action';
import React from 'react';

export type IProps = {
  products: Product[] | undefined;
  paginatorInfo: MappedPaginatorInfo | null;
  onPagination: (current: number) => void;
  onSort: (current: any) => void;
  onOrder: (current: string) => void;
};

type SortingObjType = {
  sort: SortOrder;
  column: string | null;
};

const ProductInventoryList = ({
  products,
  paginatorInfo,
  onPagination,
  onSort,
  onOrder,
}: IProps) => {
  // const { data, paginatorInfo } = products! ?? {};
  const router = useRouter();
  const { t } = useTranslation();
  const {
    query: { shop },
  } = router;
  const { alignLeft } = useIsRTL();

  const [sortingObj, setSortingObj] = useState<SortingObjType>({
    sort: SortOrder.Desc,
    column: null,
  });

  const onHeaderClick = (column: string | null) => ({
    onClick: () => {
      onSort((currentSortDirection: SortOrder) =>
        currentSortDirection === SortOrder.Desc ? SortOrder.Asc : SortOrder.Desc
      );
      onOrder(column!);

      setSortingObj({
        sort:
          sortingObj.sort === SortOrder.Desc ? SortOrder.Asc : SortOrder.Desc,
        column: column,
      });
    },
  });

  let columns = [
    // {
    //   title: t('table:table-item-id'),
    //   dataIndex: 'id',
    //   key: 'id',
    //   align: alignLeft,
    //   width: 130,
    //   render: (id: number) => `#${t('table:table-item-id')}: ${id}`,
    // },
    {
      title: (
        <TitleWithSort
          title={t('table:table-item-title')}
          ascending={
            sortingObj.sort === SortOrder.Asc && sortingObj.column === 'name'
          }
          isActive={sortingObj.column === 'name'}
        />
      ),
      className: 'cursor-pointer',
      dataIndex: 'product',
      key: 'product',
      align: alignLeft,
      width: 280,
      ellipsis: true,
      onHeaderCell: () => onHeaderClick('product'),
      render: (product: Product, { image, type }: { image: any; type: any }) => (
        <div className="flex items-center">
          {/* <div className="relative aspect-square h-10 w-10 shrink-0 overflow-hidden rounded border border-border-200/80 bg-gray-100 me-2.5">
            <Image
              src={image?.thumbnail ?? siteSettings.product.placeholder}
              alt={product}
              fill
              priority={true}
              sizes="(max-width: 768px) 100vw"
            /> 
          </div> */}
          <div className="flex flex-col">
            <span className="truncate font-medium">{product.name}</span>
            <span className="truncate whitespace-nowrap pt-1 pb-0.5 text-[13px] text-body/80">
              {type?.product}
            </span>
          </div>
        </div>
      ),
    },
    {
      title: (
        <TitleWithSort
          title={t('table:table-item-qrcode')}
          ascending={
            sortingObj.sort === SortOrder.Asc && sortingObj.column === 'qrCode'
          }
          isActive={sortingObj.column === 'qrCode'}
        />
      ),
      className: 'cursor-pointer',
      dataIndex: 'qrCode',
      key: 'qrCode',
      align: alignLeft,
      width: 100,
      ellipsis: true,
      onHeaderCell: () => onHeaderClick('qrCode'),
      render: (qrCode: string, { image, type }: { image: any; type: any }) => {
        const [isPopupOpen, setPopupOpen] = React.useState(false);
    
        return (
          <div className="flex items-center">
            <div
              className="relative aspect-square h-10 w-10 shrink-0 overflow-hidden rounded border border-border-200/80 bg-gray-100 me-2.5 cursor-pointer"
              onClick={() => setPopupOpen(true)}
            >
              <Image
                src={qrCode}
                alt={"QR Code"}
                fill
                priority={true}
                sizes="(max-width: 768px) 100vw"
                className="object-cover"
              />
            </div>
            {isPopupOpen && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
                onClick={() => setPopupOpen(false)}
              >
                <div
                  className="relative w-[300px] h-[300px] rounded-lg bg-white p-2 shadow-lg"
                  onClick={(e) => e.stopPropagation()} // Prevent click propagation to backdrop
                >
                  <Image
                    src={qrCode}
                    alt={"QR Code Enlarged"}
                    fill
                    priority={true}
                    sizes="(max-width: 768px) 100vw"
                    className="object-contain"
                  />
                  {/* Close Button */}
                  <button
                    className="absolute top-2 right-2 text-gray-500 hover:text-black"
                    onClick={() => setPopupOpen(false)}
                  >
                    ✖
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      },
    }
    ,
    {
      title: t('table:table-item-sku'),
      dataIndex: 'sku',
      key: 'sku',
      width: 100,
      align: alignLeft,
      ellipsis: true,
      render: (sku: any) => (
        <span className="truncate whitespace-nowrap">{sku}</span>
      ),
    },
    {
      title: (
        <TitleWithSort
          title={t('table:table-item-quantity')}
          ascending={
            sortingObj.sort === SortOrder.Asc &&
            sortingObj.column === 'quantityInStock'
          }
          isActive={sortingObj.column === 'quantityInStock'}
        />
      ),
      className: 'cursor-pointer',
      dataIndex: 'quantityInStock',
      key: 'quantityInStock',
      align: 'center',
      width: 100,
      onHeaderCell: () => onHeaderClick('quantityInStock'),
      render: (quantityInStock: number) => {
        if (quantityInStock < 10) {
          return (
            <>
              <div
                className={`flex justify-start ${
                  quantityInStock > 0 && quantityInStock < 10
                    ? 'flex-col items-baseline space-y-3 3xl:flex-row 3xl:space-x-2 3xl:space-y-0 rtl:3xl:space-x-reverse'
                    : 'items-center space-x-2 rtl:space-x-reverse'
                }`}
              >
                {quantityInStock < 1 ? (
                  <Badge
                    text={t('common:text-out-of-stock')}
                    color="bg-status-failed/10 text-status-failed"
                    className="capitalize"
                  />
                ) : (
                  <Badge
                    text={t('common:text-low-quantityInStock')}
                    color="bg-status-failed/10 text-status-failed"
                    animate={true}
                    className="capitalize"
                  />
                )}
                <span>{quantityInStock}</span>
              </div>
            </>
          );
        }
        return <span>{quantityInStock}</span>;
      },
    },
    // {
    //   title: (
    //     <TitleWithSort
    //       title={t('table:table-item-sold-quantity')}
    //       ascending={
    //         sortingObj.sort === SortOrder.Asc &&
    //         sortingObj.column === 'sold_quantity'
    //       }
    //       isActive={sortingObj.column === 'sold_quantity'}
    //     />
    //   ),
    //   className: 'cursor-pointer',
    //   dataIndex: 'sold_quantity',
    //   key: 'sold_quantity',
    //   width: 120,
    //   align: 'center',
    //   onHeaderCell: () => onHeaderClick('sold_quantity'),
    //   render: (sold_quantity: number) => (
    //     <span className="truncate whitespace-nowrap">{sold_quantity}</span>
    //   ),
    // },
    {
        title: (
          <TitleWithSort
            title={t('table:table-item-unit')}
            ascending={
              sortingObj.sort === SortOrder.Asc && sortingObj.column === 'productPrice'
            }
            isActive={sortingObj.column === 'productPrice'}
          />
        ),
        className: 'cursor-pointer',
        dataIndex: 'productPrice',
        key: 'productPrice',
        align: 'right',
        width: 100,
        onHeaderCell: () => onHeaderClick('productPrice'),
        render: function Render(value: number, record: Product) {
          const { price } = usePrice({
            amount: value,
          });
          return (
            <span className="whitespace-nowrap" title={price}>
              {price}
            </span>
          );
        },
      },
      {
        title: (
          <TitleWithSort
            title={t('table:table-item-status')}
            ascending={
              sortingObj.sort === SortOrder.Asc && sortingObj.column === 'active'
            }
            isActive={sortingObj.column === 'active'}
          />
        ),
        className: 'cursor-pointer',
        dataIndex: 'status',
        key: 'status',
        align: 'center',
        width: 80,
        onHeaderCell: () => onHeaderClick('active'),
        render: (active: string) => {
          const isActive = active === "active"
          return (
            <Badge
              textKey={isActive ? 'common:text-active' : 'common:text-inactive'}
              color={
                isActive
                  ? 'bg-accent/10 !text-accent'
                  : 'bg-status-failed/10 text-status-failed'
              }
            />
          );
        },
      },
    {
      title: t('table:table-item-actions'),
      dataIndex: 'inventoryId',
      key: 'actions',
      align: 'right',
      width: 80,
      render: (inventoryId: string, record: Inventory) => (
        <LanguageSwitcher
          slug={inventoryId}
          record={{id: record.inventoryId}}
          deleteModalView="DELETE_INVENTORY"
          routes={Routes?.inventory}
          isShop={Boolean(shop)}
          shopSlug={(shop as string) ?? ''}
        />
      ),
    },
  ];

  if (router?.query?.shop) {
    columns = columns?.filter((column) => column?.key !== 'shop');
  }

  return (
    <>
      <div className="mb-6 overflow-hidden rounded shadow">
        <Table
          /* @ts-ignore */
          columns={columns}
          emptyText={() => (
            <div className="flex flex-col items-center py-7">
              <NoDataFound className="w-52" />
              <div className="mb-1 pt-6 text-base font-semibold text-heading">
                {t('table:empty-table-data')}
              </div>
              <p className="text-[13px]">{t('table:empty-table-sorry-text')}</p>
            </div>
          )}
          data={products}
          rowKey="id"
          scroll={{ x: 900 }}
        />
      </div>

      {!!paginatorInfo?.total && (
        <div className="flex items-center justify-end">
          <Pagination
            total={paginatorInfo.total}
            current={paginatorInfo.currentPage}
            pageSize={paginatorInfo.perPage}
            onChange={onPagination}
            showLessItems
          />
        </div>
      )}
    </>
  );
};

export default ProductInventoryList;

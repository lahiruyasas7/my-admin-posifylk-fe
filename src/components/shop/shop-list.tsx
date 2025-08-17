import ActionButtons from '@/components/common/action-buttons';
import Avatar from '@/components/common/avatar';
import { NoDataFound } from '@/components/icons/no-data-found';
import Badge from '@/components/ui/badge/badge';
import Link from '@/components/ui/link';
import Pagination from '@/components/ui/pagination';
import { AlignType, Table } from '@/components/ui/table';
import TitleWithSort from '@/components/ui/title-with-sort';
import { siteSettings } from '@/settings/site.settings';
import {
  MappedPaginatorInfo,
  OwnerShipTransferStatus,
  Shop,
  SortOrder,
} from '@/types';
import { OWNERSHIP_TRANSFER_STATUS } from '@/utils/constants';
import { useIsRTL } from '@/utils/locals';
import { useTranslation } from 'next-i18next';
import Image from 'next/image';
import { useState } from 'react';
import { getAuthCredentials } from '@/utils/auth-utils';
import { SUPER_ADMIN } from '@/utils/constants';

type IProps = {
  shops: Shop[] | undefined;
  paginatorInfo: MappedPaginatorInfo | null;
  onPagination: (current: number) => void;
  onSort: (current: any) => void;
  onOrder: (current: string) => void;
  isMultiCommissionRate?: boolean;
};

const ShopList = ({
  shops,
  paginatorInfo,
  onPagination,
  onSort,
  onOrder,
  isMultiCommissionRate,
}: IProps) => {
  const { t } = useTranslation();
  const { alignLeft, alignRight } = useIsRTL();
  const { permissions } = getAuthCredentials();
  const [sortingObj, setSortingObj] = useState<{
    sort: SortOrder;
    column: string | null;
  }>({
    sort: SortOrder.Desc,
    column: null,
  });

  const onHeaderClick = (column: string | null) => ({
    onClick: () => {
      onSort((currentSortDirection: SortOrder) =>
        currentSortDirection === SortOrder.Desc
          ? SortOrder.Asc
          : SortOrder.Desc,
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
    //   dataIndex: 'storeId',
    //   key: 'storeId',
    //   align: alignLeft as AlignType,
    //   width: 130,
    //   render: (storeId: number) => `#${t('table:table-item-id')}: ${storeId}`,
    // },
    {
      title: t('table:table-item-name'),
      dataIndex: 'name',
      key: 'name',
      ellipsis: true,
      width: 200,
      align: alignLeft as AlignType,
    },
    {
      title: t('table:table-item-contact'),
      dataIndex: 'contactNumber',
      key: 'contactNumber',
      ellipsis: true,
      width: 200,
      align: alignLeft as AlignType,
    },
    {
      title: t('table:table-item-address'),
      dataIndex: 'address',
      key: 'address',
      ellipsis: true,
      align: alignLeft as AlignType,
      width: 200,
    },

    // {
    //   title: (
    //     <TitleWithSort
    //       title={t('table:table-item-total-products')}
    //       ascending={
    //         sortingObj.sort === SortOrder.Asc &&
    //         sortingObj.column === 'products_count'
    //       }
    //       isActive={sortingObj.column === 'products_count'}
    //     />
    //   ),
    //   className: 'cursor-pointer',
    //   dataIndex: 'products_count',
    //   key: 'products_count',
    //   align: 'center' as AlignType,
    //   width: 180,
    //   onHeaderCell: () => onHeaderClick('products_count'),
    // },

    // {
    //   title: (
    //     <TitleWithSort
    //       title={t('table:table-item-total-orders')}
    //       ascending={
    //         sortingObj.sort === SortOrder.Asc &&
    //         sortingObj.column === 'orders_count'
    //       }
    //       isActive={sortingObj.column === 'orders_count'}
    //     />
    //   ),
    //   className: 'cursor-pointer',
    //   dataIndex: 'orders_count',
    //   key: 'orders_count',
    //   align: 'center' as AlignType,
    //   onHeaderCell: () => onHeaderClick('orders_count'),
    //   width: 180,
    // },
    // {
    //   title: t('table:table-item-owner-name'),
    //   dataIndex: 'owner',
    //   key: 'owner',
    //   align: alignLeft as AlignType,
    //   width: 250,
    //   render: (owner: any) => (
    //     <div className="flex items-center">
    //       <Avatar name={owner?.name} src={owner?.profile?.avatar?.thumbnail} />
    //       <span className="whitespace-nowrap font-medium ms-2">
    //         {owner?.name}
    //       </span>
    //     </div>
    //   ),
    // },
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
      align: 'center' as AlignType,
      width: 150,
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
    // {
    //   title: t('text-quote-title'),
    //   key: 'settings',
    //   align: 'center' as AlignType,
    //   width: 80,
    //   render: (id: string, { settings, is_active }: Shop) => {
    //     return Boolean(settings?.askForAQuote?.enable) &&
    //       !Boolean(is_active) &&
    //       Boolean(isMultiCommissionRate) ? (
    //       <Badge
    //         textKey={settings?.askForAQuote?.quote}
    //         color="bg-accent/10 text-accent"
    //       />
    //     ) : (
    //       ''
    //     );
    //   },
    // },
    {
      title: t('table:table-item-actions'),
      dataIndex: 'storeId',
      key: 'actions',
      align: 'center' as AlignType,
      width: 120,
      render: (
        id: string,
        { address, name, contactNumber, storeId, status }: Shop,
      ) => {
        return (
          <ActionButtons
            id={id}
            // approveButton={true}
            detailsUrl={`/${storeId}`}
            isShopActive={status==="active"}
            // transferShopOwnership
            disabled={
              !Boolean(status==="active")
              //  ||
              // OWNERSHIP_TRANSFER_STATUS?.includes(
              //   ownership_history?.status as OwnerShipTransferStatus,
              // )
            }
            // data={{
            //   ...settings?.askForAQuote,
            //   multiCommission: Boolean(isMultiCommissionRate),
            //   id,
            //   owner_id: owner_id as number,
            // }}
          />
        );
      },
    },
  ];

  if (!Boolean(isMultiCommissionRate)) {
    columns = columns?.filter((column) => column?.key !== 'settings');
  }

  if (!permissions?.includes(SUPER_ADMIN)) {
    columns = columns?.filter((column) => column?.key !== 'actions');
  }

  return (
    <>
      <div className="mb-6 overflow-hidden rounded shadow">
        <Table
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
          data={shops}
          rowKey="id"
          scroll={{ x: 1000 }}
        />
      </div>

      {!!paginatorInfo?.total && (
        <div className="flex items-center justify-end">
          <Pagination
            total={paginatorInfo.total}
            current={paginatorInfo.currentPage}
            pageSize={paginatorInfo.perPage}
            onChange={onPagination}
          />
        </div>
      )}
    </>
  );
};

export default ShopList;

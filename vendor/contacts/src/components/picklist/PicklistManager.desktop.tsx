import React, { useRef } from 'react';
import { Button, DataTable, TableRowActions } from '@geeksman/core-ui';
import type { MasterItem, PicklistManagerProps } from './PicklistManager.types';
import { PicklistManagerFormModal } from './PicklistManagerFormModal';

export const PicklistManagerDesktop: React.FC<PicklistManagerProps> = ({
  selectedType,
  data,
  loading,
  showModal,
  setShowModal,
  selectedItem,
  formData,
  setFormData,
  handleOpenCreate,
  handleOpenEdit,
  handleOpenView,
  handleDelete,
  handleSubmit,
  fetchData,
  onExportAll,
  codeExists,
  isValidatingCode,
  hasValidatedCode,
  isViewOnly = false,
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  searchVal,
  setSearchVal,
  columnFilters,
  setColumnFilters,
  total
}) => {
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const getSingular = (label: string) => {
    const trimmed = (label || '').trim();
    if (trimmed.toLowerCase().endsWith('ies')) {
      return trimmed.slice(0, -3) + (trimmed.endsWith('IES') ? 'Y' : 'y');
    }
    if (trimmed.toLowerCase().endsWith('s')) {
      return trimmed.slice(0, -1);
    }
    return trimmed;
  };

  const isIndustry = selectedType.endpoint.includes('industries') || selectedType.label === 'Industries';
  const isOwnerSpecific = selectedType.endpoint.includes('address-types') || selectedType.endpoint.includes('document-types');

  const columns = [
    {
      key: 'sno',
      label: 'S.No.',
      width: '60px',
      render: (_: any, __: any, idx: number) => (
        <span>{(currentPage - 1) * pageSize + idx + 1}</span>
      )
    },
    ...(isIndustry ? [
      { key: 'name', label: 'Name', sortable: true, filterType: 'text' as const },
      { key: 'description', label: 'Description', filterType: 'text' as const },
      { key: 'code', label: 'Code', sortable: true, filterType: 'text' as const }
    ] : [
      { key: 'code', label: 'Code', sortable: true, filterType: 'text' as const },
      { key: 'name', label: 'Name', sortable: true, filterType: 'text' as const },
      { key: 'description', label: 'Description', filterType: 'text' as const }
    ]),
    ...(isOwnerSpecific ? [
      {
        key: 'owner_entity',
        label: 'Owner Entity',
        sortable: true,
        filterType: 'select' as const,
        filterOptions: ['', 'ORGANISATION', 'CONTACT'],
        render: (val: string) => <span>{val || 'GLOBAL'}</span>
      }
    ] : []),
    {
      key: 'status',
      label: 'Status',
      filterType: 'select' as const,
      filterOptions: [
        { label: 'Active', value: 'ACTIVE' },
        { label: 'Inactive', value: 'INACTIVE' }
      ],
      render: (val: string) => (
        <span className={`badge ${val === 'ACTIVE' ? 'badge-success' : 'badge-danger'}`}>
          {val}
        </span>
      )
    },
    {
      key: 'action',
      label: 'Actions',
      width: '80px',
      align: 'center' as const,
      render: (_: unknown, row: MasterItem) => (
        <TableRowActions
          onView={handleOpenView ? () => handleOpenView(row) : undefined}
          onEdit={() => handleOpenEdit(row)}
          onDelete={() => handleDelete(row.id)}
          viewTitle="View Details"
          editTitle="Edit"
          deleteTitle="Delete"
        />
      )
    }
  ];

  return (
    <div style={{ width: '100%', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <DataTable
        columns={columns}
        data={data}
        searchVal={searchVal}
        setSearchVal={setSearchVal}
        pageSize={pageSize}
        setPageSize={setPageSize}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalItems={total}
        onExportAll={onExportAll}
        loading={loading}
        onRefresh={fetchData}
        columnFilters={columnFilters}
        setColumnFilters={setColumnFilters}
        onRowClick={(item: MasterItem) => (isViewOnly && handleOpenView ? handleOpenView(item) : handleOpenEdit(item))}
        actionButton={
          <Button variant="primary" onClick={handleOpenCreate} style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}>
            + Add {getSingular(selectedType.label)}
          </Button>
        }
      />

      <PicklistManagerFormModal
        selectedType={selectedType}
        showModal={showModal}
        setShowModal={setShowModal}
        selectedItem={selectedItem}
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        codeExists={codeExists}
        isValidatingCode={isValidatingCode}
        hasValidatedCode={hasValidatedCode}
        isViewOnly={isViewOnly}
        isIndustry={isIndustry}
        isOwnerSpecific={isOwnerSpecific}
        singularLabel={getSingular(selectedType.label)}
        nameInputRef={nameInputRef}
      />
    </div>
  );
};

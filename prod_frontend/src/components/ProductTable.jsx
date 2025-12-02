import DataTable from "react-data-table-component";

export default function ProductTable({ products, onEdit, onDelete }) {
  const columns = [
    {
      name: "ID",
      selector: (row) => row.id,
      sortable: true,
      width: "80px",
    },
    {
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: "Price",
      selector: (row) => `₹ ${row.price}`,
      sortable: true,
    },
    {
      name: "Quantity",
      selector: (row) => row.quantity,
      sortable: true,
    },
    {
      name: "Actions",
      cell: (row) => (
        <div className="action-buttons">
          <button className="btn edit-btn" onClick={() => onEdit(row)}>
            Edit
          </button>
          <button className="btn delete-btn" onClick={() => onDelete(row.id)}>
            Delete
          </button>
        </div>
      ),
    },
  ];

  return <DataTable columns={columns} data={products} pagination highlightOnHover />;
}
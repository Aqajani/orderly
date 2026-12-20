import { Customer, Status } from "@/types/type";

interface AddOrderFormProps {
  customerName: string;
  statusValue: Status;
  totalValue: number;
  customers: Customer[];
  customerId: string;
  onNewCustomerName: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onNewTotalValue: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onNewStatusValue: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCustomerId: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const AddOrderForm = ({
  customerName,
  statusValue,
  totalValue,
  customers,
  customerId,
  onNewCustomerName,
  onNewStatusValue,
  onNewTotalValue,
  onCustomerId,
  onSubmit,
}: AddOrderFormProps) => {
  return (
    <div id="form-container" className="group max-w-1/5">
      <button
        type="button"
        className="w-fit mb-2 p-1 cursor-pointer text-left border rounded-xl text-sky-500"
      >
        Add order +
      </button>

      <form className="hidden group-hover:block" action="" onSubmit={onSubmit}>
        <label htmlFor="customerName">Existing or new customer:</label>
        <select
          id="customerName"
          className="mb-4 border"
          value={customerId}
          onChange={onCustomerId}
        >
          <option value="new">New Customer +</option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          value={customerName}
          onChange={onNewCustomerName}
          className={`${customerId === "new" ? "block" : "hidden"} mb-4 border rounded-xl`}
          type="text"
          placeholder="New Customer Name..."
        />

        <label htmlFor="Status">Status: </label>
        <br />
        <select
          id="Status"
          className="mb-4 border"
          value={statusValue}
          onChange={onNewStatusValue}
        >
          <option value="Pending">Pending</option>
          <option value="Processing">Processing</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        <br />

        <label htmlFor="total">Total: </label>
        <input
          value={totalValue}
          onChange={onNewTotalValue}
          className="mb-4 border rounded-xl"
          id="total"
          type="number"
          min="0"
        />

        <button
          className="mb-2 p-1 cursor-pointer border rounded-xl"
          type="submit"
        >
          Add new order
        </button>
      </form>
    </div>
  );
};

export default AddOrderForm;

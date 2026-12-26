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
  isFormOpen: boolean;
  onToggleForm: () => void;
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
  isFormOpen,
  onToggleForm,
  onSubmit,
}: AddOrderFormProps) => {
  return (
    <div id="form-container" className="max-full">
      <button
        type="button"
        className="min-w-max mb-2 p-1 cursor-pointer text-left border rounded-xl text-sky-500"
        onClick={onToggleForm}
        aria-expanded={isFormOpen}
        aria-controls="addOrderForm"
      >
        Add order +
      </button>

      <form
        id="addOrderForm"
        className={isFormOpen ? "block" : "hidden"}
        onSubmit={onSubmit}
      >
        <div>
          <label htmlFor="customerName">Existing or new customer:</label>
          <br />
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
        </div>

        <div className={customerId === "new" ? "block" : "hidden"}>
          <label htmlFor="newCustomerName">Customer Name:</label>
          <br />
          <input
            id="newCustomerName"
            value={customerName}
            onChange={onNewCustomerName}
            className="mb-4 border rounded-xl"
            type="text"
          />
        </div>

        <div>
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
        </div>

        <div>
          <label htmlFor="total">Total: </label>
          <br />
          <input
            value={totalValue}
            onChange={onNewTotalValue}
            className="mb-4 border rounded-xl"
            id="total"
            type="number"
            min="0"
          />
        </div>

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

import { CustomerNames, Order, Status } from "@/types/type";
import OrderRow from "./OrderRow";
import { totalFormatter, dateFormatter } from "@/lib/formatters";
import { getCustomerName } from "@/lib/orders";

interface OrdersTableProps {
  orders: Order[];
  customerNames: CustomerNames;
  onStatusUpdate: (orderID: string, newStatus: Status) => void;
  onOrderDelete: (orderID: string) => void;
}

const OrdersTable = ({
  orders,
  customerNames,
  onStatusUpdate,
  onOrderDelete,
}: OrdersTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full [&_th]:text-left [&_th]:px-4 [&_td]:px-4 [&_th]:py-3 [&_td]:py-3">
        <thead className="border-b">
          <tr>
            <th scope="col">Order ID</th>
            <th scope="col">Customer</th>
            <th scope="col">Date</th>
            <th scope="col">Status</th>
            <th scope="col">Total</th>
            <th scope="col">Delete</th>
          </tr>
        </thead>
        <tbody>
          {orders.length !== 0 ? (
            orders.map((order) => {
              return (
                <OrderRow
                  key={order.id}
                  id={order.id}
                  name={getCustomerName(order.customerId, customerNames)}
                  date={dateFormatter.format(new Date(order.date))}
                  status={order.status}
                  total={totalFormatter.format(order.total)}
                  onStatusUpdate={onStatusUpdate}
                  onOrderDelete={onOrderDelete}
                />
              );
            })
          ) : (
            <tr>
              <td colSpan={6}>no orders found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default OrdersTable;

import { useState } from "react";
import { FiShoppingCart } from "react-icons/fi";

import {Button} from "@/components";
import {usePopupStore} from "@/store";


const OrderForm = ({ pizza, onSubmit }) => {
  const [quantity, setQuantity] = useState(1);
  const { closePopup } = usePopupStore();

  const handleChange = (e) => setQuantity(Number(e.target.value));

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit(pizza, quantity);
    closePopup();
  };
  return (
    <form
      className="p-6 rounded-xl shadow-2xl w-full max-w-md space-y-5"
      onSubmit={handleSubmit}
    >
      <h2 className="text-2xl font-bold text-center dark:text-[var(--text)]">
        Ordering <span className="italic">{pizza.name}</span>
      </h2>
      <input
        type="number"
        placeholder="Quantity"
        required
        value={quantity}
        onChange={handleChange}
        min={1}
        className="w-full p-2 rounded bg-[var(--input)] text-[var(--text)] border"
      />

      <div className="w-full flex flex-col items-center space-y-1">
        <span className="text-[var(--text)] font-semibold">
          Total Amount: <span className="font-bold">₹{Number(quantity) * Number(pizza.price)}/-</span>
        </span>
        <Button text="Place Order" icon={<FiShoppingCart />} styles="w-full italic" type="submit" />
      </div>
    </form>
  );
};

export default OrderForm;

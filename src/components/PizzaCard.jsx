import { Button } from "@/components";
import pizzaImage from "@/assets/images/pizza.png";
import { IoIosAddCircleOutline, IoMdAddCircle } from "react-icons/io";

const PizzaCard = ({ pizza, onClick }) => {
  return (
    <div className="bg-[var(--bg-light)] p-4 rounded-xl shadow hover:shadow-xl dark:hover:shadow-2xl transition">
      <div className="flex flex-col items-center">
        <img src={pizzaImage} alt="Pizza" className="w-1/2 h-3/4" />
        <div className="w-full">
          <h3 className="text-4xl pt-sans-bold font-black truncate whitespace-nowrap">
            {pizza.name}
          </h3>
          <p className="text-[var(--text-muted)] truncate pt-sans-regular">
            {pizza.description}
          </p>
        </div>
      </div>
      <div className="flex justify-between items-center pt-2.5">
        <span className="text-xl font-bold">₹{pizza.price}</span>
        <Button
          text="Add"
          icon={<IoIosAddCircleOutline size={24} />}
          onClick={onClick}
        />
      </div>
    </div>
  );
};

export default PizzaCard;

import { emptyImage } from "@/constants";

const EmptyPizza = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <img
        src={emptyImage}
        alt="No Pizza Image"
        className="aspect-square w-2/3 landscape:max-w-1/4"
      />
      <p className="text-3xl font-semibold text-center">
        Looks like there are neither <span className="italic">Pizza Lover</span>{" "}
        nor the <span className="italic">Pizzas</span>🤧
      </p>
    </div>
  );
};

export default EmptyPizza;

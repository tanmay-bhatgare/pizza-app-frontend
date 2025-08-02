import { Button } from "@/components";

const NoUser = ({ onClick }) => {
  return (
    <div className="h-screen flex flex-col justify-center items-center space-y-3">
      <span className="text-4xl text-center">Sorry Boss, had to log in😉</span>
      <Button text="Log In" onClick={onClick} />
    </div>
  );
};

export default NoUser;

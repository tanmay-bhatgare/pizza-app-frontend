// components/Modal.jsx
import { usePopupStore } from "@/store";

export default function Modal() {
  const { isOpen, content, closePopup } = usePopupStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-xl min-w-[300px] max-w-md">
        {content}

        <button
          onClick={closePopup}
          className="mt-4 w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}

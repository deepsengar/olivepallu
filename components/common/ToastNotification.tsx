import { useEffect } from 'react';

export default function ToastNotification({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);
  return (
    <div className="fixed bottom-6 right-6 bg-maroon text-soft-white px-6 py-3 rounded-full shadow-md z-50">
      {message}
    </div>
  );
}

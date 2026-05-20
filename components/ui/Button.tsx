import { motion, HTMLMotionProps } from 'framer-motion';

export default function Button({ className = '', ...props }: HTMLMotionProps<'button'>) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={`rounded-full px-6 py-2 font-body font-medium bg-olive text-soft-white border-2 border-gold hover:bg-maroon hover:border-gold-light transition-colors duration-200 ${className}`}
      {...props}
    />
  );
}

export default function GlassCard({ children, className = '', ...props }) {
  return (
    <div className={`glass-card rounded-sm p-6 ${className}`} {...props}>
      {children}
    </div>
  );
}

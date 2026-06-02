export default function AuthField({
  label,
  id,
  type = 'text',
  error,
  registration,
  placeholder,
  autoComplete,
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate-300 mb-1.5">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`w-full px-4 py-2.5 bg-slate-900/80 border rounded-xl text-slate-100 placeholder:text-slate-500 text-sm outline-none transition focus:ring-2 focus:ring-teal-500/40 ${
          error ? 'border-red-500/60' : 'border-slate-800 focus:border-teal-500'
        }`}
        {...registration}
      />
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

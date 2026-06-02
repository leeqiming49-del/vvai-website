export function PageBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#030303]" />
      <div className="absolute -left-32 top-8 h-96 w-96 rounded-full bg-cyan/[.055] blur-3xl" />
      <div className="absolute -right-40 top-64 h-[28rem] w-[28rem] rounded-full bg-violet/[.07] blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.018)_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
    </div>
  );
}

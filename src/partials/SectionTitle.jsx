const SectionTitle = ({ children }) => (
  <>
    <hr className="mt-10 mb-5 border-none h-[2px] bg-zinc-500" />
    <h2 className="text-xl text-center lg:text-3xl font-bold text-white">
      {children}
    </h2>
  </>
);

export default SectionTitle;

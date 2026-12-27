import NavLinks from "./NavLinks";

function SideNav() {
  return (
    <div className="hidden lg:block w-[20%] lg:h-full lg:border-r-2 lg:border-zinc-300 p-8 overflow-y-auto">
      <NavLinks />
    </div>
  );
}

export default SideNav;

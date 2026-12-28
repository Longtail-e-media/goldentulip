import NavbarClient from "./NavbarClient";
import MobileBar from "./MobileBar";
import FloatingActions from "./FloatingActions";
import { getMenus, getSiteInfo, getSocial } from "@/lib/data";

// Server wrapper: fetches the CMS name, menus and social links once, then hands them to the
// interactive header (and the phone bottom bar). Layout and 404 page both render <Navbar /> with no props.
export default async function Navbar() {
  const [info, menus, { social }] = await Promise.all([getSiteInfo(), getMenus(), getSocial()]);
  return (
    <>
      <NavbarClient info={info} quickLinks={menus.header} nav={menus.drawer} social={social} />
      <MobileBar items={menus.mobile} />
      <FloatingActions whatsapp={info.contact.whatsapp} aboveBar={menus.mobile.length > 0} />
    </>
  );
}

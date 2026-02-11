import {Link, Outlet, useLocation} from "react-router-dom";
import {useMemo} from "react";
import {ASSETS, ROUTES} from "@/shared/constants";

export const Layout = () => {
  const { pathname } = useLocation();
  const isHomePage = useMemo(()=> pathname === ROUTES.HOME, [pathname]);

  return (
      <div className='min-h-screen w-full bg-white dark:bg-black text-black dark:text-white px-6 py-5'>
        {!isHomePage &&
          <header className='mb-10 flex items-center justify-between'>
            <Link to={ROUTES.HOME}>
              <img src={ASSETS.LOGO} alt="Netflix" className='h-15 rounded-lg w-auto'/>
            </Link>
          </header>
        }
        <Outlet/>
      </div>
  )
}
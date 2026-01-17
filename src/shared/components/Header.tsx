import { Link, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { path: "/search", label: "도서검색" },
  { path: "/likes", label: "내가 찜한 책" },
];

const Header = () => {
  const { pathname } = useLocation();

  const isActive = (path: string) => pathname === path;

  const linkStyle = (path: string) =>
    `body1 text-custom-primary pb-[8px] border-b ${
      isActive(path) ? "border-primary" : "border-transparent"
    }`;

  return (
    <header className="w-full h-[80px] bg-white border-b border-gray flex justify-center">
      <div className="w-full max-w-[1920px] h-full px-[20px] flex items-center">
        <h1 className="title1 text-custom-primary">CERTICOS BOOKS</h1>
        <nav aria-label="메인 네비게이션" className="flex-1 flex justify-center gap-[40px]">
          {NAV_ITEMS.map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              className={linkStyle(path)}
              aria-current={isActive(path) && "page"}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;

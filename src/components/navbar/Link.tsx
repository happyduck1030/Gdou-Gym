import { SelectedPage } from "../../shared/types";
import AnchorLink from "react-anchor-link-smooth-scroll";
type Props={
  page:string;
  selectedPage:SelectedPage;
  setSelectedPage:(value:SelectedPage)=>void;
}
const Link=({
  page,
  selectedPage,
  setSelectedPage
}:Props)=>{
  const lowerCasePage = page.toLowerCase().replace(/\s/g,"") as SelectedPage;
  // 将中文菜单映射到首页 section 的 id
  const idMap: { [key: string]: string } = {
    "首页": "home",
    "器材申请": "equipment",
    "场地管理": "venue",
    "赛事申请": "eventManage",
  };
  const hrefId = idMap[page] ?? lowerCasePage;
  
  return (
    <AnchorLink
      className={`${selectedPage === lowerCasePage ? "text-primary-500" : ""} hover:text-primary-300 transition duration-500`}
      offset="70"
      href={`#${hrefId}`}
      onClick={()=>setSelectedPage(lowerCasePage)}
    >
      {page}
    </AnchorLink>
  );
}

export default Link;
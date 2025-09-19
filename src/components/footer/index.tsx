import Logo from "../../assets/image/Badge_of_Guangdong_Ocean_Univercity.svg.png"

type Props = {}
const Footer = () => {
  return (
    <footer className="bg-primary-100 py-16">
      <div className="mx-auto w-5/6 gap-16 md:flex justify-content">
        <div className="mt-16 basis-1/2 md:mt-0">
        <img src={Logo} alt="logo" className="w-20 h-20" />
         <p className="my-5">
          广东海洋大学体育馆始建于2005年，2010年10月竣工并于11月17日正式投入使用，
          总投资逾四千万元。体育馆坐落于主校区中心，依山傍海、气势恢宏，与周边楼群与雕塑相映成趣，
          形成自然与人文相协调的和谐景观。馆区占地约1.4万平方米，建筑面积约13500平方米，共四层：
          首层为主场馆，设有2397个座位，最大可容纳5717人，配置标准篮球场，可承接军训动员大会及大型演出；
          二层设有台球室、健身房与保龄球馆；三、四层分别设有乒乓球室、武术馆与体操馆。体育馆坚持开放共享，
          服务师生健身与校园文化建设，彰显海大的人文关怀。
        </p>
        <p>© 广东海洋大学体育馆 保留所有权利</p>
        </div>
        <div className="mt-16 basis-1/4 md:mt-0">
          <h4 className="font-bold">快速链接</h4>
          <p className="my-5">办事指南</p>
          <p className="my-5">开放时间</p>
          <p>交通与停车</p>
        </div>
        <div className="mt-16 basis-1/4 md:mt-0">
         <h4 className="font-bold">联系我们</h4>
          <p className="my-5">地址：广东海洋大学主校区·体育馆（校园中心区）</p>
          <p>电话：0759-***-****（工作日）</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
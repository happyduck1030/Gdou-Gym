import Logo from "../../assets/image/Badge_of_Guangdong_Ocean_Univercity.svg.png"

type Props = {}
const Footer = () => {
  return (
    <footer className="bg-primary-100 py-16">
      <div className="mx-auto w-5/6 gap-16 md:flex justify-content">
        <div className="mt-16 basis-1/2 md:mt-0">
        <img src={Logo} alt="logo" className="w-20 h-20" />
         <p className="my-5">
          We provide world class fitness equipment, trainers and classes to
            get you to your ultimate fitness goals with ease. We provide true
            care into each and every member.
        </p>
        <p>
          (C) 2022, Fitness Club. All Rights Reserved.
        </p>
        </div>
        <div className="mt-16 basis-1/4 md:mt-0">
          <h4 className="font-bold">Links</h4>
          <p className="my-5">Massa orci senectus</p>
          <p className="my-5">Ed huangh iwosngf ou</p>
          <p>Ounsnufsion fuejiu</p>
        </div>
        <div className="mt-16 basis-1/4 md:mt-0">
         <h4 className="font-bold">Contact Us</h4>
          <p className="my-5">Temptus using oujution risus</p>
          <p>(333) 555-1234</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-white py-6 mt-10">
      
      <div className="flex flex-col items-center gap-3">

        <p>© 2026 EduSite. All Rights Reserved.</p>

        {/* 👇 YAHAN ICONS DAALO */}
        <div className="flex gap-4 text-2xl">

          <FaFacebook className="hover:text-blue-500 cursor-pointer" />
          
          <FaInstagram className="hover:text-pink-500 cursor-pointer" />
          
          <FaTwitter className="hover:text-sky-400 cursor-pointer" />

        </div>

      </div>

    </footer>
  );
}

export default Footer;
import Image from "next/image";

export default function Home() {
  return (
    <main>
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full bg-white shadow z-50">
        {/* isi navbar dikasih z-10 biar di atas svg */}
        <div className="relative z-10 container mx-auto flex justify-between  items-center px-6 py-4">
          {/* Logo */}
          <div className="font-bold text-xl hover:text-yellow-500">🌙 MAPORTOFOLIO</div>

          {/* Menu */}
          <nav className="hidden md:flex space-x-6">
            <a href="#" className="hover:text-yellow-500">Home</a>
            <a href="#" className="hover:text-yellow-500">Pages</a>
            <a href="#" className="hover:text-yellow-500">Blog</a>
            <a href="#" className="hover:text-yellow-500">Portfolio</a>
            <a href="#" className="hover:text-yellow-500">Shop</a>
            <a href="#" className="hover:text-yellow-500">Contacts</a>
          </nav>

          <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-yellow-500">
            Contact Me
          </button>
        </div>

        {/* Bagian poni lengkung */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none z-0">
          <svg
            viewBox="0 0 500 50"
            preserveAspectRatio="none"
            className="w-full h-12 block"
          >
            <path
              d="M0,0 C150,100 350,-100 500,0 L500,00 L0,0 Z"
              className="fill-white"
            ></path>
          </svg>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16 min-h h-screen bg-[url('/backgroundnextjs.jpg')] bg-cover bg-center ">
        {/* Bagian kiri (text) */}
        <div className="max-w-xl">
          <h1 className="text-4xl font-bold mb-4">
            Hi! I’m <span className="text-yellow-500">AbiGTGSheshh</span> -
            <br /> KING UI/UX Designer
          </h1>
          <p className="text-gray-900 mb-6">
            Product Designer and Creative Director working in design field for
            100 years. Specialized in UI/UX, branding, and digital design.
          </p>

          {/* Kontak & Button */}
          <div className="flex gap-4 mb-6">
            <a href="mailto:ameli@email.com" className="text-sm">
              📧 Email
            </a>
            <a href="#" className="text-sm">
              🎨 Behance
            </a>
          </div>

          <div className="flex gap-4">
            <button className="bg-yellow-500 text-white px-6 py-2 rounded-lg shadow-md hover:shadow-zinc-700">
              Download CV
            </button>
            <button className="bg-black text-white px-6 py-2 rounded-lg shadow-md hover:shadow-zinc-700">
              Hire Me
            </button>
          </div>
        </div>

        {/* Bagian kan  an (gambar) */}
        <div className="mt-10 md:mt-0">
          <Image
            src="/profile.jpeg"
            alt="abidkk"
            width={400}
            height={400}
            className="rounded-full object-cover"
          />
        </div>
      </section>
      
      {/* SECTION 3 BOX */} 
<section 
  className="py-20 px-8 bg-cover bg-center"
  style={{ backgroundImage: "url('/BackVNext.JS.png')" }}>

  <div className="container mx-auto grid md:grid-cols-3 gap-8">
    {/* Box 1 */}
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition">
      <div className="w-12 h-12 flex items-center justify-center bg-black text-white rounded-full mb-4">
        ✓
      </div>
      <h3 className="text-xl font-semibold mb-2">UI/UX Designer</h3>
      <p className="text-gray-600">I create websites that you love.</p>
    </div>

    {/* Box 2 */}
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition">
      <div className="w-12 h-12 flex items-center justify-center bg-yellow-500 text-white rounded-full mb-4">
        📷
      </div>
      <h3 className="text-xl font-semibold mb-2">Photographer</h3>
      <p className="text-gray-600">Awesome photo & video for your brand.</p>
    </div>

    {/* Box 3 */}
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition">
      <div className="w-12 h-12 flex items-center justify-center bg-red-500 text-white rounded-full mb-4">
        💼
      </div>
      <h3 className="text-xl font-semibold mb-2">Freelancer</h3>
      <p className="text-gray-600">Hire me for your next big idea.</p>
    </div>
  </div>
</section>
{/* SECTION Creative Design + 3 Box */}
<section 
  className="py-20 px-8 bg-cover bg-center" 
  style={{ backgroundImage: "url('/BackLNext.JS.png')" }}>

  <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
    
    {/* Left Content dengan gambar */}
    <div className="flex flex-col md:flex-row items-center gap-6">
      {/* Gambar orang */}
      <div className="relative">
        <Image 
          src="/ABIGTGSHESH.jpeg" 
          alt="Creative Person"
          width={400}
          height={400}
          className="object-contain"
        />
      </div>

      {/* Tulisan samping */}
      <div>
        <h2 className="text-3xl font-bold mb-4">
          Need Creative Design?<br />I can Help You!
        </h2>
        <p className="text-gray-600 mb-6">
          Product Designer and Digital Creative Director working in design field for 7 years...
        </p>

        {/* Social Media */}
        <div className="flex gap-4">
          <a href="#" className="text-blue-600">🔵 Facebook</a>
          <a href="#" className="text-sky-500">🐦 Twitter</a>
          <a href="#" className="text-pink-500">📸 Instagram</a>
        </div>
      </div>
    </div>

    {/* Right Side (3 Box) */}
    <div className="grid grid-cols-1 gap-6">
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6">
        <h3 className="font-semibold">UI/UX Designer</h3>
        <p className="text-gray-500 text-sm">Creative user-friendly designs</p>
      </div>

      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6">
        <h3 className="font-semibold">Photographer</h3>
        <p className="text-gray-500 text-sm">Awesome photo & shots</p>
      </div>

      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6">
        <h3 className="font-semibold">Freelancer</h3>
        <p className="text-gray-500 text-sm">Hire me for your projects</p>
      </div>
    </div>
  </div>
</section>

{/* SECTION Skills */}
<section className="py-20 px-8 bg-gray-50">
  <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">

    {/* LEFT: Skill Progress */}
    <div>
      <h2 className="text-3xl font-bold mb-4">
        What My Design <br /> Skills Included
      </h2>
      <p className="text-gray-600 mb-8">
        These are the works we live by in everything we do. Every story we tell, 
        every brand we build, and every interaction we create must look not only 
        beautiful but also functional.
      </p>

      {/* Progress Bars */}
      <div className="mb-6">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium">PHOTOSHOP</span>
          <span className="text-sm font-medium">85%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-yellow-500 h-2 rounded-full" style={{width: "85%"}}></div>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium">ILLUSTRATOR</span>
          <span className="text-sm font-medium">90%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-yellow-500 h-2 rounded-full" style={{width: "90%"}}></div>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium">SKETCH</span>
          <span className="text-sm font-medium">70%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-yellow-500 h-2 rounded-full" style={{width: "70%"}}></div>
        </div>
      </div>
    </div>

    {/* RIGHT: Skill Boxes */}
    <div className="grid grid-cols-2 gap-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition">
        <div className="w-16 h-16 flex items-center justify-center bg-black text-white rounded-full mb-4">
          🎨
        </div>
        <h3 className="font-semibold">UI/UX Design</h3>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition">
        <div className="w-16 h-16 flex items-center justify-center bg-black text-white rounded-full mb-4">
          🖼️
        </div>
        <h3 className="font-semibold">Graphic Design</h3>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition">
        <div className="w-16 h-16 flex items-center justify-center bg-black text-white rounded-full mb-4">
          🎬
        </div>
        <h3 className="font-semibold">Motion Design</h3>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition">
        <div className="w-16 h-16 flex items-center justify-center bg-black text-white rounded-full mb-4">
          ✨
        </div>
        <h3 className="font-semibold">Photo Retouch</h3>
      </div>
    </div>
  </div>
</section>

    </main>
  );
}

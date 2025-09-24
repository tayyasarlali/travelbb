import Image from "next/image";

export default function HomePage() {
  return (
    <main className="p-6 text-center">
      <h1 className="mb-4 text-3xl font-bold">My Travel Blog</h1>

      {/* Travel Image */}
      <Image 
        src="/sunny.jpg" 
        alt="Beautiful Beach" 
        width={500} 
        height={300} 
        className="mx-auto rounded-xl shadow-lg"
      />

      <p className="mt-4">
        Welcome to my travel blog! Yahan aap meri safar ki kahaniyan aur tasveerain dekh sakte ho.
      </p>
    </main>
  );
}

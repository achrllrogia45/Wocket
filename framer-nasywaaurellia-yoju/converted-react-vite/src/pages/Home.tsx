import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <section className="w-full">
        <div className="mx-auto max-w-[1220px] px-[30px] pt-20 max-[809.98px]:px-4 max-[809.98px]:pt-[70px]">
          <div className="overflow-hidden rounded-[50px] bg-[#f8f1cb] [border:1px_solid_#5a0808]">
            <img
              src="/assets/images/SkpAqpFdfMKTJZCkWYsehMd0.png"
              alt="Yoju Cold-Pressed"
              className="block h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="flex flex-col items-center gap-[42px] bg-[#fffbed] py-[38px] max-[809.98px]:gap-5">
        <Link
          to="/menu"
          className="group relative inline-flex items-center justify-center rounded-full bg-[#fee473] px-[30px] py-4 no-underline transition-[background] duration-200 ease-in-out [border:1px_solid_#5a0808] hover:bg-[#ffbb00]"
        >
          <div className="relative h-6 w-[145px] content-center overflow-hidden text-center font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-[1000] leading-[1.3] text-[#5a0808]">
            <span className="inline"> Lihat semua menu </span>
          </div>
        </Link>

        <div className="flex w-full max-w-[1020px] flex-col items-center px-[30px] pt-[10px] max-[809.98px]:px-5">
          <div className="flex w-full max-w-[960px] flex-col items-center">
            <p className="text-justify font-['Arial',sans-serif] text-base leading-[1.2] text-[#feb652]">
              Yoju Cold-Pressed hadir sebagai pilihan terbaik untuk nutrisi harianmu karena dibuat murni dari 100% buah dan sayur segar pilihan tanpa tambahan air, gula tebu, maupun pemanis buatan. Dengan teknologi cold-pressed yang memproses buah tanpa suhu panas, seluruh kandungan vitamin, enzim, dan nutrisi alami tetap terjaga utuh sempurna. Kami juga berkomitmen penuh untuk tidak menggunakan bahan pengawet apa pun dan selalu memproduksinya secara segar setiap hari demi memastikan kualitas terbaik langsung sampai ke tanganmu.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

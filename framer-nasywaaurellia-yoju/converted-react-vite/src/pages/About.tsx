export default function About() {
  return (
    <section className="bg-[#ffae17] flex flex-col items-center py-[63px]">
      <div className="w-full max-w-[1360px] px-[30px] flex justify-center">
        <img
          src="/assets/images/drKo1dCB7fCeUnXLL0OjnlSTw.jpeg"
          alt="Yoju Cold-Pressed"
          className="block w-[1300px] max-w-full h-[731px] object-cover rounded-[50px] max-[1024px]:h-[560px] max-[640px]:h-[360px] max-[640px]:rounded-[30px]"
        />
      </div>

      <h1 className="font-['Poppins',sans-serif] text-[80px] font-bold leading-[80px] text-center text-white mt-[110px] px-[30px] max-w-[1360px] max-[1024px]:text-[56px] max-[1024px]:leading-[62px] max-[1024px]:mt-[70px] max-[640px]:text-[40px] max-[640px]:leading-[48px] max-[640px]:mt-[50px]">
        Tentang Yoju Cold Pressed
      </h1>

      <div className="flex flex-col items-center gap-[22px] mt-[45px] px-[30px] max-[640px]:gap-[18px]">
        <p className="font-['BDO_Grotesk_Variable','BDO_Grotesk_Variable_Placeholder',sans-serif] text-[16px] font-normal leading-[22.4px] text-center text-white max-w-[1249px]">
          Yoju tidak lahir dari sekadar rencana bisnis biasa, melainkan dari sebuah titik balik
          kehidupan yang sangat personal. Cerita kami dimulai ketika sang owner mengalami
          masa-masa sulit saat jatuh sakit. Di tengah perjuangan untuk pulih, kesadaran akan
          pentingnya asupan nutrisi alami yang murni menjadi kunci utama kesembuhannya. Dari
          situlah sebuah kebiasaan baru dimulai, yaitu meracik jus buah dan sayur segar setiap
          hari untuk mengembalikan kebugaran tubuh.
        </p>
        <p className="font-['BDO_Grotesk_Variable','BDO_Grotesk_Variable_Placeholder',sans-serif] text-[16px] font-normal leading-[22.4px] text-center text-white max-w-[1249px]">
          Pengalaman berharga ini membuka mata kami betapa kuatnya kebaikan yang disediakan alam
          jika diolah dengan cara yang benar. Terinspirasi dari perjalanan pulih tersebut, Yoju
          hadir untuk membagikan resep kesehatan ini kepada kamu. Kami ingin mendefinisikan ulang
          cara menikmati hidup sehat dengan memastikan sebotol cold-pressed juice yang jujur tanpa
          tambahan air, gula, maupun pengawet, bisa dengan praktis menemani langkahmu dan
          orang-orang tersayang untuk tetap sehat, bugar, dan produktif setiap hari.
        </p>
      </div>
    </section>
  );
}

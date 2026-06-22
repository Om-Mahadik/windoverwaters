export default function FullWidthImageSection() {
  return (
    <section className="w-full bg-[#030303] overflow-hidden flex justify-center">
      <img 
        src="/images/drone-shot-crop.png" /* Replace with your actual image path */
        alt="Full width landscape" 
        /* scale-[1.05] zooms the image 5% past the screen width.
          contrast-[1.15] increases contrast by 15%.
          saturate-[1.2] boosts the color richness by 20%.
        */
        className="w-full h-auto block object-cover scale-[1.5] contrast-[1.1] saturate-[1.1]"
      />
    </section>
  );
}
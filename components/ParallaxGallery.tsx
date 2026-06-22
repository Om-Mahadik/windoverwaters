"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

function ParallaxImage({
  speed,
  className = "",
}: {
  speed: number;
  className?: string;
}) {

  const { scrollY } = useScroll();

  const y = useTransform(
    scrollY,
    [0, 2500],
    [0, speed]
  );

  return (

    <motion.div

      style={{ y }}

      whileHover={{
        scale: 1.03,
      }}

      transition={{
        duration: 0.4,
      }}

      className={`
      relative
      overflow-hidden
      rounded-[28px]
      shadow-2xl
      ${className}
      `}
    >

      <Image

        src="/images/twopeople.png"

        alt="Staycation"

        fill

        className="
        object-cover
        transition-transform
        duration-700
        hover:scale-110
        "

      />

      {/* Overlay */}

      <div

        className="
        absolute
        inset-0

        bg-gradient-to-t

        from-black/60

        via-black/10

        to-transparent
        "

      />

    </motion.div>

  );
}

export default function ParallaxGallery() {

  return (

    <section

      className="
      relative

      overflow-hidden

      bg-[#0B1110]

      px-5

      py-24

      md:px-10
      "

    >

      {/* Fog blobs */}

      <div

        className="

        absolute

        top-20

        left-[-100px]

        w-[300px]

        h-[300px]

        rounded-full

        bg-white/5

        blur-[120px]

        "

      />

      <div

        className="

        absolute

        bottom-20

        right-[-100px]

        w-[350px]

        h-[350px]

        rounded-full

        bg-[#D9C6A3]/10

        blur-[150px]

        "

      />



      {/* Heading */}

      <div

        className="
        text-center
        mb-16
        relative
        z-10
        "

      >

        <p

          className="

          text-[#D9C6A3]

          text-xs

          tracking-[4px]

          mb-4

          "

        >

          EXPERIENCE NATURE

        </p>


        <h2

          className="

          text-white

          text-4xl

          sm:text-5xl

          md:text-7xl

          font-bold

          leading-tight

          "

        >

          Moments You'll

          <br />

          Never Forget

        </h2>

      </div>




      {/* Gallery */}

      <div

        className="

        relative

        z-10

        max-w-6xl

        mx-auto

        grid

        grid-cols-1

        md:grid-cols-2

        gap-5

        "

      >


        {/* BIG */}

        <ParallaxImage

          speed={180}

          className="

          h-[420px]

          md:h-[650px]

          "

        />




        {/* RIGHT SIDE */}

        <div

          className="

          flex

          flex-col

          gap-5

          "

        >

          <ParallaxImage

            speed={-140}

            className="

            h-[220px]

            md:h-[300px]

            "

          />



          {/* Glass Card */}

          <motion.div

            initial={{
              opacity: 0,
              y: 50,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            viewport={{
              once: true,
            }}

            transition={{
              duration: .8,
            }}

            className="

            rounded-[28px]

            p-8

            bg-white/5

            backdrop-blur-xl

            border

            border-white/10

            "

          >

            <h3

              className="

              text-white

              text-3xl

              font-semibold

              mb-4

              "

            >

              Wake Up Beside

              The Lake

            </h3>


            <p

              className="

              text-zinc-400

              leading-8

              "

            >

              Surrounded by nature,

              experience peaceful mornings,

              breathtaking sunsets,

              and unforgettable nights

              beside the lake.

            </p>

          </motion.div>


          <ParallaxImage

            speed={120}

            className="

            h-[220px]

            md:h-[300px]

            "

          />

        </div>



        {/* Bottom Left */}

        <ParallaxImage

          speed={-180}

          className="

          h-[260px]

          md:h-[450px]

          "

        />


        {/* Bottom Right */}

        <ParallaxImage

          speed={160}

          className="

          h-[260px]

          md:h-[450px]

          "

        />



      </div>

    </section>

  );

}
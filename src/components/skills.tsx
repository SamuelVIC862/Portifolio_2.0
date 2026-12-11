import { FaCode, FaServer } from "react-icons/fa";
import SkillsSwiper from "../utils/skills-swiper";
import { RevealItem } from "../ui/reveal";
import { useMediaQuery } from "../utils/use-media-query";

function Skills() {
  // Cima → baixo: o título desce primeiro e os cards caem em sequência.
  // Em 1–2 colunas os cards ficam em linhas diferentes, então cada um anima
  // quando aparece na tela (sem stagger entre eles).
  const isThreeCols = useMediaQuery("(min-width: 1024px)");
  const drop = isThreeCols ? -44 : -28;

  const cardMotion = (index: number) => ({
    y: drop,
    delay: isThreeCols ? 0.15 + index * 0.12 : 0,
    trigger: isThreeCols ? ("group" as const) : ("self" as const),
  });

  return (
    <div className="flex flex-col text-primary py-10">
      <div className="flex min-w-0">
        <div className="relative flex w-full min-w-0 flex-col gap-6">
          <div className="flex w-full min-w-0 flex-col gap-4 px-2 sm:px-6 lg:px-11">
            <div className="flex w-full justify-center">
              <RevealItem
                as="p"
                y={drop}
                className="mt-12 mb-8 w-fit bg-linear-to-l from-orange-500/15 to-transparent p-1 text-center text-2xl font-extrabold text-primary sm:mt-16 sm:mb-12 sm:text-3xl lg:mt-24 lg:mb-20"
              >
                Minhas Habilidades
              </RevealItem>
            </div>
            <div className="px-10 md:px-0 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <RevealItem className="min-w-0" {...cardMotion(0)}>
                <SkillsSwiper
                  name="Front-end"
                  category="Front-end"
                  Icon={FaCode}
                />
              </RevealItem>
              <RevealItem className="min-w-0" {...cardMotion(1)}>
                <SkillsSwiper
                  name="Back-end"
                  category="Back-end"
                  Icon={FaServer}
                />
              </RevealItem>
              <RevealItem className="min-w-0" {...cardMotion(2)}>
                <SkillsSwiper
                  name="Ferramentas"
                  category="Ferramentas"
                  Icon={FaCode}
                />
              </RevealItem>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;

import { createFileRoute} from "@tanstack/react-router";
import BootcampSection from "@/components/bootcamp/bootcampHero";
import PopularBootcampTracks from "@/components/bootcamp/popularTracks";
import WhyLearnSection from "@/components/bootcamp/whyLearnSection";
import RegisterSection from "@/components/bootcamp/registerSection";

export const Route = createFileRoute("/bootcamp")({
  head: () => ({
    meta: [
      { title: "Bootcamp — GK AI Core" },
      { name: "description", content: "Hands-on data engineering bootcamps with real projects, expert mentors, and career support." },
    ],
  }),
  component: Bootcamp,
});

function Bootcamp() {
  return (
    <div>

     <BootcampSection/>
     <PopularBootcampTracks/>
     <WhyLearnSection/>
     <RegisterSection/>
    

    </div>
  );
}
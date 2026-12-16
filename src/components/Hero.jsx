import { profile } from "../data/portfolioData";
import ContactBar from "./ContactBar";

const Hero = () => (
  <section className="pt-32 sm:pt-40 lg:pt-52 pb-12 lg:pb-20">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-7 max-w-3xl mx-auto text-center items-center">
        <div>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-medium">
            Hi, I&apos;m{" "}
            <span className="text-primary-dark underline">{profile.name}</span>
          </p>
          <h1 className="text-4xl mt-4 sm:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-tight">
            I&apos;m building <span className="text-primary">Braintel</span>.
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-secondary mt-5 leading-relaxed">
            {profile.heroSubline}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto">
          <a
            href="#building"
            className="px-7 py-4 rounded-full bg-primary-dark text-white text-lg font-medium text-center hover:bg-black transition-colors duration-300"
          >
            See what I&apos;m building
          </a>
          <a
            href="#contact"
            className="button-hover-effect px-7 py-4 border border-primary-dark rounded-full bg-transparent text-lg font-medium text-center"
          >
            <span>Contact me</span>
          </a>
        </div>
        <ContactBar />
      </div>
    </div>
  </section>
);

export default Hero;

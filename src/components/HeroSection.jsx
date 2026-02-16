const HeroSection = () => {
  return (
    <div className="mt-8 flex items-center justify-center md:mt-24 md:justify-between flex-wrap">
      <div>
        <span className="text-blue-400 text-xl">
          Welcome to my Portfolio Website!
        </span>
        <h1 className="text-5xl md:text-7xl mt-8 text-blue-500 leading-tight">
          Hi, I'm Favour Edward, a <br /> Front-End {" "}
          <span className="text-blue-600">Developer</span>
        </h1>

        <span className="flex md:w-140 mt-8 text-gray-600">
          I build seamless interfaces that look beautiful and work flawlessly.
          Where aesthetics meet clean, scalable code. Transforming ideas into elegant digital experiences.
        </span>

        <div className="flex items-center gap-4 mt-8"> 
            <button className="cursor-pointer bg-blue-500 text-white py-2 px-6 text-xl rounded-md hover:bg-blue-600">Hire Me</button>

            <button className="cursor-pointer bg-blue-500 text-white py-2 px-6 text-xl rounded-md hover:bg-blue-600">View My Work</button>
        </div>
      </div>

      <div>
        <img src="/assets/undraw_programmer_raqr.png" alt="hero-img" className="w-170 h-170 md:mt-0 mt-16" />
      </div>
    </div>
  );
};

export default HeroSection;

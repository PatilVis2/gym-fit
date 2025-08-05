function About() {
  return (
    <section
      id="about"
      className="bg-black text-white text-center px-4 py-10 sm:py-14 md:py-20"
    >
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8">
        About Us
      </h2>

      {/* Content */}
      <div className="max-w-4xl mx-auto text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed">
        <p className="mb-6">
          <strong className="text-white">Gym Fit Health & Fitness Club</strong> is more than just a gym — it's a community
          focused on helping individuals transform their lives through fitness, discipline, and
          consistency. With experienced trainers, personalized workout plans, and top-notch
          facilities, we cater to all fitness levels — from beginners to advanced athletes.
        </p>

        <p className="mb-6">
          Whether you're looking to build muscle, lose weight, improve flexibility, or just stay
          active and healthy, Gym Fit offers a wide range of services including Weight Training,
          CrossFit, Yoga, Zumba, Personal Training, and Nutritional Coaching.
        </p>

        {/* Aim */}
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-red-600 mb-4 mt-10">
          Our Aim
        </h3>
        <p>
          To inspire and empower individuals to lead healthier, happier lives by providing
          high-quality fitness services, a supportive atmosphere, and constant motivation — one rep,
          one step, and one goal at a time.
        </p>
      </div>
    </section>
  );
}

export default About;

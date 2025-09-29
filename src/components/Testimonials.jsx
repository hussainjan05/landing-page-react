import React from "react";


const Testimonials = () => {
  const testimonials = [
  {
    img: "https://randomuser.me/api/portraits/men/11.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo nibh ante facilisis bibendum dolor feugiat at.",
    name: "John Doe",
  },
  {
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo nibh ante facilisis bibendum dolor feugiat at.",
    name: "Johnathan Doe",
  },
  {
    img: "https://randomuser.me/api/portraits/men/45.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo nibh ante facilisis bibendum dolor feugiat at.",
    name: "John Doe",
  },
  {
    img: "https://randomuser.me/api/portraits/women/25.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo nibh ante facilisis bibendum dolor feugiat at.",
    name: "Johnathan Doe",
  },
  {
    img: "https://randomuser.me/api/portraits/men/65.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo nibh ante facilisis bibendum dolor feugiat at.",
    name: "John Doe",
  },
  {
    img: "https://randomuser.me/api/portraits/women/75.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo nibh ante facilisis bibendum dolor feugiat at.",
    name: "Johnathan Doe",
  },
];
  return (
    <section className="testimonials">
      <h2>WHAT OUR CLIENTS SAY</h2>
      <div className="testimonial-grid">
        {testimonials.map((t, index) => (
          <div className="testimonial" key={index}>
            <img src={t.img} alt={t.name} />
            <p>"{t.text}"</p>
            <h4>- {t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;

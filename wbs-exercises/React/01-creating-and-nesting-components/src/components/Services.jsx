const Services = () => {
  const services = [
    {
      icon: "☕",
      name: "Dine In",
      description: "Cosy seating, free Wi-Fi and your coffee in a proper mug.",
    },
    {
      icon: "🥡",
      name: "Takeaway",
      description: "Order ahead and skip the queue on your way to work.",
    },
    {
      icon: "🎉",
      name: "Catering",
      description: "Coffee and pastries for meetings, parties and events.",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-10 text-brown-800">
        Our Services
      </h2>
      <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-3 px-6">
        {services.map((service) => (
          <div
            key={service.name}
            className="p-6 bg-white rounded-lg shadow text-center space-y-2"
          >
            <p className="text-4xl">{service.icon}</p>
            <p className="text-xl font-semibold text-brown-800">
              {service.name}
            </p>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;

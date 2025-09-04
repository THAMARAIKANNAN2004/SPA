import React from "react";
import { Link } from "react-router-dom";

const ServiceMain = () => {
  const service = [
    {
      id: 1,
      title: "Service 1",
      para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consectetur minus ipsa sunt suscipit",
      slug : "service_1",
    },
    {
      id: 2,
      title: "Service 2",
      para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consectetur minus ipsa sunt suscipit",
       slug : "service_2",
    },
    {
      id: 3,
      title: "Service 3",
      para: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consectetur minus ipsa sunt suscipit",
       slug : "service_3",
    },
  ];

  return (
    <div>
      <h2>Service Main</h2>

      {service &&
        service.map((items) => (
          <Link to={`/service/${items.slug}`}>
          <div className="bg-pink-400 p-4 text-white my-5" key={items.id}>
            <h1>{items.title}</h1>
            <p>{items.para}</p>
          </div></Link>
        ))}
    </div>
  );
};

export default ServiceMain;

import React from "react";
import Child from "./Child";
import Demo from "../assets/d.jpeg"
const To = () => {
  const course = [
    {
      id: "1",
      img: Demo,
      title: "course Details",
      price: "400",
      rating: "4",
      para: "The Full Stack Development & Digital Marketing",
    },
    {
      id: "2",
      img: Demo,
      title: "course Details",
      price: "500",
      rating: "5",
      para: "The Full Stack Development & Digital Marketing",
    },
    {
      id: "3",
      img: Demo,
      title: "course Details",
      price: "600",
      rating: "6",
      para: "The Full Stack Development & Digital Marketing",
    },
    {
      id: "4",
      img: Demo,
      title: "course Details",
      price: "100",
      rating: "1",
      para: "The Full Stack Development & Digital Marketing",
    },
    {
      id: "5",
      img: Demo,
      title: "course Details",
      price: "200",
      rating: "2",
      para: "The Full Stack Development & Digital Marketing",
    },
     {
      id: "6",
      img: Demo,
      title: "course Details",
      price: "300",
      rating: "3",
      para: "The Full Stack Development & Digital Marketing",
    },
  ];

  course.sort((a,b) => b.rating - a.rating  )
 
  let filterData = course.filter((items) => items.rating >= 4 )
  

  console.log(course);

  const CourseList = filterData.map((items) => (
    <Child
      key={items.id}
      title={items.title}
      img={items.img}
      price={items.price}
      rating={items.rating}
      para={items.para}
    />
  ));

  return (
    <div>
      <h1>Parent Component</h1>

      {CourseList}
    </div>
  );
};

export default To;

import React from "react";
import Child from "./Child";
import Demo from "../assets/d.jpeg"
const Parent = () => {
  const course = [
    {
      id: "1",
      img: Demo,
      title: "Child 1",
      price: "110",
      rating: "2",
      para: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
      active : true ,
    },
    {
      id: "2",
      img: Demo,

       title: "Child 2",
    
      price: "110",
      rating: "3",
      para: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
       active : true ,
    },
    {
      id: "3",
      img: Demo,
      title: "Child 3",
      price: "110",
      rating: "1",
      para: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
       active : false ,
    },
    {
      id: "4",
      img: Demo,

       title: "Child 4",
    
      price: "110",
      rating: "5",
      para: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
       active : false ,
    },
    {
      id: "5",
      img: Demo,
      title: "Child 5",
      price: "110",
      rating: "4",
      para: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
       active : true ,
    },
  ];

 

  const CourseList = course.map((items) => (
    <Child
      key={items.id}
      title={items.title}
      img={items.img}
      price={items.price}
      rating={items.rating}
      para={items.para}
      active={items.active}
    />
  ));

  return (
    <div>
      <h1>Parent Component</h1>

      {CourseList}
    </div>
  );
};

export default Parent;

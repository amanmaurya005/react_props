import Box from "./Box.jsx";
import img1 from "./images/ram.png";
import img2 from "./images/ravan.png";
import img3 from "./images/ram.png";
import img4 from "./images/ravan.png";




export default function App() {
  return (
    <>



      <div className="flex">
        <>
          <Box title="box1" img={img1} content="dolor sit amet consectetur adipisicing elit. Quae, ea." />
          <Box title="box2" img={img2} content="dolor sit amet consectetur adipisicing elit. Quae, ea." />
          <Box title="box3" img={img3} content="dolor sit amet consectetur adipisicing elit. Quae, ea." />
          <Box title="box4" img={img4} content="dolor sit amet consectetur adipisicing elit. Quae, ea." />
        </>
      </div>





    </>
  )
}
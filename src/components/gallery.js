import ImageCard from "./imagecard";

import one from "../assets/images/g1.jpg";
import two from "../assets/images/g2.jpg";
import three from "../assets/images/g3.jpg";
import four from "../assets/images/g4.jpg";
import five from "../assets/images/g5.jpg";
import six from "../assets/images/g6.jpg";  


var arr = [
    { img:one, alt: "Image 1", title: "Image 1", description: "Description for Image 1" },
    { img:two, alt: "Image 2", title: "Image 2", description: "Description for Image 2" },
    { img:three, alt: "Image 3", title: "Image 3", description: "Description for Image 3" },
    { img:four, alt: "Image 4", title: "Image 4", description: "Description for Image 4" },
    { img:five, alt: "Image 5", title: "Image 5", description: "Description for Image 5" },
    { img:six, alt: "Image 6", title: "Image 6", description: "Description for Image 6" },
]

function Gallery() 
{
    return (
        <div className="gallery">
            <h1>Image Gallery</h1>
        <div className="gallery-container">
            {arr.map(function (item,index) {
                return (
                    <ImageCard key={index} img={item.img} alt={item.alt} title={item.title} description={item.description}></ImageCard>
                )
            })
            }
        </div>
        </div>

    )
}
export default Gallery;
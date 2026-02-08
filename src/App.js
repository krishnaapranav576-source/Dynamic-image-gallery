import Imagegallery from "./components/gallery";
import Card from "./data/card";
import "./App.css"

function App(){
 return(
  
   <div className="dynamic">{
   
    Card.map(function(item){
    return (
      <Imagegallery image={item.image} title={item.title} description={item.description}></Imagegallery>
    )
  })}
  </div>
 )
}

export default App
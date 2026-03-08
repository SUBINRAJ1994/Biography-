import React from "react";
import "./Home.css"; // Import the CSS file for styling
import homeImage from "../image/King_Of_Travancore_sct.jpg"; // Import the image
const Home = () => {
    return (
        
        <div>
            <h1>Chithira Thirunal Balarama Varma</h1>

            <div className="home-container">
            
            <img src={homeImage} alt="Home" width="200" height="300" />
            <p><b>Sree Padmanabhadasa Sree Chithira Thirunal Balarama Varma</b> GCSI GCIE, 
                 popularly known as Sree Chithira Thirunal 
                 (7 November 1912 – 20 July 1991), 
                 was the last ruling Maharaja of the Indian princely state of Travancore, in southern India until 1949 and later the 
                 Titular Maharajah of Travancore until 1991.</p>
            </div>
            <p>[1] His reign is known for several notable reforms
                  that have had an indelible impact on the society and culture of Kerala. </p>
                  <p>
                    Sree Chithira Thirunal was the eldest son of Junior Maharani of Travancore, Sethu Parvathi Bayi, and Sri Pooram Nal Ravi Varma Koyi Thampuran of the Royal House of Kilimanoor. He was privately educated, and became the Maharajah of Travancore, <br />
                    at the age of 11, upon the death of his maternal great uncle, 
                    the then Maharajah of Travancore Sree Moolam Thirunal, on 7 August 1924.  
                    [2] For the duration of his reign he was either under a regency or effectively controlled by his autocratic Dewan,
                    <b> Sir C.P. Ramaswami Iyer</b>.
                  </p>
        </div>
    );
};

export default Home;
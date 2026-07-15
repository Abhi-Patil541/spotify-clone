import React from "react";
import "../spotify/Track.css";

const Track = () => {
  return (
    <div>
      <section className="sound">
        <h1>Soundtrack your study</h1>
        <div className="card" style={{ width: "18rem" }}>
          <img
            src="https://i.scdn.co/image/ab671c3d0000f430adc0c6786d5e996b68a2765b"
            className="card-img-top"
            alt="..."
          />
          <div className="card-body">
            <p className="card-text">
              Ad-free music listening
            </p>
            <p className="text1">Study til sunset. Dance til dawn.</p>
          </div>
        </div>



        <div className="card1" style={{ width: "18rem" }}>
          <img
            src="https://i.scdn.co/image/ab671c3d0000f4300ce4b2d1896d82b2d5e722d6"
            className="card-img-top1"
            alt="..."
          />
          <div className="card-body1">
            <p className="card-text1">
              Listen offline
            </p>
            <p className="text2">Never worry about data again,<br />   wherever you are.</p>
          </div>
        </div>


         <div className="card2" style={{ width: "18rem" }}>
          <img
            src="https://i.scdn.co/image/ab671c3d0000f430b86bf6926c8782ad9bfea4e2"
            className="card-img-top2"
            alt="..."
          />
          <div className="card-body2">
            <p className="card-text2">
              Music for every moment
            </p>
            <p className="text3">Millions of songs, amazing <br /> playlists.</p>
          </div>
        </div>

        
         <div className="card3" style={{ width: "18rem" }}>
          <img
            src="https://i.scdn.co/image/ab671c3d0000f430ea5c9e0ec9fe5b52b96dfd51"
            className="card-img-top3"
            alt="..."
          />
          <div className="card-body3">
            <p className="card-text3">
              Easy on the ears
            </p>
            <p className="text4">Premium packs even more sound <br /> quality into every song.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Track;

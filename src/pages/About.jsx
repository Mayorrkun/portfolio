import {useState, useEffect} from 'react'
import {nowPlaying} from "../data/about-data.js";
import NavBar from "../components/NavBar.jsx";
import "./css/about.css"

function About(){
    return <>
    <NavBar/>
        <section>

        </section>

        <div>
            <button id="Games-Section">Games</button>
            <button id="Films-Section">Films</button>
        </div>

        <section className="review-section">
    {/*Game reviews*/}
    <div className="game-reviews">
        <h1>Game reviews</h1>
        {/*Currently playing*/}
        <hr/>
        <p>This section contains games that are yet to be completed/reviewed</p>
        <div className="nowPlaying">
            {nowPlaying.map((game) => (
                <div key={game.id } className="game">
                    <img src={game.imgUrl} alt=""/>
                    <span>{game.title}</span>
                </div>
            ))} </div>
        <hr/>
        <p>This section contains previews of games I have played and links to an extended rating of them.</p>
    </div>
    {/*Film reviews*/}
    <div className="film-reviews"></div>
</section>

    </>
}

export default About;
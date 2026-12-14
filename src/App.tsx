import { useState } from "react";
import "./App.css";
import graph from "./assets/graph.png";
import logo from "./assets/logo.png";

import intro from "./assets/Hi!.mp4";

export default function App() {
  const [menu, setMenu] = useState(false);
  const [page, setPage] = useState("landing");
  if (page === "product") {
    return (
      <>
        <button
          onClick={() => {
            setPage("landing");
          }}
          style={{}}
        >
          Return to Home page
        </button>
        <p>
          We sell A Drop of Space, a product that will help you manage your very
          limited space here on Earth. Once you purchase, you will recieve a
          briefcase (or some different cases if you pay extra) which you can
          dive in to be immediately teleported to a different area on a faraway
          exoplanet, which is free storage!
        </p>
      </>
    );
  }

  if (page === "support") {
    return (
      <>
        <button
          onClick={() => {
            setPage("landing");
          }}
          style={{}}
        >
          Return to Home page
        </button>
        <p>
          Please wait! A C.L.A.W agent has been sent directly to your location.
          This cannot be canceled. Do not evacuate the premises, and do not go
          outside. Close all blinds, and lock all doors. We are dedicated to
          giving you outstanding service.
        </p>
        <h1>...</h1>
      </>
    );
  }
  if (page === "about") {
    return (
      <>
        <button
          onClick={() => {
            setPage("landing");
          }}
          style={{}}
        >
          Return to Home page
        </button>
        <p>
          <img src={logo} style={{scale: "0.1", position: "fixed", left: "-200px"}} ></img>
          The recent allegations of our exploitation of the underage and
          underinformed are folly.
        </p>
        <h2>About the CEO</h2>
        <p>
          Our CEO (Benjamin C. Drinkwater) was a boy filled with bright ideas
          since childhood, and he and his two friends sought out to change the
          world one day! Using his curiosity with science and practical
          applications, he used the resources he was provided to send a voyage
          far off into space. The relativity of time made it feel like only a
          couple hours to him. Once he arrived, he and his friends then
          colonized the planet, making the trip back and starting the company.
        </p>
        <h2>About the company</h2>
        Our company (Physics Unknown) was built to solve the citizen's issues of
        never-ending population growth and expansion, which is a lack of
        storage! Benjamin C. Drinkwater saw this issue and had his own creative
        solution to it, and the rest is history. Our company uses its technology
        to provide quick and easy access to an absurd amount of storage, which
        will make us extremely dominant over other storage companies which you
        can't just carry around.
        <h2>About the product!</h2>
        <h3>Reason for existing</h3>
        <p>
          Our universe is constantly expanding, don't you think? Earth is
          overcrowded, and so is Mars, now that we've colonized it. Storage is
          getting more and more finite, hence, us! With our plans, you'll never
          find yourself running out of storage again! Instead of using Earth
          land that's already nearly filled, we use distant planets that are
          many moons away to give us portable storage units!
        </p>
        <h3>Economy</h3>
        <p>
          We operate under a mixed economy, with hopefully some subsidization
          from the government. This will allow us to operate seperate from the
          government while still receiving assistance. However, what would
          likely be ideal for our business would be a market economy. If we were
          in a market economy, there would be no regulations we would have to
          abide by. The demand for storage would still be extremely, so we'd be
          free to charge as much as we please, given we can manage a monopoly.
        </p>
        <h3>Supply & Demand</h3>
        <p>
          Due to the rising overcrowding and limitations of storage, the demand
          for our product will likely be very high. This means we can either
          supply so much of it and charge at the highest price, or find
          equilibrium and charge at a much fairer price. At the beginning, we
          cannot afford to have a surplus as that would make our startup costs
          far too high. We believe that the everyday plain man who can't afford
          a lot of land will take a certain liking to a product, as well as
          businesses who need more space for various tasks, like meetings or
          workspaces. (we include a business plan!).
        </p>
        <h3>Land, Labour, and Capital</h3>
        <p>
          The land required for this was already colonized on a far away planet,
          so you don't gotta worry about it clogging up the space we have on
          Earth. We have many employees down on Earth and many stationed and
          living on this faraway exoplanet to maintain it and the buildings we
          have constructed there. Oh yeah, employees for construction, too. The
          goods that will be produced are of course the buildings and the items
          we include in them, produced via construction teams on the exoplanet.
          We had them bring the equipment to do so on the spaceship there. It
          will be produced for anybody who can afford it, but we also
          specifically market to bigger corporations who want more space!
        </p>
        <h3>Projections</h3>
        <p>
          Our startup costs will be very high, due to the fact that we need to
          travel to a faraway planet, build all the rooms, and come back home.
          However, we will construct a limited amount of standard and premium
          plans at first, leaving only budget and business to be built on
          demand. This will significantly lower our costs as time marches on,
          because no (or much less) money will be spent on colonzing plants and
          building rather large buildings for customers. Space travel can cost up to 4 billion dollars at max, so let's say technology advances and we require 3 billion. Let's add another fat billion for initial building materials and construction, coming out to 4 billion. We would heavily advertise to businesses at first and add a lot of flat charges from custom business plans requests, to help build back that initial charges. We'd probably ask some space companies to help cover ship-building charges and use some trust investments from people looking to play the long game. Our revenue would likely start to climb slowly as we advertise to more and more people until there's a wave which shoots it up and has it surpass cost due to the fact that we charge monthly.
        </p>
        <img src={graph} style={{scale: "0.5"}}/>    
      </>
    );
  }
  if (page === "plans") {
    return (
      <>
        <button
          onClick={() => {
            setPage("landing");
          }}
          style={{}}
        >
          Return to Home page
        </button>
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: "40px",
            border: "2px solid-black",
            backgroundColor: "darkslateblue",
            color: "black",
          }}
        >
          <h1 style={{ color: "black" }}>Budget</h1>
          <p>Need a budget-friendly option?</p>
          <p>-3m long, 2m tall, 1m thick!</p>
          <p>-Giant iron pole, 3m long</p>
          <p>-Hangers!</p>
          <p>-One (1) chair (wooden)</p>
          <p>-Customer Support! (C.L.A.W. Agent!)</p>
          <p>-Access to our newsletter</p>
          <p>
            -You{" "}
            <i>
              <b>might</b>
            </i>{" "}
            get to test new tech!
          </p>
          <p>1299 dollars a month</p>
          <p>
            We are not liable for death, mutilation, mutation, displacement{" "}
            <br></br>
            across the 4th, 6th, or 24th axis, loss or damage of property,{" "}
            <br></br> taboo or rule violation.
          </p>
          <button style={{ scale: "1.75" }}>Purchase!</button>
        </div>
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: "850px",
            border: "2px solid-black",
            backgroundColor: "darkslateblue",
            color: "black",
          }}
        >
          <h1 style={{ color: "black" }}>Business</h1>
          <p>
            Need a quick-access meeting room for your business meetings and
            other going-abouts.
          </p>
          <p>-Size tailored to your demands!</p>
          <p>-Officey feel, chairs, printers and water machine included!</p>
          <p>-As many giant iron poles as you want!</p>
          <p>-Twenty (20) chairs (steel)</p>
          <p>-Customer Support! (C.L.A.W. Agent!)</p>
          <p>-Access to our newsletter</p>
          <p></p>
          <p>Starts at 85000 dollars a month</p>
          <p>Safe from death, mutilation, taboo and rule violation.</p>
          <button style={{ scale: "1.75" }}>Purchase!</button>
        </div>
      </>
    );
  }
  return (
    <>
      <h1 style={{ position: "relative", top: "260px" }}>
        Ad regarding recent allegations...
      </h1>
      <video
        width="640"
        height="360"
        controls
        style={{ position: "absolute", top: "350px", left: "27%" }}
      >
        <source src={intro} type="video/mp4" />
        uhhh your browser doesnt support the video tag, yikes
      </video>
      <button
        style={{ width: "300px", position: "absolute", left: "40%" }}
        onClick={() => {
          setMenu((prev) => !prev);
        }}
      >
        What are you interested in today?
      </button>
      {menu && (
        <>
          <h2
            className="options"
            style={{ position: "absolute", top: "25px", left: "46%" }}
            onClick={() => {
              setPage("product");
            }}
          >
            Our product(s)!
          </h2>

          <h2
            onClick={() => {
              setPage("support");
            }}
            className="options"
            style={{
              top: "50px",
              left: "44.5%",
            }}
          >
            Customer support!
          </h2>
          <h2
            onClick={() => {
              setPage("plans");
            }}
            className="options"
            style={{
              top: "75px",
              left: "44.5%",
            }}
          >
            Plans (Affordable!)
          </h2>
          <h2
            onClick={() => {
              setPage("about");
            }}
            className="options"
            style={{
              top: "100px",
              left: "44.5%",
            }}
          >
            About us!
          </h2>
        </>
      )}
    </>
  );
}

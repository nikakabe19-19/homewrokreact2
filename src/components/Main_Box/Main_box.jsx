import Rectangle from "../../assets/Rectangle.png";
import Combine from "../../assets/Combine.png";
import Clock from "../../assets/Clock.png";
import Jules from "../../assets/Jules.png";
function Main_Box() {
  return (
    <>
      <div className="main_box">
        <img className="imgage" src={Rectangle} alt="" />
        <div className="pos_box"></div>
        <div className="second_box">
          <h1></h1>
          <h1 className="header">Equilibrium #3429</h1>
          <h2 className="collection">
            Our Equilibrium collection promotes balance and calm.
          </h2>
          <div className="time_box">
            <div className="time_box1">
              <img className="combine_box" src={Combine} alt="" />
              <h1 className="time">0.041 ETH</h1>
            </div>
            <div className="days_box">
              <img src={Clock} alt="" />
              <h1 className="days">3 days left</h1>
            </div>
          </div>
          <div className="div_box"></div>
          <div className="jules_wyvern">
            <img src={Jules} alt="" />
            <div className="creation_box">
              <h1 className="crt_box">Creation of</h1>
            </div>
            <div className="wyvern">
              <h1 className="wvrn_box">Jules Wyvern</h1>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Main_Box;
